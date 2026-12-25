/**
 * fi-world-ky-new.js: the factory of K-173 (a visit close by), K-174 (the news of the week) and K-175 (true, tale or advertisement),
 * the types that the Finnish year for the six-year-olds needed and no type had (batch fi-world-ky, Daily Teaching System,
 * 2026-12-25). Printed in Finnish only until another language adds its own page as a native entry (types/_shared/native/<loc>.*.js).
 */
'use strict';
const K = require('./native/_fi-world-ky-kit.js');
const { NEW } = require('./native/_fi-world-ky-pages.js');
function makeFiWorldKyType(id) {
  const q = NEW[id];
  if (!q) throw new Error('fi-world-ky-new: unknown type ' + id);
  const e = K.entry(q);
  return {
    id, slug: q.nieuw.slug, gradeBand: 'K', assetClass: 'icon-placement', exerciseType: q.nieuw.exerciseType, themeAxis: { applicable: false }, onlyLocales: ['fi'],
    difficulty: { 1: {}, 2: {}, 3: {} }, ageRangeByLocale: { fi: '5-7' },
    i18n: { en: { title: q.nieuw.name, instruction: 'A Finnish page for the year before school: look, talk with an adult and answer with a ring, a colour or a drawing.' } },
    skillSentence: { fi: { full: K.ty(q.full), short: K.ty(q.short) } },
    build(args, ctx) { if (String(args.locale || 'en').slice(0, 2) !== 'fi') throw new Error(`${id}: printed in Finnish only (no ${args.locale} page yet)`); return e.build(args, ctx); },
    levelSetWords: K.levelSetWords, verify: K.verify,
  };
}
module.exports = { makeFiWorldKyType };
