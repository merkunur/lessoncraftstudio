/** K-182 — Muster um uns herum: finden, abmalen, weitermalen (Batch DE-MATH-C4, Daily Teaching System, 2026-12-17; German only). math-de-c4.js mode 'umgebungsmuster'. */
'use strict';
const { makeMathC4Type } = require('../_shared/math-de-c4.js');
module.exports = makeMathC4Type({
  id: "K-182", slug: "patterns-around-us-find-copy-continue", mode: "umgebungsmuster", band: "K", exerciseType: "patterns",
  i18n: { en: { title: "Patterns around us: find, copy, continue (German)", instruction: "Find all the patterns. Copy three longer patterns and continue them." } },
  skill: { full: "Die Kinder entdecken Muster in Zaun, Fliesen und Pullover, malen sie ab und setzen sie fort.", short: "Muster im Alltag finden, abmalen und weitermalen." },
});
