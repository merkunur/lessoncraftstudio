/** G1-001 — A or Ä, O or Ö, U or Y? (Finnish) (Batch fi-lit-1, Daily Teaching System, 2026-12-24; Finnish 1. luokka, the lesson fi-literacy-1). types/_shared/fi-lit-1-new.js */
'use strict';
const { makeType } = require('../_shared/fi-lit-1-new.js');

module.exports = makeType({
  id: 'G1-001', slug: 'front-or-back-vowel-finnish', exerciseType: 'phonological-awareness',
  i18n: { en: { title: "A or Ä, O or Ö, U or Y? (Finnish)", instruction: "Listen to the vowel and write the letter that is missing." }, fi: { title: "A vai ä, o vai ö, u vai y?", instruction: "Kirjoita puuttuva vokaali ja kuuntele tarkasti." } },
  skillSentence: { fi: { full: "Oppilas kuulee sanassa eron vokaalien a ja ä, o ja ö sekä u ja y välillä ja kirjoittaa sanaan sen vokaalin, jonka kuulee.", short: "Kuulla ja kirjoittaa oikein vokaaliparit a–ä, o–ö ja u–y." } },
});
