/** G1-831 — What Foods Give Us: Vitamins and Minerals (English Texas batch TX1, Daily Teaching System, 2026-12-15; HE.1.6.A; unit g1-healthy-habits-food; American English only). curr-en-tx1.js, bank data/curr-en/tx1-g1.js. */
'use strict';
const { makeTx1Type } = require('../_shared/curr-en-tx1.js');
module.exports = makeTx1Type({
  id: "G1-831", slug: "what-foods-give-us-vitamins-and-minerals",
  i18n: { en: { title: "What Foods Give Us: Vitamins and Minerals", instruction: "Read the box. Circle the food group of each food." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G1-831"));
