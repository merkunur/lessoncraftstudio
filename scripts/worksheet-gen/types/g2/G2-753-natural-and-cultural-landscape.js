/** G2-753 — Natur- och kulturlandskapet runt skolan (Batch NOSO-2, Swedish SO åk 2, Daily Teaching System, 2026-12-10; lesson sv-so-2-056; Swedish only). noso-sv-2.js mode 'landskap'. */
'use strict';
const { makeNoso2Type } = require('../_shared/noso-sv-2.js');
// German page (Batch DE-SU-C, 2026-12-17): the Swedish build unchanged; German texts in data/sach/su-de-2c-german.js
const { germanK } = require('../_shared/su-de-k-german.js');
module.exports = germanK(makeNoso2Type({
  id: "G2-753", slug: "natural-and-cultural-landscape", mode: "landskap", exerciseType: "science-sort", gradeBand: "G2",
  i18n: { en: { title: "Natural and Cultural Landscape Around the School (Swedish)", instruction: "Check whether nature or people made it: natural or cultural landscape." } },
}), 'sv');
