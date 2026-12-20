/** K-954 — Weg ist weg: Wie viele sind noch da? (Batch DE-MATH-C2, Daily Teaching System, 2026-12-17; German only). math-de-c2.js mode 'weg'. */
'use strict';
const { makeMathC2Type } = require('../_shared/math-de-c2.js');
module.exports = makeMathC2Type({
  id: "K-954", slug: "gone-is-gone-how-many-are-left", mode: "weg", band: "K", exerciseType: "counting-pictures",
  i18n: { en: { title: "Gone is gone: how many are left? (German)", instruction: "Listen to the picture story. What is crossed out is gone. Count only what is still there and circle the number." } },
});
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'K-954'));
