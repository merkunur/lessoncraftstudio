/** G3-963 — After the Drought, After the Flood (English Texas batch TX7b, Daily Teaching System, 2026-12-16; SCI.3.12.C; unit g3-surviving-in-a-changing-world; American English only). curr-en-tx7b.js, bank data/curr-en/tx7b.js. */
'use strict';
const { makeTx7bType } = require('../_shared/curr-en-tx7b.js');
module.exports = makeTx7bType({
  id: "G3-963", slug: "after-the-drought-after-the-flood", exerciseType: "habitats",
  i18n: { en: { title: "After the Drought, After the Flood", instruction: "Read the drought story. Circle thrived, perished, or moved." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G3-963"));
