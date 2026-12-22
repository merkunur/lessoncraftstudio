/**
 * sv-world-3-new.js: the factory of G3-021 to G3-044, the 24 types that the Swedish årskurs 3 year needs in NO, SO and
 * idrott and no type had (batch sv-world-3, Daily Teaching System, 2026-12-22). Printed in Swedish only until another language
 * adds its own page as a native entry; that page takes the modes of native/_sv-world-3-modes-no.js and -so.js with its own bank (make()).
 */
'use strict';
const K = require('./native/_sv-world-3-kit.js');
const BANK = require('../../data/sach/sv-world-3.js');
const MODES = { ...require('./native/_sv-world-3-modes-no.js').make(BANK, K), ...require('./native/_sv-world-3-modes-so.js').make(BANK, K) };
const { NEW } = require('./native/_sv-world-3-pages.js');
function makeSvWorld3Type(id) {
  const p = NEW[id];
  if (!p) throw new Error('sv-world-3-new: unknown type ' + id);
  return {
    id, slug: p.slug, gradeBand: 'G3', assetClass: 'icon-placement', exerciseType: p.exerciseType,
    themeAxis: { applicable: false },
    onlyLocales: ['sv'],
    difficulty: { 1: {}, 2: {}, 3: {} },
    i18n: { en: { title: p.en[0], instruction: p.en[2] } },
    skillSentence: { sv: { full: p.full, short: p.short } },
    build({ difficulty, locale }, ctx) {
      if (String(locale || 'en').slice(0, 2) !== 'sv') throw new Error(`${id}: printed in Swedish only (no ${locale} page yet)`);
      return K.buildMode(p.mode, p.title, MODES[p.mode], difficulty, ctx);
    },
    levelSetWords: K.levelSetWords,
    verify: K.verify,
  };
}
module.exports = { makeSvWorld3Type };
