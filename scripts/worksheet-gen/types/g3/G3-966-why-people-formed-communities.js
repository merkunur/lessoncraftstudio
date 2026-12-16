/** G3-966 — Why People Formed Communities (English Texas batch TX7b, Daily Teaching System, 2026-12-16; SS.3.2.A; unit g3-community-builders-and-heritage; American English only). curr-en-tx7b.js, bank data/curr-en/tx7b.js. */
'use strict';
const { makeTx7bType } = require('../_shared/curr-en-tx7b.js');
module.exports = makeTx7bType({
  id: "G3-966", slug: "why-people-formed-communities", exerciseType: "reading-comprehension",
  i18n: { en: { title: "Why People Formed Communities", instruction: "Read each true story. Circle the reason." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G3-966"));
