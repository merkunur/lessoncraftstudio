/** G2-841 — More Parts, Smaller Parts (English Texas batch TX3, Daily Teaching System, 2026-12-15; 2.3.B; unit g2-equal-groups-equal-shares; American English only). curr-en-tx3.js, bank data/curr-en/tx3-g2.js. */
'use strict';
const { makeTx3Type } = require('../_shared/curr-en-tx3.js');
module.exports = makeTx3Type({
  id: "G2-841", slug: "more-parts-smaller-parts",
  i18n: { en: { title: "More Parts, Smaller Parts", instruction: "Compare the shaded parts of three strips." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G2-841"));
