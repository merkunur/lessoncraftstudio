/** G2-815 — My Safety Plan: Two Trusted Adults (English Texas batch TX1, Daily Teaching System, 2026-12-15; HE.2.11.D; unit g2-safe-choices-caring-friends; American English only). curr-en-tx1.js, bank data/curr-en/tx1-g2.js. */
'use strict';
const { makeTx1Type } = require('../_shared/curr-en-tx1.js');
module.exports = makeTx1Type({
  id: "G2-815", slug: "my-safety-plan-two-trusted-adults",
  i18n: { en: { title: "My Safety Plan: Two Trusted Adults", instruction: "Read the box. Sort the cards. Fill in your plan with a grown-up." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G2-815"));
