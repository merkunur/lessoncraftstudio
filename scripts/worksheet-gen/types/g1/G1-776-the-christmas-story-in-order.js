/** G1-776 — Julberättelsen i rätt ordning (Batch NOSO-1, Swedish SO åk 1, Daily Teaching System, 2026-12-09; lesson sv-so-1-021; Swedish only). noso-sv-1.js mode 'julberattelse'. */
'use strict';
const { makeNosoType } = require('../_shared/noso-sv-1.js');
module.exports = makeNosoType({
  id: "G1-776", slug: "the-christmas-story-in-order", mode: "julberattelse", exerciseType: "story-sequencing", gradeBand: "G1",
  i18n: { en: { title: "The Christmas Story in Order (Swedish)", instruction: "Listen to the Christmas story. Write 1, 2, 3 … in the order it happened." } },
});
