/** G3-295 — Sachaufgaben mit Gewichten: Einkauf, Paket, Tiere (Batch DE-MATH-C4, Daily Teaching System, 2026-12-17; German only). math-de-c4.js mode 'gewichtsaufgaben'. */
'use strict';
const { makeMathC4Type } = require('../_shared/math-de-c4.js');
module.exports = makeMathC4Type({
  id: "G3-295", slug: "word-problems-with-weights-shopping-parcel-animals", mode: "gewichtsaufgaben", band: "G3", exerciseType: "word-problems",
  i18n: { en: { title: "Word problems with weights: shopping, parcel, animals (German)", instruction: "Solve word problems with kilograms and grams and invent one yourself." } },
  skill: { full: "Die Kinder lösen Sachaufgaben mit Gewichten, rechnen Kilogramm in Gramm um und prüfen ein Paket gegen ein Höchstgewicht.", short: "Sachaufgaben mit Gewichten lösen." },
});
