/** G1-003 — What Is It? Riddles (Finnish) (Batch fi-lit-1, Daily Teaching System, 2026-12-24; Finnish 1. luokka, the lesson fi-literacy-3). types/_shared/fi-lit-1-new.js */
'use strict';
const { makeType } = require('../_shared/fi-lit-1-new.js');

module.exports = makeType({
  id: 'G1-003', slug: 'riddles-finnish', exerciseType: 'reading-comprehension',
  i18n: { en: { title: "What Is It? Riddles (Finnish)", instruction: "Read the riddle and find its picture." }, fi: { title: "Mikä se on? Arvoituksia", instruction: "Lue arvoitus ja etsi sen kuva." } },
  skillSentence: { fi: { full: "Oppilas lukee tai kuulee arvoituksen vihjeet, päättelee niistä yhden vastauksen ja keksii itse arvoituksen, jossa on kaksi vihjettä.", short: "Päätellä vastaus vihjeistä ja keksiä oma arvoitus." } },
});
