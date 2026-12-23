/**
 * _nl-world-3-pages.js: the register of batch nl-world-3 (Dutch groep 5: oriëntatie op jezelf en de wereld). NATIVE: types that
 * exist and get a Dutch page of their own. NEW: G3-065 to G3-081, which no language had. The pages themselves (title,
 * instructions, what the class does, facts, the three levels) are in _nl-world-3-sci-*.js and _nl-world-3-soc-*.js.
 */
'use strict';
const K = require('./_nl-world-3-kit.js');
const ALL = {};
for (const f of ['sci-a', 'sci-b', 'sci-c', 'sci-d', 'sci-e', 'soc-a', 'soc-b', 'soc-c', 'soc-d', 'soc-e'].map((x) => require('./_nl-world-3-' + x + '.js'))) for (const p of f(K)) { if (ALL[p.id]) throw new Error('nl-world-3: twice ' + p.id); ALL[p.id] = { ...p, full: p.but, short: p.but }; }
const NEW = Object.fromEntries(Object.entries(ALL).filter(([, p]) => p.slug).sort()), NATIVE = Object.fromEntries(Object.entries(ALL).filter(([, p]) => !p.slug).sort());
module.exports = { ALL, NATIVE, NEW };
