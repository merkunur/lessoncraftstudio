/**
 * no-world-2-new.js: the factory of G2-133 to G2-144, the types that the Norwegian year of 2. trinn needs in naturfag, samfunnsfag,
 * KRLE and mat og helse and no type had (batch no-world-2, Daily Teaching System, 2026-12-22). Printed in Norwegian only until
 * another language adds its own page as a native entry.
 */
'use strict';
const K = require('./native/_no-world-2-kit.js');
const { NEW } = require('./native/_no-world-2-pages.js');
function makeNoWorld2Type(id) {
  const p = NEW[id];
  if (!p) throw new Error('no-world-2-new: unknown type ' + id);
  return {
    id, slug: p.slug, gradeBand: 'G2', assetClass: 'icon-placement', exerciseType: p.type,
    themeAxis: { applicable: false },
    onlyLocales: ['no'],
    ageRangeByLocale: { no: '7-9' },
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
module.exports = { makeNoWorld2Type };
