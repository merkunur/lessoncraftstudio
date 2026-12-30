/**
 * it.mat-2.js: the Italian pages of worksheet types for classe seconda, first half of the year (batch it-mat-2, Daily Teaching System, 2026-12-30).
 * Page code: _it-mat-2-*.js on the kit _it-mat-2-kit.js. GOAL: the age of the page and what the child learns. Gate: qa/verify-it-mat-2.js.
 */
'use strict';
const K = require('./_it-mat-2-kit.js');
const GOAL = require('./_it-mat-2-mete.js');
const PAGES = Object.assign({}, ...GOAL.MODS.map((m) => require('./_it-mat-2-' + m + '.js').PAGES));
// two workshop types (G1-440, G2-489) print in Italian already: they keep their title; the line under the title is the one of the new page
const chain = (id, own) => (spec) => ({
  ...(own ? own(spec) : {}), ...(spec.themeAxis && spec.themeAxis.applicable ? { levelSetThemeless: true } : {}),
  ...(GOAL.LINES[id] ? { copyStrings: (s, a) => { const q = s; return a && String(a.locale).slice(0, 2) === 'it' ? { ...q, instruction: GOAL.LINES[id][(a.difficulty || 2) - 1] } : q; } } : {}),
});
// G2-511, G3-485, G3-486 and G3-487 are made of `{ ...G2-489 }`: when G2-489 is loaded first they would inherit this Italian page. The page is
// therefore given only to G2-489 itself; the faces get their own build back, and the two added fields are not copied by `...`.
const alone = (id, e) => ({ ...e,
  build: function (args, ctx, base) { return this && this.id && this.id !== id ? base(args, ctx) : e.build.call(this, args, ctx, base); },
  chain: (spec) => { const add = e.chain(spec), b = add.build || spec.build; delete add.build;
    for (const k of Object.keys(add)) Object.defineProperty(spec, k, { value: add[k], enumerable: false, configurable: true, writable: true });
    return { build: function (args, ctx, ...rest) { const r = b.call(this, args, ctx, ...rest); if (!this || !this.id || this.id === id || String((args || {}).locale).slice(0, 2) !== 'it') return r; const meta = { ...r.meta }; delete meta.native; return { ...r, bodyHtml: String(r.bodyHtml).replace(' data-native="it"', ''), meta }; } }; } });
module.exports = Object.fromEntries(Object.entries(GOAL.GOAL).filter(([id]) => PAGES[id]).map(([id, [age, goal, replaces]]) => { const e = K.entry(PAGES[id], age, goal); const n = { ...e, ...(replaces ? { replaces: true } : {}), chain: chain(id, e.chain) }; return [id, id === 'G2-489' ? alone(id, n) : n]; }));
