/**
 * no-last5-new.js: the factory of G2-149, G3-168 and G3-169 (batch no-last5, Daily Teaching System, 2026-12-23), the Norwegian research
 * sheets on the peoples of Norway, on why the Sami are an indigenous people, and on meal customs. Printed in Norwegian only. Not for the makers.
 */
'use strict';
const { ALL, K } = require('./native/_no-last5-pages.js');
function makeNoLast5Type(id) {
  const p = ALL[id];
  if (!p) throw new Error('no-last5-new: unknown type ' + id);
  return {
    id, slug: p.slug, gradeBand: p.band, assetClass: 'icon-placement', exerciseType: p.type,
    themeAxis: { applicable: false },
    onlyLocales: ['no'],
    ageRangeByLocale: { no: p.age },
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
module.exports = { makeNoLast5Type };
