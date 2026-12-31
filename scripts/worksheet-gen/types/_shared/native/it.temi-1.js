/**
 * it.temi-1.js: the Italian theme pages of 37 existing types for the 3- and 4-year-olds of the scuola dell'infanzia, September to January
 * (batch it-temi-1, Daily Teaching System, 2026-12-31; Indicazioni Nazionali 2025, campi di esperienza; Linee guida educazione civica
 * 2024). Written in Italian; the child does not read and does not write: the insegnante reads one line, the child answers with a ring, a
 * line, coloured rings, cards to put in order or a drawing. Level 1 = 3 anni, level 2 = 4 anni, level 3 = a little more. The new type
 * K-797 (dal grappolo al succo) stands in types/k. Pages: _it-temi-1-*.js, check: qa/verify-it-temi-1.js.
 */
'use strict';
const Q = require('./_it-temi-1-kit.js');
const { NATIVE, ALL } = require('./_it-temi-1-pages.js');
/** types without a list of languages of their own, which printed no page in Italian and refuse it by themselves */
const OPEN = new Set(['K-688']);
module.exports = Object.fromEntries(Object.entries(NATIVE).map(([id, q]) => [id, q.eigen ? q.eigen(q) : { ...(OPEN.has(id) ? { replaces: true } : {}), ...Q.entry(q) }]));
/** title, level lines and skill sentence of each type, as strings.js of the batch reads them */
const TIT = Object.fromEntries(Object.entries(ALL).map(([id, q]) => [id, { t: q.title, l: q.lv, k: q.full, ...(q.stampa ? { p: q.stampa } : {}), age: '3-5', ...(q.en ? { en: q.en } : {}) }]));
const strs = (s, key, lv) => { const q = TIT[key], nb = (x) => x.replace(/ /g, '\u00a0'); return { ...s, title: q.t, instruction: q.l[(lv || 1) - 1], printTitle: q.p ? q.p.map(nb).join(' ') : undefined }; };
Object.defineProperty(module.exports, '_', { enumerable: false, value: { ALL, TIT, strs } });
