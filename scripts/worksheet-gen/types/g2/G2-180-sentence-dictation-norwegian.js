/** G2-180 — Sentence Dictation: Listen, Write, Correct (Norwegian) (Batch no-lit-2, Daily Teaching System, 2026-12-22; Norwegian 2. trinn, the lesson no2-nor-stumme#8). types/_shared/no-lit-2-new.js */
'use strict';
const { makeType } = require('../_shared/no-lit-2-new.js');

module.exports = makeType({
  id: 'G2-180', slug: 'sentence-dictation-norwegian', exerciseType: 'write-the-word',
  i18n: { en: { title: "Sentence Dictation: Listen, Write, Correct (Norwegian)", instruction: "Listen to the sentence, write it and correct it yourself." }, no: { title: "Setningsdiktat: hør, skriv og rett", instruction: "Hør på setningen, og skriv ordet som mangler." } },
  skillSentence: { no: { full: "Læreren leser setninger med stumme bokstaver og huskeord. Eleven skriver dem, retter med fasiten og velger ord å øve på.", short: "Skrive setninger etter diktat og rette selv." } },
});
