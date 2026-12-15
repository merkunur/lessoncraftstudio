/** G3-890 — Community Builders: L’Enfant, Banneker, Franklin and Boone (English Texas batch TX2, Daily Teaching System, 2026-12-15; SS.3.1.B, SS.3.1.C; unit g3-our-community-then-and-now; American English only; a sensitive topic, told as Texas social studies books tell it). curr-en-tx2.js, bank data/curr-en/tx2-g3.js. */
'use strict';
const { makeTx2Type } = require('../_shared/curr-en-tx2.js');
module.exports = makeTx2Type({
  id: "G3-890", slug: "people-who-shaped-communities",
  i18n: { en: { title: "Community Builders: L’Enfant, Banneker, Franklin and Boone", instruction: "Read the box. Check what each person did." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G3-890"));
