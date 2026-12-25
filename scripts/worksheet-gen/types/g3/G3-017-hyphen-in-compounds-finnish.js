/** G3-017 — The hyphen in compound words (Finnish) (Batch fi-lit-3a, Daily Teaching System, 2026-12-24; Finnish 3. luokka, the unit oikeinkirjoitus-3-luokka). types/_shared/native/_fi-lit-3a-uudet.js */
'use strict';
const { makeType } = require('../_shared/native/_fi-lit-3a-uudet.js');

module.exports = makeType({
  id: 'G3-017', slug: 'hyphen-in-compounds-finnish', exerciseType: 'spelling-rules',
  i18n: { en: { title: "The hyphen in compound words (Finnish)", instruction: "Join the words. Do you need a hyphen?" }, fi: { title: "Linja-auto ja ilta-aurinko: yhdysmerkki", instruction: "Etsi yhdysmerkki ja vokaalit sen molemmin puolin." } },
  skillSentence: { fi: { full: "Oppilas kirjoittaa yhdyssanaan yhdysmerkin, kun osien rajalla on kaksi samaa vokaalia, ja tietää, ettei merkkiä muuten tavallisesti tarvita.", short: "Yhdysmerkin käyttö, kun sama vokaali on osien rajalla" } },
});
