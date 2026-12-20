/** K-786 — Helfen: Wer braucht was? (Batch DE-LIT-C2, Daily Teaching System, 2026-12-17; German only). lit-de-c2.js mode 'helfen'. */
'use strict';
const { makeLitC2Type } = require('../_shared/lit-de-c2.js');
module.exports = makeLitC2Type({
  id: "K-786", slug: "helping-who-needs-what", mode: "helfen", band: "K", exerciseType: "feelings",
  i18n: { en: { title: "Helping: Who Needs What? (German)", instruction: "Listen. Tick what helps and count the tally for the animal shelter." } },
});
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'K-786'));
