/** G3-994 — Würfelnetze und Würfel kippen (Batch DE-MATH-C2, Daily Teaching System, 2026-12-17; German only). math-de-c2.js mode 'netze'. */
'use strict';
const { makeMathC2Type } = require('../_shared/math-de-c2.js');
module.exports = makeMathC2Type({
  id: "G3-994", slug: "cube-nets-and-tipping-a-die", mode: "netze", band: "G3", exerciseType: "geometry",
  i18n: { en: { title: "Cube nets and tipping a die (German)", instruction: "Find the opposite face. Write the missing number of dots." } },
});
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'G3-994'));
