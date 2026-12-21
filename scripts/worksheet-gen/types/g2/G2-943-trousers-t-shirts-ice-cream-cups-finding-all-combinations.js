/** G2-943 — Hosen, T-Shirts, Eisbecher: alle Kombinationen finden (Batch DE-MATH-C4, Daily Teaching System, 2026-12-17; German only). math-de-c4.js mode 'kombinieren'. */
'use strict';
const { makeMathC4Type } = require('../_shared/math-de-c4.js');
module.exports = makeMathC4Type({
  id: "G2-943", slug: "trousers-t-shirts-ice-cream-cups-finding-all-combinations", mode: "kombinieren", band: "G2", exerciseType: "logic-puzzles",
  i18n: { en: { title: "Trousers, T-shirts, ice-cream cups: finding all combinations (German)", instruction: "Find all combinations in the table and all ice-cream cups with two scoops." } },
  skill: { full: "Die Kinder finden alle Kombinationen aus Hosen und T-Shirts mit einer Tabelle und alle Eisbecher, bei denen die Reihenfolge egal ist.", short: "Alle Kombinationen finden und zählen." },
});
// its German check cards (2026-12-21): scripts/worksheet-gen/types/_shared/de-check-items-g5c4.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'G2-943'));
