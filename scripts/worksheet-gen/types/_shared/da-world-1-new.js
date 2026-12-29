/**
 * da-world-1-new.js: the factory of the five types that the Danish 1. klasse needed for religion and for the country and no type had
 * (batch da-world-1, Daily Teaching System, 2026-12-29): G1-180 Saint Martin and the geese, G1-179 the creation in seven days, G1-178
 * David and Goliath, G1-177 the first map of Denmark, G1-176 the symbols of Denmark. Printed in Danish only until another language adds
 * its own page as a native entry (types/_shared/native/<loc>.*.js).
 */
'use strict';
const K = require('./native/_da-world-1-kit.js');
const { NEW } = require('./native/_da-world-1-pages.js');
const EX = { 'G1-180': 'story-sequencing', 'G1-179': 'story-sequencing', 'G1-178': 'story-sequencing', 'G1-177': 'maps', 'G1-176': 'science-match' };
function makeDaWorld1Type(id) {
  const q = NEW[id];
  if (!q) throw new Error('da-world-1-new: unknown type ' + id);
  return {
    id, slug: q.slug, gradeBand: '1', assetClass: 'icon-placement', exerciseType: EX[id], themeAxis: { applicable: false }, onlyLocales: ['da'],
    difficulty: { 1: {}, 2: {}, 3: {} }, ageRangeByLocale: { da: '6-8' },
    i18n: { en: { title: q.en.title, instruction: q.en.instruction } },
    skillSentence: { da: { full: K.ty(q.full), short: K.ty(q.short) } },
    build(args, ctx) { if (String(args.locale || 'en').slice(0, 2) !== 'da') throw new Error(`${id}: printed in Danish only (no ${args.locale} page yet)`); return K.buildPage(q, args.difficulty, ctx); },
    levelSetWords: K.levelSetWords, verify: K.verify,
  };
}
module.exports = { makeDaWorld1Type };
