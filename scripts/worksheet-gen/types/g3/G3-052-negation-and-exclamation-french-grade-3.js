/** G3-052 — Ne… jamais, ne… plus, ne… rien ; Quelle chance ! (Batch fr-lit-3, Daily Teaching System, 2026-12-22; French only). fr-lit-3-types.js mode 'negation'. */
'use strict';
const { makePageType } = require('../_shared/fr-lit-3-types.js');
module.exports = makePageType({
  id: 'G3-052', slug: 'negation-and-exclamation-french-grade-3', mode: 'negation', exerciseType: 'sentence-building', short: "ne… jamais, ne… plus, ne… rien",
  i18n: { en: { title: "French Negation and Exclamation (Grade 3)", instruction: "Choose the right negation and change the sentences." }, fr: { title: "Ne… jamais, ne… plus, ne… rien ; Quelle chance !", instruction: "Choisis la bonne négation et transforme les phrases." } },
  skillSentence: { fr: { full: "Encore ou ne… plus, toujours ou ne… jamais ? L’enfant choisit la négation qui a le bon sens, transforme des phrases et s’exclame avec quel, que ou comme.", short: "Employer la forme négative et la forme exclamative." } },
});
