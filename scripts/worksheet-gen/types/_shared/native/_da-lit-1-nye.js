/**
 * _da-lit-1-nye.js: two new Danish 1. klasse types (Batch da-lit-1, Daily Teaching System, 2026-12-28):
 *   G1-183 the soft d (mad, rød, gade) · G1-184 one vowel letter with two sounds (is, fisk).
 * Their pages stand beside the sibling pages of the batch: _da-lit-1-sider-e.js.
 */
'use strict';
const X = require('./_da-lit-1-kit.js'), M = require('./_da-lit-1-sider-e.js');
function makeType(def) {
  if (!M.PAGES[def.id]) throw new Error('da-lit-1-nye: no page ' + def.id);
  return {
    id: def.id, slug: def.slug, gradeBand: 'G1', assetClass: 'worksheet', exerciseType: def.exerciseType, themeAxis: { applicable: false }, onlyLocales: ['da'],
    difficulty: { 1: {}, 2: {}, 3: {} }, i18n: def.i18n, skillSentence: def.skillSentence, ageRangeByLocale: { da: '6-8' },
    build: (args, ctx) => M.build(def.id, args, ctx), verify: X.verifyAll, levelSetWords: X.levelSetWords,
  };
}
module.exports = { makeType };
