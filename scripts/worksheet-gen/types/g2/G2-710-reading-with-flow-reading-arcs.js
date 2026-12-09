/** G2-710 — Läsa med flyt: läsbågar (Batch SV-2a, Daily Teaching System Stage F-3, 2026-12-08; line sv-2-346; Swedish only). lasa-sv-2a.js mode 'flyt'. */
'use strict';
const { makeLasaSv2aType } = require('../_shared/lasa-sv-2a.js');
module.exports = makeLasaSv2aType({
  id: "G2-710", slug: "reading-with-flow-reading-arcs", mode: "flyt", exerciseType: "reading-comprehension",
  i18n: { en: { title: "Reading with Flow: Reading Arcs (Swedish)", instruction: "Read the text. The arcs under the first half show which words you read together. Read it several times and tick a box each time. Last, draw your own arcs under the two sentences." } },
});
