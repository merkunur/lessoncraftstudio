/**
 * fi-world-1-new.js: the factory of G1-041 to G1-047, the types that the Finnish year of 1. luokka needs in ympäristöoppi,
 * yhteiskunta and katsomusaineet and no type had (batch fi-world-1, Daily Teaching System, 2026-12-25). Printed in Finnish only
 * until another language adds its own page as a native entry.
 */
'use strict';
const K = require('./native/_fi-world-1-kit.js');
const { NEW } = require('./native/_fi-world-1-pages.js');
function makeFiWorld1Type(id) {
  const p = NEW[id];
  if (!p) throw new Error('fi-world-1-new: unknown type ' + id);
  return {
    id, slug: p.slug, gradeBand: 'G1', assetClass: 'icon-placement', exerciseType: p.type,
    themeAxis: { applicable: false },
    onlyLocales: ['fi'],
    ageRangeByLocale: { fi: '6-8' },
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
module.exports = { makeFiWorld1Type };
