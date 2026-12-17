/** G3-451 — Satzarten und Satzzeichen (Batch DE-LIT-C2, Daily Teaching System, 2026-12-17; German only). lit-de-c2.js mode 'satzart'. */
'use strict';
const { makeLitC2Type } = require('../_shared/lit-de-c2.js');
module.exports = makeLitC2Type({
  id: "G3-451", slug: "sentence-types-and-punctuation", mode: "satzart", band: "G3", exerciseType: "capitals-punctuation",
  i18n: { en: { title: "Sentence Types and Punctuation (German)", instruction: "Circle the type of five sentences. Tick what the sentence wants." } },
});
