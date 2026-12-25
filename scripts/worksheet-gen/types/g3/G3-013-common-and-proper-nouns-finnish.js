/** G3-013 — Common noun or proper noun? (Finnish) (Batch fi-lit-3a, Daily Teaching System, 2026-12-24; Finnish 3. luokka, the unit substantiivi-ja-adjektiivi-3-luokka). types/_shared/native/_fi-lit-3a-uudet.js */
'use strict';
const { makeType } = require('../_shared/native/_fi-lit-3a-uudet.js');

module.exports = makeType({
  id: 'G3-013', slug: 'common-and-proper-nouns-finnish', exerciseType: 'word-classes',
  i18n: { en: { title: "Common noun or proper noun? (Finnish)", instruction: "Sort common nouns and proper nouns and use the capital letter." }, fi: { title: "Yleisnimi vai erisnimi?", instruction: "Lajittele sanat yleisnimiin ja erisnimiin." } },
  skillSentence: { fi: { full: "Oppilas erottaa yleisnimen, joka sopii kaikkiin samanlaisiin, erisnimestä, joka kuuluu vain yhdelle, ja kirjoittaa erisnimen isolla.", short: "Yleisnimen ja erisnimen erottaminen ja iso alkukirjain" } },
});
