/**
 * it.world-1.js: the Italian pages of 68 existing types about nature, things and materials, time, family, feasts, the home town and old
 * stories for the classe prima of the scuola primaria (batch it-world-1, Daily Teaching System, 2026-12-31; Indicazioni Nazionali 2025
 * for class 1, Linee guida educazione civica 2024). Until January the insegnante reads aloud and the child's words stand in STAMPATO
 * MAIUSCOLO; from February short sentences in clear type. The seven new types are G1-189 to G1-195 (types/_shared/it-world-1-new.js).
 */
'use strict';
const K = require('./_it-world-1-kit.js');
const { NATIVE, ALL } = require('./_it-world-1-pages.js');
/** types without a list of languages of their own, which refuse Italian by themselves */
const OPEN = new Set(['G1-642', 'G1-637', 'G1-629', 'G1-630', 'G1-634', 'G1-626', 'G1-628', 'G1-638', 'G1-657', 'G1-661', 'G1-655', 'G1-667']);
const entry = (id, p) => ({
  build: ({ difficulty }, ctx) => K.buildPage(p, difficulty, ctx),
  verify: K.verify,
  levelSetWords: K.levelSetWords,
  ...(OPEN.has(id) ? { replaces: true } : {}),
  chain: (spec) => ({ ageRangeByLocale: { ...(spec.ageRangeByLocale || {}), it: '6-8' }, skillSentence: { ...(spec.skillSentence || {}), it: { full: K.ty(p.full), short: K.ty(p.short) } } }),
});
module.exports = Object.fromEntries(Object.entries(NATIVE).map(([id, p]) => [id, entry(id, p)]));
/** where a long title breaks: after a colon or a question mark, when both halves fit on a line of their own */
const due = (t) => { if (t.length < 26) return null; const L = [...t.matchAll(/[:?!] /g), ...t.matchAll(/, /g)].map((m) => [t.slice(0, m.index + 1), t.slice(m.index + 2)]).filter(([a, b]) => a.length > 7 && b.length > 5 && a.length < 29 && b.length < 29); return L[0] || null; };
/** title, level lines and skill sentence of each type, as strings.js of the batch reads them */
const TIT = Object.fromEntries(Object.entries(ALL).map(([id, p]) => [id, { t: p.title, l: p.ins, k: p.full, ...(p.stampa || due(p.title) ? { p: p.stampa || due(p.title) } : {}), age: '6-8', ...(p.nuovo ? { en: { title: p.nuovo.en, instruction: p.nuovo.ins[0], l: p.nuovo.ins } } : {}) }]));
const strs = (s, key, lv) => { const q = TIT[key], nb = (x) => x.replace(/ /g, '\u00a0'); return { ...s, title: q.t, instruction: q.l[(lv || 1) - 1], printTitle: q.p ? q.p.map(nb).join(' ') : undefined }; };
Object.defineProperty(module.exports, '_', { enumerable: false, value: { ALL, TIT, strs } });
