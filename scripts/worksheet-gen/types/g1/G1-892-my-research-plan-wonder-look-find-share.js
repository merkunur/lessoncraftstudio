/** G1-892 — My Research Plan: Wonder, Look, Find, Share (English Texas batch TX4, Daily Teaching System, 2026-12-15; ELAR.1.13.A, ELAR.1.13.B, ELAR.1.13.E; unit g1-reading-to-learn-informational-texts; American English only). curr-en-tx4.js, bank data/curr-en/tx4-g1.js. */
'use strict';
const { makeTx4Type } = require('../_shared/curr-en-tx4.js');
module.exports = makeTx4Type({
  id: "G1-892", slug: "my-research-plan-wonder-look-find-share", exerciseType: "reading-comprehension",
  i18n: { en: { title: "My Research Plan: Wonder, Look, Find, Share", instruction: "Check the good research questions. Then start your plan." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G1-892"));
