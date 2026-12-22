/** G3-064 — Une minute, un thème : le plus de mots possible (Batch fr-lit-3, Daily Teaching System, 2026-12-22; French only). fr-lit-3-types.js mode 'fluence'. */
'use strict';
const { makePageType } = require('../_shared/fr-lit-3-types.js');
module.exports = makePageType({
  id: 'G3-064', slug: 'word-fluency-by-theme-french', mode: 'fluence', exerciseType: 'cloze', short: "une minute, un thème",
  i18n: { en: { title: "One Minute, One Theme: French Word Fluency", instruction: "Write fast, then sort your words into three columns." }, fr: { title: "Une minute, un thème : le plus de mots possible", instruction: "Écris vite, puis range tes mots en trois colonnes." } },
  skillSentence: { fr: { full: "La forêt, la mer, la cuisine : en une minute, l’enfant écrit tous les mots qui lui viennent, les compte, les range et en réemploie cinq dans un petit texte.", short: "Trouver vite beaucoup de mots sur un thème." } },
});
