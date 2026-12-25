/** G2-009 — A Short Message: Who, Where and When? (Finnish) (Batch fi-lit-2, Daily Teaching System, 2026-12-24; Finnish 2. luokka, the unit fi2-ai-ohje-kirje). types/_shared/native/_fi-lit-2-uudet.js */
'use strict';
const { makeType } = require('../_shared/native/_fi-lit-2-uudet.js');

module.exports = makeType({
  id: 'G2-009', slug: 'short-message-finnish', exerciseType: 'picture-writing',
  i18n: { en: { title: "A Short Message: Who, Where and When? (Finnish)", instruction: "What is missing? Write the message." }, fi: { title: "Viesti: kuka, missä ja milloin?", instruction: "Mikä viestistä puuttuu?" } },
  skillSentence: { fi: { full: "Oppilas kirjoittaa lyhyitä viestejä kotiin ja kaverille ja tarkistaa, että lukija saa tietää, kuka kirjoittaa, missä hän on ja milloin.", short: "Lyhyen ja selkeän viestin kirjoittaminen" } },
});
