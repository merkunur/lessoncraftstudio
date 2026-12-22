/** G2-151 — Des plaques de 100, des carnets de 10 : grandes collections (Batch fr-math-gaps, Daily Teaching System, 2026-12-22; French only, CE1). Page: fr-math-gaps-ce1.js, mode 'centaines'. */
'use strict';
const { makeType } = require('../_shared/fr-math-gaps-kit.js');
module.exports = makeType({
  id: 'G2-151', slug: 'hundreds-tens-ones-collections-french', gradeBand: 'G2', exerciseType: 'base-ten',
  i18n: { en: { title: "Hundreds, Tens and Ones: Big Collections (French)", instruction: "Write the number and prepare collections." }, fr: { title: "Des plaques de 100, des carnets de 10 : grandes collections", instruction: "Écris le nombre et prépare des collections." } },
  skillSentence: { fr: { full: "2 plaques, 13 carnets et 5 timbres, combien en tout ? L’élève de CE1 dénombre et prépare des collections jusqu’à 1 000 avec des centaines et des dizaines.", short: "Compter par centaines, dizaines et unités." } },
}, require('../_shared/fr-math-gaps-ce1.js').PAGES['G2-151']);
