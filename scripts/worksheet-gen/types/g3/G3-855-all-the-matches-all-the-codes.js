/** G3-855 — Alle Spielpaarungen, alle Codes (Batch DE-MATH-C2, Daily Teaching System, 2026-12-17; German only). math-de-c2.js mode 'kombinieren'. */
'use strict';
const { makeMathC2Type } = require('../_shared/math-de-c2.js');
module.exports = makeMathC2Type({
  id: "G3-855", slug: "all-the-matches-all-the-codes", mode: "kombinieren", band: "G3", exerciseType: "math-puzzle",
  i18n: { en: { title: "All the matches, all the codes (German)", instruction: "Draw a tree diagram or write down every possibility." } },
});
// the math-puzzle family has no German sentence; without one the shortest copy's description falls under 120
module.exports.skillSentence = { de: { full: "Mit Baumdiagramm oder Liste alle Möglichkeiten finden, ohne eine doppelt zu zählen.", short: "Alle Möglichkeiten geordnet finden." } };
