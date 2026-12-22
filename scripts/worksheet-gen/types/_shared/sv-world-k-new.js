/**
 * sv-world-k-new.js: the factory of K-097 to K-105, the nine types that the Swedish förskoleklass year needs in NO, SO and
 * idrott and no type had (batch sv-world-k, Daily Teaching System, 2026-12-21). Printed in Swedish only until another language
 * adds its own page as a native entry; that page takes the modes of native/_sv-world-k-modes-b.js with its own bank (make()).
 */
'use strict';
const K = require('./native/_sv-world-k-kit.js');
const MODES = require('./native/_sv-world-k-modes-b.js').make(require('../../data/sach/sv-world-k.js'), K);
const { NEW } = require('./native/_sv-world-k-pages.js');
function makeSvWorldKType(id) {
  const p = NEW[id];
  if (!p) throw new Error('sv-world-k-new: unknown type ' + id);
  return {
    id, slug: p.slug, gradeBand: 'K', assetClass: 'icon-placement', exerciseType: p.exerciseType,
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
module.exports = { makeSvWorldKType };
