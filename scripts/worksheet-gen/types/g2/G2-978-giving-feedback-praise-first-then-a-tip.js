/** G2-978 — Rückmeldung geben: erst Lob, dann Tipp (Batch DE-LIT-C2, Daily Teaching System, 2026-12-17; German only). lit-de-c2.js mode 'rueckmeldung'. */
'use strict';
const { makeLitC2Type } = require('../_shared/lit-de-c2.js');
module.exports = makeLitC2Type({
  id: "G2-978", slug: "giving-feedback-praise-first-then-a-tip", mode: "rueckmeldung", band: "G2", exerciseType: "reading-comprehension",
  i18n: { en: { title: "Giving Feedback: Praise First, Then a Tip (German)", instruction: "Tick which feedback helps. Read Lia’s text and tick the tip that helps." } },
});
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'G2-978'));
