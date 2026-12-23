/**
 * _no-world-1-pages.js: the register of batch no-world-1 (Norwegian 1. trinn: naturfag, samfunnsfag, KRLE, mat og helse,
 * livsmestring). NATIVE: types that exist and get a Norwegian page of their own. NEW: G1-971 to G1-984, which no language had.
 * The pages themselves (title, instructions, what the class does, facts, the three levels) are in _no-world-1-{nat,sam}-*.js
 * and _no-world-1-krle.js.
 */
'use strict';
const K = require('./_no-world-1-kit.js');
const ALL = {};
for (const f of [require('./_no-world-1-nat-a.js'), require('./_no-world-1-nat-b.js'), require('./_no-world-1-sam-a.js'), require('./_no-world-1-sam-b.js'), require('./_no-world-1-krle.js')]) for (const p of f(K)) { if (ALL[p.id]) throw new Error('no-world-1: twice ' + p.id); ALL[p.id] = { ...p, full: p.but, short: p.but }; }
const NEW = Object.fromEntries(Object.entries(ALL).filter(([, p]) => p.slug).sort()), NATIVE = Object.fromEntries(Object.entries(ALL).filter(([, p]) => !p.slug).sort());
module.exports = { ALL, NATIVE, NEW };
