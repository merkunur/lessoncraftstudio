/** G3-765 — Tabeller och diagram i faktatexter (Batch SV-3b, Daily Teaching System Stage F-3, 2026-12-09; line sv-3-407; Swedish only). fakta-sv-3b.js mode 'tabell'. */
'use strict';
const { makeType } = require('../_shared/kit-sv-3b.js');
const { PAGES } = require('../_shared/fakta-sv-3b.js');
module.exports = makeType(PAGES, {
  id: "G3-765", slug: "tables-and-charts-in-fact-texts", mode: "tabell", exerciseType: "reading-comprehension",
  i18n: { en: { title: "Tables and Charts in Fact Texts (Swedish)", instruction: "Read the text, the table and the chart. Write the answer and tick where it is." } },
});
Object.assign(module.exports, require('../_shared/sv-checks.js').hooks(module.exports, 'G3-765'));
