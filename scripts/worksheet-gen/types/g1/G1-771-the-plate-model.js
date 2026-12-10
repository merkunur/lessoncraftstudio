/** G1-771 — Tallriksmodellen: lägg upp en lunch (Batch NOSO-1, Swedish NO åk 1, Daily Teaching System, 2026-12-09; lesson sv-no-1-022; Swedish only). noso-sv-1.js mode 'tallrik'. */
'use strict';
const { makeNosoType } = require('../_shared/noso-sv-1.js');
module.exports = makeNosoType({
  id: "G1-771", slug: "the-plate-model", mode: "tallrik", exerciseType: "healthy-habits", gradeBand: "G1",
  i18n: { en: { title: "The Plate Model: Make a Lunch (Swedish)", instruction: "Look at the plate. Write one food on each part. Circle a drink." } },
});
