/** G3-965 — Desert, Mountain, Wetland, Plain (English Texas batch TX7b, Daily Teaching System, 2026-12-16; SS.3.3.B; unit g3-maps-world-and-state; American English only). curr-en-tx7b.js, bank data/curr-en/tx7b.js. */
'use strict';
const { makeTx7bType } = require('../_shared/curr-en-tx7b.js');
module.exports = makeTx7bType({
  id: "G3-965", slug: "desert-mountain-wetland-plain", exerciseType: "maps",
  i18n: { en: { title: "Desert, Mountain, Wetland, Plain", instruction: "Circle the place that fits each way of living." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G3-965"));
