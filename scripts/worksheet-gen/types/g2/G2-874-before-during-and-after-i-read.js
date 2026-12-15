/** G2-874 — Before, During, and After I Read (English Texas batch TX4, Daily Teaching System, 2026-12-15; ELAR.2.6.A, ELAR.2.6.B, ELAR.2.6.C; unit g2-stories-facts-and-writing; American English only). curr-en-tx4.js, bank data/curr-en/tx4-g2.js. */
'use strict';
const { makeTx4Type } = require('../_shared/curr-en-tx4.js');
module.exports = makeTx4Type({
  id: "G2-874", slug: "before-during-and-after-i-read", exerciseType: "reading-comprehension",
  i18n: { en: { title: "Before, During, and After I Read", instruction: "Write why you will read and your prediction. Read the text. Circle two answers." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G2-874"));
