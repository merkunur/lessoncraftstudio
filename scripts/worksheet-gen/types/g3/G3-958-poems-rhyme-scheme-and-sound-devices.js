/** G3-958 — Poems: Rhyme Scheme and Sound Devices (English Texas batch TX7a, Daily Teaching System, 2026-12-16; ELAR.3.9.B; unit g3-point-of-view-and-comparing-texts; American English only). curr-en-tx7a.js, bank data/curr-en/tx5-g3.js. */
'use strict';
const { makeTx7aType } = require('../_shared/curr-en-tx7a.js');
module.exports = makeTx7aType({
  id: "G3-958", slug: "poems-rhyme-scheme-and-sound-devices", exerciseType: "rhyming-words",
  i18n: { en: { title: "Poems: Rhyme Scheme and Sound Devices", instruction: "Write A, B, or C after each line, then name the rhyme scheme, stanzas, and lines." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G3-958"));
