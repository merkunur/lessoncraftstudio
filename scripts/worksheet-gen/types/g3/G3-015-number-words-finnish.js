/** G3-015 — Number words: three, third and three cats (Finnish) (Batch fi-lit-3a, Daily Teaching System, 2026-12-24; Finnish 3. luokka, the unit sanaluokat-3-luokka-numeraalit-ja-pronominit). types/_shared/native/_fi-lit-3a-uudet.js */
'use strict';
const { makeType } = require('../_shared/native/_fi-lit-3a-uudet.js');

module.exports = makeType({
  id: 'G3-015', slug: 'number-words-finnish', exerciseType: 'word-classes',
  i18n: { en: { title: "Number words: three, third and three cats (Finnish)", instruction: "Find the number words and write them out." }, fi: { title: "Numeraali: kolme, kolmas ja kolme kissaa", instruction: "Päättele, kertooko sana, kuinka monta vai monesko." } },
  skillSentence: { fi: { full: "Oppilas tunnistaa numeraalit, kirjoittaa lukuja sanoina, lukee järjestysluvut ja käyttää sanaa oikeassa muodossa luvun jäljessä.", short: "Lukujen kirjoittaminen sanoina ja sanan muoto luvun jäljessä" } },
});
