/**
 * _no-world-2-pages.js: the register of batch no-world-2 (Norwegian 2. trinn: naturfag, samfunnsfag, KRLE, mat og helse,
 * livsmestring). NATIVE: types that exist and get a Norwegian page of their own. NEW: G2-133 to G2-144, which no language had.
 * The pages themselves (title, instructions, what the class does, facts, the three levels) are in _no-world-2-{nat,sam}-*.js
 * and _no-world-2-krle.js.
 */
'use strict';
const K = require('./_no-world-2-kit.js');
const ALL = {};
for (const f of [require('./_no-world-2-nat-a.js'), require('./_no-world-2-nat-b.js'), require('./_no-world-2-nat-c.js'), require('./_no-world-2-sam-a.js'), require('./_no-world-2-sam-b.js'), require('./_no-world-2-sam-c.js'), require('./_no-world-2-krle.js')]) for (const p of f(K)) { if (ALL[p.id]) throw new Error('no-world-2: twice ' + p.id); ALL[p.id] = { ...p, full: p.but, short: p.but }; }
const NEW = Object.fromEntries(Object.entries(ALL).filter(([, p]) => p.slug).sort()), NATIVE = Object.fromEntries(Object.entries(ALL).filter(([, p]) => !p.slug).sort());
module.exports = { ALL, NATIVE, NEW };
