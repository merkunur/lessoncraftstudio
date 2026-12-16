/** K-882 — My Name (English Texas batch TX6, pre-K, Daily Teaching System, 2026-12-15; PK4.IV.C.1, PK4.IV.C.2; unit p-theme-all-about-me; American English only). curr-en-tx6.js, mode myname, bank data/curr-en/tx6.js. */
'use strict';
const { makeTx6Type } = require('../_shared/curr-en-tx6.js');
module.exports = makeTx6Type({
  id: "K-882", slug: "my-name", mode: "myname", exerciseType: "letter-tracing",
  i18n: { en: { title: "My Name", instruction: "Trace your name, then copy it. Color its first letter." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "K-882"));
