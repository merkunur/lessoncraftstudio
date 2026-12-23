/**
 * _nl-world-1-pages.js: the register of batch nl-world-1 (Dutch groep 3: oriëntatie op jezelf en de wereld). NATIVE: types that
 * exist and get a Dutch page of their own. NEW: G1-930 to G1-935, which no language had. The pages themselves (title,
 * instructions, what the class does, facts, the three levels) are in _nl-world-1-sci-*.js and _nl-world-1-soc-*.js.
 */
'use strict';
const K = require('./_nl-world-1-kit.js');
const ALL = {};
for (const f of [require('./_nl-world-1-sci-a.js'), require('./_nl-world-1-sci-b.js'), require('./_nl-world-1-soc-a.js'), require('./_nl-world-1-soc-b.js'), require('./_nl-world-1-soc-c.js')]) for (const p of f(K)) { if (ALL[p.id]) throw new Error('nl-world-1: twice ' + p.id); ALL[p.id] = { ...p, full: p.but, short: p.but }; }
const NEW = Object.fromEntries(Object.entries(ALL).filter(([, p]) => p.slug).sort()), NATIVE = Object.fromEntries(Object.entries(ALL).filter(([, p]) => !p.slug).sort());
module.exports = { ALL, NATIVE, NEW };
