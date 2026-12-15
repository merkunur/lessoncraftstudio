/** G2-876 — Self, Text, and World Connections (English Texas batch TX4, Daily Teaching System, 2026-12-15; ELAR.2.6.E, ELAR.2.7.A, ELAR.2.7.B; unit g2-stories-facts-and-writing; American English only). curr-en-tx4.js, bank data/curr-en/tx4-g2.js. */
'use strict';
const { makeTx4Type } = require('../_shared/curr-en-tx4.js');
module.exports = makeTx4Type({
  id: "G2-876", slug: "self-text-and-world-connections", exerciseType: "reading-comprehension",
  i18n: { en: { title: "Self, Text, and World Connections", instruction: "Read. Check two answers. Then write a comment about the text." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G2-876"));
