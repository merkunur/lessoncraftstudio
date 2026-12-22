/** G2-177 — Silent t and g: huset, det, hyggelig (Norwegian) (Batch no-lit-2, Daily Teaching System, 2026-12-22; Norwegian 2. trinn, the lesson no2-nor-stumme#4). types/_shared/no-lit-2-new.js */
'use strict';
const { makeType } = require('../_shared/no-lit-2-new.js');

module.exports = makeType({
  id: 'G2-177', slug: 'silent-t-and-g-norwegian', exerciseType: 'spelling-rules',
  i18n: { en: { title: "Silent t and g: huset, det, hyggelig (Norwegian)", instruction: "Find the silent letter at the end and write the word." }, no: { title: "Huset, det og hyggelig: stum t og g", instruction: "Finn den stumme bokstaven, og velg riktig ord." } },
  skillSentence: { no: { full: "Eleven skriver t-en vi ikke hører i huset og det, og g-en vi ikke hører i ord som slutter på -ig, som hyggelig og viktig.", short: "Skrive stum t og stum g." } },
});
