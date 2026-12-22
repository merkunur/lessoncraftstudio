/** G1-909 — Le mètre et le centimètre : m et cm (Batch fr-math-gaps, Daily Teaching System, 2026-12-22; French only, CP). Page: fr-math-gaps-cp.js, mode 'metre'. */
'use strict';
const { makeType } = require('../_shared/fr-math-gaps-kit.js');
module.exports = makeType({
  id: 'G1-909', slug: 'metre-and-centimetre-french', gradeBand: 'G1', exerciseType: 'measurement',
  i18n: { en: { title: "Metre and Centimetre (French)", instruction: "Find the possible length and complete 1 m." }, fr: { title: "Le mètre et le centimètre : m et cm", instruction: "Trouve la longueur possible et complète 1 m." } },
  skillSentence: { fr: { full: "Un crayon en centimètres, un bus en mètres : l’élève de CP choisit l’unité, retient des longueurs de référence et sait que 1 m, c’est 100 cm.", short: "Choisir entre mètre et centimètre." } },
}, require('../_shared/fr-math-gaps-cp.js').PAGES['G1-909']);
