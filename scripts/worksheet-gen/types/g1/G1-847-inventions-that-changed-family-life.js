/** G1-847 — Inventions That Changed Family Life: Bell, Edison and Morgan (English Texas batch TX2, Daily Teaching System, 2026-12-15; SS.1.15.C, SS.1.15.A; unit g1-families-long-ago-and-today; American English only). curr-en-tx2.js, bank data/curr-en/tx2-g1.js. */
'use strict';
const { makeTx2Type } = require('../_shared/curr-en-tx2.js');
module.exports = makeTx2Type({
  id: "G1-847", slug: "inventions-that-changed-family-life",
  i18n: { en: { title: "Inventions That Changed Family Life: Bell, Edison and Morgan", instruction: "Read the box. Circle what each person invented." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G1-847"));
