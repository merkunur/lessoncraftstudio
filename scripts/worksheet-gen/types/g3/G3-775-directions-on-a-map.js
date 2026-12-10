/** G3-775 — Vägbeskrivning: ge och ta emot instruktioner (Batch SV-3b, Daily Teaching System Stage F-3, 2026-12-09; line sv-3-417; Swedish only). tala-sv-3b.js mode 'karta'. */
'use strict';
const { makeType } = require('../_shared/kit-sv-3b.js');
const { PAGES } = require('../_shared/tala-sv-3b.js');
module.exports = makeType(PAGES, {
  id: "G3-775", slug: "directions-on-a-map", mode: "karta", exerciseType: "maps",
  i18n: { en: { title: "Directions: Give and Follow Instructions (Swedish)", instruction: "Follow the longer directions. Write where you arrived. Give directions to a friend." } },
});
