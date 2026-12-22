/** G2-163 — Un prix avec une virgule : 2,05 € (Batch fr-math-gaps, Daily Teaching System, 2026-12-22; French only, CE1). Page: fr-math-gaps-ce1.js, mode 'virgule'. */
'use strict';
const { makeType } = require('../_shared/fr-math-gaps-kit.js');
module.exports = makeType({
  id: 'G2-163', slug: 'prices-with-a-comma-french', gradeBand: 'G2', exerciseType: 'money',
  i18n: { en: { title: "A Price with a Comma: 2,05 € (French)", instruction: "Write the price with a comma." }, fr: { title: "Un prix avec une virgule : 2,05 €", instruction: "Écris le prix avec une virgule." } },
  skillSentence: { fr: { full: "2,05 €, c’est 2 euros et 5 centimes, et non 50 : l’élève de CE1 lit et écrit des prix à virgule, les relie aux pièces et les range.", short: "Lire et écrire un prix à virgule." } },
}, require('../_shared/fr-math-gaps-ce1.js').PAGES['G2-163']);
