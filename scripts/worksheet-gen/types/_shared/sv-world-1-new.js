/**
 * sv-world-1-new.js: the factory of G1-011 to G1-029, the nineteen types that the Swedish årskurs 1 year needs in NO, SO and
 * idrott and no type had (batch sv-world-1, Daily Teaching System, 2026-12-22). Printed in Swedish only until another language
 * adds its own page as a native entry; that page takes the modes of native/_sv-world-1-modes-no.js and -so.js with its own bank (make()).
 */
'use strict';
const K = require('./native/_sv-world-1-kit.js');
const BANK = require('../../data/sach/sv-world-1.js');
const MODES = { ...require('./native/_sv-world-1-modes-no.js').make(BANK, K), ...require('./native/_sv-world-1-modes-so.js').make(BANK, K) };
const { NEW } = require('./native/_sv-world-1-pages.js');
function makeSvWorld1Type(id) {
  const p = NEW[id];
  if (!p) throw new Error('sv-world-1-new: unknown type ' + id);
  return {
    id, slug: p.slug, gradeBand: 'G1', assetClass: 'icon-placement', exerciseType: p.exerciseType,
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
module.exports = { makeSvWorld1Type };
