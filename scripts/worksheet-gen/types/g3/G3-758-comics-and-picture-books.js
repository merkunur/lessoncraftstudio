/** G3-758 — Serier och bilderböcker (Batch SV-3a, Daily Teaching System Stage F-3, 2026-12-09; line sv-3-400; Swedish only). saga-sv-3a.js mode 'serier'. */
'use strict';
const { makeType } = require('../_shared/kit-sv-3a.js');
const { PAGES } = require('../_shared/saga-sv-3a.js');
module.exports = makeType(PAGES, {
  id: "G3-758", slug: "comics-and-picture-books", mode: "serier", exerciseType: "reading-comprehension",
  i18n: { en: { title: "Comics and Picture Books (Swedish)", instruction: "Ring speech bubbles, thought bubbles and sound words in the right colour. Then plan and draw a comic of your own on the next page." } },
});
