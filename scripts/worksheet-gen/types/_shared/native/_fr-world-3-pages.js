/**
 * _fr-world-3-pages.js: the register of batch fr-world-3 (French CE2: sciences, histoire, géographie, EMC). NATIVE: types that
 * exist and get a French page of their own. NEW: G3-118 to G3-150, which no language had. The pages themselves (title,
 * instructions, what the class does, facts, the three levels) are in _fr-world-3-sci-*.js and _fr-world-3-soc-*.js.
 */
'use strict';
const K = require('./_fr-world-3-kit.js');
const fs = require('fs'), path = require('path');
const ALL = {};
for (const n of ['sci-a', 'sci-b', 'sci-c', 'sci-d', 'sci-e', 'soc-a', 'soc-b', 'soc-c', 'soc-d', 'soc-e', 'soc-f']) { const file = path.join(__dirname, `_fr-world-3-${n}.js`); if (!fs.existsSync(file)) continue; for (const p of require(file)(K)) { if (ALL[p.id]) throw new Error('fr-world-3: twice ' + p.id); ALL[p.id] = { ...p, full: p.but, short: p.but }; } }
const NEW = Object.fromEntries(Object.entries(ALL).filter(([, p]) => p.slug).sort()), NATIVE = Object.fromEntries(Object.entries(ALL).filter(([, p]) => !p.slug).sort());
module.exports = { ALL, NATIVE, NEW };
