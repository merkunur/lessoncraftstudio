/**
 * _nl-world-2-pages.js: the register of batch nl-world-2 (Dutch groep 4: oriëntatie op jezelf en de wereld). NATIVE: types that
 * exist and get a Dutch page of their own. NEW: G2-115 to G2-123, which no language had. The pages themselves (title,
 * instructions, what the class does, facts, the three levels) are in _nl-world-2-sci-*.js and _nl-world-2-soc-*.js.
 */
'use strict';
const K = require('./_nl-world-2-kit.js');
const ALL = {};
for (const f of ['sci-a', 'sci-b', 'sci-c', 'sci-d', 'soc-a', 'soc-b', 'soc-c'].map((x) => require('./_nl-world-2-' + x + '.js'))) for (const p of f(K)) { if (ALL[p.id]) throw new Error('nl-world-2: twice ' + p.id); ALL[p.id] = { ...p, full: p.but, short: p.but }; }
const NEW = Object.fromEntries(Object.entries(ALL).filter(([, p]) => p.slug).sort()), NATIVE = Object.fromEntries(Object.entries(ALL).filter(([, p]) => !p.slug).sort());
module.exports = { ALL, NATIVE, NEW };
