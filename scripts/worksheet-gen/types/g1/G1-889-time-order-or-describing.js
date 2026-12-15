/** G1-889 — Time Order or Describing? (English Texas batch TX4, Daily Teaching System, 2026-12-15; ELAR.1.9.D.iii, ELAR.1.10.B; unit g1-reading-informational-texts-closely; American English only). curr-en-tx4.js, bank data/curr-en/tx4-g1.js. */
'use strict';
const { makeTx4Type } = require('../_shared/curr-en-tx4.js');
module.exports = makeTx4Type({
  id: "G1-889", slug: "time-order-or-describing", exerciseType: "reading-comprehension",
  i18n: { en: { title: "Time Order or Describing?", instruction: "Read the box. Read the text. Circle two answers." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G1-889"));
