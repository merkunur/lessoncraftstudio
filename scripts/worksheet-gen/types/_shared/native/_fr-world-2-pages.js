/**
 * _fr-world-2-pages.js: the register of batch fr-world-2 (French CE1: sciences, histoire, géographie, EMC). NATIVE: types that
 * exist and get a French page of their own. NEW: G2-063 to G2-100, which no language had. The pages themselves (title,
 * instructions, what the class does, facts, the three levels) are in _fr-world-2-sci-*.js and _fr-world-2-soc-*.js.
 */
'use strict';
const K = require('./_fr-world-2-kit.js');
const fs = require('fs'), path = require('path');
const ALL = {};
for (const n of ['sci-a', 'sci-b', 'sci-c', 'soc-a', 'soc-b', 'soc-c', 'soc-d', 'soc-e']) { const file = path.join(__dirname, `_fr-world-2-${n}.js`); if (!fs.existsSync(file)) continue; for (const p of require(file)(K)) { if (ALL[p.id]) throw new Error('fr-world-2: twice ' + p.id); ALL[p.id] = { ...p, full: p.but, short: p.but }; } }
const NEW = Object.fromEntries(Object.entries(ALL).filter(([, p]) => p.slug).sort()), NATIVE = Object.fromEntries(Object.entries(ALL).filter(([, p]) => !p.slug).sort());
module.exports = { ALL, NATIVE, NEW };
