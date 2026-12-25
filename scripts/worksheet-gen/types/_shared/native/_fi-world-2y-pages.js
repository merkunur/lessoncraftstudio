/**
 * _fi-world-2y-pages.js: the register of batch fi-world-2y (the social side of 2. luokka, 2026-12-25). NATIVE: types that exist and get a Finnish
 * page of their own. NEW: G2-124 the good question, G2-125 promise and trust, G2-126 the feasts of life, G2-127 Finnish and Swedish. The pages
 * themselves (title, instructions, what the class does, facts, the three levels) are in the files named below, one for each unit.
 */
'use strict';
const K = require('./_fi-world-2y-kit.js');
const ALL = {};
const FILES = ['paatamme', 'vanha', 'juhlat', 'pohdimme', 'raha', 'maailma'].map((f) => require('./_fi-world-2y-' + f + '.js'));
for (const f of FILES) for (const p of f(K)) { if (ALL[p.id]) throw new Error('fi-world-2y: twice ' + p.id); ALL[p.id] = { ...p, full: p.but, short: p.but }; }
const NEW = Object.fromEntries(Object.entries(ALL).filter(([, p]) => p.slug).sort()), NATIVE = Object.fromEntries(Object.entries(ALL).filter(([, p]) => !p.slug).sort());
module.exports = { ALL, NATIVE, NEW };
