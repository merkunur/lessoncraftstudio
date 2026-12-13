/** G3-760 — Läsa och förstå en faktatext (Batch SV-3b, Daily Teaching System Stage F-3, 2026-12-09; line sv-3-402; Swedish only). fakta-sv-3b.js mode 'faktatext'. */
'use strict';
const { makeType } = require('../_shared/kit-sv-3b.js');
const { PAGES } = require('../_shared/fakta-sv-3b.js');
module.exports = makeType(PAGES, {
  id: "G3-760", slug: "read-and-understand-a-fact-text", mode: "faktatext", exerciseType: "reading-comprehension",
  i18n: { en: { title: "Read and Understand a Fact Text (Swedish)", instruction: "The fact text is on the next page. Read it first. Write the answer to each question and tick the subheading where you found it." } },
});
Object.assign(module.exports, require('../_shared/sv-checks.js').hooks(module.exports, 'G3-760'));
