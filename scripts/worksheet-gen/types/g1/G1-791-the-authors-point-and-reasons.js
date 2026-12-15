/** G1-791 — The Author's Point and Reasons (English C3 batch T2, Daily Teaching System, 2026-12-14; line 28 RI.1.8; unit g1-reading-to-learn-informational-texts; American English only). curr-en-t2.js mode 'greasons'. */
'use strict';
const { makeCurrEnT2Type } = require('../_shared/curr-en-t2.js');
module.exports = makeCurrEnT2Type({
  id: "G1-791", slug: "the-authors-point-and-reasons", mode: "greasons", exerciseType: "reading-comprehension",
  i18n: { en: { title: "The Author's Point and Reasons", instruction: "Check the author's point. Then check each sentence that is a reason for it." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'G1-791'));
