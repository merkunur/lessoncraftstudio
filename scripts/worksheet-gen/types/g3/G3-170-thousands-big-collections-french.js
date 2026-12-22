/** G3-170 — De grandes collections : milliers, centaines, dizaines (Batch fr-math-gaps, Daily Teaching System, 2026-12-22; French only, CE2). Page: fr-math-gaps-ce2.js, mode 'milliers'. */
'use strict';
const { makeType } = require('../_shared/fr-math-gaps-kit.js');
module.exports = makeType({
  id: 'G3-170', slug: 'thousands-big-collections-french', gradeBand: 'G3', exerciseType: 'base-ten',
  i18n: { en: { title: "Big Collections: Thousands, Hundreds, Tens (French)", instruction: "Write the number: the groups are in a mixed order." }, fr: { title: "De grandes collections : milliers, centaines, dizaines", instruction: "Écris le nombre : les groupes sont dans le désordre." } },
  skillSentence: { fr: { full: "Des lots de 100 feuilles, des caisses de 10 pommes : l’élève de CE2 dénombre et prépare des collections jusqu’à 10 000 et sait que 10 centaines font 1 millier.", short: "Compter par milliers, centaines et dizaines." } },
}, require('../_shared/fr-math-gaps-ce2.js').PAGES['G3-170']);
