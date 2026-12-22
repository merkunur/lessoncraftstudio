/**
 * sv-p-themes-new.js: the factory of K-141 to K-159, the nineteen types that the Swedish förskola theme year needs
 * and no type had (batch sv-p-pages, Daily Teaching System, 2026-12-22; children of 3 to 5). Printed in Swedish only until another language
 * adds its own page as a native entry; that page takes the modes of native/_sv-p-themes-modes-b.js with its own bank (make()).
 */
'use strict';
const K = require('./native/_sv-p-themes-kit.js');
const MODES = require('./native/_sv-p-themes-modes-b.js').make(require('../../data/sach/sv-p-themes.js'), K);
const { NEW } = require('./native/_sv-p-themes-pages.js');
function makeSvPThemesType(id) {
  const p = NEW[id];
  if (!p) throw new Error('sv-p-themes-new: unknown type ' + id);
  return {
    id, slug: p.slug, gradeBand: 'K', ageRangeByLocale: { sv: '3-5' }, assetClass: 'icon-placement', exerciseType: p.exerciseType,
    themeAxis: { applicable: false },
    onlyLocales: ['sv'],
    difficulty: { 1: {}, 2: {}, 3: {} },
    i18n: { en: { title: p.en[0], instruction: p.en[2] } },
    skillSentence: { sv: { full: p.full, short: p.short } },
    build({ difficulty, locale }, ctx) {
      if (String(locale || 'en').slice(0, 2) !== 'sv') throw new Error(`${id}: printed in Swedish only (no ${locale} page yet)`);
      return K.buildMode(p.mode, MODES[p.mode], difficulty, ctx);
    },
    levelSetWords: K.levelSetWords,
    verify: K.verify,
  };
}
module.exports = { makeSvPThemesType };
