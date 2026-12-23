/**
 * no-world-1-new.js: the factory of G1-971 to G1-984, the types that the Norwegian year of 1. trinn needs in naturfag, samfunnsfag,
 * KRLE and mat og helse and no type had (batch no-world-1, Daily Teaching System, 2026-12-22). Printed in Norwegian only until
 * another language adds its own page as a native entry.
 */
'use strict';
const K = require('./native/_no-world-1-kit.js');
const { NEW } = require('./native/_no-world-1-pages.js');
function makeNoWorld1Type(id) {
  const p = NEW[id];
  if (!p) throw new Error('no-world-1-new: unknown type ' + id);
  return {
    id, slug: p.slug, gradeBand: 'G1', assetClass: 'icon-placement', exerciseType: p.type,
    themeAxis: { applicable: false },
    onlyLocales: ['no'],
    ageRangeByLocale: { no: '6-8' },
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
module.exports = { makeNoWorld1Type };
