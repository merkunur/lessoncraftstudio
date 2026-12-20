/** G3-282 — Tausend: 10 Hunderter, 100 Zehner, 1000 Einer (Batch DE-MATH-C4, Daily Teaching System, 2026-12-17; German only). math-de-c4.js mode 'tausend'. */
'use strict';
const { makeMathC4Type } = require('../_shared/math-de-c4.js');
module.exports = makeMathC4Type({
  id: "G3-282", slug: "a-thousand-10-hundreds-100-tens-1000-ones", mode: "tausend", band: "G3", exerciseType: "base-ten",
  i18n: { en: { title: "A thousand: 10 hundreds, 100 tens, 1000 ones (German)", instruction: "Bundle 1000, find missing tens to 1000 and look up numbers in the thousand book." } },
  skill: { full: "Die Kinder verstehen 1000 als 10 Hunderter, 100 Zehner oder 1000 Einer und ergänzen Zahlen bis 1000.", short: "Tausend als Bündel verstehen." },
});
