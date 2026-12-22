/** G3-184 — Produits à savoir par cœur : doubles, moitiés, 60 et 100 (Batch fr-math-gaps, Daily Teaching System, 2026-12-22; French only, CE2). Page: fr-math-gaps-ce2.js, mode 'usuels'. */
'use strict';
const { makeType } = require('../_shared/fr-math-gaps-kit.js');
module.exports = makeType({
  id: 'G3-184', slug: 'useful-products-doubles-60-100-french', gradeBand: 'G3', exerciseType: 'multiplication-tables',
  i18n: { en: { title: "Products to Know by Heart: Doubles, Halves, 60, 100 (French)", instruction: "Make 60 and 100 in several ways." }, fr: { title: "Produits à savoir par cœur : doubles, moitiés, 60 et 100", instruction: "Fais 60 et 100 de plusieurs façons." } },
  skillSentence: { fr: { full: "4 × 25 = 100, 4 × 15 = 60, la moitié de 1 200 : l’élève de CE2 apprend les produits qui servent tout le temps et les utilise dans des problèmes.", short: "Connaître des produits utiles par cœur." } },
}, require('../_shared/fr-math-gaps-ce2.js').PAGES['G3-184']);
