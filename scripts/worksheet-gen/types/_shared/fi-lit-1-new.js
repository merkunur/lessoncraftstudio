/**
 * fi-lit-1-new.js: eight new Finnish 1. luokka types (Batch fi-lit-1, Daily Teaching System, 2026-12-24):
 *   G1-001 a or ä, o or ö, u or y · G1-002 counting-out rhymes · G1-003 riddles · G1-004 reading bingo · G1-005 tuli, tuuli, tulli ·
 *   G1-006 a greeting card · G1-007 the programme of the spring party · G1-008 two vowels in two syllables (lu-ke-a).
 * The pages stand beside the sibling pages of the batch: types/_shared/native/_fi-lit-1-sivut-a.js to -f.js.
 */
'use strict';
const X = require('./native/_fi-lit-1-kit.js');
const PAGES = {}, B = {};
for (const f of ['a', 'b', 'c', 'd', 'e', 'f']) { const M = require('./native/_fi-lit-1-sivut-' + f + '.js'); for (const id of Object.keys(M.PAGES)) { PAGES[id] = M.PAGES[id]; B[id] = M.build; } }
function makeType(def) {
  if (!PAGES[def.id]) throw new Error('fi-lit-1-new: no page ' + def.id);
  return {
    id: def.id, slug: def.slug, gradeBand: 'G1', assetClass: 'worksheet', exerciseType: def.exerciseType, themeAxis: { applicable: false }, onlyLocales: ['fi'],
    difficulty: { 1: {}, 2: {}, 3: {} }, i18n: def.i18n, skillSentence: def.skillSentence, ageRangeByLocale: { fi: '6-8' },
    build: (args, ctx) => B[def.id](def.id, args, ctx), verify: X.verifyAll, levelSetWords: X.levelSetWords,
  };
}
module.exports = { makeType, PAGES };
