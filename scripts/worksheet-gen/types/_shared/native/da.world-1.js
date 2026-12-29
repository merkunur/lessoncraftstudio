/**
 * da.world-1.js: the Danish pages of natur/teknologi, kristendomskundskab, færdsel, sundhed and fællesskab in 1. klasse (batch
 * da-world-1, Daily Teaching System, 2026-12-29): the native entries on types that exist. The new types are G1-176 to G1-180
 * (da-world-1-new.js).
 */
'use strict';
const K = require('./_da-world-1-kit.js');
const { NATIVE } = require('./_da-world-1-pages.js');
const entry = (p) => ({
  build: ({ difficulty }, ctx) => K.buildPage(p, difficulty, ctx),
  verify: K.verify,
  levelSetWords: K.levelSetWords,
  ...(p.replaces ? { replaces: true } : {}),   // (the page of this batch takes the place of an older one in Danish)
  chain: (spec) => ({ ageRangeByLocale: { ...(spec.ageRangeByLocale || {}), da: '6-8' }, skillSentence: { ...(spec.skillSentence || {}), da: { full: K.ty(p.full), short: K.ty(p.short) } } }),
});
module.exports = Object.fromEntries(Object.entries(NATIVE).map(([id, p]) => [id, entry(p)]));
