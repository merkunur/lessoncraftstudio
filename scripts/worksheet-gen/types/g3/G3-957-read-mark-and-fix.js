/** G3-957 — Read, Mark, and Fix (English Texas batch TX7a, Daily Teaching System, 2026-12-16; ELAR.3.6.I; unit g3-discussing-stories-and-reading-aloud; American English only). curr-en-tx7a.js, bank data/curr-en/tx5-g3.js. */
'use strict';
const { makeTx7aType } = require('../_shared/curr-en-tx7a.js');
module.exports = makeTx7aType({
  id: "G3-957", slug: "read-mark-and-fix", exerciseType: "reading-comprehension",
  i18n: { en: { title: "Read, Mark, and Fix", instruction: "Read the text. At each stop sign, circle the fix that works." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G3-957"));
