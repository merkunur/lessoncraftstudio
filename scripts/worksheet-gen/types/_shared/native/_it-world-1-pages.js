/**
 * _it-world-1-pages.js: the register of batch it-world-1 (Italian classe prima: scienze, tecnologia, storia, geografia, educazione civica).
 * NATIVE: types that exist and get an Italian page of their own. NEW: G1-189 to G1-195, which no language had. The pages themselves
 * (title, directions, what the class does, facts, the three levels) are in _it-world-1-{autunno … lavoro}.js, one file for each unit.
 */
'use strict';
const fs = require('fs'), path = require('path');
const K = require('./_it-world-1-kit.js');
const UNITA = 'autunno corpo materiali inverno luce animali primavera salute ambiente tempo famiglia feste paese racconti lavoro'.split(' ');
const ALL = {};
for (const x of UNITA) {
  const f = `./_it-world-1-${x}.js`; if (!fs.existsSync(path.join(__dirname, f))) continue;
  for (const p of require(f)(K)) { if (ALL[p.id]) throw new Error('it-world-1: twice ' + p.id); ALL[p.id] = { ...p, file: x, full: p.but, short: p.breve || p.but }; }
}
const NEW = Object.fromEntries(Object.entries(ALL).filter(([, p]) => p.nuovo).sort()), NATIVE = Object.fromEntries(Object.entries(ALL).filter(([, p]) => !p.nuovo).sort());
module.exports = { ALL, NATIVE, NEW, UNITA };
