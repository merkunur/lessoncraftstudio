/**
 * _it-world-2s-pages.js: the register of batch it-world-2s (Italian classe seconda: scienze). NATIVE: types that exist and get an Italian
 * page of their own. NEW: G2-283, which no language had. The pages themselves stand in _it-world-2s-{autunno … estate}.js, one file a unit.
 */
'use strict';
const fs = require('fs'), path = require('path');
const K = require('./_it-world-2s-kit.js');
const UNITA = 'autunno corpo acqua aria costruire energia piante animali estate'.split(' ');
const ALL = {};
for (const x of UNITA) {
  const f = `./_it-world-2s-${x}.js`; if (!fs.existsSync(path.join(__dirname, f))) continue;
  for (const p of require(f)(K)) { if (ALL[p.id]) throw new Error('it-world-2s: twice ' + p.id); ALL[p.id] = { ...p, file: x, full: p.but, short: p.breve || p.but }; }
}
const NEW = Object.fromEntries(Object.entries(ALL).filter(([, p]) => p.nuovo).sort()), NATIVE = Object.fromEntries(Object.entries(ALL).filter(([, p]) => !p.nuovo).sort());
module.exports = { ALL, NATIVE, NEW, UNITA };
