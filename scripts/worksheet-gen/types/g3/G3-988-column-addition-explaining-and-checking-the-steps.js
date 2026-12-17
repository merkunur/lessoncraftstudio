/** G3-988 — Schriftlich addieren und prüfen (Batch DE-MATH-C2, Daily Teaching System, 2026-12-17; German only). math-de-c2.js mode 'schriftadd'. */
'use strict';
const { makeMathC2Type } = require('../_shared/math-de-c2.js');
module.exports = makeMathC2Type({
  id: "G3-988", slug: "column-addition-explaining-and-checking-the-steps", mode: "schriftadd", band: "G3", exerciseType: "column-arithmetic",
  i18n: { en: { title: "Column addition: explaining and checking the steps (German)", instruction: "Put the steps in order. Find the forgotten carry. Add in columns." } },
});
