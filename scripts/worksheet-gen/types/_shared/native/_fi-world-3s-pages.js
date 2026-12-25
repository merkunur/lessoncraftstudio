/**
 * _fi-world-3s-pages.js: the register of batch fi-world-3s (Finnish 3. luokka, ympäristöoppi). NATIVE: types that exist and get a
 * Finnish page of their own. NEW: G3-048, 049, 050, 082, 164, 165 and 166, which no language had. The pages themselves (title,
 * instructions, what the class does, facts, the three levels) are in _fi-world-3s-a.js to _fi-world-3s-n.js, a file for a unit.
 */
'use strict';
const K = require('./_fi-world-3s-kit.js'), fs = require('fs'), path = require('path');
const ALL = {};
for (const f of 'abcdefghijklmn'.split('').map((x) => '_fi-world-3s-' + x + '.js').filter((f) => fs.existsSync(path.join(__dirname, f)))) for (const p of require('./' + f)(K)) { if (ALL[p.id]) throw new Error('fi-world-3s: twice ' + p.id); ALL[p.id] = { ...p, full: p.but, short: p.but }; }
const NEW = Object.fromEntries(Object.entries(ALL).filter(([, p]) => p.slug).sort()), NATIVE = Object.fromEntries(Object.entries(ALL).filter(([, p]) => !p.slug).sort());
module.exports = { ALL, NATIVE, NEW };
