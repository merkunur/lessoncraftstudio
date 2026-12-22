/** G1-922 — Des groupes égaux : problèmes jusqu’à 30 (Batch fr-math-gaps, Daily Teaching System, 2026-12-22; French only, CP). Page: fr-math-gaps-cp.js, mode 'groupes'. */
'use strict';
const { makeType } = require('../_shared/fr-math-gaps-kit.js');
module.exports = makeType({
  id: 'G1-922', slug: 'equal-groups-word-problems-french', gradeBand: 'G1', exerciseType: 'word-problems',
  i18n: { en: { title: "Equal Groups: Word Problems to 30 (French)", instruction: "Draw or add, then answer." }, fr: { title: "Des groupes égaux : problèmes jusqu’à 30", instruction: "Dessine ou additionne, puis réponds." } },
  skillSentence: { fr: { full: "3 paquets de 7 biscuits, combien en tout ? L’élève de CP dessine ou additionne pour trouver le tout ou le nombre de groupes, avec des nombres jusqu’à 30.", short: "Résoudre un problème de groupes égaux." } },
}, require('../_shared/fr-math-gaps-plus.js').PAGES['G1-922']);
