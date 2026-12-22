/** G1-055 — Ma voix suit la ponctuation (Batch fr-lit-1, Daily Teaching System, 2026-12-21; French only). fr-lit-1-pages.js mode 'ponct'. */
'use strict';
const { makePageType } = require('../_shared/fr-lit-1-pages.js');
module.exports = makePageType({
  id: 'G1-055', slug: 'voice-follows-punctuation-french', mode: 'ponct', exerciseType: 'capitals-punctuation', short: "ma voix suit la ponctuation",
  i18n: { en: { title: "My Voice Follows the Punctuation (French)", instruction: "Look at the end mark, then read with the right voice." }, fr: { title: "Ma voix suit la ponctuation", instruction: "Regarde le signe de la fin, puis lis avec le bon ton." } },
  skillSentence: { fr: { full: "La voix descend au point, elle monte à la question : l’enfant regarde le signe de la fin, lit la phrase avec le bon ton et joue un dialogue à deux.", short: "Lire une phrase avec le ton de sa ponctuation." } },
});
