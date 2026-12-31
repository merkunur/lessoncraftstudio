/**
 * _it-italia-13-pages.js: the register of batch it-italia-13 (Italian classes 1 to 3: carte e paesaggi, storia, l’Italia, lo Stato, il
 * lavoro, il patrimonio). NATIVE: types that exist and get an Italian page of their own. NEW: G1-196, G2-284, G2-288, G2-301,
 * G2-418 to G2-424, G3-271 to G3-273, which no language had. The pages are in _it-italia-13-{unit}.js, one file for each unit.
 */
'use strict';
const fs = require('fs'), path = require('path');
const K = require('./_it-italia-13-kit.js');
const UNITA = 'italia1 carte2 tempo2 volta2 italia2 lavoro2 costituzione2 carte3 italia3 stato3 lavoro3 patrimonio3'.split(' ');
const ALL = {};
for (const x of UNITA) {
  const f = `./_it-italia-13-${x}.js`; if (!fs.existsSync(path.join(__dirname, f))) continue;
  for (const p of require(f)(K)) { if (ALL[p.id]) throw new Error('it-italia-13: twice ' + p.id); ALL[p.id] = { ...p, file: x, full: p.but, short: p.breve || p.but }; }
}
const NEW = Object.fromEntries(Object.entries(ALL).filter(([, p]) => p.nuovo).sort()), NATIVE = Object.fromEntries(Object.entries(ALL).filter(([, p]) => !p.nuovo).sort());
module.exports = { ALL, NATIVE, NEW, UNITA };
