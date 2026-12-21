/** G2-941 — Taschengeld-Umfrage: Wofür geben Kinder Geld aus? (Batch DE-MATH-C4, Daily Teaching System, 2026-12-17; German only). math-de-c4.js mode 'taschengeld'. */
'use strict';
const { makeMathC4Type } = require('../_shared/math-de-c4.js');
module.exports = makeMathC4Type({
  id: "G2-941", slug: "pocket-money-survey-what-do-children-spend-money-on", mode: "taschengeld", band: "G2", exerciseType: "graphing-data",
  i18n: { en: { title: "Pocket money survey: what do children spend money on? (German)", instruction: "Evaluate the survey, draw the chart and tell wants from needs." } },
  skill: { full: "Die Kinder werten eine Taschengeld-Umfrage mit Strichliste und Säulendiagramm aus und sprechen über Wünsche und Bedürfnisse.", short: "Eine Umfrage auswerten und Diagramme zeichnen." },
});
// its German check cards (2026-12-21): scripts/worksheet-gen/types/_shared/de-check-items-g5c4.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'G2-941'));
