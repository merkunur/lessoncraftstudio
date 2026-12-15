/** G1-880 — Listen, Do, and Give Directions (English Texas batch TX4, Daily Teaching System, 2026-12-15; ELAR.1.1.B; unit g1-comparing-stories-listening-asking; American English only). curr-en-tx4.js, bank data/curr-en/tx4-g1.js. */
'use strict';
const { makeTx4Type } = require('../_shared/curr-en-tx4.js');
module.exports = makeTx4Type({
  id: "G1-880", slug: "listen-do-and-give-directions", exerciseType: "read-and-do",
  i18n: { en: { title: "Listen, Do, and Give Directions", instruction: "Listen to your teacher. Do the three steps on each row, in order." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G1-880"));
