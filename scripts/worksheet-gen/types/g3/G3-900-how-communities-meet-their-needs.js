/** G3-900 — How Communities Meet Their Needs (English Texas batch TX2, Daily Teaching System, 2026-12-15; SS.3.2.B; unit g3-maps-world-and-state; American English only). curr-en-tx2.js, bank data/curr-en/tx2-g3.js. */
'use strict';
const { makeTx2Type } = require('../_shared/curr-en-tx2.js');
module.exports = makeTx2Type({
  id: "G3-900", slug: "how-communities-meet-their-needs",
  i18n: { en: { title: "How Communities Meet Their Needs", instruction: "Read the table. Circle the community." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G3-900"));
