/**
 * fi-world-3y-new.js: the factory of G3-188 to G3-193, the types that the Finnish year of 3. luokka needs in
 * yhteiskunta and katsomus and no type had: rock paintings, independence, Mikael Agricola, what three religions share,
 * claim and reason, an agreement (batch fi-world-3y, Daily Teaching System, 2026-12-25). Printed in Finnish only until another language adds its own page.
 */
'use strict';
const K = require('./native/_fi-world-3y-kit.js');
const { NEW } = require('./native/_fi-world-3y-pages.js');
function makeFiWorld3yType(id) {
  const p = NEW[id];
  if (!p) throw new Error('fi-world-3y-new: unknown type ' + id);
  return {
    id, slug: p.slug, gradeBand: 'G3', assetClass: 'icon-placement', exerciseType: p.type,
    themeAxis: { applicable: false },
    onlyLocales: ['fi'],
    ageRangeByLocale: { fi: '8-10' },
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
module.exports = { makeFiWorld3yType };
