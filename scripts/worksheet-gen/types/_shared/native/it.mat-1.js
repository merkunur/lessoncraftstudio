/**
 * it.mat-1.js: the Italian pages of 62 worksheet types (batch it-mat-1, Daily Teaching System, 2026-12-30): matematica for the scuola
 * dell'infanzia (3 to 5 years) and classe prima. Page code: _it-mat-1-*.js, kit _it-mat-1-kit.js and drawings _it-mat-1-disegni.js (both made by
 * the script of the batch, never edited by hand), money _it-mat-1-soldi.js. GOAL: the age of the page and what the child learns. Gate: qa/verify-it-mat-1.js.
 */
'use strict';
const K = require('./_it-mat-1-kit.js');
const GOAL = require('./_it-mat-1-mete.js');
const PAGES = Object.assign({}, ...GOAL.MODS.map((m) => require('./_it-mat-1-' + m + '.js').PAGES));
// two workshop types (G1-471, G1-482) carry picture themes in other languages; the Italian pages have none
const chain = (own) => (spec) => ({ ...(own ? own(spec) : {}), ...(spec.themeAxis && spec.themeAxis.applicable ? { levelSetThemeless: true } : {}) });
module.exports = Object.fromEntries(Object.entries(GOAL.GOAL).map(([id, [age, goal, replaces]]) => { const e = K.entry(PAGES[id], age, goal); return [id, { ...e, ...(replaces ? { replaces: true } : {}), chain: chain(e.chain) }]; }));
