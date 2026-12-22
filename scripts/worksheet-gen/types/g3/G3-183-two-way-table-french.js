/** G3-183 — Lire et compléter un tableau à double entrée (Batch fr-math-gaps, Daily Teaching System, 2026-12-22; French only, CE2). Page: fr-math-gaps-ce2.js, mode 'tableau'. */
'use strict';
const { makeType } = require('../_shared/fr-math-gaps-kit.js');
module.exports = makeType({
  id: 'G3-183', slug: 'two-way-table-french', gradeBand: 'G3', exerciseType: 'graphing-data',
  i18n: { en: { title: "Reading and Completing a Two-Way Table (French)", instruction: "Find the missing numbers and the totals." }, fr: { title: "Lire et compléter un tableau à double entrée", instruction: "Trouve les nombres manquants et les totaux." } },
  skillSentence: { fr: { full: "Une ligne, une colonne, une case : l’élève de CE2 lit un tableau à double entrée, retrouve les nombres effacés, calcule les totaux et en remplit un.", short: "Utiliser un tableau à double entrée." } },
}, require('../_shared/fr-math-gaps-ce2.js').PAGES['G3-183']);
