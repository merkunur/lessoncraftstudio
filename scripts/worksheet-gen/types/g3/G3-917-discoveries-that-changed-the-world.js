/** G3-917 — Discoveries That Changed the World (English Texas batch TX3, Daily Teaching System, 2026-12-15; SCI.3.4.A; unit g3-magnets-and-static-electricity; American English only). curr-en-tx3.js, bank data/curr-en/tx3-g3.js. */
'use strict';
const { makeTx3Type } = require('../_shared/curr-en-tx3.js');
module.exports = makeTx3Type({
  id: "G3-917", slug: "discoveries-that-changed-the-world",
  i18n: { en: { title: "Discoveries That Changed the World", instruction: "Check how each discovery helps." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G3-917"));
