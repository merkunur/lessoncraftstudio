/**
 * _da-world-3n-pages.js: the register of batch da-world-3n (Danish 3. klasse, natur/teknologi): 53 types that exist and get a Danish page
 * of their own. The pages themselves (title, instructions, what the class does, facts, the three levels) are in _da-world-3n-a.js to
 * _da-world-3n-j.js, one file for a unit.
 */
'use strict';
const K = require('./_da-world-3n-kit.js'), fs = require('fs'), path = require('path');
const ALL = {};
for (const x of 'abcdefghij') { const f = './_da-world-3n-' + x + '.js'; if (!fs.existsSync(path.join(__dirname, f))) continue; for (const p of require(f)(K)) { if (ALL[p.id]) throw new Error('da-world-3n: twice ' + p.id); ALL[p.id] = { ...p, file: x, full: p.but, short: p.but }; } }
const NATIVE = Object.fromEntries(Object.entries(ALL).sort());
module.exports = { ALL, NATIVE, NEW: {} };
