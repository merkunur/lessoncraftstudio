/**
 * it.parlare.js: the Italian pages of six types for the last year of the scuola dell'infanzia (5 anni, unit «Parlo, ascolto, dico la
 * mia», batch it-parlare, Daily Teaching System, 2027-01-02; Indicazioni nazionali 2025, campo «I discorsi e le parole»). Pages:
 * _it-parlare-pagine.js, texts: data/literacy/it-parlare.js, kit: _it-lit-k-*.js, check: qa/verify-it-parlare.js.
 */
'use strict';
const K = require('./_it-lit-k-kit.js');
const { pagina } = require('./_it-lit-k-parti.js');
const ALL = Object.fromEntries(Object.entries(require('./_it-parlare-pagine.js')).map(([id, q]) => [id, { id, ...q }]));
/** title, level lines and skill sentence of each type, as strings.js of the batch reads them */
const TIT = Object.fromEntries(Object.entries(ALL).map(([id, q]) => [id, { t: q.title, l: q.l.map((x) => x.i), k: q.full, ...(q.stampa ? { p: q.stampa } : {}), age: '5-7' }]));
const strs = (s, key, lv) => ({ ...s, title: TIT[key].t, instruction: TIT[key].l[(lv || 1) - 1] });
const build = (id, lv, ctx) => K.root(ALL[id].mode, (l, rng, c) => pagina(ALL[id], l, rng, c), lv, ctx);
module.exports = Object.fromEntries(Object.keys(ALL).map((id) => [id, {
  build: ({ difficulty }, ctx) => build(id, difficulty, ctx), verify: K.verify, levelSetWords: K.levelSetWords,
  chain: (spec) => ({ ageRangeByLocale: { ...(spec.ageRangeByLocale || {}), it: '5-7' }, skillSentence: { ...(spec.skillSentence || {}), it: { full: ALL[id].full, short: ALL[id].short } } }),
}]));
Object.defineProperty(module.exports, '_', { enumerable: false, value: { ALL, TIT, strs } });
