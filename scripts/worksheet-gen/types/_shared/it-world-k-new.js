/**
 * it-world-k-new.js: the factory of the four types that the Italian year for science, time, places and civic life in the last year of the
 * scuola dell'infanzia needed and no type had (batch it-world-k, Daily Teaching System, 2026-12-31): K-809 am I well or not, K-815 the
 * Befana, K-816 Italy has the shape of a boot, K-817 I give, you give: barter. Printed in Italian only until another language adds its own
 * page as a native entry (types/_shared/native/<loc>.*.js).
 */
'use strict';
const K = require('./native/_it-world-k-kit.js');
const { NEW } = require('./native/_it-world-k-pages.js');
function makeItWorldKType(id) {
  const q = NEW[id];
  if (!q) throw new Error('it-world-k-new: unknown type ' + id);
  const e = K.entry(q);
  return {
    id, slug: q.nieuw.slug, gradeBand: 'K', assetClass: 'icon-placement', exerciseType: q.nieuw.exerciseType, themeAxis: { applicable: false }, onlyLocales: ['it'],
    difficulty: { 1: {}, 2: {}, 3: {} }, ageRangeByLocale: { it: '5-7' },
    i18n: { en: { title: q.nieuw.name, instruction: 'An Italian page for the last year of the scuola dell’infanzia: listen, look and answer with a circle, a line, a number or a drawing.' } },
    skillSentence: { it: { full: K.ty(q.full), short: K.ty(q.short) } },
    build(args, ctx) { if (String(args.locale || 'en').slice(0, 2) !== 'it') throw new Error(`${id}: printed in Italian only (no ${args.locale} page yet)`); return e.build(args, ctx); },
    levelSetWords: K.levelSetWords, verify: K.verify,
  };
}
module.exports = { makeItWorldKType };
