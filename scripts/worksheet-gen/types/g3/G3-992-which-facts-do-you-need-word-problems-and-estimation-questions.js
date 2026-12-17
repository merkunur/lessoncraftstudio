/** G3-992 — Sachaufgaben: Welche Angaben brauchst du? (Batch DE-MATH-C2, Daily Teaching System, 2026-12-17; German only). math-de-c2.js mode 'angaben'. */
'use strict';
const { makeMathC2Type } = require('../_shared/math-de-c2.js');
module.exports = makeMathC2Type({
  id: "G3-992", slug: "which-facts-do-you-need-word-problems-and-estimation-questions", mode: "angaben", band: "G3", exerciseType: "word-problems",
  i18n: { en: { title: "Which facts do you need? Word problems and estimation questions (German)", instruction: "Tick the missing fact and calculate. Estimate with the facts given." } },
});
