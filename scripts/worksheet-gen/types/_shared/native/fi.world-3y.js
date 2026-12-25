/**
 * fi.world-3y.js: the Finnish pages of yhteiskunta and katsomus in 3. luokka (batch fi-world-3y, Daily Teaching System, 2026-12-25): the native
 * entries on types that exist. The new types are G3-188 to G3-193 (fi-world-3y-new.js).
 */
'use strict';
const K = require('./_fi-world-3y-kit.js');
const { NATIVE } = require('./_fi-world-3y-pages.js');
/** types of 2025 that carry no list of languages: they load for Finnish and refuse to build it (no fi bank) */
const NO_LIST = new Set(['G3-612', 'G3-626']);
const entry = (p) => ({
  ...(NO_LIST.has(p.id) ? { replaces: true } : {}),
  build: ({ difficulty }, ctx) => K.buildPage(p, difficulty, ctx),
  verify: K.verify,
  levelSetWords: K.levelSetWords,
  chain: (spec) => ({ ageRangeByLocale: { ...(spec.ageRangeByLocale || {}), fi: '8-10' }, skillSentence: { ...(spec.skillSentence || {}), fi: { full: K.ty(p.full), short: K.ty(p.short) } } }),
});
module.exports = Object.fromEntries(Object.entries(NATIVE).map(([id, p]) => [id, entry(p)]));
