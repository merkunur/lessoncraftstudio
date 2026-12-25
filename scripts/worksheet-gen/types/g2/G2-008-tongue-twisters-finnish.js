/** G2-008 — Finnish Tongue Twisters (Batch fi-lit-2, Daily Teaching System, 2026-12-24; Finnish 2. luokka, the unit fi2-ai-sadut-runot). types/_shared/native/_fi-lit-2-uudet.js */
'use strict';
const { makeType } = require('../_shared/native/_fi-lit-2-uudet.js');

module.exports = makeType({
  id: 'G2-008', slug: 'tongue-twisters-finnish', exerciseType: 'reading-comprehension',
  i18n: { en: { title: "Finnish Tongue Twisters", instruction: "Read the tongue twister and find the sound that returns." }, fi: { title: "Vesihiisi sihisi hississä: kiusankappaleet", instruction: "Mikä kirjain palaa usein? Lue ja sano." } },
  skillSentence: { fi: { full: "Oppilas lukee vanhoja ja uusia kiusankappaleita ensin hitaasti, sitten nopeasti, ja keksii sanoja, jotka alkavat samalla äänteellä.", short: "Tarkka lukeminen ja alkusoinnun keksiminen" } },
});
