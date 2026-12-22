/**
 * fr-world-k-new.js: the factory of the 22 types that the French grande section year of « Explorer le monde » needs and no type
 * had (batch fr-world-k, Daily Teaching System, 2026-12-22). Printed in French only until another language adds its own page as
 * a native entry (types/_shared/native/<loc>.*.js) with its own words.
 */
'use strict';
const K = require('./native/_fr-world-k-kit.js');
const { NEW } = require('./native/_fr-world-k-pages.js');
function makeFrWorldKType(id) {
  const p = NEW[id];
  if (!p) throw new Error('fr-world-k-new: unknown type ' + id);
  return {
    id, slug: p.slug, gradeBand: 'K', assetClass: 'icon-placement', exerciseType: p.exerciseType,
    themeAxis: { applicable: false },
    onlyLocales: ['fr'],
    ageRangeByLocale: { fr: '5-7' },
    difficulty: { 1: {}, 2: {}, 3: {} },
    i18n: { en: { title: p.en[0], instruction: p.en[2] } },
    skillSentence: { fr: { full: p.full, short: p.short } },
    build({ difficulty, locale }, ctx) {
      if (String(locale || 'en').slice(0, 2) !== 'fr') throw new Error(`${id}: printed in French only (no ${locale} page yet)`);
      return K.root(p.mode, K.pageOf(p.mode, p.spec), difficulty, ctx);
    },
    levelSetWords: K.levelSetWords,
    verify: K.verify,
  };
}
module.exports = { makeFrWorldKType };
