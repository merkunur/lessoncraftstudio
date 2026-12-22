/** G1-052 — Je lis avec {UNIT} (Batch fr-lit-1, Daily Teaching System, 2026-12-21; French only). fr-lit-1-son.js mode 'lire'. */
'use strict';
const { makeSonType } = require('../_shared/fr-lit-1-son.js');
module.exports = makeSonType({
  id: 'G1-052', slug: 'reading-with-new-letters-french', mode: 'lire', exerciseType: 'syllable-reading',
  i18n: { en: { title: "I Read with {UNIT} (French)", instruction: "Read syllables, words and a short text with the letters learned so far." }, fr: { title: "Je lis avec {UNIT}", instruction: "Lis à voix haute, puis écris ce que tu entends." } },
  skillSentence: { fr: { full: "L’enfant lit des syllabes, des mots, puis un petit texte fait seulement avec les lettres déjà apprises, et il écrit deux ou trois mots sous la dictée.", short: "Lire des syllabes, des mots et un texte avec les lettres apprises." } },
});
