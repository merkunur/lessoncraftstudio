/**
 * it.world-k.js: the Italian pages of 79 existing types about nature, time, people and places for the last year of the scuola
 * dell'infanzia (5 anni; batch it-world-k, Daily Teaching System, 2026-12-31; Indicazioni Nazionali 2025, campi «La conoscenza del mondo»
 * and «Il sé e l'altro»; Linee guida educazione civica 2024). Written in Italian for children who do not read yet: the insegnante reads
 * aloud, the child answers with a circle, a coloured ring, a thumb, a number, a line or a drawing. The four new types of the batch stand
 * in types/k (K-809, K-815, K-816, K-817). Pages: _it-world-k-*.js, words: _it-world-k-parole.js, check: qa/verify-it-world-k.js.
 */
'use strict';
const K = require('./_it-world-k-kit.js');
const { NATIVE, ALL } = require('./_it-world-k-pages.js');
/** types without a list of languages of their own, which printed no page in Italian and refuse it by themselves */
const OPEN = new Set(['K-687', 'K-690', 'K-691', 'K-694', 'K-697', 'K-702', 'K-703', 'K-705', 'K-706', 'K-707', 'K-708', 'K-709', 'K-710', 'K-711', 'K-714', 'K-721', 'K-723']);
module.exports = Object.fromEntries(Object.entries(NATIVE).map(([id, q]) => [id, { ...(OPEN.has(id) ? { replaces: true } : {}), ...K.entry(q) }]));
/** title, level lines and skill sentence of each type, as strings.js of the batch reads them */
const TIT = Object.fromEntries(Object.entries(ALL).map(([id, q]) => [id, { t: q.title, l: q.lv, k: q.full, ...(q.stampa ? { p: q.stampa } : {}), age: '5-7', ...(q.en ? { en: q.en } : {}) }]));
const strs = (s, key, lv) => { const q = TIT[key], nb = (x) => x.replace(/ /g, '\u00a0'); return { ...s, title: q.t, instruction: q.l[(lv || 1) - 1], printTitle: q.p ? q.p.map(nb).join(' ') : undefined }; };
Object.defineProperty(module.exports, '_', { enumerable: false, value: { ALL, TIT, strs } });
