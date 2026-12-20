/** G1-988 — Ziffern deutlich schreiben: im Kästchen und in der Tabelle (Batch DE-MATH-C4, Daily Teaching System, 2026-12-17; German only). math-de-c4.js mode 'ziffern'. */
'use strict';
const { makeMathC4Type } = require('../_shared/math-de-c4.js');
module.exports = makeMathC4Type({
  id: "G1-988", slug: "writing-digits-clearly-in-the-box-and-in-the-table", mode: "ziffern", band: "G1", exerciseType: "number-tracing",
  i18n: { en: { title: "Writing digits clearly: in the box and in the table (German)", instruction: "Find the correctly written digit, copy sums into boxes and count tally marks." } },
  skill: { full: "Die Kinder schreiben Ziffern deutlich und in der richtigen Größe ins Kästchen, schreiben Rechnungen ab und füllen eine Tabelle.", short: "Ziffern deutlich ins Kästchen schreiben." },
});
