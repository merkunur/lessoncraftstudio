/** G2-158 — Calculer 13 × 7 en coupant 13 en 10 et 3 (Batch fr-math-gaps, Daily Teaching System, 2026-12-22; French only, CE1). Page: fr-math-gaps-ce1.js, mode 'distrib'. */
'use strict';
const { makeType } = require('../_shared/fr-math-gaps-kit.js');
module.exports = makeType({
  id: 'G2-158', slug: 'split-to-multiply-13-times-7-french', gradeBand: 'G2', exerciseType: 'arrays-multiplication',
  i18n: { en: { title: "Splitting to Multiply: 13 × 7 (French)", instruction: "Split the number and add the two products." }, fr: { title: "Calculer 13 × 7 en coupant 13 en 10 et 3", instruction: "Coupe le nombre et ajoute les deux produits." } },
  skillSentence: { fr: { full: "13 × 7, c’est 10 × 7 et 3 × 7 : l’élève de CE1 coupe un rectangle de carreaux en deux morceaux, calcule chaque produit et les ajoute.", short: "Multiplier en décomposant le grand nombre." } },
}, require('../_shared/fr-math-gaps-ce1.js').PAGES['G2-158']);
