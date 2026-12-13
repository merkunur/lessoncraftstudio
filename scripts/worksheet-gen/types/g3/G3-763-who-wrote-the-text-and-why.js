/** G3-763 — Vem har skrivit texten och varför? (Batch SV-3b, Daily Teaching System Stage F-3, 2026-12-09; line sv-3-405; Swedish only). fakta-sv-3b.js mode 'avsandare'. */
'use strict';
const { makeType } = require('../_shared/kit-sv-3b.js');
const { PAGES } = require('../_shared/fakta-sv-3b.js');
module.exports = makeType(PAGES, {
  id: "G3-763", slug: "who-wrote-the-text-and-why", mode: "avsandare", exerciseType: "reading-comprehension",
  i18n: { en: { title: "Who Wrote the Text and Why? (Swedish)", instruction: "Read the texts. Ring who wrote each one and why: to sell, to inform, to entertain or to say what you think. Can you trust everything?" } },
});
Object.assign(module.exports, require('../_shared/sv-checks.js').hooks(module.exports, 'G3-763'));
