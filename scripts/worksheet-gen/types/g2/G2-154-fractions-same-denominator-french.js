/** G2-154 — Fractions : numérateur, dénominateur, sommes, différences (Batch fr-math-gaps, Daily Teaching System, 2026-12-22; French only, CE1). Page: fr-math-gaps-ce1.js, mode 'fractions'. */
'use strict';
const { makeType } = require('../_shared/fr-math-gaps-kit.js');
module.exports = makeType({
  id: 'G2-154', slug: 'fractions-same-denominator-french', gradeBand: 'G2', exerciseType: 'fractions',
  i18n: { en: { title: "Fractions with the Same Denominator (French)", instruction: "Add and subtract fractions." }, fr: { title: "Fractions : numérateur, dénominateur, sommes, différences", instruction: "Additionne et soustrais des fractions." } },
  skillSentence: { fr: { full: "Deux cinquièmes plus un cinquième, c’est trois cinquièmes : l’élève de CE1 emploie numérateur et dénominateur et calcule avec des bandes coloriées.", short: "Ajouter des fractions de même dénominateur." } },
}, require('../_shared/fr-math-gaps-ce1.js').PAGES['G2-154']);
