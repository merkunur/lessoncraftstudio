/** G1-170: Bakker, moeder en water: zo lees je lange woorden (Batch nl-lit-1, Daily Teaching System, 2026-12-22; Dutch only). nl-lit-1-new.js mode 'twee'. */
'use strict';
const { makeType } = require('../_shared/nl-lit-1-new.js');
module.exports = makeType({
  id: 'G1-170', slug: 'two-syllable-words-soft-e-dutch', mode: 'twee', exerciseType: 'syllable-reading',
  i18n: { en: { title: "Two-Syllable Words with a Soft E (Dutch)", instruction: "Mark the syllables and read the word." }, nl: { title: "Bakker, moeder en water: zo lees je lange woorden", instruction: "Zet boogjes onder de lettergrepen en lees het woord." } },
  skillSentence: { nl: { full: "Het kind zet boogjes onder de lettergrepen en leest zo lange woorden met de zachte e: bakker, moeder, water, winter. Op niveau 3 in een korte tekst.", short: "Lange woorden lezen in twee lettergrepen." } },
});
