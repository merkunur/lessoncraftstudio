/** G2-741 — Skriva en instruktion (Batch SV-2b, Daily Teaching System Stage F-3, 2026-12-09; line sv-2-378; Swedish only). fakta-sv-2b.js mode 'instruktion'. */
'use strict';
const { makeFaktaSv2bType } = require('../_shared/fakta-sv-2b.js');
module.exports = makeFaktaSv2bType({
  id: "G2-741", slug: "write-an-instruction", mode: "instruktion", exerciseType: "sentence-building",
  i18n: { en: { title: "Writing an Instruction (Swedish)", instruction: "Write a title and what you need. Write five steps in the right order and draw a picture for each step." } },
});
