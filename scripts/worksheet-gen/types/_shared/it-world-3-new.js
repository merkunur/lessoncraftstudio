/**
 * it-world-3-new.js: the factory of the six types that the Italian year of science and history of the classe terza needed and no type had (batch
 * it-world-3, Daily Teaching System, 2026-12-31): G3-255 volume of a stone in water, G3-256 dynamometer, G3-257 why people write, G3-258 kinds of writing, G3-259 river civilisations, G3-270 peoples of the sea. Printed in
 * Italian only until another language adds its own page as a native entry.
 */
'use strict';
const K = require('./native/_it-world-3-kit.js');
const { NEW } = require('./native/_it-world-3-pages.js');
function makeItWorld3Type(id) {
  const q = NEW[id];
  if (!q) throw new Error('it-world-3-new: unknown type ' + id);
  return {
    id, slug: q.nuovo.slug, gradeBand: '3', assetClass: 'icon-placement', exerciseType: q.nuovo.exerciseType, themeAxis: { applicable: false }, onlyLocales: ['it'],
    difficulty: { 1: {}, 2: {}, 3: {} }, ageRangeByLocale: { it: '8-10' },
    i18n: { en: { title: q.nuovo.en, instruction: q.nuovo.ins[0] } },
    skillSentence: { it: { full: K.ty(q.full), short: K.ty(q.short) } },
    build(args, ctx) { if (String(args.locale || 'en').slice(0, 2) !== 'it') throw new Error(`${id}: printed in Italian only (no ${args.locale} page yet)`); return K.buildPage(q, args.difficulty, ctx); },
    levelSetWords: K.levelSetWords, verify: K.verify,
  };
}
module.exports = { makeItWorld3Type };
