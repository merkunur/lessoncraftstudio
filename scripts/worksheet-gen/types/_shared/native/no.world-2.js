/**
 * no.world-2.js: the Norwegian pages of naturfag, samfunnsfag, KRLE, mat og helse and livsmestring in 2. trinn (batch no-world-2,
 * Daily Teaching System, 2026-12-22): the native entries on types that exist. The new types are G2-133 to G2-144 (no-world-2-new.js).
 */
'use strict';
const K = require('./_no-world-2-kit.js');
const { NATIVE } = require('./_no-world-2-pages.js');
const entry = (p) => ({
  build: ({ difficulty }, ctx) => K.buildPage(p, difficulty, ctx),
  verify: K.verify,
  levelSetWords: K.levelSetWords,
  ...(p.replaces ? { replaces: true } : {}),
  chain: (spec) => ({ ageRangeByLocale: { ...(spec.ageRangeByLocale || {}), no: '7-9' }, skillSentence: { ...(spec.skillSentence || {}), no: { full: K.ty(p.full), short: K.ty(p.short) } } }),
});
module.exports = Object.fromEntries(Object.entries(NATIVE).map(([id, p]) => [id, entry(p)]));
