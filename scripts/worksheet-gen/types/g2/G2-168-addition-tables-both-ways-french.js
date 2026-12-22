/** G2-168 — Les tables d’addition dans les deux sens (Batch fr-math-gaps, Daily Teaching System, 2026-12-22; French only, CE1). Page: fr-math-gaps-ce1.js, mode 'tables'. */
'use strict';
const { makeType } = require('../_shared/fr-math-gaps-kit.js');
module.exports = makeType({
  id: 'G2-168', slug: 'addition-tables-both-ways-french', gradeBand: 'G2', exerciseType: 'mental-math',
  i18n: { en: { title: "Addition Tables Both Ways (French)", instruction: "Write the missing number." }, fr: { title: "Les tables d’addition dans les deux sens", instruction: "Écris le nombre qui manque." } },
  skillSentence: { fr: { full: "8 + 6 = 14, et 14, c’est 8 + 6 : l’élève de CE1 apprend les tables d’addition dans les deux sens et trouve vite le nombre qui manque dans un calcul.", short: "Savoir les tables d’addition dans les deux sens." } },
}, require('../_shared/fr-math-gaps-plus.js').PAGES['G2-168']);
