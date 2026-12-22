/** nl.lit-3.js: the Dutch pages of 91 groep 5 types that exist in other languages (Batch nl-lit-3, Daily Teaching System, 2026-12-22).
 *  Only the task and the drawing idea are shared; words, texts and rules are Dutch.
 *  Pages: _nl-lit-3-taal.js (spelling, language), _nl-lit-3-lezen.js (reading, writing), _nl-lit-3-praten.js (speaking, listening). */
'use strict';
const K = require('../nl-lit-3-kit.js');
const SKILL = require('./_nl-lit-3-skill.js');
const PAGES = { ...require('./_nl-lit-3-taal.js').PAGES, ...require('./_nl-lit-3-lezen.js').PAGES, ...require('./_nl-lit-3-praten.js').PAGES };
// four types print one drawing in every language already; the Dutch page is a new one
const REPLACES = new Set(['G3-502', 'G3-530', 'G3-536', 'G3-574']);
module.exports = Object.fromEntries(Object.keys(PAGES).map((id) => [id, {
  ...(REPLACES.has(id) ? { replaces: true } : {}),
  build: (args, ctx) => K.page(PAGES[id], null, { ...args, unit: null }, ctx),
  verify: K.verify,
  levelSetWords: K.levelSetWords,
  chain: (spec) => ({ ageRangeByLocale: { ...(spec.ageRangeByLocale || {}), nl: '8-10' }, skillSentence: { ...(spec.skillSentence || {}), nl: { full: SKILL[id][0], short: SKILL[id][1] } } }),
}]));
