/** G3-180 — Les contenances : litre, décilitre, centilitre (Batch fr-math-gaps, Daily Teaching System, 2026-12-22; French only, CE2). Page: fr-math-gaps-ce2.js, mode 'contenances'. */
'use strict';
const { makeType } = require('../_shared/fr-math-gaps-kit.js');
module.exports = makeType({
  id: 'G3-180', slug: 'litre-decilitre-centilitre-french', gradeBand: 'G3', exerciseType: 'measurement',
  i18n: { en: { title: "Capacity: Litre, Decilitre, Centilitre (French)", instruction: "Write in L, dL or cL." }, fr: { title: "Les contenances : litre, décilitre, centilitre", instruction: "Écris en L, dL ou cL." } },
  skillSentence: { fr: { full: "1 L = 10 dL = 100 cL : l’élève de CE2 estime la contenance d’un verre ou d’un seau, lit une graduation et compare des contenances.", short: "Employer les unités L, dL et cL." } },
}, require('../_shared/fr-math-gaps-ce2.js').PAGES['G3-180']);
