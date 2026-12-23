/**
 * no-world-k-new.js: the factory of the 7 types that the Norwegian last year of barnehage needs about nature and society and no
 * type had (batch no-world-k, Daily Teaching System, 2026-12-23). Printed in Norwegian only until another language adds its own page
 * as a native entry (types/_shared/native/<loc>.*.js) with its own words. Pages: native/_no-world-k-pages.js.
 */
'use strict';
const K = require('./native/_no-world-k-kit.js');
const { NEW } = require('./native/_no-world-k-pages.js');
const EXERCISE = { 'K-312': 'science-sequence', 'K-471': 'science-sequence', 'K-521': 'science-match', 'K-528': 'calendar', 'K-559': 'science-sort', 'K-589': 'all-about-me', 'K-590': 'all-about-me' };
function makeNoWorldKType(id) {
  const q = NEW[id];
  if (!q) throw new Error('no-world-k-new: unknown type ' + id);
  const e = K.entry(q), skill = K.ty(q.doel);
  return {
    id, slug: q.nieuw.slug, gradeBand: 'K', assetClass: 'icon-placement', exerciseType: EXERCISE[id],
    themeAxis: { applicable: false },
    onlyLocales: ['no'],
    ageRangeByLocale: { no: '5-7' },
    difficulty: { 1: {}, 2: {}, 3: {} },
    i18n: { en: { title: q.nieuw.name, instruction: 'A Norwegian page for the last year of barnehage: look, talk and draw with an adult.' } },
    skillSentence: { no: { full: skill, short: skill } },
    build(args, ctx) {
      if (String(args.locale || 'en').slice(0, 2) !== 'no') throw new Error(`${id}: printed in Norwegian only (no ${args.locale} page yet)`);
      return e.build(args, ctx);
    },
    levelSetWords: K.levelSetWords,
    verify: K.verify,
  };
}
module.exports = { makeNoWorldKType };
