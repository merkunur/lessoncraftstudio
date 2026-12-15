/** G1-848 — Sam Houston and George Washington (English Texas batch TX2, Daily Teaching System, 2026-12-15; SS.1.2.B; unit g1-our-country-symbols-stories; American English only; a sensitive topic, told as Texas social studies books tell it). curr-en-tx2.js, bank data/curr-en/tx2-g1.js. */
'use strict';
const { makeTx2Type } = require('../_shared/curr-en-tx2.js');
module.exports = makeTx2Type({
  id: "G1-848", slug: "sam-houston-and-george-washington",
  i18n: { en: { title: "Sam Houston and George Washington", instruction: "Read the box. Circle who did each thing, or both." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G1-848"));
