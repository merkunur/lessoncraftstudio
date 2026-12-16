/** K-879 — Write It My Way (English Texas batch TX6, pre-K, Daily Teaching System, 2026-12-15; PK4.IV.A.1, PK4.IV.A.2, PK4.IV.C.4, PK4.IV.C.5; unit p-theme-post-office; American English only). curr-en-tx6.js, mode writeway, bank data/curr-en/tx6.js. */
'use strict';
const { makeTx6Type } = require('../_shared/curr-en-tx6.js');
// German page (Batch DE-KITA, 2026-12-16): the English build unchanged; German texts in data/kita/kita-de-german.js
const { germanKita } = require('../_shared/kita-de-german.js');
module.exports = germanKita(makeTx6Type({
  id: "K-879", slug: "write-it-my-way", mode: "writeway", exerciseType: "pre-writing",
  i18n: { en: { title: "Write It My Way", instruction: "Write and draw for two reasons. Start at the green dot. Circle your end mark." } },
}));
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "K-879"));
