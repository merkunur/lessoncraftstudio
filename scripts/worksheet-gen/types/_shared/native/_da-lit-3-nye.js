/**
 * _da-lit-3-nye.js: the four new Danish 3. klasse types of the batch da-lit-3 (Daily Teaching System, 2026-12-28): infinitive or present (G3-246),
 * nogen or nogle (G3-247), ligge or lægge (G3-248), -ende or -ene (G3-249). Their pages stand beside the sibling pages of the batch.
 */
'use strict';
const X = require('./_da-lit-3-kit.js');
const M = Object.fromEntries(['b', 'c'].flatMap((f) => { const m = require('./_da-lit-3-sider-' + f + '.js'); return Object.keys(m.PAGES).map((id) => [id, m]); }));
function makeType(def) {
  if (!M[def.id]) throw new Error('da-lit-3-nye: no page ' + def.id);
  return {
    id: def.id, slug: def.slug, gradeBand: 'G3', assetClass: 'worksheet', exerciseType: def.exerciseType, themeAxis: { applicable: false }, onlyLocales: ['da'],
    difficulty: { 1: {}, 2: {}, 3: {} }, i18n: def.i18n, skillSentence: def.skillSentence, ageRangeByLocale: { da: '8-10' },
    build: (args, ctx) => M[def.id].build(def.id, args, ctx), verify: X.verifyAll, levelSetWords: X.levelSetWords,
  };
}
module.exports = { makeType };
