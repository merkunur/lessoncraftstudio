/** G1-882 — Add, Change or Take Away a Sound (English Texas batch TX4, Daily Teaching System, 2026-12-15; ELAR.1.2.A.iv, ELAR.1.2.A.vi; unit g1-sounds-spelling-syllables; American English only). curr-en-tx4.js, bank data/curr-en/tx4-g1.js. */
'use strict';
const { makeTx4Type } = require('../_shared/curr-en-tx4.js');
module.exports = makeTx4Type({
  id: "G1-882", slug: "add-change-or-take-away-a-sound", exerciseType: "phonological-awareness",
  i18n: { en: { title: "Add, Change or Take Away a Sound", instruction: "Listen to your teacher. Change a sound and circle the picture. Then add or take away a sound and circle the new word." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G1-882"));
