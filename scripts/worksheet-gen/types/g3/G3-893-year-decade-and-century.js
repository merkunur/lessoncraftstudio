/** G3-893 — Year, Decade and Century (English Texas batch TX2, Daily Teaching System, 2026-12-15; SS.3.15.C; unit g3-our-community-then-and-now; American English only). curr-en-tx2.js, bank data/curr-en/tx2-g3.js. */
'use strict';
const { makeTx2Type } = require('../_shared/curr-en-tx2.js');
module.exports = makeTx2Type({
  id: "G3-893", slug: "year-decade-and-century",
  i18n: { en: { title: "Year, Decade and Century", instruction: "Read the timeline. Find the year, the decade or the event." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G3-893"));
