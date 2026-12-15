/** G1-832 — How Big Is a Portion? Compare It to Things You Know (English Texas batch TX1, Daily Teaching System, 2026-12-15; HE.1.6.B; unit g1-healthy-habits-food; American English only). curr-en-tx1.js, bank data/curr-en/tx1-g1.js. */
'use strict';
const { makeTx1Type } = require('../_shared/curr-en-tx1.js');
module.exports = makeTx1Type({
  id: "G1-832", slug: "how-big-is-a-portion",
  i18n: { en: { title: "How Big Is a Portion? Compare It to Things You Know", instruction: "Read the box. Circle the thing each portion is about the size of." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G1-832"));
