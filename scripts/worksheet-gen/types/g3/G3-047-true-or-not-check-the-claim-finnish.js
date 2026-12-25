/** G3-047 — True or Not? Check the Claim (Batch fi-lit-3b, Daily Teaching System, 2026-12-25; Finnish 3. luokka, the unit nappaintaidot-ja-viestit-3-luokka). types/_shared/native/_fi-lit-3b-uudet.js */
'use strict';
const { makeType } = require('../_shared/native/_fi-lit-3b-uudet.js');

module.exports = makeType({
  id: 'G3-047', slug: 'true-or-not-check-the-claim-finnish', exerciseType: 'reading-comprehension',
  i18n: { en: { title: "True or Not? Check the Claim", instruction: "Read the text and check the claims against it." }, fi: { title: "Totta vai ei? Tarkista väite", instruction: "Lue teksti ja tarkista väitteet siitä." } },
  skillSentence: { fi: { full: "Oppilas tarkistaa väitteen tekstistä, huomaa, milloin asia ei selviä siitä, ja kysyy, kuka asian sanoo, mistä hän tietää ja kertooko toinen samaa.", short: "Väitteen tarkistaminen tekstistä ja lähteen arviointi" } },
});
