/** K-782 — Ordnung mit Bildzeichen: Wohin räumst du es? (Batch DE-LIT-C2, Daily Teaching System, 2026-12-17; German only). lit-de-c2.js mode 'bildzeichen'. */
'use strict';
const { makeLitC2Type } = require('../_shared/lit-de-c2.js');
module.exports = makeLitC2Type({
  id: "K-782", slug: "order-with-picture-signs-where-does-it-go", mode: "bildzeichen", band: "K", exerciseType: "sorting-categories",
  i18n: { en: { title: "Order with Picture Signs: Where Does It Go? (German)", instruction: "Look at the picture signs on the three boxes. Tick where each thing goes." } },
});
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'K-782'));
