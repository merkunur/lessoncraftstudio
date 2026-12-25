/**
 * fi.world-2s.js: the Finnish pages of ympäristöoppi in 2. luokka (batch fi-world-2s, Daily Teaching System, 2026-12-25): the native
 * entries on types that exist. The new types are G2-045 to G2-047 (fi-world-2s-new.js).
 */
'use strict';
const K = require('./_fi-world-2s-kit.js');
const { NATIVE } = require('./_fi-world-2s-pages.js');
const entry = (p) => ({
  build: ({ difficulty }, ctx) => K.buildPage(p, difficulty, ctx),
  verify: K.verify,
  levelSetWords: K.levelSetWords,
  ...(p.replaces ? { replaces: true } : {}),
  chain: (spec) => ({ ageRangeByLocale: { ...(spec.ageRangeByLocale || {}), fi: '7-9' }, skillSentence: { ...(spec.skillSentence || {}), fi: { full: K.ty(p.full), short: K.ty(p.short) } } }),
});
module.exports = Object.fromEntries(Object.entries(NATIVE).map(([id, p]) => [id, entry(p)]));
