/** G3-288 — Ziehen aus dem Säckchen: vermuten, ziehen, vergleichen (Batch DE-MATH-C4, Daily Teaching System, 2026-12-17; German only). math-de-c4.js mode 'zufall'. */
'use strict';
const { makeMathC4Type } = require('../_shared/math-de-c4.js');
module.exports = makeMathC4Type({
  id: "G3-288", slug: "drawing-from-the-bag-guess-draw-compare", mode: "zufall", band: "G3", exerciseType: "graphing-data",
  i18n: { en: { title: "Drawing from the bag: guess, draw, compare (German)", instruction: "Guess, compare with the tally chart and find the better bag, also with different numbers of balls." } },
  skill: { full: "Die Kinder vermuten Ergebnisse beim Ziehen aus einem Säckchen, vergleichen mit einer Strichliste und erkennen, wie die Anzahl der Kugeln die Chance verändert.", short: "Zufallsversuche: vermuten, ziehen, vergleichen." },
});
