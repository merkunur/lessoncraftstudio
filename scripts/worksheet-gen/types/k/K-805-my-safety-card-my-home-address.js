/** K-805 — My Safety Card: My Home Address (English Texas batch TX1, Daily Teaching System, 2026-12-15; HE.K.10.C; unit k-healthy-and-safe; American English only). curr-en-tx1.js, bank data/curr-en/tx1-k.js. */
'use strict';
const { makeTx1Type } = require('../_shared/curr-en-tx1.js');
module.exports = makeTx1Type({
  id: "K-805", slug: "my-safety-card-my-home-address",
  i18n: { en: { title: "My Safety Card: My Home Address", instruction: "Listen to the box. Circle the right pictures. Fill in your card with a grown-up." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "K-805"));
