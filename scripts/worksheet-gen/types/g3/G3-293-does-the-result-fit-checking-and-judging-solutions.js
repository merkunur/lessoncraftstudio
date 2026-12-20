/** G3-293 — Passt das Ergebnis? Lösungswege prüfen und bewerten (Batch DE-MATH-C4, Daily Teaching System, 2026-12-17; German only). math-de-c4.js mode 'passtdas'. */
'use strict';
const { makeMathC4Type } = require('../_shared/math-de-c4.js');
module.exports = makeMathC4Type({
  id: "G3-293", slug: "does-the-result-fit-checking-and-judging-solutions", mode: "passtdas", band: "G3", exerciseType: "multiplication-tables",
  i18n: { en: { title: "Does the result fit? Checking and judging solutions (German)", instruction: "Check ways of solving times-table tasks and judge three word-problem solutions." } },
  skill: { full: "Die Kinder prüfen fremde Lösungswege beim Einmaleins und bewerten Lösungen von Sachaufgaben: Stimmt die Rechnung, passt die Antwort zur Frage?", short: "Lösungswege prüfen und bewerten." },
});
