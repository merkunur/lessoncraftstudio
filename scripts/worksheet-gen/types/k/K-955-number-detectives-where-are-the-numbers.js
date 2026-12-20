/** K-955 — Zahlen-Detektive: Wo stehen Zahlen? (Batch DE-MATH-C2, Daily Teaching System, 2026-12-17; German only). math-de-c2.js mode 'zahldetektiv'. */
'use strict';
const { makeMathC2Type } = require('../_shared/math-de-c2.js');
module.exports = makeMathC2Type({
  id: "K-955", slug: "number-detectives-where-are-the-numbers", mode: "zahldetektiv", band: "K", exerciseType: "find-objects",
  i18n: { en: { title: "Number detectives: where are the numbers? (German)", instruction: "Tick every picture where you see numbers. Look closely and circle the number you see below." } },
});
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'K-955'));
