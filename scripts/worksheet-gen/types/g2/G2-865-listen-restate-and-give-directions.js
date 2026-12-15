/** G2-865 — Listen, Restate, and Give Directions (English Texas batch TX4, Daily Teaching System, 2026-12-15; ELAR.2.1.B; unit g2-stories-beginnings-endings-and-versions; American English only). curr-en-tx4.js, bank data/curr-en/tx4-g2.js. */
'use strict';
const { makeTx4Type } = require('../_shared/curr-en-tx4.js');
module.exports = makeTx4Type({
  id: "G2-865", slug: "listen-restate-and-give-directions", exerciseType: "read-and-do",
  i18n: { en: { title: "Listen, Restate, and Give Directions", instruction: "Listen to your teacher. Say the three steps back to a partner. Then do them on each row." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G2-865"));
