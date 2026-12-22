/** G3-059 — Pourquoi n’y a-t-il pas d’accent dans « belle » ? (Batch fr-lit-3, Daily Teaching System, 2026-12-22; French only). fr-lit-3-types.js mode 'accents'. */
'use strict';
const { makePageType } = require('../_shared/fr-lit-3-types.js');
module.exports = makePageType({
  id: 'G3-059', slug: 'accents-in-closed-syllables-french', mode: 'accents', exerciseType: 'spelling-rules', short: "pourquoi pas d’accent dans « belle » ?",
  i18n: { en: { title: "French Accents: Why Is There No Accent in “belle”?", instruction: "Look at the end of the syllable: accent or no accent?" }, fr: { title: "Pourquoi n’y a-t-il pas d’accent dans « belle » ?", instruction: "Regarde la fin de la syllabe : accent ou pas ?" } },
  skillSentence: { fr: { full: "Mère a un accent, belle n’en a pas : l’enfant coupe le mot en syllabes, regarde la lettre qui suit le e et décide s’il faut un accent.", short: "Savoir quand le e prend un accent." } },
});
