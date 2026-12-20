/** G3-297 — Summe, Differenz, Produkt, Quotient: Fachwörter (Batch DE-MATH-C4, Daily Teaching System, 2026-12-17; German only). math-de-c4.js mode 'fachwoerter'. */
'use strict';
const { makeMathC4Type } = require('../_shared/math-de-c4.js');
module.exports = makeMathC4Type({
  id: "G3-297", slug: "sum-difference-product-quotient-technical-words", mode: "fachwoerter", band: "G3", exerciseType: "mental-math",
  i18n: { en: { title: "Sum, difference, product, quotient: technical words (German)", instruction: "Name results, addends and factors and calculate with the technical words." } },
  skill: { full: "Die Kinder benennen Summe, Differenz, Produkt und Quotient, Summanden und Faktoren und rechnen mit den Fachwörtern.", short: "Fachwörter der vier Rechenarten." },
});
