/** G3-945 — Text Structure and the Author’s Purpose (English Texas batch TX4, Daily Teaching System, 2026-12-15; ELAR.3.10.B; unit g3-reading-to-learn-informational-texts; American English only). curr-en-tx4.js, bank data/curr-en/tx4-g3.js. */
'use strict';
const { makeTx4Type } = require('../_shared/curr-en-tx4.js');
module.exports = makeTx4Type({
  id: "G3-945", slug: "text-structure-and-the-authors-purpose", exerciseType: "reading-comprehension",
  i18n: { en: { title: "Text Structure and the Author’s Purpose", instruction: "Read the box and the text. Circle three answers." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G3-945"));
