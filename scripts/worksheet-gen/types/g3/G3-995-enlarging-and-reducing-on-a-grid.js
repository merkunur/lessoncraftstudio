/** G3-995 — Im Gitter vergrößern und verkleinern (Batch DE-MATH-C2, Daily Teaching System, 2026-12-17; German only). math-de-c2.js mode 'vergroessern'. */
'use strict';
const { makeMathC2Type } = require('../_shared/math-de-c2.js');
module.exports = makeMathC2Type({
  id: "G3-995", slug: "enlarging-and-reducing-on-a-grid", mode: "vergroessern", band: "G3", exerciseType: "geometry",
  i18n: { en: { title: "Enlarging and reducing on a grid (German)", instruction: "Tick the shape that is half as big. Draw the shape half as big." } },
});
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'G3-995'));
