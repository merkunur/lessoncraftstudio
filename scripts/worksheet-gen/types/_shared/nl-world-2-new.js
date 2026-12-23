/**
 * nl-world-2-new.js: the factory of G2-115 to G2-123, the types that the Dutch groep 4 year needs in oriëntatie op jezelf en de
 * wereld and no type had (batch nl-world-2, Daily Teaching System, 2026-12-22). Printed in Dutch only
 * until another language adds its own page as a native entry.
 */
'use strict';
const K = require('./native/_nl-world-2-kit.js');
const { NEW } = require('./native/_nl-world-2-pages.js');
function makeNlWorld2Type(id) {
  const p = NEW[id];
  if (!p) throw new Error('nl-world-2-new: unknown type ' + id);
  return {
    id, slug: p.slug, gradeBand: 'G2', assetClass: 'icon-placement', exerciseType: p.type,
    themeAxis: { applicable: false },
    onlyLocales: ['nl'],
    ageRangeByLocale: { nl: '7-9' },
    difficulty: { 1: {}, 2: {}, 3: {} },
    i18n: { en: { title: p.en[0], instruction: p.en[2] } },
    skillSentence: { nl: { full: K.ty(p.full), short: K.ty(p.short) } },
    build({ difficulty, locale }, ctx) {
      if (String(locale || 'en').slice(0, 2) !== 'nl') throw new Error(`${id}: printed in Dutch only (no ${locale} page yet)`);
      return K.buildPage(p, difficulty, ctx);
    },
    levelSetWords: K.levelSetWords,
    verify: K.verify,
  };
}
module.exports = { makeNlWorld2Type };
