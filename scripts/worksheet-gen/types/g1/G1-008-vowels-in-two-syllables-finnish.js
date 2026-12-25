/** G1-008 — Lu-ke-a: A Syllable Border Between Vowels (Finnish) (Batch fi-lit-1, Daily Teaching System, 2026-12-24; Finnish 1. luokka, the lesson fi-literacy-8). types/_shared/fi-lit-1-new.js */
'use strict';
const { makeType } = require('../_shared/fi-lit-1-new.js');

module.exports = makeType({
  id: 'G1-008', slug: 'vowels-in-two-syllables-finnish', exerciseType: 'syllable-split',
  i18n: { en: { title: "Lu-ke-a: A Syllable Border Between Vowels (Finnish)", instruction: "Draw the syllable lines and count the syllables." }, fi: { title: "Lu-ke-a: tavuraja vokaalien välissä", instruction: "Vedä tavuviivat ja laske tavut." } },
  skillSentence: { fi: { full: "Oppilas jakaa sanan tavuihin myös silloin, kun raja kulkee kahden vokaalin välissä, ja erottaa sanan lu-ke-a sanasta koi-ra.", short: "Löytää tavuraja, joka on kahden vokaalin välissä." } },
});
