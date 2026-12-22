/** G1-905 — Le rang : si je suis 5e, combien sont devant moi ? (Batch fr-math-gaps, Daily Teaching System, 2026-12-22; French only, CP). Page: fr-math-gaps-cp.js, mode 'rang'. */
'use strict';
const { makeType } = require('../_shared/fr-math-gaps-kit.js');
module.exports = makeType({
  id: 'G1-905', slug: 'rank-and-how-many-before-french', gradeBand: 'G1', exerciseType: 'ordinal-numbers',
  i18n: { en: { title: "Ordinal Numbers: How Many Come Before? (French)", instruction: "Find the rank in the line, then in the pattern." }, fr: { title: "Le rang : si je suis 5e, combien sont devant moi ?", instruction: "Trouve le rang dans la file, puis dans la suite." } },
  skillSentence: { fr: { full: "Le 5e de la file a 4 personnes devant lui : l’élève de CP passe du rang au nombre, puis cherche le 10e ou le 14e élément d’une suite qui se répète.", short: "Relier un rang au nombre d’éléments devant." } },
}, require('../_shared/fr-math-gaps-cp.js').PAGES['G1-905']);
