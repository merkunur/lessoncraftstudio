/** G2-871 — Add, Take Away, or Change a Sound (English Texas batch TX4, Daily Teaching System, 2026-12-15; ELAR.2.2.A.iii, ELAR.2.2.A.iv; unit g2-long-vowels-and-vowel-teams; American English only). curr-en-tx4.js, bank data/curr-en/tx4-g2.js. */
'use strict';
const { makeTx4Type } = require('../_shared/curr-en-tx4.js');
module.exports = makeTx4Type({
  id: "G2-871", slug: "add-take-away-or-change-a-sound", exerciseType: "phonological-awareness",
  i18n: { en: { title: "Add, Take Away, or Change a Sound", instruction: "Say each word. Add or take away a sound. Circle the new word." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G2-871"));
