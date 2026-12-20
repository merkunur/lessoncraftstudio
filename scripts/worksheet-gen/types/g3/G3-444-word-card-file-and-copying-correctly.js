/** G3-444 — Lernwörterkartei und richtig abschreiben (Batch DE-LIT-C2, Daily Teaching System, 2026-12-17; German only). lit-de-c2.js mode 'kartei'. */
'use strict';
const { makeLitC2Type } = require('../_shared/lit-de-c2.js');
module.exports = makeLitC2Type({
  id: "G3-444", slug: "word-card-file-and-copying-correctly", mode: "kartei", band: "G3", exerciseType: "spelling-rules",
  i18n: { en: { title: "Word Card File and Copying Correctly (German)", instruction: "Circle where the card goes. Tick the strategy." } },
});
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'G3-444'));
