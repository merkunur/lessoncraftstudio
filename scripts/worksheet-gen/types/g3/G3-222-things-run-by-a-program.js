/** G3-222 — Saker som styrs av program: tvättmaskin, mobil och trafikljus (Batch NOSO-3, Swedish NO/SO åk 3, Daily Teaching System, 2026-12-21; lesson sv-no-3-070; Swedish only). noso-sv-3.js mode 'program'. */
'use strict';
const { makeNoso3Type } = require('../_shared/noso-sv-3.js');
module.exports = makeNoso3Type({
  id: "G3-222", slug: "things-run-by-a-program", mode: "program", exerciseType: "science-sort",
  i18n: { en: { title: "Things Run by a Program (Swedish)", instruction: "Check whether a program runs the thing. Number the steps of the washing machine." } },
});
