/** G1-917 — Des points alignés : je vérifie avec la règle (Batch fr-math-gaps, Daily Teaching System, 2026-12-22; French only, CP). Page: fr-math-gaps-cp.js, mode 'alignes'. */
'use strict';
const { makeType } = require('../_shared/fr-math-gaps-kit.js');
module.exports = makeType({
  id: 'G1-917', slug: 'points-in-a-line-ruler-french', gradeBand: 'G1', exerciseType: 'geometry',
  i18n: { en: { title: "Points in a Line: Check with a Ruler (French)", instruction: "Circle the points in line with A and B." }, fr: { title: "Des points alignés : je vérifie avec la règle", instruction: "Entoure les points alignés avec A et B." } },
  skillSentence: { fr: { full: "Ces trois points sont-ils alignés ? L’élève de CP regarde, vérifie avec la règle, trace le trait qui passe par deux points et place un autre point.", short: "Repérer et vérifier des points alignés." } },
}, require('../_shared/fr-math-gaps-cp.js').PAGES['G1-917']);
