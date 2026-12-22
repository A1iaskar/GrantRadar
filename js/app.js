/* Zhylu interface: keeps the state S, asks the engine for answers, draws the page. */
{
  const Z = window.Zhylu, TXT = window.ZhyluText, D = Z.makeDistrict();
  const $ = id => document.getElementById(id);
  const LANGS = ['en', 'ru', 'kk'], SCHOOL = { col: 6, row: 2 };
  const NEEDS = { elder: { size: 1, stepFree: true }, infant: { size: 3, stepFree: false }, family: { size: 4, stepFree: false } };
  const bld = id => D.buildings.find(b => b.id === id);

  const seedPeople = () => ({
    needs: D.buildings.flatMap((b, i) => i % 2 ? [{ id: 'n' + b.id, building: b.id, kind: ['elder', 'infant', 'family'][(i >> 1) % 3] }] : []),
    hosts: D.buildings.flatMap((b, i) => i % 4 === 0 ? [{ id: 'h' + b.id, building: b.id, capacity: 3 + (i % 3), stepFree: b.type === 'modern' }] : [])
  });
  const firstLang = () => { const l = (navigator.language || '').slice(0, 2); return LANGS.includes(l) ? l : 'en'; };
  let S = {
    lang: firstLang(), tOut: -30, hours: 3, truth: 'B4', sel: 15, tab: 'D', shown: false, seed: 11, last: null,
    reports: [{ building: 15, cold: true, hours: 1 }, { building: 7, cold: false, hours: 1 }, { building: 16, cold: true, hours: 2 }],
    ...seedPeople()
  };
  let M = {};                                                   // everything computed from S

  const t = (key, vars = {}) => TXT[key][LANGS.indexOf(S.lang)].replace(/\{(\w+)\}/g, (_, k) => vars[k]);
  const deg = n => String(Math.round(n)).replace('-', '−');
  const hoursText = h => h > 72 ? t('days') : t('h', { n: h < 10 ? h.toFixed(1).replace('.', S.lang === 'en' ? '.' : ',') : Math.round(h) });
  const pct = p => Math.round(p * 100);

  function segName(id) {
    if (id === null) return t('none');
    if (id[0] === 'T') return t('trunk', { n: id.slice(1) });
    const ids = D.buildings.filter(b => b.path.includes(id)).map(b => b.id);
    return t('branch', { b: t(ids.length > 1 ? 'bMany' : 'bOne', { n: ids.join(', ') }) });
  }

  function compute() {
    const post = Z.locate(D, S.reports), risk = Z.outageRisk(D, post);
    const homes = {};
    for (const b of D.buildings) {
      const readings = S.reports.filter(r => r.building === b.id && r.temp !== undefined);
      const beta = Z.fitBeta(Z.TYPES[b.type].beta, readings, S.tOut), cold = risk[b.id] > 0.5;
      const temp = cold ? Z.tempAt(S.hours, S.tOut, beta) : 20;
      homes[b.id] = { beta, cold, temp, left: cold ? Z.hoursUntil(12, S.tOut, beta) - S.hours : Infinity };
    }
    let sum = 0, keep = 0;
    for (const h of post) { if (sum >= 0.9) break; sum += h.p; if (h.id !== null) keep++; }
    const needs = S.needs.filter(n => homes[n.building].cold).map(n => ({ ...n, ...NEEDS[n.kind], hours: Math.max(0, homes[n.building].left) }));
    const hosts = [...S.hosts.filter(h => !homes[h.building].cold), { id: 'school', ...SCHOOL, capacity: 4, slots: 4, stepFree: true }];
    M = {
      post, risk, homes, keep, next: Z.bestQuestion(D, post).building,
      coldList: D.buildings.filter(b => homes[b.id].cold).sort((a, b) => homes[a.id].left - homes[b.id].left),
      matches: Z.matchHelp(needs, hosts, D.buildings)
    };
  }

  // ---------- drawing ----------
  const STOPS = [[0, 42, 26, 110], [6, 91, 35, 144], [10, 168, 37, 106], [14, 232, 67, 46], [18, 255, 138, 43], [20, 255, 194, 61]];
  function heat(temp, shade = 1) {
    const x = Math.min(20, Math.max(0, temp));
    const i = Math.max(1, STOPS.findIndex(s => s[0] >= x)), a = STOPS[i - 1], b = STOPS[i], k = (x - a[0]) / (b[0] - a[0]);
    return `rgb(${[1, 2, 3].map(c => Math.round((a[c] + (b[c] - a[c]) * k) * shade)).join()})`;
  }
  const iso = (x, y, z = 0) => [(x - y) * 63 + 355, (x + y) * 36 + 95 - z];
  const pts = a => a.map(p => p.map(n => n.toFixed(1)).join()).join(' ');

  function box(x0, x1, y0, y1, h, wall, lit, floors) {
    const q = (...c) => pts(c.map(p => iso(...p)));
    let win = '';
    for (let f = 0; f < floors; f++) for (let w = 0; w < 3; w++) {
      const z0 = (f + 0.3) * h / floors, z1 = (f + 0.8) * h / floors, a = 0.12 + w * 0.3, c = a + 0.17;
      const X = k => x0 + (x1 - x0) * k, Y = k => y0 + (y1 - y0) * k;
      win += `<polygon points="${q([X(a), y1, z0], [X(c), y1, z0], [X(c), y1, z1], [X(a), y1, z1])}"/><polygon points="${q([x1, Y(a), z0], [x1, Y(c), z0], [x1, Y(c), z1], [x1, Y(a), z1])}"/>`;
    }
    return `<polygon points="${q([x0, y1, 0], [x1, y1, 0], [x1, y1, h], [x0, y1, h])}" fill="${wall(1)}"/>
      <polygon points="${q([x1, y0, 0], [x1, y1, 0], [x1, y1, h], [x1, y0, h])}" fill="${wall(0.8)}"/>
      <g fill="${lit ? '#fff3c4' : '#1d1030'}" opacity="${lit ? 0.95 : 0.55}">${win}</g>
      <polygon points="${q([x0, y0, h], [x1, y0, h], [x1, y1, h], [x0, y1, h])}" fill="var(--snow)"/>
      <polygon class="out" fill="none" points="${q([x0, y0, h], [x1, y0, h], [x1, y0, 0], [x1, y1, 0], [x0, y1, 0], [x0, y1, h])}"/>`;
  }

  function drawMap() {
    const line = (s, attrs) => { const a = iso(...s.a), b = iso(...s.b); return `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke-linecap="round" ${attrs}/>`; };
    const p = Object.fromEntries(M.post.map(h => [h.id, h.p]));
    let o = `<polygon points="${pts([iso(-1.5, -0.6), iso(6.9, -0.6), iso(6.9, 4.6), iso(-1.5, 4.6)])}" fill="var(--snow)" opacity=".5"/>`;
    o += D.segments.map(s => line(s, `stroke="var(--pipe)" stroke-width="${s.id[0] === 'T' ? 8 : 5}"`)).join('');
    const items = D.buildings.map(b => ({ b, d: b.col + b.row + 0.45 }));
    items.push({ d: SCHOOL.col + SCHOOL.row }, { station: true, d: 0.9 });
    for (const { b, station } of items.sort((x, y) => x.d - y.d)) {
      if (station) {
        o += box(-1.35, -0.85, 1.7, 2.3, 30, k => `rgb(${[116, 92, 134].map(c => c * k)})`, true, 2);
        const c = iso(-1.2, 2, 62); o += `<rect x="${c[0] - 5}" y="${c[1]}" width="10" height="44" fill="#745c86"/>`;
      } else if (!b) o += box(5.95, 6.7, 1.7, 2.3, 24, k => heat(20, k), true, 2);
      else {
        const H = M.homes[b.id], h = b.floors * 7 + 8;
        const name = `${t('building', { n: b.id })}, ${deg(H.temp)}°`;
        const top = iso(b.col + 0.45, b.row, h), last = S.reports.filter(r => r.building === b.id).at(-1);
        o += `<g class="bld${S.sel === b.id ? ' on' : ''}" data-b="${b.id}" tabindex="0" role="button" aria-label="${name}"><title>${name}</title>
          ${box(b.col + 0.18, b.col + 0.72, b.row - 0.27, b.row + 0.27, h, k => heat(H.temp, k), !H.cold, Math.min(b.floors, 6))}
          <text x="${top[0]}" y="${top[1] + 5}" text-anchor="middle">${b.id}</text>
          ${last ? `<circle cx="${top[0] + 23}" cy="${top[1] - 11}" r="8" fill="${last.cold ? '#5b2390' : '#ffc23d'}" stroke="#fff" stroke-width="2.5"/>` : ''}</g>`;
      }
    }
    // Suspicious pipes shine through the buildings.
    for (const s of D.segments) if (p[s.id] > 0.06) o += line(s, `stroke="var(--hot)" stroke-width="${5 + 6 * p[s.id]}" stroke-opacity="${0.35 + 0.65 * p[s.id]}" pointer-events="none"`);
    const pin = (id, text, fill, dy) => {
      const s = D.segments.find(x => x.id === id), m = iso((s.a[0] + s.b[0]) / 2, (s.a[1] + s.b[1]) / 2);
      return `<g pointer-events="none"><path d="M${m[0]} ${m[1]}V${m[1] - dy}" stroke="${fill}" stroke-width="3"/><rect x="${m[0] - 27}" y="${m[1] - dy - 26}" width="54" height="26" rx="5" fill="${fill}"/><text x="${m[0]}" y="${m[1] - dy - 7}" text-anchor="middle" style="fill:#fff">${text}</text></g>`;
    };
    if (M.post[0].id !== null) o += pin(M.post[0].id, pct(M.post[0].p) + '%', '#c4281a', 46);
    if (S.shown) {
      const s = D.segments.find(x => x.id === S.truth), m = iso((s.a[0] + s.b[0]) / 2, (s.a[1] + s.b[1]) / 2);
      o += `<g pointer-events="none"><circle cx="${m[0]}" cy="${m[1]}" r="17" fill="none" stroke="#2a1238" stroke-width="5"/><circle cx="${m[0]}" cy="${m[1]}" r="17" fill="none" stroke="#fff" stroke-width="2"/></g>`;
    }
    const label = (x, y, key) => { const c = iso(x, y); return `<text x="${c[0]}" y="${c[1] + 24}" text-anchor="middle" style="fill:var(--ink)">${t(key)}</text>`; };
    o += label(-1.1, 2.7, 'station') + label(6.6, 2.7, 'school');
    const f = document.activeElement?.dataset?.b;
    $('map').innerHTML = o;
    if (f) $('map').querySelector(`[data-b="${f}"]`)?.focus({ preventScroll: true });
  }

  function drawDispatcher() {
    $('suspects').innerHTML = M.post.slice(0, 3).map(h => `<div class="bar"><div><span>${segName(h.id)}</span><b>${pct(h.p)}%</b></div><i style="width:${h.p * 100}%"></i></div>`).join('');
    $('narrowed').textContent = t('narrowed', { a: S.reports.length, k: M.keep, n: D.segments.length });
    $('askBox').innerHTML = `<b>${t('askTitle', { n: M.next })}</b>${t('askWhy')}`;
    $('ask').textContent = t('ask', { n: M.next });
    $('reveal').disabled = S.shown;
    const top = M.post[0];
    let v = S.last ? t(S.last.cold ? 'lastCold' : 'lastWarm', { n: S.last.building }) : '';
    if (S.shown) {
      const rank = M.post.findIndex(h => h.id === S.truth) + 1;
      v = t(rank === 1 ? 'right' : 'wrong', { s: segName(S.truth), r: rank });
    } else if (top.id !== null && top.p >= 0.8) v += ' ' + t('send', { s: segName(top.id) });
    $('verdict').textContent = v;
  }

  function drawResident() {
    const b = bld(S.sel), H = M.homes[b.id], e = $('sel');
    e.innerHTML = D.buildings.map(x => `<option value="${x.id}">${t('building', { n: x.id })}, ${t('type_' + x.type)}</option>`).join('');
    e.value = b.id;
    const kind = $('needKind').value || 'elder';
    $('needKind').innerHTML = Object.keys(NEEDS).map(k => `<option value="${k}">${t('need_' + k)}</option>`).join('');
    $('needKind').value = kind;
    $('homeState').textContent = !H.cold ? t('okHome') : H.left > 0 ? t('coldHome', { t: deg(H.temp), h: hoursText(H.left) }) : t('coldLow', { t: deg(H.temp) });
    $('sendReport').textContent = S.lang === 'en' ? 'Send answer' : S.lang === 'ru' ? 'Отправить ответ' : 'Жауапты жіберу';
    const X = h => 34 + h / 24 * 352, lo = Math.min(0, Math.floor(Z.tempAt(24, S.tOut, H.beta) / 5) * 5), Y = v => 10 + (20 - v) / (20 - lo) * 130;
    const path = Array.from({ length: 49 }, (_, i) => `${X(i / 2).toFixed(1)},${Y(Z.tempAt(i / 2, S.tOut, H.beta)).toFixed(1)}`).join(' ');
    $('curve').setAttribute('aria-label', t('chart'));
    $('curve').innerHTML = [20, 12, 5].map(v => `<line x1="34" x2="386" y1="${Y(v)}" y2="${Y(v)}" stroke="var(--line)" ${v === 20 ? '' : 'stroke-dasharray="4 4"'}/><text x="28" y="${Y(v) + 4}" text-anchor="end">${v}°</text>`).join('')
      + [0, 6, 12, 18, 24].map(h => `<text x="${X(h)}" y="162" text-anchor="${h === 24 ? 'end' : 'middle'}">${t('h', { n: h })}</text>`).join('')
      + `<polyline points="${path}" fill="none" stroke="var(--hot)" stroke-width="3.5"/>`
      + (H.cold ? `<circle cx="${X(S.hours)}" cy="${Y(H.temp)}" r="7" fill="var(--hot)" stroke="var(--bg)" stroke-width="2.5"/>` : '');
  }

  function drawLists() {
    const max = Math.max(1, ...M.coldList.map(b => Math.min(72, M.homes[b.id].left)));
    $('clock').innerHTML = M.coldList.map(b => {
      const H = M.homes[b.id];
      return `<div class="time"><span><b>${t('building', { n: b.id })}</b><small>${t('type_' + b.type)}, ${t('people', { n: b.people })}</small></span>
        <span><i style="width:${Math.max(0, Math.min(72, H.left)) / max * 100}%;background:${heat(H.temp)}"></i>${H.left > 0 ? hoursText(H.left) : t('now')}</span></div>`;
    }).join('') || `<p>${t('nobody')}</p>`;
    $('match').innerHTML = [...M.matches].sort((a, b) => a.need.hours - b.need.hours).map(m => {
      const a = m.need.building, to = m.host && (m.host.building ? t('hostB', { n: m.host.building }) : t('gym'));
      return `<li${m.host ? '' : ' class="bad"'}><b>${t('need_' + m.need.kind)}</b>${m.host ? t('goes', { a, b: to, m: m.metres }) : t('noHost', { a })}</li>`;
    }).join('') || `<li>${t('noNeeds')}</li>`;
    const [x, y] = M.post, f = M.coldList[0];
    $('msg').textContent = !f || x.id === null ? t('msgNone') : t('msgBody', {
      h: S.hours, t: deg(S.tOut), s: segName(x.id), p: pct(x.p), s2: segName(y.id), p2: pct(y.p),
      c: S.reports.filter(r => r.cold).length, w: S.reports.filter(r => !r.cold).length, b: M.coldList.length,
      n: M.coldList.reduce((a, b) => a + b.people, 0), f: f.id, fh: hoursText(Math.max(0, M.homes[f.id].left))
    });
  }

  let bench = null;
  function drawBench() {
    $('bench').innerHTML = !bench ? '' : `<div class="keys"><span>${t('smart')}</span><span class="r">${t('random')}</span></div>` + [4, 8, 12, 16].map(n =>
      `<div class="cmp">${t('after', { n })}${[['', bench.smart], ['r', bench.random]].map(([c, a]) => `<div class="${c}"><span style="width:${a[n - 1] * 100}%"></span><b>${pct(a[n - 1])}%</b></div>`).join('')}</div>`).join('');
  }

  function draw() {
    compute();
    document.documentElement.lang = S.lang;
    document.querySelectorAll('[data-t]').forEach(e => { e.textContent = t(e.dataset.t); });
    document.querySelectorAll('[data-label]').forEach(e => e.setAttribute('aria-label', t(e.dataset.label)));
    document.querySelectorAll('[data-lang]').forEach(e => e.setAttribute('aria-pressed', e.dataset.lang === S.lang));
    $('tagline').textContent = t('tagline', { t: deg(S.tOut) });
    $('tOut').value = S.tOut; $('tOutV').textContent = deg(S.tOut) + '°';
    $('hours').value = S.hours; $('hoursV').textContent = t('h', { n: S.hours });
    for (const k of ['D', 'R']) {
      $('tab' + k).setAttribute('aria-selected', S.tab === k);
      $('pane' + k).hidden = S.tab !== k;
    }
    drawMap(); drawDispatcher(); drawResident(); drawLists(); drawBench();
    window.claude?.hot?.snapshot?.(() => S);
  }

  // ---------- actions ----------
  const set = patch => { Object.assign(S, patch); draw(); };
  const say = key => { $('said').textContent = t(key); };
  const choose = id => { set({ sel: id, tab: 'R' }); $('said').textContent = ''; };

  $('ask').onclick = () => {
    const r = { ...Z.answer(D, S.truth, M.next, Z.rng(S.seed)), hours: S.hours };
    set({ reports: [...S.reports, r], last: r, seed: S.seed + 1, sel: r.building });
  };
  $('reveal').onclick = () => set({ shown: true });
  $('fresh').onclick = () => {
    const rand = Z.rng(Date.now() % 1e9), truth = Z.pickBreak(D, rand);
    const hit = D.buildings.filter(b => b.path.includes(truth)), first = hit[Math.floor(rand() * hit.length)].id;
    set({ truth, shown: false, last: null, seed: Math.floor(rand() * 1e9), hours: 1, reports: [{ building: first, cold: true, hours: 1 }], sel: first, ...seedPeople() });
  };
  $('map').onclick = e => { const g = e.target.closest('[data-b]'); if (g) choose(+g.dataset.b); };
  $('map').onkeydown = e => { const g = e.target.closest('[data-b]'); if (g && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); choose(+g.dataset.b); } };
  $('sel').onchange = e => choose(+e.target.value);
  $('tabD').onclick = () => set({ tab: 'D' });
  $('tabR').onclick = () => set({ tab: 'R' });
  document.querySelector('.tabs').onkeydown = e => {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    set({ tab: S.tab === 'D' ? 'R' : 'D' }); $('tab' + S.tab).focus();
  };
  $('tOut').oninput = e => set({ tOut: +e.target.value });
  $('hours').oninput = e => set({ hours: +e.target.value });
  document.querySelectorAll('[data-lang]').forEach(b => { b.onclick = () => { $('said').textContent = ''; set({ lang: b.dataset.lang }); }; });
  $('report').onsubmit = e => {
    e.preventDefault();
    const raw = $('thermo').value.trim().replace(',', '.').replace('−', '-'), r = { building: S.sel, cold: $('radCold').checked, hours: S.hours };
    if (raw) {
      const v = Number(raw);
      if (!(v >= -20 && v <= 40)) return say('thermoBad');
      r.temp = v;
    }
    set({ reports: [...S.reports, r], last: r });
    $('thermo').value = ''; say('sent');
  };
  $('addNeed').onclick = () => { set({ needs: [...S.needs, { id: 'n' + Date.now(), building: S.sel, kind: $('needKind').value }] }); say(M.homes[S.sel].cold ? 'needAdded' : 'okHome'); };
  $('addHost').onclick = () => {
    if (M.homes[S.sel].cold) return say('hostCold');
    set({ hosts: [...S.hosts, { id: 'h' + Date.now(), building: S.sel, capacity: 4, stepFree: bld(S.sel).type === 'modern' }] }); say('hostAdded');
  };
  $('copy').onclick = async () => {
    let key = 'copied';
    try { await navigator.clipboard.writeText($('msg').textContent); } catch { key = 'copyFail'; }
    $('copy').textContent = t(key);
    setTimeout(() => { $('copy').textContent = t('copy'); }, 2000);
  };
  $('run').onclick = () => {
    const b = $('run'); b.disabled = true; b.textContent = t('running');
    setTimeout(() => {
      const seed = Date.now() % 1e9, o = { runs: 300, k: 16, seed };
      bench = { smart: Z.benchmark(D, { ...o, smart: true }), random: Z.benchmark(D, { ...o, smart: false }) };
      b.disabled = false; b.textContent = t('run'); drawBench();
    }, 30);
  };

  const start = saved => {
    if (saved?.reports) S = { ...S, ...saved };
    bench = { smart: Z.benchmark(D, { runs: 300, k: 16, seed: 1, smart: true }), random: Z.benchmark(D, { runs: 300, k: 16, seed: 1, smart: false }) };
    draw();
  };
  if (window.claude?.hot?.ready) window.claude.hot.ready(start); else start(window.claude?.hot?.data);
}
