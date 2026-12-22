/**
 * fr.world-3.js: the French CE2 pages of « Questionner le monde » and « Histoire, géographie, EMC » (batch fr-world-3, Daily
 * Teaching System, 2026-12-22): the native entries on types that exist. The new types are G3-118 to G3-150 (fr-world-3-new.js).
 */
'use strict';
const K = require('./_fr-world-3-kit.js');
const { NATIVE } = require('./_fr-world-3-pages.js');
/** printed in French already (general pages of other batches): the CE2 page takes their place */
const REPLACES = new Set(['G3-598', 'G3-604', 'G3-607', 'G3-608', 'G2-600']);
const entry = (p) => ({
  build: ({ difficulty }, ctx) => K.buildPage(p, difficulty, ctx),
  verify: K.verify,
  levelSetWords: K.levelSetWords,
  ...(REPLACES.has(p.id) ? { replaces: true } : {}),
  chain: (spec) => ({ ageRangeByLocale: { ...(spec.ageRangeByLocale || {}), fr: '8-10' }, skillSentence: { ...(spec.skillSentence || {}), fr: { full: K.ty(p.full), short: K.ty(p.short) } } }),
});
module.exports = Object.fromEntries(Object.entries(NATIVE).map(([id, p]) => [id, entry(p)]));
