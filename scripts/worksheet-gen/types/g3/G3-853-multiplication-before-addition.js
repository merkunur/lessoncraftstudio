/** G3-853 — Punkt vor Strich (Batch DE-MATH-C2, Daily Teaching System, 2026-12-17; German only). math-de-c2.js mode 'punktvorstrich'. */
'use strict';
const { makeMathC2Type } = require('../_shared/math-de-c2.js');
module.exports = makeMathC2Type({
  id: "G3-853", slug: "multiplication-before-addition", mode: "punktvorstrich", band: "G3", exerciseType: "mental-math",
  i18n: { en: { title: "Multiplication before addition (German)", instruction: "Calculate with and without brackets. Circle whether it is right." } },
});
