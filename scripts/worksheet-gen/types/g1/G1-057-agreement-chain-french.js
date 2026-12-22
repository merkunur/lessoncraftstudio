/** G1-057 — La chaîne d’accords : un petit chat, les petits chats (Batch fr-lit-1, Daily Teaching System, 2026-12-21; French only). fr-lit-1-pages.js mode 'accord'. */
'use strict';
const { makePageType } = require('../_shared/fr-lit-1-pages.js');
module.exports = makePageType({
  id: 'G1-057', slug: 'agreement-chain-french', mode: 'accord', exerciseType: 'singular-plural', short: "la chaîne d’accords",
  i18n: { en: { title: "French Agreement: un petit chat, les petits chats", instruction: "Make the words of the group agree." }, fr: { title: "La chaîne d’accords : un petit chat, les petits chats", instruction: "Accorde les mots : un seul ou plusieurs." } },
  skillSentence: { fr: { full: "Un petit chat, une petite souris, les petits chats : l’enfant accorde le déterminant, l’adjectif et le nom, puis écrit tout le groupe avec ses marques.", short: "Accorder le déterminant, l’adjectif et le nom." } },
});
