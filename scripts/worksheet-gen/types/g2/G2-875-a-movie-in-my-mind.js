/** G2-875 — A Movie in My Mind (English Texas batch TX4, Daily Teaching System, 2026-12-15; ELAR.2.6.D, ELAR.2.6.I; unit g2-stories-facts-and-writing; American English only). curr-en-tx4.js, bank data/curr-en/tx4-g2.js. */
'use strict';
const { makeTx4Type } = require('../_shared/curr-en-tx4.js');
module.exports = makeTx4Type({
  id: "G2-875", slug: "a-movie-in-my-mind", exerciseType: "reading-comprehension",
  i18n: { en: { title: "A Movie in My Mind", instruction: "Read and make a picture in your mind. Circle three answers. Then draw it." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G2-875"));
