/** G2-162 — Le porte-monnaie : des euros et des centimes (Batch fr-math-gaps, Daily Teaching System, 2026-12-22; French only, CE1). Page: fr-math-gaps-ce1.js, mode 'porte'. */
'use strict';
const { makeType } = require('../_shared/fr-math-gaps-kit.js');
module.exports = makeType({
  id: 'G2-162', slug: 'euros-and-cents-purse-french', gradeBand: 'G2', exerciseType: 'money',
  i18n: { en: { title: "The Purse: Euros and Cents (French)", instruction: "Compare the two purses." }, fr: { title: "Le porte-monnaie : des euros et des centimes", instruction: "Compare les deux porte-monnaie." } },
  skillSentence: { fr: { full: "100 centimes font 1 euro : l’élève de CE1 compte des pièces et des billets, compare deux porte-monnaie et entoure ce qu’il faut pour payer le prix exact.", short: "Compter et comparer des euros et des centimes." } },
}, require('../_shared/fr-math-gaps-ce1.js').PAGES['G2-162']);
