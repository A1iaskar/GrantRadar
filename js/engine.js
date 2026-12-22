/* Zhylu engine: pure logic, no DOM. Runs in the browser (window.Zhylu) and in Node (require). */
(function (root) {
  'use strict';

  // ---------- 1. The demo district: a tree-shaped heat network ----------
  // Hot water leaves the heat station, runs along a trunk (T1..T6) and turns into
  // branches. On each branch the water passes the near building, then the far one.
  const COLS = 6;
  // beta = heat storage coefficient in hours: how slowly a building cools down.
  // These are engineering assumptions; fitBeta() corrects them with real readings.
  const TYPES = { panel: { beta: 45 }, brick: { beta: 65 }, modern: { beta: 90 }, old: { beta: 30 } };
  const PATTERN = ['panel', 'panel', 'brick', 'old', 'panel', 'modern', 'panel', 'brick', 'panel', 'panel', 'old', 'modern'];

  function makeDistrict() {
    const segments = [], buildings = [];
    const seg = (id, parent, a, b, age) =>
      segments.push({ id, parent, a, b, age, length: Math.hypot(a[0] - b[0], a[1] - b[1]) });
    let n = 0;
    for (let c = 0; c < COLS; c++) {
      seg('T' + (c + 1), c ? 'T' + c : null, [c - 1, 2], [c, 2], 38 - c * 3);
      for (const [side, near, far] of [['A', 1, 0], ['B', 3, 4]]) {
        const s1 = side + (c + 1), s2 = s1 + '-2';
        seg(s1, 'T' + (c + 1), [c, 2], [c, near], 12 + ((c * 7 + near * 5) % 30));
        seg(s2, s1, [c, near], [c, far], 12 + ((c * 11 + far * 3) % 30));
        for (const [row, feed] of [[near, s1], [far, s2]]) {
          const type = PATTERN[(n * 5 + c) % PATTERN.length];
          n++;
          const floors = { panel: 5, brick: 4, modern: 9, old: 2 }[type];
          buildings.push({ id: n, col: c, row, feed, type, floors, people: floors * (type === 'old' ? 8 : 32) });
        }
      }
    }
    const byId = Object.fromEntries(segments.map(s => [s.id, s]));
    for (const b of buildings) {
      b.path = [];
      for (let s = b.feed; s; s = byId[s].parent) b.path.push(s);
    }
    return { segments, buildings };
  }

  // ---------- 2. Where is the pipe broken? Bayesian search over the tree ----------
  // One hypothesis per segment, plus "no network break" (the trouble is inside a home).
  // A resident can be wrong, so a report is evidence, not proof.
  const P_COLD_IF_CUT = 0.9, P_COLD_IF_FED = 0.1, P_NO_BREAK = 0.05;

  const cuts = (segId, b) => segId !== null && b.path.includes(segId);
  const pCold = isCut => (isCut ? P_COLD_IF_CUT : P_COLD_IF_FED);

  function locate(district, reports) {
    const weight = s => s.length * (1 + s.age / 20);           // longer and older pipes fail more often
    const total = district.segments.reduce((t, s) => t + weight(s), 0);
    const hyps = district.segments.map(s => ({ id: s.id, log: Math.log((1 - P_NO_BREAK) * weight(s) / total) }));
    hyps.push({ id: null, log: Math.log(P_NO_BREAK) });
    const b = Object.fromEntries(district.buildings.map(x => [x.id, x]));
    for (const h of hyps) for (const r of reports) {
      const p = pCold(cuts(h.id, b[r.building]));
      h.log += Math.log(r.cold ? p : 1 - p);
    }
    const max = Math.max(...hyps.map(h => h.log));
    let z = 0;
    for (const h of hyps) z += (h.p = Math.exp(h.log - max));
    return hyps.map(h => ({ id: h.id, p: h.p / z })).sort((x, y) => y.p - x.p);
  }

  // Probability that each building has lost heat, over all hypotheses.
  function outageRisk(district, posterior) {
    const risk = {};
    for (const b of district.buildings) risk[b.id] = posterior.reduce((t, h) => t + (cuts(h.id, b) ? h.p : 0), 0);
    return risk;
  }

  const entropy = ps => ps.reduce((t, p) => t - (p > 0 ? p * Math.log2(p) : 0), 0);

  // Which building's answer would tell us the most? (expected information gain, in bits)
  function bestQuestion(district, posterior, exclude = []) {
    const now = entropy(posterior.map(h => h.p));
    let best = null;
    for (const b of district.buildings) {
      if (exclude.includes(b.id)) continue;
      const joint = posterior.map(h => h.p * pCold(cuts(h.id, b)));
      const yes = joint.reduce((a, x) => a + x, 0), no = 1 - yes;
      const after = yes * entropy(joint.map(x => x / yes)) +
        no * entropy(posterior.map((h, i) => (h.p - joint[i]) / no));
      if (!best || now - after > best.gain) best = { building: b.id, gain: now - after };
    }
    return best;
  }

  // ---------- 3. How fast do homes cool? ----------
  // T(t) = Tout + (T0 - Tout) * exp(-t / beta)
  const tempAt = (hours, tOut, beta, t0 = 20) => tOut + (t0 - tOut) * Math.exp(-hours / beta);

  function hoursUntil(threshold, tOut, beta, t0 = 20) {
    if (t0 <= threshold) return 0;
    if (tOut >= threshold) return Infinity;
    return beta * Math.log((t0 - tOut) / (threshold - tOut));
  }

  // Blend the assumed beta with residents' thermometer readings [{hours, temp}].
  // The assumption counts as two readings, so one odd thermometer cannot take over.
  function fitBeta(prior, readings, tOut, t0 = 20) {
    let rate = 2 / prior, n = 2;
    for (const r of readings) {
      if (!(r.hours > 0) || r.temp <= tOut || r.temp > t0) continue;
      const k = Math.log((t0 - tOut) / (r.temp - tOut)) / r.hours;
      rate += Math.min(Math.max(k, 1 / 200), 1 / 8);           // ignore physically silly rates
      n++;
    }
    return n / rate;
  }

  // ---------- 4. Who goes where? Optimal matching of households and warm places ----------
  // Hungarian algorithm (minimum total cost), rows <= columns.
  function hungarian(cost) {
    const n = cost.length, m = n ? cost[0].length : 0;
    const u = Array(n + 1).fill(0), v = Array(m + 1).fill(0), p = Array(m + 1).fill(0), way = Array(m + 1).fill(0);
    for (let i = 1; i <= n; i++) {
      p[0] = i;
      let j0 = 0;
      const minv = Array(m + 1).fill(Infinity), used = Array(m + 1).fill(false);
      do {
        used[j0] = true;
        const i0 = p[j0];
        let delta = Infinity, j1 = 0;
        for (let j = 1; j <= m; j++) if (!used[j]) {
          const cur = cost[i0 - 1][j - 1] - u[i0] - v[j];
          if (cur < minv[j]) { minv[j] = cur; way[j] = j0; }
          if (minv[j] < delta) { delta = minv[j]; j1 = j; }
        }
        for (let j = 0; j <= m; j++) if (used[j]) { u[p[j]] += delta; v[j] -= delta; } else minv[j] -= delta;
        j0 = j1;
      } while (p[j0] !== 0);
      do { const j1 = way[j0]; p[j0] = p[j1]; j0 = j1; } while (j0);
    }
    const out = Array(n).fill(-1);
    for (let j = 1; j <= m; j++) if (p[j]) out[p[j] - 1] = j - 1;
    return out;
  }

  const CELL_METRES = 90;
  const metres = (a, b) => Math.round((Math.abs(a.col - b.col) + Math.abs(a.row - b.row)) * CELL_METRES) || 30;

  // needs: [{id, building, size, stepFree, hours}]; hosts: [{id, building|col,row, capacity, slots, stepFree}]
  // hours = time left before that home gets too cold. The less time, the costlier it is to leave them out.
  function matchHelp(needs, hosts, buildings) {
    if (!needs.length) return [];
    const at = x => (x.building ? buildings.find(b => b.id === x.building) : x);
    const slots = hosts.flatMap(h => Array.from({ length: h.slots || 1 }, () => h));
    const BLOCKED = 1e9;
    const cost = needs.map((n, i) => [
      ...slots.map(h => (h.capacity < n.size || (n.stepFree && !h.stepFree) ? BLOCKED : metres(at(n), at(h)))),
      ...needs.map((_, j) => (i === j ? 1e5 + 1e5 / (1 + Math.min(n.hours, 1e3)) : BLOCKED))  // stay unmatched
    ]);
    return hungarian(cost).map((j, i) => j < slots.length
      ? { need: needs[i], host: slots[j], metres: cost[i][j] }
      : { need: needs[i], host: null, metres: null });
  }

  // ---------- 5. Test bench: simulated breaks with a known answer ----------
  function rng(seed) {
    return () => {
      seed = (seed + 0x6D2B79F5) | 0;
      let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function pickBreak(district, rand) {
    const w = district.segments.map(s => s.length * (1 + s.age / 20));
    let x = rand() * w.reduce((a, b) => a + b, 0);
    for (let i = 0; i < w.length; i++) if ((x -= w[i]) < 0) return district.segments[i].id;
    return district.segments[w.length - 1].id;
  }

  const answer = (district, breakId, buildingId, rand) => {
    const b = district.buildings.find(x => x.id === buildingId);
    return { building: buildingId, cold: rand() < pCold(cuts(breakId, b)) };
  };

  // Returns share of runs in which the top guess is exactly right after 1..k answers.
  function benchmark(district, { runs = 500, k = 12, smart = true, seed = 1 } = {}) {
    const rand = rng(seed), hits = Array(k).fill(0);
    for (let i = 0; i < runs; i++) {
      const truth = pickBreak(district, rand), reports = [];
      let post = locate(district, reports);
      for (let q = 0; q < k; q++) {
        const b = smart ? bestQuestion(district, post).building
          : district.buildings[Math.floor(rand() * district.buildings.length)].id;
        reports.push(answer(district, truth, b, rand));
        post = locate(district, reports);
        if (post[0].id === truth) hits[q]++;
      }
    }
    return hits.map(h => h / runs);
  }

  const api = { TYPES, makeDistrict, locate, outageRisk, bestQuestion, tempAt, hoursUntil, fitBeta, hungarian, matchHelp, metres, rng, pickBreak, answer, benchmark, cuts };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.Zhylu = api;
})(typeof window !== 'undefined' ? window : globalThis);
