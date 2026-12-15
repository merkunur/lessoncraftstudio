/** G3-892 — Breakthroughs: Computers, Pasteurization and Vaccines (English Texas batch TX2, Daily Teaching System, 2026-12-15; SS.3.13.A, SS.3.13.B; unit g3-our-community-then-and-now; American English only). curr-en-tx2.js, bank data/curr-en/tx2-g3.js. */
'use strict';
const { makeTx2Type } = require('../_shared/curr-en-tx2.js');
module.exports = makeTx2Type({
  id: "G3-892", slug: "breakthroughs-computers-pasteurization-vaccines",
  i18n: { en: { title: "Breakthroughs: Computers, Pasteurization and Vaccines", instruction: "Read the box. Check what each person created or discovered." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G3-892"));
