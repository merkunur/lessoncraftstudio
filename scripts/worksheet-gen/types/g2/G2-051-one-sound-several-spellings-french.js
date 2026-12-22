/** G2-051 — Un son, plusieurs écritures : {UNIT} (Batch fr-lit-2, Daily Teaching System, 2026-12-22; French only). fr-lit-2-langue.js mode 'sons'. */
'use strict';
const { makePageType } = require('../_shared/fr-lit-2-langue.js');
module.exports = makePageType({
  id: 'G2-051', slug: 'one-sound-several-spellings-french', mode: 'sons', exerciseType: 'spelling-rules', short: "un son, plusieurs écritures",
  i18n: { en: { title: "One Sound, Several Spellings in French: {UNIT}", instruction: "Write the missing letters, then choose the right spelling." }, fr: { title: "Un son, plusieurs écritures : {UNIT}", instruction: "Écris les lettres qui manquent, puis choisis la bonne écriture." } },
  skillSentence: { fr: { full: "Le même son, plusieurs écritures : l’enfant range des mots en colonnes, complète des images, puis un petit texte, et il explique comment il a choisi les lettres.", short: "Choisir la bonne écriture d’un son." } },
});
