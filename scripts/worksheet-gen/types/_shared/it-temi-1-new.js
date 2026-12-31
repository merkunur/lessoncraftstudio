/**
 * it-temi-1-new.js: the factory of the new type of batch it-temi-1 (scuola dell'infanzia, 3 e 4 anni; Daily Teaching System, 2026-12-31):
 * K-797 from the grapes on the vine to a glass of juice. Printed in Italian only until another language adds its own page as a native
 * entry (types/_shared/native/<loc>.*.js).
 */
'use strict';
const Q = require('./native/_it-temi-1-kit.js');
const { NEW } = require('./native/_it-temi-1-pages.js');
function makeItTemi1Type(id) {
  const q = NEW[id];
  if (!q) throw new Error('it-temi-1-new: unknown type ' + id);
  const e = Q.entry(q);
  return {
    id, slug: q.nieuw.slug, gradeBand: 'K', assetClass: 'icon-placement', exerciseType: q.nieuw.exerciseType, themeAxis: { applicable: false }, onlyLocales: ['it'],
    difficulty: { 1: {}, 2: {}, 3: {} }, ageRangeByLocale: { it: '3-5' },
    i18n: { en: { title: q.nieuw.name, instruction: q.en.instruction } },
    skillSentence: { it: { full: Q.ty(q.full), short: Q.ty(q.short) } },
    build(args, ctx) { if (String(args.locale || 'en').slice(0, 2) !== 'it') throw new Error(`${id}: printed in Italian only (no ${args.locale} page yet)`); return e.build(args, ctx); },
    levelSetWords: Q.K.levelSetWords, verify: Q.verify,
  };
}
module.exports = { makeItTemi1Type };
