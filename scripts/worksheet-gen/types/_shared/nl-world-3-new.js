/**
 * nl-world-3-new.js: the factory of G3-065 to G3-081, the types that the Dutch groep 5 year needs in oriëntatie op jezelf en de
 * wereld and no type had (batch nl-world-3, Daily Teaching System, 2026-12-23). Printed in Dutch only
 * until another language adds its own page as a native entry.
 */
'use strict';
const K = require('./native/_nl-world-3-kit.js');
const { NEW } = require('./native/_nl-world-3-pages.js');
function makeNlWorld3Type(id) {
  const p = NEW[id];
  if (!p) throw new Error('nl-world-3-new: unknown type ' + id);
  return {
    id, slug: p.slug, gradeBand: 'G3', assetClass: 'icon-placement', exerciseType: p.type,
    themeAxis: { applicable: false },
    onlyLocales: ['nl'],
    ageRangeByLocale: { nl: '8-10' },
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
module.exports = { makeNlWorld3Type };
