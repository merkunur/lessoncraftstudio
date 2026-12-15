/** G2-834 — Find Texas, Austin, Washington, D.C., Canada and Mexico (English Texas batch TX2, Daily Teaching System, 2026-12-15; SS.2.4.B; unit g2-maps-and-our-world; American English only). curr-en-tx2.js, bank data/curr-en/tx2-g2.js. */
'use strict';
const { makeTx2Type } = require('../_shared/curr-en-tx2.js');
module.exports = makeTx2Type({
  id: "G2-834", slug: "austin-washington-dc-canada-and-mexico",
  i18n: { en: { title: "Find Texas, Austin, Washington, D.C., Canada and Mexico", instruction: "Find Texas, Canada and Mexico on the map. Fill in where we live." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G2-834"));
