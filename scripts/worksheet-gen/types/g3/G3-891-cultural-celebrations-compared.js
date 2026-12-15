/** G3-891 — Cultural Celebrations Compared (English Texas batch TX2, Daily Teaching System, 2026-12-15; SS.3.10.A, SS.3.10.B; unit g3-our-community-then-and-now; American English only; a sensitive topic, told as Texas social studies books tell it). curr-en-tx2.js, bank data/curr-en/tx2-g3.js. */
'use strict';
const { makeTx2Type } = require('../_shared/curr-en-tx2.js');
module.exports = makeTx2Type({
  id: "G3-891", slug: "cultural-celebrations-compared",
  i18n: { en: { title: "Cultural Celebrations Compared", instruction: "Read the box. Check why each celebration is important." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G3-891"));
