/** G3-172 — Comparer et ranger jusqu’à 10 000 (Batch fr-math-gaps, Daily Teaching System, 2026-12-22; French only, CE2). Page: fr-math-gaps-ce2.js, mode 'ordonner'. */
'use strict';
const { makeType } = require('../_shared/fr-math-gaps-kit.js');
module.exports = makeType({
  id: 'G3-172', slug: 'compare-and-order-to-10000-french', gradeBand: 'G3', exerciseType: 'comparing-numbers',
  i18n: { en: { title: "Comparing and Ordering Numbers to 10,000 (French)", instruction: "Bracket, sort and order the numbers." }, fr: { title: "Comparer et ranger jusqu’à 10 000", instruction: "Encadre, trie et range les nombres." } },
  skillSentence: { fr: { full: "Ordre croissant, ordre décroissant, compris entre 4 000 et 5 000 : l’élève de CE2 compare et range des nombres jusqu’à 10 000 et résout des énigmes.", short: "Ranger et encadrer des nombres jusqu’à 10 000." } },
}, require('../_shared/fr-math-gaps-ce2.js').PAGES['G3-172']);
