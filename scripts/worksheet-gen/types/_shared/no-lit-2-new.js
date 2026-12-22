/**
 * no-lit-2-new.js: the eight new Norwegian 2. trinn types (G2-176 to G2-183, Batch no-lit-2, Daily Teaching System, 2026-12-22):
 * silent letters, the ei and the short å sound, sentence dictation, kind words, dialects and a text in nynorsk. The pages themselves
 * stand with their units in native/_no-lit-2-sider-c.js, -d.js and -e.js.
 */
'use strict';
const X = require('./no-lit-1-kit.js');
const SIDER = [require('./native/_no-lit-2-sider-c.js'), require('./native/_no-lit-2-sider-d.js'), require('./native/_no-lit-2-sider-e.js')];
function makeType(def) {
  const M = SIDER.find((s) => s.PAGES[def.id]);
  if (!M) throw new Error('no page for ' + def.id);
  return {
    id: def.id, slug: def.slug, gradeBand: 'G2', assetClass: 'worksheet', exerciseType: def.exerciseType, themeAxis: { applicable: false }, onlyLocales: ['no'], ageRangeByLocale: { no: '7-9' },
    difficulty: { 1: {}, 2: {}, 3: {} }, i18n: def.i18n, skillSentence: def.skillSentence,
    build: (args, ctx) => M.build(def.id, args, ctx), verify: X.verifyAll, levelSetWords: X.levelSetWords,
  };
}
const IDS = ['G2-176', 'G2-177', 'G2-178', 'G2-179', 'G2-180', 'G2-181', 'G2-182', 'G2-183'];
module.exports = { makeType, IDS };
