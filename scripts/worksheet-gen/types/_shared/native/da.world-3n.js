/**
 * da.world-3n.js: the Danish pages of natur/teknologi in 3. klasse (batch da-world-3n, Daily Teaching System, 2026-12-30): the native
 * entries on types that exist in other languages.
 */
'use strict';
const K = require('./_da-world-3n-kit.js');
const { NATIVE } = require('./_da-world-3n-pages.js');
/** science types of 2025 that carry no list of languages: they load for Danish and refuse to build it (no da bank) */
const NO_LIST = new Set(['G3-598', 'G3-600', 'G3-604']);
const entry = (p) => ({
  ...(NO_LIST.has(p.id) ? { replaces: true } : {}),
  build: ({ difficulty }, ctx) => K.buildPage(p, difficulty, ctx),
  verify: K.verify,
  levelSetWords: K.levelSetWords,
  chain: (spec) => ({ ageRangeByLocale: { ...(spec.ageRangeByLocale || {}), da: '8-10' }, skillSentence: { ...(spec.skillSentence || {}), da: { full: K.ty(p.full), short: K.ty(p.short) } } }),
});
module.exports = Object.fromEntries(Object.entries(NATIVE).map(([id, p]) => [id, entry(p)]));
