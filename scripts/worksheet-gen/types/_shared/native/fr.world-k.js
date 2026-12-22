/**
 * fr.world-k.js: the French grande section pages of 68 existing types (batch fr-world-k, Daily Teaching System, 2026-12-22;
 * programmes de l'école maternelle, « Explorer le monde du vivant, des objets et de la matière » and « Se repérer dans le temps
 * et dans l'espace »). Each page is written in French for children of five and six who do not read yet; no text is translated.
 * Pages: _fr-world-k-modes-a.js to -d.js, words: data/sach/fr-world-k.js, drawings: _fr-world-k-art*.js, check: qa/verify-fr-world-k.js.
 */
'use strict';
const K = require('./_fr-world-k-kit.js');
const { NATIVE } = require('./_fr-world-k-pages.js');
/** English types without a list of languages: they never had French strings, so no French page of theirs was ever printed */
const OPEN = new Set(['K-711', 'K-706', 'K-704', 'K-688', 'K-699', 'K-697', 'K-702', 'K-691', 'K-708', 'K-709', 'K-714', 'K-723', 'K-724', 'K-710', 'K-707']);
const entry = (id, { mode, full, short, spec }) => ({
  ...(OPEN.has(id) ? { replaces: true } : {}),
  build: ({ difficulty }, ctx) => K.root(mode, K.pageOf(mode, spec), difficulty, ctx),
  verify: K.verify,
  levelSetWords: K.levelSetWords,
  chain: (s) => ({ ageRangeByLocale: { ...(s.ageRangeByLocale || {}), fr: '5-7' }, skillSentence: { ...(s.skillSentence || {}), fr: { full, short } } }),
});
module.exports = Object.fromEntries(Object.entries(NATIVE).map(([id, p]) => [id, entry(id, p)]));
