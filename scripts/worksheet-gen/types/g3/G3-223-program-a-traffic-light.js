/** G3-223 — Programmera ett trafikljus: steg, upprepning och buggar (Batch NOSO-3, Swedish NO/SO åk 3, Daily Teaching System, 2026-12-21; lesson sv-no-3-071; Swedish only). noso-sv-3.js mode 'trafikljus'. */
'use strict';
const { makeNoso3Type } = require('../_shared/noso-sv-3.js');
module.exports = makeNoso3Type({
  id: "G3-223", slug: "program-a-traffic-light", mode: "trafikljus", exerciseType: "science-sequence",
  i18n: { en: { title: "Program a Traffic Light (Swedish)", instruction: "Number the steps of the program. Then steer the robot to the flag with arrows." } },
});
