/** G2-052 — c ou ç ? g, ge ou gu ? La lettre qui suit décide (Batch fr-lit-2, Daily Teaching System, 2026-12-22; French only). fr-lit-2-langue.js mode 'regles'. */
'use strict';
const { makePageType } = require('../_shared/fr-lit-2-langue.js');
module.exports = makePageType({
  id: 'G2-052', slug: 'c-cedilla-ge-gu-french', mode: 'regles', exerciseType: 'spelling-rules', short: "c ou ç, g, ge ou gu",
  i18n: { en: { title: "French Spelling: c or ç, g, ge or gu", instruction: "Write g or ge: look at the vowel that follows." }, fr: { title: "c ou ç ? g, ge ou gu ? La lettre qui suit décide", instruction: "Écris « g » ou « ge » : regarde la voyelle qui suit." } },
  skillSentence: { fr: { full: "Garçon, pigeon, guitare : pourquoi une cédille, un « e » ou un « u » ? L’enfant regarde la voyelle qui suit, choisit la bonne écriture et écrit le mot de l’image.", short: "Choisir entre c et ç, g, ge et gu." } },
});
