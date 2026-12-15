/** G3-933 — Homophones: Their, There, They’re, and More (English Texas batch TX4, Daily Teaching System, 2026-12-15; ELAR.3.2.B.ii; unit g3-sentences-and-conventions; American English only). curr-en-tx4.js, bank data/curr-en/tx4-g3.js. */
'use strict';
const { makeTx4Type } = require('../_shared/curr-en-tx4.js');
module.exports = makeTx4Type({
  id: "G3-933", slug: "homophones-their-there-theyre-and-more", exerciseType: "spelling-rules",
  i18n: { en: { title: "Homophones: Their, There, They’re, and More", instruction: "Read the box. Circle the homophone that fits each sentence." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G3-933"));
