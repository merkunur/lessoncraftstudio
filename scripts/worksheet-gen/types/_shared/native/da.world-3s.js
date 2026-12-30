/**
 * da.world-3s.js: the Danish pages of historie, kristendomskundskab, samfund, sundhed, faerdsel and job in 3. klasse (batch da-world-3s, Daily
 * Teaching System, 2026-12-30): the native entries on types that exist. The new types come from da-world-3s-new.js.
 */
'use strict';
const K = require('./_da-world-3s-kit.js');
const { NATIVE } = require('./_da-world-3s-pages.js');
/** types of 2025 that carry no list of languages: they load for Danish and refuse to build it (no da bank) */
const NO_LIST = new Set(['G3-626', 'G3-607', 'G3-608']);
const entry = (p) => ({
  ...(p.replaces || NO_LIST.has(p.id) ? { replaces: true } : {}),
  build: ({ difficulty }, ctx) => K.buildPage(p, difficulty, ctx),
  verify: K.verify,
  levelSetWords: K.levelSetWords,
  chain: (spec) => ({ ageRangeByLocale: { ...(spec.ageRangeByLocale || {}), da: '8-10' }, skillSentence: { ...(spec.skillSentence || {}), da: { full: K.ty(p.full), short: K.ty(p.short) } } }),
});
module.exports = Object.fromEntries(Object.entries(NATIVE).map(([id, p]) => [id, entry(p)]));
