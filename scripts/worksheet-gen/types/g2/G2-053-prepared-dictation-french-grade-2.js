/** G2-053 — La dictée préparée : {UNIT} (Batch fr-lit-2, Daily Teaching System, 2026-12-22; French only). fr-lit-2-langue.js mode 'dictee'. */
'use strict';
const { makePageType } = require('../_shared/fr-lit-2-langue.js');
module.exports = makePageType({
  id: 'G2-053', slug: 'prepared-dictation-french-grade-2', mode: 'dictee', exerciseType: 'write-the-word', short: "la dictée préparée",
  i18n: { en: { title: "Prepared Dictation in French: {UNIT}", instruction: "Listen, write the words and the sentence, then check." }, fr: { title: "La dictée préparée : {UNIT}", instruction: "Écoute, écris les mots et la phrase, puis relis-toi." } },
  skillSentence: { fr: { full: "Une dictée que l’on prépare : à trous, puis des mots et une phrase, enfin trois phrases. L’enfant écrit en cursive et se relit avec une liste. Texte et corrigé fournis.", short: "Écrire une dictée préparée et se relire." } },
});
