/** G1-722 — Läsa en liten text med flyt (Batch SV-A, Daily Teaching System Stage F-3, 2026-11-29; line sv-1-315; Swedish only). lasa-sv.js mode 'fluency'. */
'use strict';
const { makeLasaType } = require('../_shared/lasa-sv.js');
module.exports = makeLasaType({
  id: "G1-722", slug: "read-a-short-text-fluently", mode: "fluency", exerciseType: "reading-comprehension",
  i18n: { en: { title: "Read a Short Text Fluently (Swedish)", instruction: "Read the text. The arcs show which words belong together. Tick a box each time you read the text. Then answer the questions: tick the right picture." } },
});
Object.assign(module.exports, require('../_shared/sv-checks.js').hooks(module.exports, 'G1-722'));
