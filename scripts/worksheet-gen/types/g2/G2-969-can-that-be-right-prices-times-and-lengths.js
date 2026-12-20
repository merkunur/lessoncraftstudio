/** G2-969 — Kann das stimmen? Preise, Zeiten und Längen (Batch DE-MATH-C2, Daily Teaching System, 2026-12-17; German only). math-de-c2.js mode 'stimmtdas'. */
'use strict';
const { makeMathC2Type } = require('../_shared/math-de-c2.js');
module.exports = makeMathC2Type({
  id: "G2-969", slug: "can-that-be-right-prices-times-and-lengths", mode: "stimmtdas", band: "G2", exerciseType: "measurement",
  i18n: { en: { title: "Can that be right? Prices, times and lengths (German)", instruction: "Circle about how long it takes. Estimate first, then measure with a clock." } },
});
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'G2-969'));
