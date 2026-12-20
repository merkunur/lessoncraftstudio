/** G3-997 — Bandornamente und Parkette (Batch DE-MATH-C2, Daily Teaching System, 2026-12-17; German only). math-de-c2.js mode 'band'. */
'use strict';
const { makeMathC2Type } = require('../_shared/math-de-c2.js');
module.exports = makeMathC2Type({
  id: "G3-997", slug: "slide-flip-turn-frieze-patterns-and-tilings", mode: "band", band: "G3", exerciseType: "geometry",
  i18n: { en: { title: "Slide, flip, turn: frieze patterns and tilings (German)", instruction: "Circle the rule of the band and continue it. Make up a band." } },
});
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'G3-997'));
