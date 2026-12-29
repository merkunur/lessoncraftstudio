/**
 * da-world-k-new.js: the factory of the five types that the Danish year for nature and the community in the børnehaveklasse needed and
 * no type had (batch da-world-k, Daily Teaching System, 2026-12-29): K-605 choose how I move, K-200 when someone gets hurt, K-178
 * fastelavn, K-179 different and equally good, K-177 when I grow up. Printed in Danish only until another language adds its own page as
 * a native entry (types/_shared/native/<loc>.*.js).
 */
'use strict';
const K = require('./native/_da-world-k-kit.js');
const { NEW } = require('./native/_da-world-k-pages.js');
function makeDaWorldKType(id) {
  const q = NEW[id];
  if (!q) throw new Error('da-world-k-new: unknown type ' + id);
  const e = K.entry(q);
  return {
    id, slug: q.nieuw.slug, gradeBand: 'K', assetClass: 'icon-placement', exerciseType: q.nieuw.exerciseType, themeAxis: { applicable: false }, onlyLocales: ['da'],
    difficulty: { 1: {}, 2: {}, 3: {} }, ageRangeByLocale: { da: '5-7' },
    i18n: { en: { title: q.nieuw.name, instruction: 'A Danish page for the year before grade 1: look, talk with an adult and answer with a ring, a colour or a drawing.' } },
    skillSentence: { da: { full: K.ty(q.full), short: K.ty(q.short) } },
    build(args, ctx) { if (String(args.locale || 'en').slice(0, 2) !== 'da') throw new Error(`${id}: printed in Danish only (no ${args.locale} page yet)`); return e.build(args, ctx); },
    levelSetWords: K.levelSetWords, verify: K.verify,
  };
}
module.exports = { makeDaWorldKType };
