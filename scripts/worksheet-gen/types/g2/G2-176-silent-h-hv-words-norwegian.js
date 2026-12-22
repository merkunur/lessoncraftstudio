/** G2-176 — Silent h: Words with hv (Norwegian) (Batch no-lit-2, Daily Teaching System, 2026-12-22; Norwegian 2. trinn, the lesson no2-nor-stumme#2). types/_shared/no-lit-2-new.js */
'use strict';
const { makeType } = require('../_shared/no-lit-2-new.js');

module.exports = makeType({
  id: 'G2-176', slug: 'silent-h-hv-words-norwegian', exerciseType: 'spelling-rules',
  i18n: { en: { title: "Silent h: Words with hv (Norwegian)", instruction: "Say the word and choose the spelling with hv or v." }, no: { title: "Hva, hvem og hvor: ord med hv", instruction: "Velg riktig ord: hv eller v?" } },
  skillSentence: { no: { full: "Eleven lærer at vi ikke hører h-en foran v i ord som hva, hvor og hval, og skriver spørreordene og andre vanlige ord med hv.", short: "Skrive ord med hv." } },
});
