/** G3-020 — Whose Picture, Whose Text? Ask First (Batch fi-lit-3b, Daily Teaching System, 2026-12-25; Finnish 3. luokka, the unit nappaintaidot-ja-viestit-3-luokka). types/_shared/native/_fi-lit-3b-uudet.js */
'use strict';
const { makeType } = require('../_shared/native/_fi-lit-3b-uudet.js');

module.exports = makeType({
  id: 'G3-020', slug: 'whose-picture-whose-text-finnish', exerciseType: 'reading-comprehension',
  i18n: { en: { title: "Whose Picture, Whose Text? Ask First", instruction: "Read the situations and decide what you have to do." }, fi: { title: "Kenen kuva, kenen teksti? Kysy lupa", instruction: "Lue tilanteet ja päätä, tarvitsetko luvan." } },
  skillSentence: { fi: { full: "Oppilas miettii, kenen tekemä kuva tai teksti on ja kuka kuvassa näkyy, kysyy käyttöön luvan ja kertoo tekijän nimen työnsä yhteydessä.", short: "Luvan kysyminen ja tekijän nimen kertominen" } },
});
