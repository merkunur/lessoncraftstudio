/**
 * it.world-3.js: the Italian pages of 64 existing types about science and history for the classe terza of the scuola primaria (batch
 * it-world-3, Daily Teaching System, 2026-12-31; Indicazioni Nazionali 2012, still in force for class 3 this year, Linee guida educazione
 * civica 2024). The child reads a text of several sentences alone, puts things in relation and explains in full sentences. New types:
 * G3-255 to G3-259 and G3-270 (types/_shared/it-world-3-new.js).
 */
'use strict';
const K = require('./_it-world-3-kit.js');
const { NATIVE, ALL } = require('./_it-world-3-pages.js');
/** types without a list of languages of their own, which refuse Italian by themselves */
const OPEN = new Set(['G3-600', 'G3-604', 'G3-585', 'G3-583', 'G3-598', 'G3-607']);
const entry = (id, p) => ({
  build: ({ difficulty }, ctx) => K.buildPage(p, difficulty, ctx),
  verify: K.verify,
  levelSetWords: K.levelSetWords,
  ...(OPEN.has(id) ? { replaces: true } : {}),
  chain: (spec) => ({ ageRangeByLocale: { ...(spec.ageRangeByLocale || {}), it: '8-10' }, skillSentence: { ...(spec.skillSentence || {}), it: { full: K.ty(p.full), short: K.ty(p.short) } } }),
});
module.exports = Object.fromEntries(Object.entries(NATIVE).map(([id, p]) => [id, entry(id, p)]));
/** where a long title breaks: after a colon or a question mark, when both halves fit on a line of their own */
const due = (t) => { if (t.length < 26) return null; const L = [...t.matchAll(/[:?!] /g), ...t.matchAll(/, /g)].map((m) => [t.slice(0, m.index + 1), t.slice(m.index + 2)]).filter(([a, b]) => a.length > 7 && b.length > 5 && a.length < 29 && b.length < 29); return L[0] || null; };
/** title, level lines and skill sentence of each type, as strings.js of the batch reads them */
const TIT = Object.fromEntries(Object.entries(ALL).map(([id, p]) => [id, { t: p.title, l: p.ins, k: p.full, ...(p.stampa || due(p.title) ? { p: p.stampa || due(p.title) } : {}), age: '8-10', ...(p.nuovo ? { en: { title: p.nuovo.en, instruction: p.nuovo.ins[0], l: p.nuovo.ins } } : {}) }]));
const strs = (s, key, lv) => { const q = TIT[key], nb = (x) => x.replace(/ /g, '\u00a0'); return { ...s, title: q.t, instruction: q.l[(lv || 1) - 1], printTitle: q.p ? q.p.map(nb).join(' ') : undefined }; };
Object.defineProperty(module.exports, '_', { enumerable: false, value: { ALL, TIT, strs } });
