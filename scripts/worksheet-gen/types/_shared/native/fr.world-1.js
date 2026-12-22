/**
 * fr.world-1.js: the French CP pages of « Questionner le monde » and « Histoire, géographie, EMC » (batch fr-world-1, Daily
 * Teaching System, 2026-12-22): the native entries on types that exist. The new types are G1-065 to G1-100 (fr-world-1-new.js).
 */
'use strict';
const K = require('./_fr-world-1-kit.js');
const { NATIVE } = require('./_fr-world-1-pages.js');
const entry = (p) => ({
  build: ({ difficulty }, ctx) => K.buildPage(p, difficulty, ctx),
  verify: K.verify,
  levelSetWords: K.levelSetWords,
  ...(p.replaces ? { replaces: true } : {}),
  chain: (spec) => ({ ageRangeByLocale: { ...(spec.ageRangeByLocale || {}), fr: '6-8' }, skillSentence: { ...(spec.skillSentence || {}), fr: { full: K.ty(p.full), short: K.ty(p.short) } } }),
});
module.exports = Object.fromEntries(Object.entries(NATIVE).map(([id, p]) => [id, entry(p)]));
