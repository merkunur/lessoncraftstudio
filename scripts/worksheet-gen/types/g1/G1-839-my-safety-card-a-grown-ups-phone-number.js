/** G1-839 — My Safety Card: A Grown-Up’s Phone Number (English Texas batch TX1, Daily Teaching System, 2026-12-15; HE.1.10.C; unit g1-staying-safe; American English only). curr-en-tx1.js, bank data/curr-en/tx1-g1.js. */
'use strict';
const { makeTx1Type } = require('../_shared/curr-en-tx1.js');
module.exports = makeTx1Type({
  id: "G1-839", slug: "my-safety-card-a-grown-ups-phone-number",
  i18n: { en: { title: "My Safety Card: A Grown-Up’s Phone Number", instruction: "Read the box. Find the phone number. Fill in your card with a grown-up." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G1-839"));
