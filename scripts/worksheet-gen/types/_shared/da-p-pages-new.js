/**
 * da-p-pages-new.js: the factory of the three types that the Danish year for the børnehave (3 to 5 years) needed and no type had (batch
 * da-p-pages, Daily Teaching System, 2026-12-30): K-176 look first, then join, G1-159 the letter without a name (gækkebrev), G1-156 the
 * kitchen scale. Printed in Danish only until another language adds its own page as a native entry (types/_shared/native/<loc>.*.js).
 */
'use strict';
const Q = require('./native/_da-p-pages-kit.js');
const { NEW } = require('./native/_da-p-pages-pages.js');
function makeDaPType(id) {
  const q = NEW[id];
  if (!q) throw new Error('da-p-pages-new: unknown type ' + id);
  const e = Q.entry(q);
  return {
    id, slug: q.nieuw.slug, gradeBand: 'K', assetClass: 'icon-placement', exerciseType: q.nieuw.exerciseType, themeAxis: { applicable: false }, onlyLocales: ['da'],
    difficulty: { 1: {}, 2: {}, 3: {} }, ageRangeByLocale: { da: '3-5' },
    i18n: { en: { title: q.nieuw.name, instruction: 'A Danish page for preschool: look, talk with an adult and answer with a ring, a color or a drawing.' } },
    skillSentence: { da: { full: Q.ty(q.full), short: Q.ty(q.short) } },
    build(args, ctx) { if (String(args.locale || 'en').slice(0, 2) !== 'da') throw new Error(`${id}: printed in Danish only (no ${args.locale} page yet)`); return e.build(args, ctx); },
    levelSetWords: e.levelSetWords, verify: Q.verify,
  };
}
module.exports = { makeDaPType };
