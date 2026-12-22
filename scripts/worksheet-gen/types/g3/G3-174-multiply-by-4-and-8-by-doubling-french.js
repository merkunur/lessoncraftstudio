/** G3-174 — Multiplier par 4 et par 8 avec des doubles (Batch fr-math-gaps, Daily Teaching System, 2026-12-22; French only, CE2). Page: fr-math-gaps-ce2.js, mode 'f48'. */
'use strict';
const { makeType } = require('../_shared/fr-math-gaps-kit.js');
module.exports = makeType({
  id: 'G3-174', slug: 'multiply-by-4-and-8-by-doubling-french', gradeBand: 'G3', exerciseType: 'doubles-halves',
  i18n: { en: { title: "Multiplying by 4 and 8 by Doubling (French)", instruction: "Calculate in your head and solve." }, fr: { title: "Multiplier par 4 et par 8 avec des doubles", instruction: "Calcule de tête et résous." } },
  skillSentence: { fr: { full: "23 × 4, c’est le double du double de 23 : l’élève de CE2 double deux fois pour multiplier par 4, trois fois pour multiplier par 8 et résout des problèmes.", short: "Multiplier par 4 et par 8 en doublant." } },
}, require('../_shared/fr-math-gaps-ce2.js').PAGES['G3-174']);
