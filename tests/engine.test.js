const test = require('node:test'), assert = require('node:assert');
const Z = require('../js/engine.js');
const d = Z.makeDistrict();
const near = (a, b, e = 1e-6) => assert.ok(Math.abs(a - b) < e, `${a} vs ${b}`);

test('district is a tree that feeds every building from T1', () => {
  assert.equal(d.segments.length, 30);
  assert.equal(d.buildings.length, 24);
  for (const b of d.buildings) assert.equal(b.path.at(-1), 'T1');
});

test('probabilities add up to one and clean evidence finds every break', () => {
  for (const s of d.segments) {
    const reports = [1, 2, 3].flatMap(() => d.buildings.map(b => ({ building: b.id, cold: Z.cuts(s.id, b) })));
    const post = Z.locate(d, reports);
    near(post.reduce((t, h) => t + h.p, 0), 1);
    assert.equal(post[0].id, s.id);
  }
});

test('one mistaken resident does not hide the break', () => {
  const reports = [1, 2, 3].flatMap(() => d.buildings.map(b => ({ building: b.id, cold: Z.cuts('A3', b) })));
  reports.push({ building: d.buildings.find(b => b.feed === 'A3').id, cold: false });
  assert.equal(Z.locate(d, reports)[0].id, 'A3');
});

test('if every home is warm, "no break" wins', () => {
  assert.equal(Z.locate(d, d.buildings.map(b => ({ building: b.id, cold: false })))[0].id, null);
});

test('cooling forecast: formula and its inverse agree', () => {
  const h = Z.hoursUntil(12, -30, 45);
  near(h, 45 * Math.log(50 / 42));
  near(Z.tempAt(h, -30, 45), 12);
  assert.equal(Z.hoursUntil(12, 15, 45), Infinity);
  assert.equal(Z.hoursUntil(12, -30, 45, 10), 0);
});

test('thermometer readings pull beta towards the truth', () => {
  const readings = [2, 4, 6, 8].map(hours => ({ hours, temp: Z.tempAt(hours, -25, 30) }));
  const b = Z.fitBeta(60, readings, -25);
  assert.ok(b > 30 && b < 38, String(b));
  near(Z.fitBeta(60, [], -25), 60);
});

test('hungarian matches brute force', () => {
  const r = Z.rng(7);
  const perms = a => a.length < 2 ? [a] : a.flatMap((x, i) => perms([...a.slice(0, i), ...a.slice(i + 1)]).map(p => [x, ...p]));
  for (let t = 0; t < 50; t++) {
    const c = Array.from({ length: 4 }, () => Array.from({ length: 5 }, () => Math.floor(r() * 100)));
    const best = Math.min(...perms([0, 1, 2, 3, 4]).map(p => c.reduce((s, row, i) => s + row[p[i]], 0)));
    assert.equal(Z.hungarian(c).reduce((s, j, i) => s + c[i][j], 0), best);
  }
});

test('matching respects capacity and stairs, and serves the most urgent first', () => {
  const needs = [
    { id: 'a', building: 1, size: 2, stepFree: true, hours: 9 },
    { id: 'b', building: 2, size: 1, stepFree: false, hours: 2 },
    { id: 'c', building: 3, size: 1, stepFree: false, hours: 20 }];
  const hosts = [{ id: 'h1', building: 20, capacity: 2, stepFree: true }, { id: 'h2', building: 21, capacity: 1, stepFree: false }];
  const m = Object.fromEntries(Z.matchHelp(needs, hosts, d.buildings).map(x => [x.need.id, x.host && x.host.id]));
  assert.deepEqual(m, { a: 'h1', b: 'h2', c: null });
});

test('chosen questions beat random ones', () => {
  const o = { runs: 400, k: 8, seed: 3 };
  assert.ok(Z.benchmark(d, { ...o, smart: true })[7] > Z.benchmark(d, { ...o, smart: false })[7] + 0.1);
});
