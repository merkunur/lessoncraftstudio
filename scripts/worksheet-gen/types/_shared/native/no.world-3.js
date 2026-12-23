/**
 * no.world-3.js: the Norwegian pages of 3. trinn: naturfag, samfunnsfag, KRLE, mat og helse and livsmestring (batch no-world-3, Daily
 * Teaching System, 2026-12-23): the native entries on types that exist. The new types are G3-083 to G3-100 (no-world-3-new.js).
 */
'use strict';
const K = require('./_no-world-3-kit.js');
const { NATIVE } = require('./_no-world-3-pages.js');
const entry = (p) => ({
  build: ({ difficulty }, ctx) => K.buildPage(p, difficulty, ctx),
  verify: K.verify,
  levelSetWords: K.levelSetWords,
  ...(p.replaces ? { replaces: true } : {}),
  chain: (spec) => ({ ageRangeByLocale: { ...(spec.ageRangeByLocale || {}), no: '8-10' }, skillSentence: { ...(spec.skillSentence || {}), no: { full: K.ty(p.full), short: K.ty(p.short) } } }),
});
module.exports = Object.fromEntries(Object.entries(NATIVE).map(([id, p]) => [id, entry(p)]));
