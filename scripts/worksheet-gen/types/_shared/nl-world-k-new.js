/**
 * nl-world-k-new.js: the factory of the 11 types that the Dutch groep 2 year of natuur, mens en maatschappij needs and no type
 * had (batch nl-world-k, Daily Teaching System, 2026-12-23). Printed in Dutch only until another language adds its own page as a
 * native entry (types/_shared/native/<loc>.*.js) with its own words. Pages: native/_nl-world-k-pages.js.
 */
'use strict';
const K = require('./native/_nl-world-k-kit.js');
const { NEW } = require('./native/_nl-world-k-pages.js');
const EXERCISE = { 'K-094': 'science-sequence', 'K-096': 'human-body', 'K-215': 'human-body', 'K-216': 'science-match', 'K-217': 'science-match', 'K-218': 'earth-and-space', 'K-219': 'feelings', 'K-220': 'feelings', 'K-301': 'feelings', 'K-304': 'story-sequencing', 'K-305': 'story-sequencing' };
function makeNlWorldKType(id) {
  const q = NEW[id];
  if (!q) throw new Error('nl-world-k-new: unknown type ' + id);
  const e = K.entry(q), skill = K.ty(q.doel);
  return {
    id, slug: q.nieuw.slug, gradeBand: 'K', assetClass: 'icon-placement', exerciseType: EXERCISE[id],
    themeAxis: { applicable: false },
    onlyLocales: ['nl'],
    ageRangeByLocale: { nl: '5-7' },
    difficulty: { 1: {}, 2: {}, 3: {} },
    i18n: { en: { title: q.nieuw.name, instruction: 'A Dutch page for groep 2: look, talk and draw with a teacher.' } },
    skillSentence: { nl: { full: skill, short: skill } },
    build(args, ctx) {
      if (String(args.locale || 'en').slice(0, 2) !== 'nl') throw new Error(`${id}: printed in Dutch only (no ${args.locale} page yet)`);
      return e.build(args, ctx);
    },
    levelSetWords: K.levelSetWords,
    verify: K.verify,
  };
}
module.exports = { makeNlWorldKType };
