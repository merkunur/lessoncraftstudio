/** G3-057 — Pluriels et féminins difficiles : {UNIT} (Batch fr-lit-3, Daily Teaching System, 2026-12-22; French only). fr-lit-3-types.js mode 'marques'. */
'use strict';
const { makePageType } = require('../_shared/fr-lit-3-types.js');
module.exports = makePageType({
  id: 'G3-057', slug: 'difficult-plurals-and-feminines-french', mode: 'marques', exerciseType: 'singular-plural', short: "pluriels et féminins difficiles",
  i18n: { en: { title: "Tricky French Plurals and Feminines: {UNIT}", instruction: "Sort the words by their ending." }, fr: { title: "Pluriels et féminins difficiles : {UNIT}", instruction: "Range les mots selon leur marque." } },
  skillSentence: { fr: { full: "Des bateaux, des journaux, des bijoux ; heureuse, neuve, légère : l’enfant range les mots selon leur marque, puis il transforme tout un groupe de mots.", short: "Écrire les pluriels et les féminins difficiles." } },
});
