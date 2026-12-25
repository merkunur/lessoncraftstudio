/** G3-016 — With j or without: lukija or lattia? (Finnish) (Batch fi-lit-3a, Daily Teaching System, 2026-12-24; Finnish 3. luokka, the unit oikeinkirjoitus-3-luokka). types/_shared/native/_fi-lit-3a-uudet.js */
'use strict';
const { makeType } = require('../_shared/native/_fi-lit-3a-uudet.js');

module.exports = makeType({
  id: 'G3-016', slug: 'with-j-or-without-finnish', exerciseType: 'spelling-rules',
  i18n: { en: { title: "With j or without: lukija or lattia? (Finnish)", instruction: "Decide if the word needs the letter j. Is it somebody who does something?" }, fi: { title: "Lukija vai lattia: -ija vai -ia?", instruction: "Katso kuvaa ja valitse oikein kirjoitettu sana." } },
  skillSentence: { fi: { full: "Oppilas päättelee merkityksestä, tarvitaanko sanan loppuun j: tekijällä se on, kuten sanassa lukija, mutta sanassa lattia sitä ei ole.", short: "Tekijää tarkoittavan sanan erottaminen -ia-loppuisesta" } },
});
