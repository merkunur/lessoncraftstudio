/** G1-989 — Wo ist was? Lagewörter im Bild (Batch DE-MATH-C4, Daily Teaching System, 2026-12-17; German only). math-de-c4.js mode 'lagewoerter'. */
'use strict';
const { makeMathC4Type } = require('../_shared/math-de-c4.js');
module.exports = makeMathC4Type({
  id: "G1-989", slug: "where-is-what-position-words-in-pictures", mode: "lagewoerter", band: "G1", exerciseType: "position-words",
  i18n: { en: { title: "Where is what? Position words in pictures (German)", instruction: "Find things on the shelf, circle where something is (also in front of and behind) and draw as told." } },
  skill: { full: "Die Kinder beschreiben Lagen mit oben, unten, neben, vor, hinter, auf und unter und finden Dinge im Regal.", short: "Lagewörter im Bild finden und benutzen." },
});
