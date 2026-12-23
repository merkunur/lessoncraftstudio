/**
 * no-world-3-new.js: the factory of G3-083 to G3-100, the types that the Norwegian year of 3. trinn needs in naturfag, samfunnsfag,
 * KRLE, mat og helse and livsmestring, and no type had (batch no-world-3, Daily Teaching System, 2026-12-23). Printed in Norwegian only
 * until another language adds its own page as a native entry.
 */
'use strict';
const K = require('./native/_no-world-3-kit.js');
const { NEW } = require('./native/_no-world-3-pages.js');
function makeNoWorld3Type(id) {
  const p = NEW[id];
  if (!p) throw new Error('no-world-3-new: unknown type ' + id);
  return {
    id, slug: p.slug, gradeBand: 'G3', assetClass: 'icon-placement', exerciseType: p.type,
    themeAxis: { applicable: false },
    onlyLocales: ['no'],
    ageRangeByLocale: { no: '8-10' },
    difficulty: { 1: {}, 2: {}, 3: {} },
    i18n: { en: { title: p.en[0], instruction: p.en[2] } },
    skillSentence: { no: { full: K.ty(p.full), short: K.ty(p.short) } },
    build({ difficulty, locale }, ctx) {
      if (String(locale || 'en').slice(0, 2) !== 'no') throw new Error(`${id}: printed in Norwegian only (no ${locale} page yet)`);
      return K.buildPage(p, difficulty, ctx);
    },
    levelSetWords: K.levelSetWords,
    verify: K.verify,
  };
}
module.exports = { makeNoWorld3Type };
