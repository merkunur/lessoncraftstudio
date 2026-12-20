/** K-783 — Von oben gesehen: Wie sieht das von oben aus? (Batch DE-LIT-C2, Daily Teaching System, 2026-12-17; German only). lit-de-c2.js mode 'vonoben'. */
'use strict';
const { makeLitC2Type } = require('../_shared/lit-de-c2.js');
module.exports = makeLitC2Type({
  id: "K-783", slug: "seen-from-above-what-does-it-look-like", mode: "vonoben", band: "K", exerciseType: "maps",
  i18n: { en: { title: "Seen from Above: What Does It Look Like? (German)", instruction: "Look at the thing. Tick which of four pictures shows it from above." } },
});
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'K-783'));
