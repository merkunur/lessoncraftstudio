/** K-781 — Wir planen: Becher, Äpfel und Papierketten (Batch DE-LIT-C2, Daily Teaching System, 2026-12-17; German only). lit-de-c2.js mode 'planen'. */
'use strict';
const { makeLitC2Type } = require('../_shared/lit-de-c2.js');
module.exports = makeLitC2Type({
  id: "K-781", slug: "let-us-plan-cups-apples-and-paper-chains", mode: "planen", band: "K", exerciseType: "comparing-groups",
  i18n: { en: { title: "Let Us Plan: Cups, Apples and Paper Chains (German)", instruction: "Are there enough cups? Tick the dot card with as many dots as apples. Which chain is longest?" } },
});
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'K-781'));
