/** G3-964 — Texas Fossils Tell a Story (English Texas batch TX7b, Daily Teaching System, 2026-12-16; SCI.3.12.D; unit g3-surviving-in-a-changing-world; American English only). curr-en-tx7b.js, bank data/curr-en/tx7b.js. */
'use strict';
const { makeTx7bType } = require('../_shared/curr-en-tx7b.js');
module.exports = makeTx7bType({
  id: "G3-964", slug: "texas-fossils-tell-a-story", exerciseType: "science-match",
  i18n: { en: { title: "Texas Fossils Tell a Story", instruction: "Check the living thing each fossil came from." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G3-964"));
