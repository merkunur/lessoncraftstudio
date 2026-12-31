/**
 * it-world-1-new.js: the factory of the seven types that the Italian year for science, time, family and old stories of the classe prima
 * needed and no type had (batch it-world-1, Daily Teaching System, 2026-12-31): G1-189 the signals of my body, G1-190 I mend and decorate
 * my school things, G1-191 cause and effect in time, G1-192 the masks of Carnevale, G1-193 the Trojan horse, G1-194 Ulysses and
 * Polyphemus, G1-195 Aeneas leaves Troy. Printed in Italian only until another language adds its own page as a native entry.
 */
'use strict';
const K = require('./native/_it-world-1-kit.js');
const { NEW } = require('./native/_it-world-1-pages.js');
function makeItWorld1Type(id) {
  const q = NEW[id];
  if (!q) throw new Error('it-world-1-new: unknown type ' + id);
  return {
    id, slug: q.nuovo.slug, gradeBand: '1', assetClass: 'icon-placement', exerciseType: q.nuovo.exerciseType, themeAxis: { applicable: false }, onlyLocales: ['it'],
    difficulty: { 1: {}, 2: {}, 3: {} }, ageRangeByLocale: { it: '6-8' },
    i18n: { en: { title: q.nuovo.en, instruction: q.nuovo.ins[0] } },
    skillSentence: { it: { full: K.ty(q.full), short: K.ty(q.short) } },
    build(args, ctx) { if (String(args.locale || 'en').slice(0, 2) !== 'it') throw new Error(`${id}: printed in Italian only (no ${args.locale} page yet)`); return K.buildPage(q, args.difficulty, ctx); },
    levelSetWords: K.levelSetWords, verify: K.verify,
  };
}
module.exports = { makeItWorld1Type };
