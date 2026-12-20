/** G3-979 — Märchen, Fabel oder Sage? (Batch DE-LIT-B, Daily Teaching System G5b, 2026-12-16; twin of G3-943 (3:kinds-of-traditional-tales); German only). lit-de-litb.js mode 'sagen'. */
'use strict';
const { makeLitDeLitbType } = require('../_shared/lit-de-litb.js');
module.exports = makeLitDeLitbType({
  id: "G3-979", slug: "fairy-tale-fable-or-legend", mode: "sagen", exerciseType: "reading-comprehension",
  i18n: { en: { title: "Fairy Tale, Fable or Legend? (German)", instruction: "Tick which feature belongs to which kind. Read the texts and tick." } },
});
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'G3-979'));
