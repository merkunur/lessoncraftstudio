/** G3-448 — Verlängern: d oder t, b oder p, g oder k? (Batch DE-LIT-C2, Daily Teaching System, 2026-12-17; German only). lit-de-c2.js mode 'verlaengern'. */
'use strict';
const { makeLitC2Type } = require('../_shared/lit-de-c2.js');
module.exports = makeLitC2Type({
  id: "G3-448", slug: "lengthening-d-or-t-b-or-p-g-or-k", mode: "verlaengern", band: "G3", exerciseType: "spelling-rules",
  i18n: { en: { title: "Lengthening: d or t, b or p, g or k? (German)", instruction: "Write the long form and circle the letter." } },
});
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'G3-448'));
