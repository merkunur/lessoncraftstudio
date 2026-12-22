/**
 * no-lit-k-new.js: the factory of K-855 (one rhyme in two ways: bokmål and nynorsk) K-856 (ways of speaking: jæi, eg, æ)
 * and K-857 (a secret message of first words, a letter for every picture), the types that the Norwegian year with the oldest kindergarten children needed and no type had (batch no-lit-k, Daily Teaching
 * System, 2026-12-22). Printed in Norwegian only until another language adds its own page as a native entry
 * (types/_shared/native/<loc>.*.js) with its own rhyme and its own ways of speaking.
 */
'use strict';
const K = require('./native/_no-lit-k-kit.js');
const { NEW, build } = require('./native/_no-lit-k-sider.js');
function makeNoLitKType(id) {
  const p = NEW[id];
  if (!p) throw new Error('no-lit-k-new: unknown type ' + id);
  return {
    id, slug: p.slug, gradeBand: 'K', assetClass: 'icon-placement', exerciseType: p.exerciseType, themeAxis: { applicable: false }, onlyLocales: ['no'],
    difficulty: { 1: {}, 2: {}, 3: {} }, ageRangeByLocale: { no: '5-7' }, i18n: { en: { title: p.en[0], instruction: p.en[2] } }, skillSentence: { no: { full: p.full, short: p.short } },
    build({ difficulty, locale }, ctx) { if (String(locale || 'en').slice(0, 2) !== 'no') throw new Error(`${id}: printed in Norwegian only (no ${locale} page yet)`); return build(id, difficulty, ctx); },
    levelSetWords: K.levelSetWords, verify: K.verify,
  };
}
module.exports = { makeNoLitKType };
