/** G1-053 — Dictée : {UNIT} (Batch fr-lit-1, Daily Teaching System, 2026-12-21; French only). fr-lit-1-pages.js mode 'dictee'. */
'use strict';
const { makePageType } = require('../_shared/fr-lit-1-pages.js');
module.exports = makePageType({
  id: 'G1-053', slug: 'dictation-french', mode: 'dictee', exerciseType: 'write-the-word', short: "dictée",
  i18n: { en: { title: "French Dictation: {UNIT}", instruction: "Listen, write in cursive, then check your work." }, fr: { title: "Dictée : {UNIT}", instruction: "Écoute et écris les mots, puis relis-toi." } },
  skillSentence: { fr: { full: "Syllabes, mots, puis phrases : l’enfant écoute, répète, écrit en cursive et se relit avec le modèle. Les lettres muettes sont dites avant la dictée.", short: "Écrire sous la dictée, puis se relire." } },
});
