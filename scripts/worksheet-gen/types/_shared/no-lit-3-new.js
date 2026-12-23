/**
 * no-lit-3-new.js: the thirteen new Norwegian 3. trinn types (G3-151 to G3-163, Batch no-lit-3, Daily Teaching System, 2026-12-22): the four
 * forms of the noun, past tense endings, the verb table, e or æ, the lost double consonant, da or når, the comma before men, wordplay, a traditional song,
 * nynorsk (words, sentences, a text) and the neighbour languages. The pages themselves stand with their units in native/_no-lit-3-sider-*.js.
 */
'use strict';
const X = require('./no-lit-1-kit.js');
const SIDER = ['b', 'c', 'e', 'f'].map((k) => require('./native/_no-lit-3-sider-' + k + '.js'));
function makeType(def) {
  const M = SIDER.find((s) => s.PAGES[def.id]);
  if (!M) throw new Error('no page for ' + def.id);
  return {
    id: def.id, slug: def.slug, gradeBand: 'G3', assetClass: 'worksheet', exerciseType: def.exerciseType, themeAxis: { applicable: false }, onlyLocales: ['no'], ageRangeByLocale: { no: '8-10' },
    difficulty: { 1: {}, 2: {}, 3: {} }, i18n: def.i18n, skillSentence: def.skillSentence,
    build: (args, ctx) => M.build(def.id, args, ctx), verify: X.verifyAll, levelSetWords: X.levelSetWords,
  };
}
const IDS = ['G3-151', 'G3-163', 'G3-152', 'G3-153', 'G3-154', 'G3-155', 'G3-156', 'G3-157', 'G3-158', 'G3-159', 'G3-160', 'G3-161', 'G3-162'];
module.exports = { makeType, IDS };
