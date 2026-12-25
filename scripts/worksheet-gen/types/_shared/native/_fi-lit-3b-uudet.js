/**
 * _fi-lit-3b-uudet.js: the five new Finnish 3. luokka types (G3-018, 019, 020, 045, 047, Batch fi-lit-3b, Daily Teaching System, 2026-12-25): the
 * tales of the Kalevala, a spell of one's own, whose picture and whose text, Finnish and Estonian, checking a claim. The pages stand with their
 * units in _fi-lit-3b-sivut-b, -h, -i.js.
 */
'use strict';
const X = require('./_fi-lit-2-kit.js');
const SIVUT = ['b', 'h', 'i'].map((k) => require('./_fi-lit-3b-sivut-' + k + '.js'));
function makeType(def) {
  const M = SIVUT.find((s) => s.PAGES[def.id]);
  if (!M) throw new Error('no page for ' + def.id);
  return {
    id: def.id, slug: def.slug, gradeBand: 'G3', assetClass: 'worksheet', exerciseType: def.exerciseType, themeAxis: { applicable: false }, onlyLocales: ['fi'], ageRangeByLocale: { fi: '8-10' },
    difficulty: { 1: {}, 2: {}, 3: {} }, i18n: def.i18n, skillSentence: def.skillSentence,
    build: (args, ctx) => M.build(def.id, args, ctx), verify: X.verifyAll, levelSetWords: X.levelSetWords,
  };
}
const IDS = ['G3-018', 'G3-019', 'G3-020', 'G3-045', 'G3-047'];
module.exports = { makeType, IDS };
