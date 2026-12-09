/** G2-726 — Stor bokstav i namn (Batch SV-2b, Daily Teaching System Stage F-3, 2026-12-09; line sv-2-345; Swedish only). sprak-sv-2b.js mode 'namn'. */
'use strict';
const { makeSprakSv2bType } = require('../_shared/sprak-sv-2b.js');
module.exports = makeSprakSv2bType({
  id: "G2-726", slug: "capital-letters-in-names", mode: "namn", exerciseType: "capitals-punctuation",
  i18n: { en: { title: "Capital Letters in Names (Swedish)", instruction: "Ring the words that are names of people, animals or towns. Write the names with a capital letter. Then correct the names in the sentences." } },
});
