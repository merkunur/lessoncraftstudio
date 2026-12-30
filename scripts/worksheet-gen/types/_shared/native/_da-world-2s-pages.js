/**
 * _da-world-2s-pages.js: the register of batch da-world-2s (Danish 2. klasse: historie, kristendomskundskab, samfund, faerdsel, sundhed and
 * job). NATIVE: types that exist and get a Danish page of their own. NEW: G2-190 to G2-198, which no language had. The pages themselves
 * (title, instructions, what the class does, facts, the three levels) are in _da-world-2s-{a..j}.js.
 */
'use strict';
const fs = require('fs'), path = require('path');
const K = require('./_da-world-2s-kit.js');
const ALL = {};
for (const x of 'abcdefghij') {
  const f = `./_da-world-2s-${x}.js`; if (!fs.existsSync(path.join(__dirname, f))) continue;
  for (const p of require(f)(K)) { if (ALL[p.id]) throw new Error('da-world-2s: twice ' + p.id); ALL[p.id] = { ...p, file: x, full: p.but, short: p.but }; }
}
const NEW = Object.fromEntries(Object.entries(ALL).filter(([, p]) => p.slug).sort()), NATIVE = Object.fromEntries(Object.entries(ALL).filter(([, p]) => !p.slug).sort());
module.exports = { ALL, NATIVE, NEW };
