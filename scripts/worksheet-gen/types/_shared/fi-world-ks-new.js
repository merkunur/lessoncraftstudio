/**
 * fi-world-ks-new.js: the factory of K-172 (my sleep and move week), the type that the Finnish year for the six-year-olds needed
 * about nature and health and no type had (batch fi-world-ks, Daily Teaching System, 2026-12-25). Printed in Finnish only until
 * another language adds its own page as a native entry (types/_shared/native/<loc>.*.js).
 */
'use strict';
const K = require('./native/_fi-world-ks-kit.js');
const { NEW } = require('./native/_fi-world-ks-pages.js');
function makeFiWorldKsType(id) {
  const q = NEW[id];
  if (!q) throw new Error('fi-world-ks-new: unknown type ' + id);
  const e = K.entry(q);
  return {
    id, slug: q.nieuw.slug, gradeBand: 'K', assetClass: 'icon-placement', exerciseType: 'calendar', themeAxis: { applicable: false }, onlyLocales: ['fi'],
    difficulty: { 1: {}, 2: {}, 3: {} }, ageRangeByLocale: { fi: '5-7' },
    i18n: { en: { title: q.nieuw.name, instruction: 'A Finnish page for the year before school: sleep, move, colour the day and talk with an adult.' } },
    skillSentence: { fi: { full: K.ty(q.full), short: K.ty(q.short) } },
    build(args, ctx) { if (String(args.locale || 'en').slice(0, 2) !== 'fi') throw new Error(`${id}: printed in Finnish only (no ${args.locale} page yet)`); return e.build(args, ctx); },
    levelSetWords: K.levelSetWords, verify: K.verify,
  };
}
module.exports = { makeFiWorldKsType };
