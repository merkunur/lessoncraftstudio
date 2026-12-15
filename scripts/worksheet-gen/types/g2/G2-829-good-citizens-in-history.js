/** G2-829 — Good Citizens: Revere, Adams, the WASPs, the Code Talkers, Truth (English Texas batch TX2, Daily Teaching System, 2026-12-15; SS.2.10.B; unit g2-history-of-our-community; American English only; a sensitive topic, told as Texas social studies books tell it). curr-en-tx2.js, bank data/curr-en/tx2-g2.js. */
'use strict';
const { makeTx2Type } = require('../_shared/curr-en-tx2.js');
module.exports = makeTx2Type({
  id: "G2-829", slug: "good-citizens-in-history",
  i18n: { en: { title: "Good Citizens: Revere, Adams, the WASPs, the Code Talkers, Truth", instruction: "Read the box. Check what each person or group did." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G2-829"));
