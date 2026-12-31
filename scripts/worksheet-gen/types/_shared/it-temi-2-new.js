/**
 * it-temi-2-new.js: the factory of the new types of batch it-temi-2 (scuola dell'infanzia, 3 e 4 anni; Daily Teaching System, 2026-12-31):
 * K-798 art materials and tools, K-799 a story that repeats. Printed in Italian only until another language adds its own page as a native
 * entry (types/_shared/native/<loc>.*.js).
 */
'use strict';
const Q = require('./native/_it-temi-2-kit.js');
const { NEW } = require('./native/_it-temi-2-pages.js');
function makeItTemi2Type(id) {
  const q = NEW[id];
  if (!q) throw new Error('it-temi-2-new: unknown type ' + id);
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
module.exports = { makeItTemi2Type };
