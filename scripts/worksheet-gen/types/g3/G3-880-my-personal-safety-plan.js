/** G3-880 — My Personal Safety Plan (English Texas batch TX1, Daily Teaching System, 2026-12-15; HE.3.11.D; unit g3-safe-kind-and-ready-to-help; American English only). curr-en-tx1.js, bank data/curr-en/tx1-g3.js. */
'use strict';
const { makeTx1Type } = require('../_shared/curr-en-tx1.js');
module.exports = makeTx1Type({
  id: "G3-880", slug: "my-personal-safety-plan",
  i18n: { en: { title: "My Personal Safety Plan", instruction: "Read the box. Sort the cards. Then complete your plan with a parent." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G3-880"));
