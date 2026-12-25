/**
 * _fi-lit-3a-uudet.js: the five new Finnish 3. luokka types (G3-013 to G3-017, Batch fi-lit-3a, Daily Teaching System, 2026-12-24): common and
 * proper nouns, what the ending tells, number words, -ija or -ia, the hyphen in compounds. The pages stand with their units in _fi-lit-3a-sivut-c, -d, -g.js.
 */
'use strict';
const X = require('./_fi-lit-2-kit.js');
const SIVUT = ['c', 'd', 'g'].map((k) => require('./_fi-lit-3a-sivut-' + k + '.js'));
function makeType(def) {
  const M = SIVUT.find((s) => s.PAGES[def.id]);
  if (!M) throw new Error('no page for ' + def.id);
  return {
    id: def.id, slug: def.slug, gradeBand: 'G3', assetClass: 'worksheet', exerciseType: def.exerciseType, themeAxis: { applicable: false }, onlyLocales: ['fi'], ageRangeByLocale: { fi: '8-10' },
    difficulty: { 1: {}, 2: {}, 3: {} }, i18n: def.i18n, skillSentence: def.skillSentence,
    build: (args, ctx) => M.build(def.id, args, ctx), verify: X.verifyAll, levelSetWords: X.levelSetWords,
  };
}
const IDS = ['G3-013', 'G3-014', 'G3-015', 'G3-016', 'G3-017'];
module.exports = { makeType, IDS };
