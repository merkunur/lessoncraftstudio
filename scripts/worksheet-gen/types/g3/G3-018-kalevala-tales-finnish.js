/** G3-018 — Tales from the Kalevala: the Sampo and the Kantele (Batch fi-lit-3b, Daily Teaching System, 2026-12-25; Finnish 3. luokka, the unit kalevala-loitsut-ja-sananlaskut-3-luokka). types/_shared/native/_fi-lit-3b-uudet.js */
'use strict';
const { makeType } = require('../_shared/native/_fi-lit-3b-uudet.js');

module.exports = makeType({
  id: 'G3-018', slug: 'kalevala-tales-finnish', exerciseType: 'reading-comprehension',
  i18n: { en: { title: "Tales from the Kalevala: the Sampo and the Kantele", instruction: "Read the tale and answer the questions." }, fi: { title: "Kalevalan tarinoita: Sampo ja kantele", instruction: "Lue tarina ja laita tapahtumat järjestykseen." } },
  skillSentence: { fi: { full: "Oppilas tutustuu Kalevalan henkilöihin ja kahteen tärkeään esineeseen, sampoon ja kanteleeseen, ja kertoo tapahtumat oikeassa järjestyksessä.", short: "Tutustuminen Kalevalan henkilöihin, sampoon ja kanteleeseen" } },
});
