/**
 * _fi-lit-2-uudet.js: the twelve new Finnish 2. luokka types (G2-003 to G2-014, Batch fi-lit-2, Daily Teaching System, 2026-12-24):
 * syllable rules, long words, nk and ng, vowel harmony, a fairy tale, tongue twisters, messages, typing, languages, a digital story,
 * films and games. The pages themselves stand with their units in _fi-lit-2-sivut-b, -e, -f, -h and -i.js.
 */
'use strict';
const X = require('./_fi-lit-2-kit.js');
const SIVUT = ['b', 'e', 'f', 'h', 'i'].map((k) => require('./_fi-lit-2-sivut-' + k + '.js'));
function makeType(def) {
  const M = SIVUT.find((s) => s.PAGES[def.id]);
  if (!M) throw new Error('no page for ' + def.id);
  return {
    id: def.id, slug: def.slug, gradeBand: 'G2', assetClass: 'worksheet', exerciseType: def.exerciseType, themeAxis: { applicable: false }, onlyLocales: ['fi'], ageRangeByLocale: { fi: '7-9' },
    difficulty: { 1: {}, 2: {}, 3: {} }, i18n: def.i18n, skillSentence: def.skillSentence,
    build: (args, ctx) => M.build(def.id, args, ctx), verify: X.verifyAll, levelSetWords: X.levelSetWords,
  };
}
const IDS = ['G2-003', 'G2-004', 'G2-005', 'G2-006', 'G2-007', 'G2-008', 'G2-009', 'G2-010', 'G2-011', 'G2-012', 'G2-013', 'G2-014'];
module.exports = { makeType, IDS };
