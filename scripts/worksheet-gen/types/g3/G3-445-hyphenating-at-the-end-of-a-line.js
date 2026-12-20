/** G3-445 — Trennen am Zeilenende (Batch DE-LIT-C2, Daily Teaching System, 2026-12-17; German only). lit-de-c2.js mode 'trennen'. */
'use strict';
const { makeLitC2Type } = require('../_shared/lit-de-c2.js');
module.exports = makeLitC2Type({
  id: "G3-445", slug: "hyphenating-at-the-end-of-a-line", mode: "trennen", band: "G3", exerciseType: "syllable-split",
  i18n: { en: { title: "Hyphenating at the End of a Line (German)", instruction: "Split words with ck and st. Circle the right split." } },
});
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'G3-445'));
