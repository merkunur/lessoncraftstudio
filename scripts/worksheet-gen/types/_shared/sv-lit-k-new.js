/**
 * sv-lit-k-new.js: the factory of K-081 to K-088, the eight types that the Swedish förskoleklass year needs and no type had
 * (batch sv-lit-k, Daily Teaching System, 2026-12-21). Printed in Swedish only until another language adds its own page as a
 * native entry (types/_shared/native/<loc>.*.js); that page takes the modes of native/_sv-lit-k-modes-b.js with its own bank.
 */
'use strict';
const K = require('./native/_sv-lit-k-kit.js');
const B = require('./native/_sv-lit-k-modes-b.js');
const { NEW } = require('./native/_sv-lit-k-pages.js');
function makeSvLitKType(id) {
  const p = NEW[id];
  if (!p) throw new Error('sv-lit-k-new: unknown type ' + id);
  return {
    id, slug: p.slug, gradeBand: 'K', assetClass: 'icon-placement', exerciseType: p.exerciseType,
    themeAxis: { applicable: false },
    onlyLocales: ['sv'],
    difficulty: { 1: {}, 2: {}, 3: {} },
    i18n: { en: { title: p.en[0], instruction: p.en[2] } },
    skillSentence: { sv: { full: p.full, short: p.short } },
    build({ difficulty, locale }, ctx) {
      if (String(locale || 'en').slice(0, 2) !== 'sv') throw new Error(`${id}: printed in Swedish only (no ${locale} page yet)`);
      return K.buildMode(p.mode, B[p.mode], difficulty, ctx);
    },
    levelSetWords: K.levelSetWords,
    verify: K.verify,
  };
}
module.exports = { makeSvLitKType };
