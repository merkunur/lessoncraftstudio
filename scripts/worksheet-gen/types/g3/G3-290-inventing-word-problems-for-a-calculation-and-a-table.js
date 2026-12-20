/** G3-290 — Sachaufgaben erfinden: zu Rechnung und Tabelle (Batch DE-MATH-C4, Daily Teaching System, 2026-12-17; German only). math-de-c4.js mode 'sachaufgaben'. */
'use strict';
const { makeMathC4Type } = require('../_shared/math-de-c4.js');
module.exports = makeMathC4Type({
  id: "G3-290", slug: "inventing-word-problems-for-a-calculation-and-a-table", mode: "sachaufgaben", band: "G3", exerciseType: "word-problems",
  i18n: { en: { title: "Inventing word problems: for a calculation and a table (German)", instruction: "Find the story for the calculation, solve table problems and invent a word problem." } },
  skill: { full: "Die Kinder verbinden Rechnung und Sachsituation, lösen Aufgaben mit einer Preistabelle und erfinden eigene Sachaufgaben mit Antwortsatz.", short: "Sachaufgaben zu Rechnung und Tabelle erfinden." },
});
