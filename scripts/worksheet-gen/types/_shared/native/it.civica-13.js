/**
 * it.civica-13.js: the Italian pages of 36 existing types about rules, safety, feelings, rights and living together for classes 1 to 3 of
 * the scuola primaria (batch it-civica-13, Daily Teaching System, 2026-12-31; Indicazioni Nazionali 2025 for class 1, 2012 for classes 2
 * and 3, Linee guida educazione civica 2024). Class 1 until January: the insegnante reads aloud, STAMPATO MAIUSCOLO.
 */
'use strict';
const K = require('./_it-civica-13-kit.js');
const { ALL } = require('./_it-civica-13-pages.js');
const AGE = { 1: '6-8', 2: '7-9', 3: '8-10' };
/** types without a list of languages of their own, which refuse Italian by themselves */
const OPEN = new Set(['G1-653', 'G1-654', 'G1-650', 'G1-651', 'G2-614', 'G2-619']);
const entry = (id, p) => ({
  build: ({ difficulty }, ctx) => K.buildPage(p, difficulty, ctx),
  verify: K.verify,
  levelSetWords: K.levelSetWords,
  ...(OPEN.has(id) ? { replaces: true } : {}),
  chain: (spec) => ({ ageRangeByLocale: { ...(spec.ageRangeByLocale || {}), it: AGE[p.cl] }, skillSentence: { ...(spec.skillSentence || {}), it: { full: K.ty(p.full), short: K.ty(p.short) } } }),
});
module.exports = Object.fromEntries(Object.entries(ALL).map(([id, p]) => [id, entry(id, p)]));
/** where a long title breaks: after a colon or a question mark, when both halves fit on a line of their own */
const due = (t) => { if (t.length < 26) return null; const L = [...t.matchAll(/[:?!] /g), ...t.matchAll(/, /g)].map((m) => [t.slice(0, m.index + 1), t.slice(m.index + 2)]).filter(([a, b]) => a.length > 7 && b.length > 5 && a.length < 29 && b.length < 29); return L[0] || null; };
/** title, level lines and skill sentence of each type, as strings.js of the batch reads them */
const TIT = Object.fromEntries(Object.entries(ALL).map(([id, p]) => [id, { t: p.title, l: p.ins, k: p.full, ...(p.stampa || due(p.title) ? { p: p.stampa || due(p.title) } : {}), age: AGE[p.cl] }]));
const strs = (s, key, lv) => { const q = TIT[key], nb = (x) => x.replace(/ /g, '\u00a0').replace(/(\p{L})-(\p{L})/gu, '$1\u2060-\u2060$2'); return { ...s, title: q.t, instruction: q.l[(lv || 1) - 1], printTitle: q.p ? q.p.map(nb).join(' ') : undefined }; };
Object.defineProperty(module.exports, '_', { enumerable: false, value: { ALL, TIT, strs } });
