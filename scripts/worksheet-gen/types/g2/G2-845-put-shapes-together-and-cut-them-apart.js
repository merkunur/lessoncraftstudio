/** G2-845 — Put Shapes Together and Cut Them Apart (English Texas batch TX3, Daily Teaching System, 2026-12-15; 2.8.D, 2.8.E; unit g2-shapes-solids-symmetry; American English only). curr-en-tx3.js, bank data/curr-en/tx3-g2.js. */
'use strict';
const { makeTx3Type } = require('../_shared/curr-en-tx3.js');
module.exports = makeTx3Type({
  id: "G2-845", slug: "put-shapes-together-and-cut-them-apart",
  i18n: { en: { title: "Put Shapes Together and Cut Them Apart", instruction: "Name the big shape the small shapes make." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G2-845"));
