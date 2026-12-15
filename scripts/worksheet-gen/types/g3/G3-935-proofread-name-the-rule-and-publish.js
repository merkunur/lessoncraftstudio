/** G3-935 — Proofread, Name the Rule, and Publish (English Texas batch TX4, Daily Teaching System, 2026-12-15; ELAR.3.11.D.xi, ELAR.3.11.E; unit g3-sentences-and-conventions; American English only). curr-en-tx4.js, bank data/curr-en/tx4-g3.js. */
'use strict';
const { makeTx4Type } = require('../_shared/curr-en-tx4.js');
module.exports = makeTx4Type({
  id: "G3-935", slug: "proofread-name-the-rule-and-publish", exerciseType: "spelling-rules",
  i18n: { en: { title: "Proofread, Name the Rule, and Publish", instruction: "Fix four misspelled words. Then check the rule for two of them." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G3-935"));
