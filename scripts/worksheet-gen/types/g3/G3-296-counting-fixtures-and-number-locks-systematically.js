/** G3-296 — Spielpaarungen und Zahlenschlösser systematisch zählen (Batch DE-MATH-C4, Daily Teaching System, 2026-12-17; German only). math-de-c4.js mode 'paarungen'. */
'use strict';
const { makeMathC4Type } = require('../_shared/math-de-c4.js');
module.exports = makeMathC4Type({
  id: "G3-296", slug: "counting-fixtures-and-number-locks-systematically", mode: "paarungen", band: "G3", exerciseType: "logic-puzzles",
  i18n: { en: { title: "Counting fixtures and number locks systematically (German)", instruction: "Find all matches and codes with three digits, also when digits may repeat." } },
  skill: { full: "Die Kinder zählen Spielpaarungen eines Turniers und Codes eines Zahlenschlosses systematisch und unterscheiden, wann die Reihenfolge zählt.", short: "Spielpaarungen und Codes systematisch zählen." },
});
