/**
 * fr-world-1-new.js: the factory of G1-065 to G1-100, the types that the French CP year needs in « Questionner le monde » and in
 * « Histoire, géographie, EMC » and no type had (batch fr-world-1, Daily Teaching System, 2026-12-22). Printed in French only
 * until another language adds its own page as a native entry.
 */
'use strict';
const K = require('./native/_fr-world-1-kit.js');
const { NEW } = require('./native/_fr-world-1-pages.js');
function makeFrWorld1Type(id) {
  const p = NEW[id];
  if (!p) throw new Error('fr-world-1-new: unknown type ' + id);
  return {
    id, slug: p.slug, gradeBand: 'G1', assetClass: 'icon-placement', exerciseType: p.type,
    themeAxis: { applicable: false },
    onlyLocales: ['fr'],
    ageRangeByLocale: { fr: '6-8' },
    difficulty: { 1: {}, 2: {}, 3: {} },
    i18n: { en: { title: p.en[0], instruction: p.en[2] } },
    skillSentence: { fr: { full: K.ty(p.full), short: K.ty(p.short) } },
    build({ difficulty, locale }, ctx) {
      if (String(locale || 'en').slice(0, 2) !== 'fr') throw new Error(`${id}: printed in French only (no ${locale} page yet)`);
      return K.buildPage(p, difficulty, ctx);
    },
    levelSetWords: K.levelSetWords,
    verify: K.verify,
  };
}
module.exports = { makeFrWorld1Type };
