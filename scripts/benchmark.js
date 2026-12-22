const Z = require('../js/engine.js');
const d = Z.makeDistrict(), runs = 5000, k = 16;
const smart = Z.benchmark(d, { runs, k, smart: true }), random = Z.benchmark(d, { runs, k, smart: false });
console.log(`${d.segments.length} segments, ${runs} simulated breaks, 10% wrong answers`);
console.log('answers  chosen by Zhylu  random homes');
smart.forEach((s, i) => console.log(String(i + 1).padStart(7), (s * 100).toFixed(1).padStart(15) + '%', (random[i] * 100).toFixed(1).padStart(12) + '%'));
