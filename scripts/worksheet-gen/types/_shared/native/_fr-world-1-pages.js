/**
 * _fr-world-1-pages.js: the register of batch fr-world-1 (French CP: sciences, histoire, géographie, EMC). NATIVE: types that
 * exist and get a French page of their own. NEW: G1-065 to G1-100, which no language had. The pages themselves (title,
 * instructions, what the class does, facts, the three levels) are in _fr-world-1-sci-*.js and _fr-world-1-soc-*.js.
 */
'use strict';
const K = require('./_fr-world-1-kit.js');
require('./_fr-world-1-art6.js');   // the redrawn pictures (fix round), before the pages look them up
const ALL = {};
for (const f of [require('./_fr-world-1-sci-a.js'), require('./_fr-world-1-sci-b.js'), require('./_fr-world-1-soc-a.js'), require('./_fr-world-1-soc-b.js')]) for (const p of f(K)) { if (ALL[p.id]) throw new Error('fr-world-1: twice ' + p.id); ALL[p.id] = { ...p, full: p.but, short: p.but }; }
const NEW = Object.fromEntries(Object.entries(ALL).filter(([, p]) => p.slug).sort()), NATIVE = Object.fromEntries(Object.entries(ALL).filter(([, p]) => !p.slug).sort());
module.exports = { ALL, NATIVE, NEW };
