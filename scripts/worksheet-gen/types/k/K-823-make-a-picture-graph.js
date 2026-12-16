/** K-823 — Make a Picture Graph (English Texas batch TX3, Daily Teaching System, 2026-12-15; K.8.B; unit k-sorting-tallies-days; American English only). curr-en-tx3.js, bank data/curr-en/tx3-k.js. */
'use strict';
const { makeTx3Type } = require('../_shared/curr-en-tx3.js');
// German page (Batch DE-KITA, 2026-12-16): the English build unchanged; German texts in data/kita/kita-de-german.js
const { germanKita } = require('../_shared/kita-de-german.js');
module.exports = germanKita(makeTx3Type({
  id: "K-823", slug: "make-a-picture-graph",
  i18n: { en: { title: "Make a Picture Graph", instruction: "Count two kinds of pictures and make a picture graph." } },
}));
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "K-823"));
