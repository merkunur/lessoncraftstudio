/**
 * _fi-world-1-pages.js: the register of batch fi-world-1 (Finnish 1. luokka: ympäristöoppi, yhteiskunta, katsomusaineet, tunne- ja
 * turvataidot). NATIVE: types that exist and get a Finnish page of their own. NEW: G1-041 to G1-047, which no language had. The
 * pages themselves (title, instructions, what the class does, facts, the three levels) are in _fi-world-1-{a..k}.js.
 */
'use strict';
const fs = require('fs'), path = require('path');
const K = require('./_fi-world-1-kit.js');
const ALL = {};
for (const x of 'abcdefghijk') {
  const f = `./_fi-world-1-${x}.js`; if (!fs.existsSync(path.join(__dirname, f))) continue;
  for (const p of require(f)(K)) { if (ALL[p.id]) throw new Error('fi-world-1: twice ' + p.id); ALL[p.id] = { ...p, file: x, full: p.but, short: p.but }; }
}
const NEW = Object.fromEntries(Object.entries(ALL).filter(([, p]) => p.slug).sort()), NATIVE = Object.fromEntries(Object.entries(ALL).filter(([, p]) => !p.slug).sort());
module.exports = { ALL, NATIVE, NEW };
