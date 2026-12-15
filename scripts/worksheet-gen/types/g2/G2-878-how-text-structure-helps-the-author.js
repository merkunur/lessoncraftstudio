/** G2-878 — How Text Structure Helps the Author (English Texas batch TX4, Daily Teaching System, 2026-12-15; ELAR.2.10.B; unit g2-informational-texts-questions-words-reasons; American English only). curr-en-tx4.js, bank data/curr-en/tx4-g2.js. */
'use strict';
const { makeTx4Type } = require('../_shared/curr-en-tx4.js');
module.exports = makeTx4Type({
  id: "G2-878", slug: "how-text-structure-helps-the-author", exerciseType: "reading-comprehension",
  i18n: { en: { title: "How Text Structure Helps the Author", instruction: "Read the box and the text. Check three answers." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G2-878"));
