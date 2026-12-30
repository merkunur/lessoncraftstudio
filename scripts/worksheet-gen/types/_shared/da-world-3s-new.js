/**
 * da-world-3s-new.js: the factory of the seventeen types that the Danish year of 3. klasse needs in historie, kristendomskundskab, sundhed and job
 * and no type had (batch da-world-3s, Daily Teaching System, 2026-12-30): G3-046, 167, 194, 198, 199, 229, 242, 243 and, because the free
 * numbers of class 3 ended there, G2-015, 040 to 044 and 048 to 050 (class 3 as well). Printed in Danish only until another language adds its own page.
 */
'use strict';
const K = require('./native/_da-world-3s-kit.js');
const { NEW } = require('./native/_da-world-3s-pages.js');
function makeDaWorld3sType(id) {
  const p = NEW[id];
  if (!p) throw new Error('da-world-3s-new: unknown type ' + id);
  return {
    id, slug: p.slug, gradeBand: 'G3', assetClass: 'icon-placement', exerciseType: p.type,
    themeAxis: { applicable: false },
    onlyLocales: ['da'],
    ageRangeByLocale: { da: '8-10' },
    difficulty: { 1: {}, 2: {}, 3: {} },
    i18n: { en: { title: p.en[0], instruction: p.en[2] } },
    skillSentence: { da: { full: K.ty(p.full), short: K.ty(p.short) } },
    build({ difficulty, locale }, ctx) {
      if (String(locale || 'en').slice(0, 2) !== 'da') throw new Error(`${id}: printed in Danish only (no ${locale} page yet)`);
      return K.buildPage(p, difficulty, ctx);
    },
    levelSetWords: K.levelSetWords,
    verify: K.verify,
  };
}
module.exports = { makeDaWorld3sType };
