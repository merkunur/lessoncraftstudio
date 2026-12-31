/**
 * _it-civica-13-pages.js: the register of batch it-civica-13 (Italian classes 1 to 3: rules, road safety, feelings, rights, living together,
 * emergency, life on the net). All 36 types exist in other languages and get an Italian page of their own. The pages themselves are in
 * _it-civica-13-{scuola … diritti3}.js, one file for each unit.
 */
'use strict';
const fs = require('fs'), path = require('path');
const K = require('./_it-civica-13-kit.js');
const UNITA = 'scuola strada insieme classe2 sicurezza2 diritti3'.split(' ');
const ALL = {};
for (const x of UNITA) {
  const f = `./_it-civica-13-${x}.js`; if (!fs.existsSync(path.join(__dirname, f))) continue;
  for (const p of require(f)(K)) { if (ALL[p.id]) throw new Error('it-civica-13: twice ' + p.id); ALL[p.id] = { ...p, file: x, full: p.but, short: p.breve || p.but }; }
}
module.exports = { ALL, UNITA };
