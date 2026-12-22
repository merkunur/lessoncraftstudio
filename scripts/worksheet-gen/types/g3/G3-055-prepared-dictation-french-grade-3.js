/** G3-055 — La dictée préparée au CE2 : {UNIT} (Batch fr-lit-3, Daily Teaching System, 2026-12-22; French only). fr-lit-3-types.js mode 'dictee'. */
'use strict';
const { makePageType } = require('../_shared/fr-lit-3-types.js');
module.exports = makePageType({
  id: 'G3-055', slug: 'prepared-dictation-french-grade-3', mode: 'dictee', exerciseType: 'write-the-word', short: "la dictée préparée",
  i18n: { en: { title: "Prepared Dictation in French (Grade 3): {UNIT}", instruction: "Prepare the words, then write four sentences." }, fr: { title: "La dictée préparée au CE2 : {UNIT}", instruction: "Prépare les mots, puis écris quatre phrases." } },
  skillSentence: { fr: { full: "L’enfant prépare les mots, écrit un petit texte sous la dictée, puis se relit avec une grille : les mots, les accords, le verbe et les accents.", short: "Préparer une dictée, l’écrire et se relire." } },
});
