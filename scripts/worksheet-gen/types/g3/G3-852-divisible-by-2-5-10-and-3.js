/** G3-852 — Teilbar durch 2, 5, 10 und 3? (Batch DE-MATH-C2, Daily Teaching System, 2026-12-17; German only). math-de-c2.js mode 'teilbar'. */
'use strict';
const { makeMathC2Type } = require('../_shared/math-de-c2.js');
module.exports = makeMathC2Type({
  id: "G3-852", slug: "divisible-by-2-5-10-and-3", mode: "teilbar", band: "G3", exerciseType: "mental-math",
  i18n: { en: { title: "Divisible by 2, 5, 10 and 3? (German)", instruction: "Tick whether the number is divisible by 2, 5 or 10. Tick the last digits." } },
});
