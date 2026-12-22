/** G1-806 — First Double Consonants: katt, ball, hytte (Norwegian) (Batch no-lit-1, Daily Teaching System, 2026-12-22; Norwegian 1. trinn, the lesson no1-nor-vokal-diftong#2). types/_shared/no-lit-1-new.js */
'use strict';
const { makeType } = require('../_shared/no-lit-1-new.js');

module.exports = makeType({
  id: 'G1-806', slug: 'first-double-consonants-norwegian', mode: 'dobbel', exerciseType: 'writing',
  i18n: { en: { title: 'First Double Consonants: katt, ball, hytte (Norwegian)', instruction: 'Say the word, find the twin letters and write the word.' }, no: { title: 'Katt, ball og hytte: to like bokstaver', instruction: 'Si ordet, finn de to like bokstavene, og skriv ordet.' } },
  skillSentence: { no: { full: 'leser og skriver korte ord med to like konsonanter etter en kort vokal, som katt, ball, sokk og hytte', short: 'lese og skrive ord med to like bokstaver' } },
});
