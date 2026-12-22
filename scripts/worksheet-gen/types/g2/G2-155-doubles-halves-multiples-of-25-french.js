/** G2-155 — Doubles, moitiés et multiples de 25 à savoir par cœur (Batch fr-math-gaps, Daily Teaching System, 2026-12-22; French only, CE1). Page: fr-math-gaps-ce1.js, mode 'faits'. */
'use strict';
const { makeType } = require('../_shared/fr-math-gaps-kit.js');
module.exports = makeType({
  id: 'G2-155', slug: 'doubles-halves-multiples-of-25-french', gradeBand: 'G2', exerciseType: 'doubles-halves',
  i18n: { en: { title: "Doubles, Halves and Multiples of 25 (French)", instruction: "Find doubles, halves and multiples of 25." }, fr: { title: "Doubles, moitiés et multiples de 25 à savoir par cœur", instruction: "Trouve doubles, moitiés et multiples de 25." } },
  skillSentence: { fr: { full: "Le double de 25, la moitié de 60, trois fois 25 : l’élève de CE1 apprend des résultats qui servent tous les jours et les utilise dans de petits problèmes.", short: "Connaître doubles, moitiés et multiples de 25." } },
}, require('../_shared/fr-math-gaps-ce1.js').PAGES['G2-155']);
