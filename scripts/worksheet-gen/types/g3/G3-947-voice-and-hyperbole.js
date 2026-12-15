/** G3-947 — Voice and Hyperbole (English Texas batch TX4, Daily Teaching System, 2026-12-15; ELAR.3.10.F, ELAR.3.10.G; unit g3-point-of-view-and-comparing-texts; American English only). curr-en-tx4.js, bank data/curr-en/tx4-g3.js. */
'use strict';
const { makeTx4Type } = require('../_shared/curr-en-tx4.js');
module.exports = makeTx4Type({
  id: "G3-947", slug: "voice-and-hyperbole", exerciseType: "reading-comprehension",
  i18n: { en: { title: "Voice and Hyperbole", instruction: "Read the box. Check three hyperboles and what two of them really mean." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G3-947"));
