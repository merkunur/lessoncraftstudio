/** _it-mat-3-nuovo.js: makes the new type of batch it-mat-3 (G3-254, Italian only) from its page in _it-mat-3-colonna.js. */
'use strict';
const K = require('./_it-mat-3-kit.js');
const STR = {"G3-254":["8-10",["Completa i passi della divisione.","Calcola in colonna, scrivi il resto e fai la prova.","Dividi numeri di tre cifre. Poi trova l’errore."],"Dividere in colonna per una cifra e controllare con la prova."]};
function makeType(def) {
  const page = require('./_it-mat-3-colonna.js').PAGES[def.id], [age, l, k] = STR[def.id], E = K.entry(page, age, k);
  return {
    id: def.id, slug: def.slug, gradeBand: 'G3', assetClass: 'worksheet', exerciseType: def.exerciseType, themeAxis: { applicable: false }, onlyLocales: ['it'],
    difficulty: { 1: {}, 2: {}, 3: {} }, i18n: { ...def.i18n, it: { title: page.title, instruction: l[0] } },
    skillSentence: { it: { full: k, short: k } }, ageRangeByLocale: { it: age }, build: E.build, verify: E.verify, levelSetWords: E.levelSetWords,
  };
}
module.exports = { makeType };
