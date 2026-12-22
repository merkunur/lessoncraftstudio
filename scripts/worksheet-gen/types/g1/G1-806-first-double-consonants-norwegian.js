/** G1-806 — First Double Consonants: katt, ball, hytte (Norwegian) (Batch no-lit-1, Daily Teaching System, 2026-12-22; Norwegian 1. trinn, the lesson no1-nor-vokal-diftong#2). types/_shared/no-lit-1-new.js */
'use strict';
const { makeType } = require('../_shared/no-lit-1-new.js');

module.exports = makeType({
  id: 'G1-806', slug: 'first-double-consonants-norwegian', mode: 'dobbel', exerciseType: 'spelling-rules',
  i18n: { en: { title: "First Double Consonants: katt, ball, hytte (Norwegian)", instruction: "Say the word, find the twin letters and write the word." }, no: { title: "Katt, ball og hytte: to like bokstaver", instruction: "Finn de to like bokstavene i ordet." } },
  skillSentence: { no: { full: "Eleven leser og skriver ord med kort vokal og to like konsonanter, som katt, ball, sokk og hytte, og finner de to like bokstavene.", short: "Lese og skrive ord med to like bokstaver." } },
});
