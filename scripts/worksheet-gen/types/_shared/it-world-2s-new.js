/**
 * it-world-2s-new.js: the factory of the one type that the Italian year of science of the classe seconda needed and no type had (batch
 * it-world-2s, Daily Teaching System, 2026-12-31): G2-283 sand, clay and garden soil compared by eye, by hand and with water. Printed in
 * Italian only until another language adds its own page as a native entry.
 */
'use strict';
const K = require('./native/_it-world-2s-kit.js');
const { NEW } = require('./native/_it-world-2s-pages.js');
function makeItWorld2sType(id) {
  const q = NEW[id];
  if (!q) throw new Error('it-world-2s-new: unknown type ' + id);
  return {
    id, slug: q.nuovo.slug, gradeBand: '2', assetClass: 'icon-placement', exerciseType: q.nuovo.exerciseType, themeAxis: { applicable: false }, onlyLocales: ['it'],
    difficulty: { 1: {}, 2: {}, 3: {} }, ageRangeByLocale: { it: '7-9' },
    i18n: { en: { title: q.nuovo.en, instruction: q.nuovo.ins[0] } },
    skillSentence: { it: { full: K.ty(q.full), short: K.ty(q.short) } },
    build(args, ctx) { if (String(args.locale || 'en').slice(0, 2) !== 'it') throw new Error(`${id}: printed in Italian only (no ${args.locale} page yet)`); return K.buildPage(q, args.difficulty, ctx); },
    levelSetWords: K.levelSetWords, verify: K.verify,
  };
}
module.exports = { makeItWorld2sType };
