/** G2-161 — Gramme et kilogramme : peser et comparer (Batch fr-math-gaps, Daily Teaching System, 2026-12-22; French only, CE1). Page: fr-math-gaps-ce1.js, mode 'masses'. */
'use strict';
const { makeType } = require('../_shared/fr-math-gaps-kit.js');
module.exports = makeType({
  id: 'G2-161', slug: 'gram-and-kilogram-weigh-french', gradeBand: 'G2', exerciseType: 'measurement',
  i18n: { en: { title: "Gram and Kilogram: Weighing and Comparing (French)", instruction: "Read the weights on the scales." }, fr: { title: "Gramme et kilogramme : peser et comparer", instruction: "Lis les poids sur la balance." } },
  skillSentence: { fr: { full: "Une cerise pèse quelques grammes, un cartable quelques kilogrammes : l’élève de CE1 choisit l’unité, lit une pesée et sait que 1 kg, c’est 1 000 g.", short: "Peser et comparer en g et en kg." } },
}, require('../_shared/fr-math-gaps-ce1.js').PAGES['G2-161']);
