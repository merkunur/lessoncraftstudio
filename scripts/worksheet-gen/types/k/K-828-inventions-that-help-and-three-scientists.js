/** K-828 — Inventions That Help and Three Scientists (English Texas batch TX3, Daily Teaching System, 2026-12-15; SCI.K.4.A, SCI.K.4.B; unit k-sunlight-and-earth-care; American English only). curr-en-tx3.js, bank data/curr-en/tx3-k.js. */
'use strict';
const { makeTx3Type } = require('../_shared/curr-en-tx3.js');
module.exports = makeTx3Type({
  id: "K-828", slug: "inventions-that-help-and-three-scientists",
  i18n: { en: { title: "Inventions That Help and Three Scientists", instruction: "Listen to each question. Circle the invention that helps." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "K-828"));
