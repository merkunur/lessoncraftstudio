/** G1-911 — Lourd, léger, même masse : je compare (Batch fr-math-gaps, Daily Teaching System, 2026-12-22; French only, CP). Page: fr-math-gaps-cp.js, mode 'masse'. */
'use strict';
const { makeType } = require('../_shared/fr-math-gaps-kit.js');
module.exports = makeType({
  id: 'G1-911', slug: 'heavy-light-balance-words-french', gradeBand: 'G1', exerciseType: 'measurement',
  i18n: { en: { title: "Heavy, Light, Same Weight (French)", instruction: "Compare the weights, then write the word." }, fr: { title: "Lourd, léger, même masse : je compare", instruction: "Compare les masses, puis écris le mot." } },
  skillSentence: { fr: { full: "La citrouille est plus lourde que la fraise : l’élève de CP lit une balance, emploie plus lourd, plus léger, même masse et range trois objets.", short: "Comparer des masses avec les mots justes." } },
}, require('../_shared/fr-math-gaps-cp.js').PAGES['G1-911']);
