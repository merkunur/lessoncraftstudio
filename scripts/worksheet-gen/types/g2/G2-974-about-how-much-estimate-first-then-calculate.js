/** G2-974 — Erst überschlagen, dann genau rechnen (Batch DE-MATH-C2, Daily Teaching System, 2026-12-17; German only). math-de-c2.js mode 'ueberschlag'. */
'use strict';
const { makeMathC2Type } = require('../_shared/math-de-c2.js');
module.exports = makeMathC2Type({
  id: "G2-974", slug: "about-how-much-estimate-first-then-calculate", mode: "ueberschlag", band: "G2", exerciseType: "rounding",
  i18n: { en: { title: "About how much? Estimate first, then calculate (German)", instruction: "Round both numbers to tens and tick the estimate. Then work it out exactly." } },
});
