/** G2-058 — Je réécris un texte avec une contrainte (Batch fr-lit-2, Daily Teaching System, 2026-12-22; French only). fr-lit-2-langue.js mode 'contrainte'. */
'use strict';
const { makePageType } = require('../_shared/fr-lit-2-langue.js');
module.exports = makePageType({
  id: 'G2-058', slug: 'rewrite-with-a-constraint-french', mode: 'contrainte', exerciseType: 'picture-writing', short: "je réécris avec une contrainte",
  i18n: { en: { title: "Rewriting a Short French Text with One Change", instruction: "Change to the plural and rewrite the text." }, fr: { title: "Je réécris un texte avec une contrainte", instruction: "Passe au pluriel et réécris le texte." } },
  skillSentence: { fr: { full: "Léo devient Léa, il devient ils, un nouveau personnage arrive : l’enfant change une chose dans un petit texte et réécrit tous les mots qui changent avec elle.", short: "Réécrire un petit texte en changeant une chose." } },
});
