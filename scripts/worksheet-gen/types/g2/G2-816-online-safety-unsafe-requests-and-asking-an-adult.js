/** G2-816 — Online Safety: Unsafe Requests and Asking an Adult (English Texas batch TX1, Daily Teaching System, 2026-12-15; HE.2.12.A, HE.2.12.B, HE.2.12.C; unit g2-safe-choices-caring-friends; American English only). curr-en-tx1.js, bank data/curr-en/tx1-g2.js. */
'use strict';
const { makeTx1Type } = require('../_shared/curr-en-tx1.js');
module.exports = makeTx1Type({
  id: "G2-816", slug: "online-safety-unsafe-requests-and-asking-an-adult",
  i18n: { en: { title: "Online Safety: Unsafe Requests and Asking an Adult", instruction: "Read the box. Safe or unsafe request? Circle one." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G2-816"));
