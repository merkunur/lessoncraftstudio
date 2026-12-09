/** G2-738 — Hitta fakta i en faktabok (Batch SV-2b, Daily Teaching System Stage F-3, 2026-12-09; line sv-2-375; Swedish only). fakta-sv-2b.js mode 'faktabok'. */
'use strict';
const { makeFaktaSv2bType } = require('../_shared/fakta-sv-2b.js');
module.exports = makeFaktaSv2bType({
  id: "G2-738", slug: "find-facts-in-a-fact-book", mode: "faktabok", exerciseType: "reading-comprehension",
  i18n: { en: { title: "Find Facts in a Fact Book (Swedish)", instruction: "Read the questions. Look in the contents and write which page to look on. Read the page in the fact book and write the answer." } },
});
Object.assign(module.exports, require('../_shared/sv-checks.js').hooks(module.exports, 'G2-738'));
