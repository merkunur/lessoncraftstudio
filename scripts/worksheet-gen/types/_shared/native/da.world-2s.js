/**
 * da.world-2s.js: the Danish pages of samfund, færdsel, før og nu, kristendomskundskab, sundhed and job in 2. klasse (batch da-world-2s,
 * Daily Teaching System, 2026-12-30): the native entries on types that exist. The new types are G2-190 to G2-198 (da-world-2s-new.js).
 */
'use strict';
const K = require('./_da-world-2s-kit.js');
const { NATIVE } = require('./_da-world-2s-pages.js');
const entry = (p) => ({
  build: ({ difficulty }, ctx) => K.buildPage(p, difficulty, ctx),
  verify: K.verify,
  levelSetWords: K.levelSetWords,
  ...(p.replaces ? { replaces: true } : {}),   // (the page of this batch takes the place of an older one in Danish)
  chain: (spec) => ({ ageRangeByLocale: { ...(spec.ageRangeByLocale || {}), da: '7-9' }, skillSentence: { ...(spec.skillSentence || {}), da: { full: K.ty(p.full), short: K.ty(p.short) } } }),
});
module.exports = Object.fromEntries(Object.entries(NATIVE).map(([id, p]) => [id, entry(p)]));
