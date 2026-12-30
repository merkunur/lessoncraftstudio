/**
 * _it-lit-1-nuovo.js: the one new type of Batch it-lit-1 (Daily Teaching System, 2026-12-30): G1-186 «C'è o ci sono? Guardo la stanza».
 * Its page stands beside the other sentence pages: _it-lit-1-frasi.js. Italian classe prima only.
 */
'use strict';
const X = require('./_it-lit-1-kit.js'), M = require('./_it-lit-1-frasi.js'), TIT = require('../../../data/literacy/it-lit-1-titoli.js');
function makeType(def) {
  if (!M.PAGES[def.id] || !TIT[def.id]) throw new Error('it-lit-1-nuovo: no page ' + def.id);
  const k = TIT[def.id].k;
  return {
    id: def.id, slug: def.slug, gradeBand: 'G1', assetClass: 'worksheet', exerciseType: def.exerciseType, themeAxis: { applicable: false }, onlyLocales: ['it'],
    difficulty: { 1: {}, 2: {}, 3: {} }, i18n: { ...def.i18n, it: { title: TIT[def.id].t, instruction: TIT[def.id].l[0] } },
    skillSentence: { it: { full: k, short: k.replace(/\.$/, '') + '.' } }, ageRangeByLocale: { it: '6-8' },
    copyStrings: (s, a) => (String((a && a.locale) || '').slice(0, 2) === 'it' ? require('./it.lit-1.js')._.strs(s, def.id, a.difficulty) : s),
    build: (args, ctx) => M.build(def.id, args, ctx), verify: X.verifyAll, levelSetWords: X.levelSetWords,
  };
}
module.exports = { makeType };
