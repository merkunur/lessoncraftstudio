/**
 * _da-lit-2-nye.js: the new Danish 2. klasse type of the batch da-lit-2 (Daily Teaching System, 2026-12-28): G2-202, the r of the present tense.
 * Its page stands beside the sibling pages of the batch: _da-lit-2-sider-h.js.
 */
'use strict';
const X = require('./_da-lit-2-kit.js'), M = require('./_da-lit-2-sider-h.js');
function makeType(def) {
  if (!M.PAGES[def.id]) throw new Error('da-lit-2-nye: no page ' + def.id);
  return {
    id: def.id, slug: def.slug, gradeBand: 'G2', assetClass: 'worksheet', exerciseType: def.exerciseType, themeAxis: { applicable: false }, onlyLocales: ['da'],
    difficulty: { 1: {}, 2: {}, 3: {} }, i18n: def.i18n, skillSentence: def.skillSentence, ageRangeByLocale: { da: '7-9' },
    build: (args, ctx) => M.build(def.id, args, ctx), verify: X.verifyAll, levelSetWords: X.levelSetWords,
  };
}
module.exports = { makeType };
