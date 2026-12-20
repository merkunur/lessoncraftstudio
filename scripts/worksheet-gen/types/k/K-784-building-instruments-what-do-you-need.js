/** K-784 — Instrumente bauen: Was brauchst du dafür? (Batch DE-LIT-C2, Daily Teaching System, 2026-12-17; German only). lit-de-c2.js mode 'instrumente'. */
'use strict';
const { makeLitC2Type } = require('../_shared/lit-de-c2.js');
module.exports = makeLitC2Type({
  id: "K-784", slug: "building-instruments-what-do-you-need", mode: "instrumente", band: "K", exerciseType: "matching",
  i18n: { en: { title: "Building Instruments: What Do You Need? (German)", instruction: "Listen. Tick what you need for three instruments." } },
});
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'K-784'));
