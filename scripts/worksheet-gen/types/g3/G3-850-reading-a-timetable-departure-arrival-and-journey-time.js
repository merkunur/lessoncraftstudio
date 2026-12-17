/** G3-850 — Fahrplan lesen: Abfahrt, Ankunft und Fahrzeit (Batch DE-MATH-C2, Daily Teaching System, 2026-12-17; German only). math-de-c2.js mode 'fahrplan'. */
'use strict';
const { makeMathC2Type } = require('../_shared/math-de-c2.js');
module.exports = makeMathC2Type({
  id: "G3-850", slug: "reading-a-timetable-departure-arrival-and-journey-time", mode: "fahrplan", band: "G3", exerciseType: "telling-time",
  i18n: { en: { title: "Reading a timetable: departure, arrival and journey time (German)", instruction: "Work out journey and waiting times. Circle the right bus." } },
});
