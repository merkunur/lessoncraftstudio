/** G2-061 — Familier, courant ou soutenu ? À qui est-ce que je parle ? (Batch fr-lit-2, Daily Teaching System, 2026-12-22; French only). fr-lit-2-langue.js mode 'niveaux'. */
'use strict';
const { makePageType } = require('../_shared/fr-lit-2-langue.js');
module.exports = makePageType({
  id: 'G2-061', slug: 'familiar-everyday-formal-french', mode: 'niveaux', exerciseType: 'synonyms', short: "familier, courant ou soutenu",
  i18n: { en: { title: "Informal, Everyday or Formal French Words", instruction: "Sort the words into three levels of language." }, fr: { title: "Familier, courant ou soutenu ? À qui est-ce que je parle ?", instruction: "Range les mots en trois niveaux de langue." } },
  skillSentence: { fr: { full: "Une bagnole, une voiture, une automobile : l’enfant range les mots en trois niveaux de langue et réécrit une phrase familière pour parler à la directrice ou au maire.", short: "Choisir ses mots selon la personne." } },
});
