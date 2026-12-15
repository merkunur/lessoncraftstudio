/** G2-866 — How Poems Look: Lines, Stanzas, and Shapes (English Texas batch TX4, Daily Teaching System, 2026-12-15; ELAR.2.9.B; unit g2-stories-beginnings-endings-and-versions; American English only). curr-en-tx4.js, bank data/curr-en/tx4-g2.js. */
'use strict';
const { makeTx4Type } = require('../_shared/curr-en-tx4.js');
module.exports = makeTx4Type({
  id: "G2-866", slug: "how-poems-look-lines-stanzas-and-shapes", exerciseType: "reading-comprehension",
  i18n: { en: { title: "How Poems Look: Lines, Stanzas, and Shapes", instruction: "Read the box and the poem. Circle three answers about how the poem looks." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G2-866"));
