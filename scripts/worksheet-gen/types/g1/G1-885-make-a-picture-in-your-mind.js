/** G1-885 — Make a Picture in Your Mind (English Texas batch TX4, Daily Teaching System, 2026-12-15; ELAR.1.6.D, ELAR.1.6.I; unit g1-reading-sentences-and-stories; American English only). curr-en-tx4.js, bank data/curr-en/tx4-g1.js. */
'use strict';
const { makeTx4Type } = require('../_shared/curr-en-tx4.js');
module.exports = makeTx4Type({
  id: "G1-885", slug: "make-a-picture-in-your-mind", exerciseType: "reading-comprehension",
  i18n: { en: { title: "Make a Picture in Your Mind", instruction: "Read and make a picture in your mind. Circle two answers. Then draw it." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G1-885"));
