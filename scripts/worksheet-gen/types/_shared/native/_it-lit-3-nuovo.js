/**
 * _it-lit-3-nuovo.js: the two new types of Batch it-lit-3 (Daily Teaching System, 2026-12-30), Italian only: G3-252 il riassunto,
 * G3-253 una pagina di diario. The pages stand beside the others of their
 * subject; the page module is loaded when a page is built.
 */
'use strict';
const X = require('./_it-lit-1-kit.js'), TIT = require('../../../data/literacy/it-lit-3-titoli.js');
function makeType(def) {
  const q = TIT[def.id]; if (!q) throw new Error('it-lit-3-nuovo: no title ' + def.id);
  return {
    id: def.id, slug: def.slug, gradeBand: def.id.slice(0, 2), assetClass: 'worksheet', exerciseType: def.exerciseType, themeAxis: { applicable: false }, onlyLocales: ['it'],
    difficulty: { 1: {}, 2: {}, 3: {} }, i18n: { en: { title: q.en.title, instruction: q.en.instruction }, it: { title: q.t, instruction: q.l[0] } },
    skillSentence: { it: { full: q.k, short: q.k.replace(/\.$/, '') + '.' } }, ageRangeByLocale: { it: q.age },
    copyStrings: (s, a) => (String((a && a.locale) || '').slice(0, 2) === 'it' ? require('./it.lit-3.js')._.strs(s, def.id, a.difficulty) : s),
    build: (args, ctx) => require('./it.lit-3.js')._.HOME[def.id].build(def.id, args, ctx), verify: X.verifyAll, levelSetWords: X.levelSetWords,
  };
}
module.exports = { makeType };
