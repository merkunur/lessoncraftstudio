/** K-871 — Where Does It Live? Clean-Up Time (English Texas batch TX6, pre-K, Daily Teaching System, 2026-12-15; PK4.I.B.1.b; unit p-theme-school; American English only). curr-en-tx6.js, mode bins, bank data/curr-en/tx6.js. */
'use strict';
const { makeTx6Type } = require('../_shared/curr-en-tx6.js');
// German page (Batch DE-KITA, 2026-12-16): the English build unchanged; German texts in data/kita/kita-de-german.js
const { germanKita } = require('../_shared/kita-de-german.js');
module.exports = germanKita(makeTx6Type({
  id: "K-871", slug: "where-does-it-live-clean-up-time", mode: "bins", exerciseType: "matching",
  i18n: { en: { title: "Where Does It Live? Clean-Up Time", instruction: "Draw a line from each thing to its bin. Circle the safe way to carry scissors." } },
}));
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "K-871"));
