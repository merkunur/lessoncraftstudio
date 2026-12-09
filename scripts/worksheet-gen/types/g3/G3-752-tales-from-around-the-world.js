/** G3-752 — Sagor från olika delar av världen (Batch SV-3a, Daily Teaching System Stage F-3, 2026-12-09; line sv-3-394; Swedish only). saga-sv-3a.js mode 'varlden'. */
'use strict';
const { makeType } = require('../_shared/kit-sv-3a.js');
const { PAGES } = require('../_shared/saga-sv-3a.js');
module.exports = makeType(PAGES, {
  id: "G3-752", slug: "tales-from-around-the-world", mode: "varlden", exerciseType: "reading-comprehension",
  i18n: { en: { title: "Tales from Different Parts of the World (Swedish)", instruction: "Read both tales. Write in your own words in the diagram what is only in one tale and what is in both." } },
});
