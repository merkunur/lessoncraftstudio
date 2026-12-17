/** G3-989 — Schriftlich multiplizieren (Batch DE-MATH-C2, Daily Teaching System, 2026-12-17; German only). math-de-c2.js mode 'schriftmul'. */
'use strict';
const { makeMathC2Type } = require('../_shared/math-de-c2.js');
module.exports = makeMathC2Type({
  id: "G3-989", slug: "written-multiplication", mode: "schriftmul", band: "G3", exerciseType: "column-arithmetic",
  i18n: { en: { title: "Written multiplication (German)", instruction: "Multiply in columns with one carry. Estimate and circle." } },
});
