/** G1-912 — La monnaie : compter, payer et rendre des euros (Batch fr-math-gaps, Daily Teaching System, 2026-12-22; French only, CP). Page: fr-math-gaps-cp.js, mode 'euros'. */
'use strict';
const { makeType } = require('../_shared/fr-math-gaps-kit.js');
module.exports = makeType({
  id: 'G1-912', slug: 'pay-in-euros-french', gradeBand: 'G1', exerciseType: 'money',
  i18n: { en: { title: "Money: Counting, Paying and Giving Change in Euros (French)", instruction: "Circle what you need to pay." }, fr: { title: "La monnaie : compter, payer et rendre des euros", instruction: "Entoure ce qu’il faut pour payer." } },
  skillSentence: { fr: { full: "Des pièces de 1 € et 2 €, des billets de 5 €, 10 € et 20 € : l’élève de CP compte une somme, paie le prix exact, compare des prix et rend la monnaie.", short: "Payer et rendre la monnaie en euros." } },
}, require('../_shared/fr-math-gaps-cp.js').PAGES['G1-912']);
