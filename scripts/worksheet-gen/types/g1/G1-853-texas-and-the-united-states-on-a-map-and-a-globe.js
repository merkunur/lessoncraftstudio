/** G1-853 — Texas and the United States on a Map and a Globe (English Texas batch TX2, Daily Teaching System, 2026-12-15; SS.1.4.B; unit g1-maps-and-places; American English only). curr-en-tx2.js, bank data/curr-en/tx2-g1.js. */
'use strict';
const { makeTx2Type } = require('../_shared/curr-en-tx2.js');
module.exports = makeTx2Type({
  id: "G1-853", slug: "texas-and-the-united-states-on-a-map-and-a-globe",
  i18n: { en: { title: "Texas and the United States on a Map and a Globe", instruction: "Find Texas, Canada and Mexico on the map. Fill in where you live." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G1-853"));
