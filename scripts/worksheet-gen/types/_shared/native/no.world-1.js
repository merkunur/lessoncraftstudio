/**
 * no.world-1.js: the Norwegian pages of naturfag, samfunnsfag, KRLE, mat og helse and livsmestring in 1. trinn (batch no-world-1,
 * Daily Teaching System, 2026-12-22): the native entries on types that exist. The new types are G1-971 to G1-984 (no-world-1-new.js).
 */
'use strict';
const K = require('./_no-world-1-kit.js');
const { NATIVE } = require('./_no-world-1-pages.js');
const entry = (p) => ({
  build: ({ difficulty }, ctx) => K.buildPage(p, difficulty, ctx),
  verify: K.verify,
  levelSetWords: K.levelSetWords,
  ...(p.replaces ? { replaces: true } : {}),
  chain: (spec) => ({ ageRangeByLocale: { ...(spec.ageRangeByLocale || {}), no: '6-8' }, skillSentence: { ...(spec.skillSentence || {}), no: { full: K.ty(p.full), short: K.ty(p.short) } } }),
});
module.exports = Object.fromEntries(Object.entries(NATIVE).map(([id, p]) => [id, entry(p)]));
