/** G2-007 — I Write My Own Fairy Tale (Finnish) (Batch fi-lit-2, Daily Teaching System, 2026-12-24; Finnish 2. luokka, the unit fi2-ai-sadut-runot). types/_shared/native/_fi-lit-2-uudet.js */
'use strict';
const { makeType } = require('../_shared/native/_fi-lit-2-uudet.js');

module.exports = makeType({
  id: 'G2-007', slug: 'write-a-short-fairy-tale-finnish', exerciseType: 'picture-writing',
  i18n: { en: { title: "I Write My Own Fairy Tale (Finnish)", instruction: "Choose cards and write a fairy tale." }, fi: { title: "Kirjoitan oman sadun", instruction: "Valitse kortit. Piirrä ja kirjoita satu." } },
  skillSentence: { fi: { full: "Oppilas valitsee korteista päähenkilön, paikan, taikaesineen ja pulman ja kirjoittaa sadun, joka alkaa sanoilla Olipa kerran.", short: "Oman sadun suunnitteleminen ja kirjoittaminen" } },
});
