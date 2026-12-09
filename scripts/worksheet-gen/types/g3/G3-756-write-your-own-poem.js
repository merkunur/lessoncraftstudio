/** G3-756 — Skriva en egen dikt (Batch SV-3a, Daily Teaching System Stage F-3, 2026-12-09; line sv-3-398; Swedish only). saga-sv-3a.js mode 'egendikt'. */
'use strict';
const { makeType } = require('../_shared/kit-sv-3a.js');
const { PAGES } = require('../_shared/saga-sv-3a.js');
module.exports = makeType(PAGES, {
  id: "G3-756", slug: "write-your-own-poem", mode: "egendikt", exerciseType: "picture-writing",
  i18n: { en: { title: "Writing Your Own Poem (Swedish)", instruction: "Write a five-line poem about winter. Follow the template and use the words in the box." } },
});
