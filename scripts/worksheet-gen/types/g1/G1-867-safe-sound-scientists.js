/** G1-867 — Safe Sound Scientists (English Texas batch TX3, Daily Teaching System, 2026-12-15; SCI.1.1.C; unit g1-sound-and-vibrations; American English only). curr-en-tx3.js, bank data/curr-en/tx3-g1.js. */
'use strict';
const { makeTx3Type } = require('../_shared/curr-en-tx3.js');
module.exports = makeTx3Type({
  id: "G1-867", slug: "safe-sound-scientists",
  i18n: { en: { title: "Safe Sound Scientists", instruction: "Read each card. Circle safe or not safe." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G1-867"));
