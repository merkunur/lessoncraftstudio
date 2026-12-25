/** G1-005 — Tuli, Tuuli, Tulli: Listen for the Length (Finnish) (Batch fi-lit-1, Daily Teaching System, 2026-12-24; Finnish 1. luokka, the lesson fi-literacy-5). types/_shared/fi-lit-1-new.js */
'use strict';
const { makeType } = require('../_shared/fi-lit-1-new.js');

module.exports = makeType({
  id: 'G1-005', slug: 'short-or-long-sound-finnish', exerciseType: 'phonological-awareness',
  i18n: { en: { title: "Tuli, Tuuli, Tulli: Listen for the Length (Finnish)", instruction: "Choose the word that fits the picture and write it." }, fi: { title: "Tuli, tuuli ja tulli: kuuntele kestoa", instruction: "Valitse kuvaan sopiva sana ja kirjoita se." } },
  skillSentence: { fi: { full: "Oppilas kuulee, onko sanan äänne lyhyt vai pitkä, huomaa, että pituus muuttaa merkityksen, ja kirjoittaa pitkän äänteen kahdella kirjaimella.", short: "Kuulla äänteen kesto ja kirjoittaa sana sen mukaan." } },
});
