/**
 * fr.lit-k.js: the French grande section pages of 34 existing types (batch fr-lit-k, Daily Teaching System, 2026-12-22;
 * programme de l'école maternelle 2025, développement et structuration du langage oral et écrit). Each page is written in
 * French for French children of five and six who do not read yet; no text is translated. Modes: _fr-lit-k-modes-a.js to -d.js,
 * words and texts: data/literacy/fr-lit-k.js and fr-lit-k-textes.js, check: qa/verify-fr-lit-k.js.
 */
'use strict';
const K = require('./_fr-lit-k-kit.js');
const MODES = { ...require('./_fr-lit-k-modes-a.js'), ...require('./_fr-lit-k-modes-b.js'), ...require('./_fr-lit-k-modes-c.js') };
const { NATIVE } = require('./_fr-lit-k-pages.js');
const entry = ({ mode, full, short }) => ({
  build: ({ difficulty }, ctx) => K.root(mode, MODES[mode], difficulty, ctx),
  verify: K.verify,
  levelSetWords: K.levelSetWords,
  chain: (spec) => ({ ageRangeByLocale: { ...(spec.ageRangeByLocale || {}), fr: '5-7' }, skillSentence: { ...(spec.skillSentence || {}), fr: { full, short } } }),
});
module.exports = Object.fromEntries(Object.entries(NATIVE).map(([id, p]) => [id, entry(p)]));
