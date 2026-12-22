/**
 * fr-world-2-new.js: the factory of G2-063 to G2-100, the types that the French CE1 year needs in « Questionner le monde » and in
 * « Histoire, géographie, EMC » and no type had (batch fr-world-2, Daily Teaching System, 2026-12-22). Printed in French only
 * until another language adds its own page as a native entry. A page with p.units is one page per unit (the five periods).
 */
'use strict';
const K = require('./native/_fr-world-2-kit.js');
const { NEW } = require('./native/_fr-world-2-pages.js');
function makeFrWorld2Type(id) {
  const p = NEW[id];
  if (!p) throw new Error('fr-world-2-new: unknown type ' + id);
  const U = p.units, ids = U ? Object.keys(U) : null;
  return {
    id, slug: p.slug, gradeBand: 'G2', assetClass: 'icon-placement', exerciseType: p.type,
    themeAxis: { applicable: false },
    onlyLocales: ['fr'],
    ageRangeByLocale: { fr: '7-9' },
    difficulty: { 1: {}, 2: {}, 3: {} },
    i18n: { en: { title: p.en[0], instruction: p.en[2] } },
    skillSentence: { fr: { full: K.ty(p.full), short: K.ty(p.short) } },
    ...(U ? { unitAxis: { applicable: true, units: () => ids, exemplar: () => ids[0], word: (u) => K.ty(U[u].name), tokens: (u) => ({ U: K.ty(U[u].name), L: K.ty(U[u].low), UNIT: K.ty(U[u].name) }) } } : {}),
    build({ difficulty, locale, unit }, ctx) {
      if (String(locale || 'en').slice(0, 2) !== 'fr') throw new Error(`${id}: printed in French only (no ${locale} page yet)`);
      return K.buildPage(p, difficulty, ctx, unit);
    },
    levelSetWords: K.levelSetWords,
    verify: K.verify,
  };
}
module.exports = { makeFrWorld2Type };
