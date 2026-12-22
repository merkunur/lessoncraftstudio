/** G1-921 — La monnaie : comparer et composer des sommes en euros (Batch fr-math-gaps, Daily Teaching System, 2026-12-22; French only, CP). Page: fr-math-gaps-cp.js, mode 'composer'. */
'use strict';
const { makeType } = require('../_shared/fr-math-gaps-kit.js');
module.exports = makeType({
  id: 'G1-921', slug: 'compare-and-make-amounts-in-euros-french', gradeBand: 'G1', exerciseType: 'money',
  i18n: { en: { title: "Money: Comparing and Making Amounts in Euros (French)", instruction: "Compare the two purses." }, fr: { title: "La monnaie : comparer et composer des sommes en euros", instruction: "Compare les deux porte-monnaie." } },
  skillSentence: { fr: { full: "10 pièces de 1 € valent un billet de 10 € : l’élève de CP échange, compare deux porte-monnaie et compose une somme en euros de plusieurs façons.", short: "Comparer et composer des sommes en euros." } },
}, require('../_shared/fr-math-gaps-plus.js').PAGES['G1-921']);
