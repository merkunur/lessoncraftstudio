/** G2-152 — Supérieur à, inférieur à, compris entre (Batch fr-math-gaps, Daily Teaching System, 2026-12-22; French only, CE1). Page: fr-math-gaps-ce1.js, mode 'compris'. */
'use strict';
const { makeType } = require('../_shared/fr-math-gaps-kit.js');
module.exports = makeType({
  id: 'G2-152', slug: 'greater-less-between-french', gradeBand: 'G2', exerciseType: 'comparing-numbers',
  i18n: { en: { title: "Greater Than, Less Than, Between (French)", instruction: "Find the numbers between two numbers." }, fr: { title: "Supérieur à, inférieur à, compris entre", instruction: "Trouve les nombres compris entre deux nombres." } },
  skillSentence: { fr: { full: "482 est inférieur à 500 et compris entre 400 et 500 : l’élève de CE1 compare des nombres jusqu’à 1 000 et emploie les expressions exactes.", short: "Comparer avec supérieur, inférieur, compris entre." } },
}, require('../_shared/fr-math-gaps-ce1.js').PAGES['G2-152']);
