/**
 * fi-world-2y-new.js: the factory of G2-124 to G2-127, the types that the Finnish year of 2. luokka needs on the social side and no type
 * had: the good question, promise and trust, the feasts of life, Finnish and Swedish (batch fi-world-2y, Daily Teaching System, 2026-12-25). Printed in Finnish only until
 * another language adds its own page as a native entry.
 */
'use strict';
const K = require('./native/_fi-world-2y-kit.js');
const { NEW } = require('./native/_fi-world-2y-pages.js');
function makeFiWorld2yType(id) {
  const p = NEW[id];
  if (!p) throw new Error('fi-world-2y-new: unknown type ' + id);
  return {
    id, slug: p.slug, gradeBand: 'G2', assetClass: 'icon-placement', exerciseType: p.type,
    themeAxis: { applicable: false },
    onlyLocales: ['fi'],
    ageRangeByLocale: { fi: '7-9' },
    difficulty: { 1: {}, 2: {}, 3: {} },
    i18n: { en: { title: p.en[0], instruction: p.en[2] } },
    skillSentence: { fi: { full: K.ty(p.full), short: K.ty(p.short) } },
    build({ difficulty, locale }, ctx) {
      if (String(locale || 'en').slice(0, 2) !== 'fi') throw new Error(`${id}: printed in Finnish only (no ${locale} page yet)`);
      return K.buildPage(p, difficulty, ctx);
    },
    levelSetWords: K.levelSetWords,
    verify: K.verify,
  };
}
module.exports = { makeFiWorld2yType };
