/** G2-805 — Signs of a Food Allergy Reaction (English Texas batch TX1, Daily Teaching System, 2026-12-15; HE.2.8.A; unit g2-healthy-choices-and-goals; American English only). curr-en-tx1.js, bank data/curr-en/tx1-g2.js. */
'use strict';
const { makeTx1Type } = require('../_shared/curr-en-tx1.js');
module.exports = makeTx1Type({
  id: "G2-805", slug: "signs-of-a-food-allergy-reaction",
  i18n: { en: { title: "Signs of a Food Allergy Reaction", instruction: "Read the box. Is it an allergy sign? Circle one for each card." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G2-805"));
