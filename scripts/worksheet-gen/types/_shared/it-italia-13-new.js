/**
 * it-italia-13-new.js: the factory of the fourteen types that the Italian year for geography, history and civic life of the classes 1 to 3
 * needed and no type had (batch it-italia-13, Daily Teaching System, 2026-12-31): G1-196 the first map of Italy, G2-284 landscapes of
 * Italy, G2-288 Italy becomes one country, G2-301 the anthem, G2-418 the Five Days of Milan, G2-419 Tina Anselmi, G2-420 the Constitution
 * for children, G2-421 the 2nd of June, G2-422 which medium for which message, G2-423 European Union and United Nations, G2-424 made in
 * Italy, G3-271 peninsula and islands, G3-272 the twenty regions, G3-273 symbols of the Republic. Printed in Italian only until another
 * language adds its own page as a native entry.
 */
'use strict';
const K = require('./native/_it-italia-13-kit.js');
const { NEW } = require('./native/_it-italia-13-pages.js');
const AGE = { 1: '6-8', 2: '7-9', 3: '8-10' };
function makeItItalia13Type(id) {
  const q = NEW[id];
  if (!q) throw new Error('it-italia-13-new: unknown type ' + id);
  return {
    id, slug: q.nuovo.slug, gradeBand: id[1], assetClass: 'icon-placement', exerciseType: q.nuovo.exerciseType, themeAxis: { applicable: false }, onlyLocales: ['it'],
    difficulty: { 1: {}, 2: {}, 3: {} }, ageRangeByLocale: { it: AGE[q.cl] },
    i18n: { en: { title: q.nuovo.en, instruction: q.nuovo.ins[0] } },
    skillSentence: { it: { full: K.ty(q.full), short: K.ty(q.short) } },
    build(args, ctx) { if (String(args.locale || 'en').slice(0, 2) !== 'it') throw new Error(`${id}: printed in Italian only (no ${args.locale} page yet)`); return K.buildPage(q, args.difficulty, ctx); },
    levelSetWords: K.levelSetWords, verify: K.verify,
  };
}
module.exports = { makeItItalia13Type };
