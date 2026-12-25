/**
 * _fi-world-2s-pages.js: the register of batch fi-world-2s (ymparistooppi of 2. luokka, 2026-12-25). NATIVE: types that exist and get
 * a Finnish page of their own. NEW: G2-045 the year of the moose, G2-046 the bog, G2-047 the fish of the lake. The pages themselves
 * (title, instructions, what the class does, facts, the three levels) are in the files named below, one for each unit or two.
 */
'use strict';
const K = require('./_fi-world-2s-kit.js');
const ALL = {};
const FILES = ['metsa', 'keho', 'turva', 'tunne', 'taivas', 'rakentaminen', 'ruoka', 'kevat', 'kesa'].filter((f) => require('fs').existsSync(__dirname + '/_fi-world-2s-' + f + '.js')).map((f) => require('./_fi-world-2s-' + f + '.js'));
for (const f of FILES) for (const p of f(K)) { if (ALL[p.id]) throw new Error('fi-world-2s: twice ' + p.id); ALL[p.id] = { ...p, full: p.but, short: p.but }; }
const NEW = Object.fromEntries(Object.entries(ALL).filter(([, p]) => p.slug).sort()), NATIVE = Object.fromEntries(Object.entries(ALL).filter(([, p]) => !p.slug).sort());
module.exports = { ALL, NATIVE, NEW };
