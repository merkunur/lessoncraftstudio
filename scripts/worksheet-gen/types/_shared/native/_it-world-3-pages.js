/**
 * _it-world-3-pages.js: the register of batch it-world-3 (Italian classe terza: scienze e storia). NATIVE: types that exist and get an Italian
 * page of their own. NEW: G3-255 to G3-259 and G3-270, which no language had. The pages themselves stand in _it-world-3-{materia … civilta}.js, one file a unit.
 */
'use strict';
const fs = require('fs'), path = require('path');
const K = require('./_it-world-3-kit.js');
const UNITA = 'materia acqua terra corpo forze energia piante animali cielo sicurezza fonti preistoria civilta'.split(' ');
const ALL = {};
for (const x of UNITA) {
  const f = `./_it-world-3-${x}.js`; if (!fs.existsSync(path.join(__dirname, f))) continue;
  for (const p of require(f)(K)) { if (ALL[p.id]) throw new Error('it-world-3: twice ' + p.id); ALL[p.id] = { ...p, file: x, full: p.but, short: p.breve || p.but }; }
}
const NEW = Object.fromEntries(Object.entries(ALL).filter(([, p]) => p.nuovo).sort()), NATIVE = Object.fromEntries(Object.entries(ALL).filter(([, p]) => !p.nuovo).sort());
module.exports = { ALL, NATIVE, NEW, UNITA };
