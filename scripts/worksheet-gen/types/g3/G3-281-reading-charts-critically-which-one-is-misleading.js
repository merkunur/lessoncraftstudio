/** G3-281 — Diagramme kritisch lesen: Welches führt in die Irre? (Batch DE-MATH-C4, Daily Teaching System, 2026-12-17; German only). math-de-c4.js mode 'diagrammkritisch'. */
'use strict';
const { makeMathC4Type } = require('../_shared/math-de-c4.js');
module.exports = makeMathC4Type({
  id: "G3-281", slug: "reading-charts-critically-which-one-is-misleading", mode: "diagrammkritisch", band: "G3", exerciseType: "graphing-data",
  i18n: { en: { title: "Reading charts critically: which one is misleading? (German)", instruction: "Compare two charts, calculate with the numbers and check what the bars pretend." } },
  skill: { full: "Die Kinder vergleichen Diagramme mit und ohne abgeschnittene Achse, rechnen mit den Zahlen und erkennen, welches Diagramm in die Irre führt.", short: "Diagramme kritisch lesen und vergleichen." },
});
