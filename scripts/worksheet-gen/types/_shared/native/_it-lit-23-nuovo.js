/**
 * _it-lit-23-nuovo.js: the three new types of Batch it-lit-23 (Daily Teaching System, 2026-12-30), Italian only: G2-204 l'apostrofo e
 * l'elisione, G3-250 preposizioni semplici e articolate, G3-251 due punti e punto e virgola. The pages stand beside the others of their
 * subject; the page module is loaded when a page is built.
 */
'use strict';
const X = require('./_it-lit-1-kit.js'), TIT = require('../../../data/literacy/it-lit-23-titoli.js');
function makeType(def) {
  const q = TIT[def.id]; if (!q) throw new Error('it-lit-23-nuovo: no title ' + def.id);
  return {
    id: def.id, slug: def.slug, gradeBand: def.id.slice(0, 2), assetClass: 'worksheet', exerciseType: def.exerciseType, themeAxis: { applicable: false }, onlyLocales: ['it'],
    difficulty: { 1: {}, 2: {}, 3: {} }, i18n: { en: { title: q.en.title, instruction: q.en.instruction }, it: { title: q.t, instruction: q.l[0] } },
    skillSentence: { it: { full: q.k, short: q.k.replace(/\.$/, '') + '.' } }, ageRangeByLocale: { it: q.age },
    copyStrings: (s, a) => (String((a && a.locale) || '').slice(0, 2) === 'it' ? require('./it.lit-23.js')._.strs(s, def.id, a.difficulty) : s),
    build: (args, ctx) => require('./it.lit-23.js')._.HOME[def.id].build(def.id, args, ctx), verify: X.verifyAll, levelSetWords: X.levelSetWords,
  };
}
module.exports = { makeType };
