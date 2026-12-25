/**
 * fi.world-3s.js: the Finnish pages of ympäristöoppi in 3. luokka (batch fi-world-3s, Daily Teaching System, 2026-12-25): the native
 * entries on types that exist. The new types are G3-048, 049, 050, 082, 164, 165 and 166 (fi-world-3s-new.js).
 */
'use strict';
const K = require('./_fi-world-3s-kit.js');
const { NATIVE } = require('./_fi-world-3s-pages.js');
/** science types of 2025 that carry no list of languages: they load for Finnish and refuse to build it (no fi bank) */
const NO_LIST = new Set(['G3-583', 'G3-585', 'G3-598', 'G3-604', 'G3-607', 'G3-609']);
const entry = (p) => ({
  ...(NO_LIST.has(p.id) ? { replaces: true } : {}),
  build: ({ difficulty }, ctx) => K.buildPage(p, difficulty, ctx),
  verify: K.verify,
  levelSetWords: K.levelSetWords,
  chain: (spec) => ({ ageRangeByLocale: { ...(spec.ageRangeByLocale || {}), fi: '8-10' }, skillSentence: { ...(spec.skillSentence || {}), fi: { full: K.ty(p.full), short: K.ty(p.short) } } }),
});
module.exports = Object.fromEntries(Object.entries(NATIVE).map(([id, p]) => [id, entry(p)]));
