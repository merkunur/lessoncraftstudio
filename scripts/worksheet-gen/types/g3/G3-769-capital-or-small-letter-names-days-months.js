/** G3-769 — Stor eller liten bokstav? Namn, dagar och månader (Batch SV-3b, Daily Teaching System Stage F-3, 2026-12-09; line sv-3-411; Swedish only). ord-sv-3b.js mode 'versal'. */
'use strict';
const { makeType } = require('../_shared/kit-sv-3b.js');
const { PAGES } = require('../_shared/ord-sv-3b.js');
module.exports = makeType(PAGES, {
  id: "G3-769", slug: "capital-or-small-letter-names-days-months", mode: "versal", exerciseType: "capitals-punctuation",
  i18n: { en: { title: "Capital or Small Letter? Names, Days and Months (Swedish)", instruction: "Write the sixteen words correctly in the right box. Write the sentences correctly." } },
});
Object.assign(module.exports, require('../_shared/sv-checks.js').hooks(module.exports, 'G3-769'));
