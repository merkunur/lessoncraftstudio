/** G3-959 — The Author’s Tools: Imagery, Simile, and Sound Words (English Texas batch TX7a, Daily Teaching System, 2026-12-16; ELAR.3.10.D; unit g3-point-of-view-and-comparing-texts; American English only). curr-en-tx7a.js, bank data/curr-en/tx5-g3.js. */
'use strict';
const { makeTx7aType } = require('../_shared/curr-en-tx7a.js');
module.exports = makeTx7aType({
  id: "G3-959", slug: "the-authors-tools-imagery-simile-sound-words", exerciseType: "reading-comprehension",
  i18n: { en: { title: "The Author’s Tools: Imagery, Simile, and Sound Words", instruction: "Circle the tool the author used in each set of bold words." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G3-959"));
