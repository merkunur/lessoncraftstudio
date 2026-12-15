/** G2-855 — Scientists Who Help Us Understand (English Texas batch TX3, Daily Teaching System, 2026-12-15; SCI.2.4.B; unit g2-habitats; American English only). curr-en-tx3.js, bank data/curr-en/tx3-g2.js. */
'use strict';
const { makeTx3Type } = require('../_shared/curr-en-tx3.js');
module.exports = makeTx3Type({
  id: "G2-855", slug: "scientists-who-help-us-understand",
  i18n: { en: { title: "Scientists Who Help Us Understand", instruction: "Read about four scientists. Choose the answers." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G2-855"));
