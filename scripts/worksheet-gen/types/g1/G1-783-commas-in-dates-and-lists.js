/** G1-783 — Commas in Dates and Lists (English C3 batch T2, Daily Teaching System, 2026-12-14; line 20 L.1.2.c; unit g1-words-and-how-they-work; American English only). curr-en-t2.js mode 'commas'. */
'use strict';
const { makeCurrEnT2Type } = require('../_shared/curr-en-t2.js');
module.exports = makeCurrEnT2Type({
  id: "G1-783", slug: "commas-in-dates-and-lists", mode: "commas", exerciseType: "capitals-punctuation",
  i18n: { en: { title: "Commas in Dates and Lists", instruction: "Write a comma in each box that needs one. Leave the other boxes empty." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'G1-783'));
