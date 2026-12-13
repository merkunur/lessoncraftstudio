/** G3-757 — Astrid Lindgren och Elsa Beskow (Batch SV-3a, Daily Teaching System Stage F-3, 2026-12-09; line sv-3-399; Swedish only). saga-sv-3a.js mode 'forfattare'. */
'use strict';
const { makeType } = require('../_shared/kit-sv-3a.js');
const { PAGES } = require('../_shared/saga-sv-3a.js');
module.exports = makeType(PAGES, {
  id: "G3-757", slug: "astrid-lindgren-and-elsa-beskow", mode: "forfattare", exerciseType: "reading-comprehension",
  i18n: { en: { title: "Astrid Lindgren and Elsa Beskow (Swedish)", instruction: "Read the fact text. Find the facts and fill in the author portrait. Draw on the timeline when the author lived." } },
});
Object.assign(module.exports, require('../_shared/sv-checks.js').hooks(module.exports, 'G3-757'));
