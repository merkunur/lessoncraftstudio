/** K-812 — Places on Our School Campus (English Texas batch TX2, Daily Teaching System, 2026-12-15; SS.K.3.B; unit k-me-and-my-school; American English only). curr-en-tx2.js, bank data/curr-en/tx2-k.js. */
'use strict';
const { makeTx2Type } = require('../_shared/curr-en-tx2.js');
module.exports = makeTx2Type({
  id: "K-812", slug: "places-on-our-school-campus",
  i18n: { en: { title: "Places on Our School Campus", instruction: "Look at the map of the school. Circle the right place." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "K-812"));
