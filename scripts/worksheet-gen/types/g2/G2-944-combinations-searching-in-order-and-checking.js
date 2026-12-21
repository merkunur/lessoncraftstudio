/** G2-944 — Kombinationen: der Reihe nach suchen und prüfen (Batch DE-MATH-C4, Daily Teaching System, 2026-12-17; German only). math-de-c4.js mode 'kombisystem'. */
'use strict';
const { makeMathC4Type } = require('../_shared/math-de-c4.js');
module.exports = makeMathC4Type({
  id: "G2-944", slug: "combinations-searching-in-order-and-checking", mode: "kombisystem", band: "G2", exerciseType: "logic-puzzles",
  i18n: { en: { title: "Combinations: searching in order and checking (German)", instruction: "Check lists, find missing and doubled combinations and work out the number." } },
  skill: { full: "Die Kinder suchen Kombinationen der Reihe nach, finden fehlende und doppelte in einer Liste und benutzen das Wort Kombination.", short: "Kombinationen der Reihe nach suchen und prüfen." },
});
// its German check cards (2026-12-21): scripts/worksheet-gen/types/_shared/de-check-items-g5c4.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'G2-944'));
