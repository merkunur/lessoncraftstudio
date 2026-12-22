/**
 * nl.lit-k.js: the Dutch groep 2 pages of 53 existing types (batch nl-lit-k, Daily Teaching System, 2026-12-22; SLO
 * kerndoelen and inhoudskaarten jonge kind). Each page is written in Dutch for kleuters of five and six who do not read yet:
 * the adult reads aloud; no text is translated. Modes: _nl-lit-k-modes-a.js to -d.js, titles and instructions:
 * _nl-lit-k-pages.js, words and texts: data/literacy/nl-lit-k.js and nl-lit-k-teksten.js, check: qa/verify-nl-lit-k.js.
 */
'use strict';
const K = require('./_nl-lit-k-kit.js');
const { modes } = require('./_nl-lit-k-modes.js');
const { NATIVE } = require('./_nl-lit-k-pages.js');
const entry = ({ mode, full, short }) => ({
  build: ({ difficulty }, ctx) => K.root(mode, modes()[mode], difficulty, ctx),
  verify: K.verify,
  levelSetWords: K.levelSetWords,
  chain: (spec) => ({ ageRangeByLocale: { ...(spec.ageRangeByLocale || {}), nl: '5-7' }, skillSentence: { ...(spec.skillSentence || {}), nl: { full, short } } }),
});
module.exports = Object.fromEntries(Object.entries(NATIVE).map(([id, p]) => [id, entry(p)]));
