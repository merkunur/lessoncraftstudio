/** G3-287 — Fragen an Stundenplan, Fahrplan und Diagramm (Batch DE-MATH-C4, Daily Teaching System, 2026-12-17; German only). math-de-c4.js mode 'datenfragen'. */
'use strict';
const { makeMathC4Type } = require('../_shared/math-de-c4.js');
module.exports = makeMathC4Type({
  id: "G3-287", slug: "questions-about-timetable-bus-timetable-and-chart", mode: "datenfragen", band: "G3", exerciseType: "graphing-data",
  i18n: { en: { title: "Questions about timetable, bus timetable and chart (German)", instruction: "Answer questions about the bus timetable and check sentences about the chart with reasons." } },
  skill: { full: "Die Kinder lesen Stundenplan, Busfahrplan und Säulendiagramm, beantworten Fragen und begründen ihre Antworten mit den Daten.", short: "Fragen an Tabellen und Diagramme beantworten." },
});
