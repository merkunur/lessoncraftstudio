/**
 * fi-lit-k-new.js: the factory of K-169 (my name on the keyboard), K-170 (a finger rhyme) and K-171 (is it true? picture, video and
 * advertisement), the types that the Finnish year for the six-year-olds needed and no type had (batch fi-lit-k, Daily Teaching
 * System, 2026-12-24). Printed in Finnish only until another language adds its own page as a native entry
 * (types/_shared/native/<loc>.*.js) with its own keyboard and its own rhyme.
 */
'use strict';
const K = require('./native/_fi-lit-k-kit.js');
const { NEW, build } = require('./native/_fi-lit-k-sider.js');
function makeFiLitKType(id) {
  const p = NEW[id];
  if (!p) throw new Error('fi-lit-k-new: unknown type ' + id);
  return {
    id, slug: p.slug, gradeBand: 'K', assetClass: 'icon-placement', exerciseType: p.exerciseType, themeAxis: { applicable: false }, onlyLocales: ['fi'],
    difficulty: { 1: {}, 2: {}, 3: {} }, ageRangeByLocale: { fi: '5-7' }, i18n: { en: { title: p.en[0], instruction: p.en[2] } }, skillSentence: { fi: { full: p.full, short: p.short } },
    build({ difficulty, locale }, ctx) { if (String(locale || 'en').slice(0, 2) !== 'fi') throw new Error(`${id}: printed in Finnish only (no ${locale} page yet)`); return build(id, difficulty, ctx); },
    levelSetWords: K.levelSetWords, verify: K.verify,
  };
}
module.exports = { makeFiLitKType };
