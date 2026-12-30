/**
 * da-world-2n-new.js: the factory of the one type that the Danish 2. klasse needed for the country and no type had (batch da-world-2n,
 * Daily Teaching System, 2026-12-30): G2-199, the parts, towns and bridges of Denmark. Printed in Danish only.
 */
'use strict';
const K = require('./native/_da-world-2n-kit.js');
const { NEW } = require('./native/_da-world-2n-pages.js');
const EX = { 'G2-199': 'maps' };
function makeDaWorld2nType(id) {
  const q = NEW[id];
  if (!q) throw new Error('da-world-2n-new: unknown type ' + id);
  return {
    id, slug: q.slug, gradeBand: '2', assetClass: 'icon-placement', exerciseType: EX[id], themeAxis: { applicable: false }, onlyLocales: ['da'],
    difficulty: { 1: {}, 2: {}, 3: {} }, ageRangeByLocale: { da: '7-9' },
    i18n: { en: { title: q.en.title, instruction: q.en.instruction } },
    skillSentence: { da: { full: K.ty(q.full), short: K.ty(q.short) } },
    build(args, ctx) { if (String(args.locale || 'en').slice(0, 2) !== 'da') throw new Error(`${id}: printed in Danish only (no ${args.locale} page yet)`); return K.buildPage(q, args.difficulty, ctx); },
    levelSetWords: K.levelSetWords, verify: K.verify,
  };
}
module.exports = { makeDaWorld2nType };
