/** G2-734 — Personbeskrivning (Batch SV-2b, Daily Teaching System Stage F-3, 2026-12-09; line sv-2-369; Swedish only). berattelse-sv-2b.js mode 'person'. */
'use strict';
const { makeBerattelseSv2bType } = require('../_shared/berattelse-sv-2b.js');
module.exports = makeBerattelseSv2bType({
  id: "G2-734", slug: "describe-a-person", mode: "person", exerciseType: "reading-comprehension",
  i18n: { en: { title: "Describing a Person (Swedish)", instruction: "Look at the picture and read the text. Write your own words about what the person looks like and what they are like. Last, write what the person does that shows what they are like." } },
});
Object.assign(module.exports, require('../_shared/sv-checks.js').hooks(module.exports, 'G2-734'));
