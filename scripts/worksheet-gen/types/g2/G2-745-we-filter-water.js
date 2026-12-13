/** G2-745 — Undersökning: vi filtrerar vatten (Batch NOSO-2, Swedish NO åk 2, Daily Teaching System, 2026-12-10; lesson sv-no-2-043; Swedish only). noso-sv-2.js mode 'filter'. */
'use strict';
const { makeNoso2Type } = require('../_shared/noso-sv-2.js');
module.exports = makeNoso2Type({
  id: "G2-745", slug: "we-filter-water", mode: "filter", exerciseType: "science-sequence", gradeBand: "G2",
  i18n: { en: { title: "Investigation: We Filter Water (Swedish)", instruction: "Build the filter in the right order. Guess first, then test and draw the water before and after." } },
});
