/** G1-906 — Ajouter 9 : j’ajoute 10 et j’enlève 1 (Batch fr-math-gaps, Daily Teaching System, 2026-12-22; French only, CP). Page: fr-math-gaps-cp.js, mode 'plus9'. */
'use strict';
const { makeType } = require('../_shared/fr-math-gaps-kit.js');
module.exports = makeType({
  id: 'G1-906', slug: 'add-nine-french', gradeBand: 'G1', exerciseType: 'mental-math',
  i18n: { en: { title: "Adding 9: Add 10, Take Away 1 (French)", instruction: "Add 9 in your head." }, fr: { title: "Ajouter 9 : j’ajoute 10 et j’enlève 1", instruction: "Ajoute 9 de tête." } },
  skillSentence: { fr: { full: "Pour calculer 34 + 9, on fait 34 + 10, puis on enlève 1 : l’élève de CP suit les sauts sur la ligne, calcule de tête et retrouve le nombre caché.", short: "Ajouter 9 de tête en passant par 10." } },
}, require('../_shared/fr-math-gaps-cp.js').PAGES['G1-906']);
