/**
 * fi.world-1.js: the Finnish pages of ympäristöoppi, yhteiskunta, katsomusaineet, tunne- ja turvataidot in 1. luokka (batch
 * fi-world-1, Daily Teaching System, 2026-12-25): the native entries on types that exist. The new types are G1-041 to G1-047
 * (fi-world-1-new.js).
 */
'use strict';
const K = require('./_fi-world-1-kit.js');
const { NATIVE } = require('./_fi-world-1-pages.js');
const entry = (p) => ({
  build: ({ difficulty }, ctx) => K.buildPage(p, difficulty, ctx),
  verify: K.verify,
  levelSetWords: K.levelSetWords,
  ...(p.replaces ? { replaces: true } : {}),
  chain: (spec) => ({ ageRangeByLocale: { ...(spec.ageRangeByLocale || {}), fi: '6-8' }, skillSentence: { ...(spec.skillSentence || {}), fi: { full: K.ty(p.full), short: K.ty(p.short) } } }),
});
module.exports = Object.fromEntries(Object.entries(NATIVE).map(([id, p]) => [id, entry(p)]));
