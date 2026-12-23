/**
 * nl.world-1.js: the Dutch groep 3 pages of oriëntatie op jezelf en de wereld (batch nl-world-1, Daily
 * Teaching System, 2026-12-22): the native entries on types that exist. The new types are G1-930 to G1-935 (nl-world-1-new.js).
 */
'use strict';
const K = require('./_nl-world-1-kit.js');
const { NATIVE } = require('./_nl-world-1-pages.js');
const entry = (p) => ({
  build: ({ difficulty }, ctx) => K.buildPage(p, difficulty, ctx),
  verify: K.verify,
  levelSetWords: K.levelSetWords,
  ...(p.replaces ? { replaces: true } : {}),
  chain: (spec) => ({ ageRangeByLocale: { ...(spec.ageRangeByLocale || {}), nl: '6-8' }, skillSentence: { ...(spec.skillSentence || {}), nl: { full: K.ty(p.full), short: K.ty(p.short) } } }),
});
module.exports = Object.fromEntries(Object.entries(NATIVE).map(([id, p]) => [id, entry(p)]));
