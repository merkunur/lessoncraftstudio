/** G2-968 — Körpermaße: Warum verschiedene Zahlen? (Batch DE-MATH-C2, Daily Teaching System, 2026-12-17; German only). math-de-c2.js mode 'koerpermasse'. */
'use strict';
const { makeMathC2Type } = require('../_shared/math-de-c2.js');
module.exports = makeMathC2Type({
  id: "G2-968", slug: "measuring-with-body-parts-why-different-numbers", mode: "koerpermasse", band: "G2", exerciseType: "measurement",
  i18n: { en: { title: "Measuring with body parts: why different numbers? (German)", instruction: "Circle who has the bigger body part. Circle: advantage or disadvantage?" } },
});
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'G2-968'));
