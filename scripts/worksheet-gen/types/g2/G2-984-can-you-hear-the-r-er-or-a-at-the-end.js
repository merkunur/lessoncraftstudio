/** G2-984 — Hörst du das r? -er oder -a am Ende (Batch DE-LIT-C2, Daily Teaching System, 2026-12-17; German only). lit-de-c2.js mode 'rhoeren'. */
'use strict';
const { makeLitC2Type } = require('../_shared/lit-de-c2.js');
module.exports = makeLitC2Type({
  id: "G2-984", slug: "can-you-hear-the-r-er-or-a-at-the-end", mode: "rhoeren", band: "G2", exerciseType: "spelling-rules",
  i18n: { en: { title: "Can You Hear the r? -er or -a at the End (German)", instruction: "Circle: -er or -a? Write the words with r for the pictures." } },
});
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'G2-984'));
