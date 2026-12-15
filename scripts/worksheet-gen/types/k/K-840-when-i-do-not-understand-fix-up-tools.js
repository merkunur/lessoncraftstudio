/** K-840 — When I Do Not Understand: My Fix-Up Tools (English Texas batch TX4, Daily Teaching System, 2026-12-15; ELAR.K.5.I; unit k-reading-stories; American English only). curr-en-tx4.js, bank data/curr-en/tx4-k.js. */
'use strict';
const { makeTx4Type } = require('../_shared/curr-en-tx4.js');
module.exports = makeTx4Type({
  id: "K-840", slug: "when-i-do-not-understand-fix-up-tools", exerciseType: "reading-comprehension",
  i18n: { en: { title: "When I Do Not Understand: My Fix-Up Tools", instruction: "Listen to the box. Circle the fixer that helps." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "K-840"));
