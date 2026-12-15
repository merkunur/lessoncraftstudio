/** G2-847 — What the Graph Tells Us (English Texas batch TX3, Daily Teaching System, 2026-12-15; 2.10.D; unit g2-graphs-and-grids; American English only). curr-en-tx3.js, bank data/curr-en/tx3-g2.js. */
'use strict';
const { makeTx3Type } = require('../_shared/curr-en-tx3.js');
module.exports = makeTx3Type({
  id: "G2-847", slug: "what-the-graph-tells-us",
  i18n: { en: { title: "What the Graph Tells Us", instruction: "Check the sentences the bar graph shows." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G2-847"));
