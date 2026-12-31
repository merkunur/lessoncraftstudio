/**
 * it.mat-3.js: the Italian pages of worksheet types for classe terza, matematica (batch it-mat-3, Daily Teaching System, 2026-12-30).
 * Page code: _it-mat-3-*.js on the kit _it-mat-3-kit.js. GOAL: the age of the page and what the child learns. Gate: qa/verify-it-mat-3.js.
 */
'use strict';
const K = require('./_it-mat-3-kit.js');
const GOAL = require('./_it-mat-3-mete.js');
const PAGES = Object.assign({}, ...GOAL.MODS.map((m) => require('./_it-mat-3-' + m + '.js').PAGES));
// a workshop type with a new Italian title (review of 31 December 2026: the old one, «Quale posizione decide?», named no subject)
const TITLE = { 'G2-399': { title: 'Confrontare i numeri di tre cifre: quale posizione decide?', printTitle: 'Confrontare i\u00a0numeri\u00a0di\u00a0tre\u00a0cifre: quale\u00a0posizione\u00a0decide?' } };
// the five workshop types (G2-398, G2-399, G3-475, G3-471, G3-472) print in Italian already: they keep their title (G2-399 has a new one); the line under it is the one of the new page
const chain = (id, own) => (spec) => ({
  ...(own ? own(spec) : {}), ...(spec.themeAxis && spec.themeAxis.applicable ? { levelSetThemeless: true } : {}),
  ...(GOAL.LINES[id] ? { copyStrings: (s, a) => (a && String(a.locale).slice(0, 2) === 'it' ? { ...s, ...(TITLE[id] || {}), instruction: GOAL.LINES[id][(a.difficulty || 2) - 1] } : s) } : {}),
});
// the print pipeline calls build without the strings; the kit needs title and line, because a result must not stand there either (found in the ZIPs of G3-173)
const testa = (id, lv) => {
  const { resolveStrings, withLevelInstruction } = require('../../../i18n/strings.js'), s = withLevelInstruction(resolveStrings(id, 'it', { id }), id, lv, 'it');
  return { ...s, ...(TITLE[id] || {}), ...(GOAL.LINES[id] ? { instruction: GOAL.LINES[id][lv - 1] } : {}) };
};
const conTesta = (id, build) => (args, ctx) => build(args.strings ? args : { ...args, strings: testa(id, Number(args.difficulty) || 2) }, ctx);
module.exports = Object.fromEntries(Object.entries(GOAL.GOAL).filter(([id]) => PAGES[id]).map(([id, [age, goal, replaces]]) => { const e = K.entry(PAGES[id], age, goal); return [id, { ...e, build: conTesta(id, e.build), ...(replaces ? { replaces: true } : {}), chain: chain(id, e.chain) }]; }));
