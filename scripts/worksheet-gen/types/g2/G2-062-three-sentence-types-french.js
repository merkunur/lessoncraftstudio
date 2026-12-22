/** G2-062 — Je raconte, je demande, j’ordonne : les types de phrases (Batch fr-lit-2, Daily Teaching System, 2026-12-22; French only). fr-lit-2-langue.js mode 'types'. */
'use strict';
const { makePageType } = require('../_shared/fr-lit-2-langue.js');
module.exports = makePageType({
  id: 'G2-062', slug: 'three-sentence-types-french', mode: 'types', exerciseType: 'capitals-punctuation', short: "les trois types de phrases",
  i18n: { en: { title: "Three French Sentence Types: Statement, Question, Command", instruction: "Name the type of sentence, then write questions." }, fr: { title: "Je raconte, je demande, j’ordonne : les types de phrases", instruction: "Reconnais le type de la phrase, puis pose des questions." } },
  skillSentence: { fr: { full: "Raconter, demander ou donner un ordre : l’enfant reconnaît la phrase déclarative, interrogative ou impérative, puis transforme la même phrase d’un type à l’autre.", short: "Reconnaître et écrire les trois types de phrases." } },
});
