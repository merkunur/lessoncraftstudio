/** G1-063 — Il pleut. Il ne pleut pas. Quelle pluie ! (Batch fr-lit-1, Daily Teaching System, 2026-12-21; French only). fr-lit-1-pages.js mode 'negative'. */
'use strict';
const { makePageType } = require('../_shared/fr-lit-1-pages.js');
module.exports = makePageType({
  id: 'G1-063', slug: 'negative-and-exclamative-sentences-french', mode: 'negative', exerciseType: 'sentence-building', short: "ne… pas et quel… !",
  i18n: { en: { title: "French Negative and Exclamative Sentences", instruction: "Read, then change the sentence." }, fr: { title: "Il pleut. Il ne pleut pas. Quelle pluie !", instruction: "Encadre le verbe avec « ne » et « pas »." } },
  skillSentence: { fr: { full: "Il pleut, il ne pleut pas, quelle pluie ! L’enfant choisit la phrase vraie, encadre le verbe avec ne et pas, puis s’exclame avec quel ou quelle.", short: "Dire le contraire avec ne… pas et s’exclamer." } },
});
