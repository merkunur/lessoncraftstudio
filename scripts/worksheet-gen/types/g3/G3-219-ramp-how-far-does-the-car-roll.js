/** G3-219 — Rampen: hur långt rullar bilen? Ett rättvist test (Batch NOSO-3, Swedish NO/SO åk 3, Daily Teaching System, 2026-12-21; lesson sv-no-3-064; Swedish only). noso-sv-3.js mode 'ramp'. */
'use strict';
const { makeNoso3Type } = require('../_shared/noso-sv-3.js');
module.exports = makeNoso3Type({
  id: "G3-219", slug: "ramp-how-far-does-the-car-roll", mode: "ramp", exerciseType: "science-sequence",
  i18n: { en: { title: "The Ramp: How Far Does the Car Roll? (Swedish)", instruction: "Check what makes the test fair. Measure three times for each ramp and fill in the table." } },
});
