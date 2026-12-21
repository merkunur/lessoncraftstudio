/** G2-940 — Tabelle und Diagramm: Fachwörter und eigene Fragen (Batch DE-MATH-C4, Daily Teaching System, 2026-12-17; German only). math-de-c4.js mode 'diagrammwoerter'. */
'use strict';
const { makeMathC4Type } = require('../_shared/math-de-c4.js');
module.exports = makeMathC4Type({
  id: "G2-940", slug: "table-and-chart-technical-words-and-own-questions", mode: "diagrammwoerter", band: "G2", exerciseType: "graphing-data",
  i18n: { en: { title: "Table and chart: technical words and own questions (German)", instruction: "Name the parts of the table, tell column charts from bar charts and ask your own question." } },
  skill: { full: "Die Kinder benennen Zeile, Spalte, Zelle, Achse und Säule, unterscheiden Säulen- und Balkendiagramm und stellen eigene Fragen an Daten.", short: "Fachwörter zu Tabelle und Diagramm." },
});
// its German check cards (2026-12-21): scripts/worksheet-gen/types/_shared/de-check-items-g5c4.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'G2-940'));
