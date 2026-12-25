/** G3-019 — Write a Spell: Alliteration, Repetition and Beat (Batch fi-lit-3b, Daily Teaching System, 2026-12-25; Finnish 3. luokka, the unit kalevala-loitsut-ja-sananlaskut-3-luokka). types/_shared/native/_fi-lit-3b-uudet.js */
'use strict';
const { makeType } = require('../_shared/native/_fi-lit-3b-uudet.js');

module.exports = makeType({
  id: 'G3-019', slug: 'write-a-spell-finnish', exerciseType: 'picture-writing',
  i18n: { en: { title: "Write a Spell: Alliteration, Repetition and Beat", instruction: "Read the old spell and write your own." }, fi: { title: "Loitsu: alkusointu, toisto ja poljento", instruction: "Lue loitsu, etsi alkusoinnut ja kirjoita oma loitsu." } },
  skillSentence: { fi: { full: "Oppilas löytää vanhasta loitsusta alkusoinnun ja toiston, taputtaa sen poljennon ja kirjoittaa samoilla keinoilla oman ystävällisen loitsun.", short: "Alkusoinnun ja toiston löytäminen ja oman loitsun kirjoittaminen" } },
});
