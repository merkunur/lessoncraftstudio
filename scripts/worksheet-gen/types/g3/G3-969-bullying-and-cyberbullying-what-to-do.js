/** G3-969 — Bullying and Cyberbullying: What to Do (English Texas batch TX7b, Daily Teaching System, 2026-12-16; HE.3.13.A; unit g3-safe-kind-and-ready-to-help; American English only). curr-en-tx7b.js, bank data/curr-en/tx7b.js. */
'use strict';
const { makeTx7bType } = require('../_shared/curr-en-tx7b.js');
module.exports = makeTx7bType({
  id: "G3-969", slug: "bullying-and-cyberbullying-what-to-do", exerciseType: "healthy-habits",
  i18n: { en: { title: "Bullying and Cyberbullying: What to Do", instruction: "Circle helpful or not helpful." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G3-969"));
