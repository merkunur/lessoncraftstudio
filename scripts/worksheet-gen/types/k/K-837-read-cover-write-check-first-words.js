/** K-837 — Read, Cover, Write, Check: My First Words (English Texas batch TX4, Daily Teaching System, 2026-12-15; ELAR.K.2.C.iii; unit k-first-words-to-read; American English only). curr-en-tx4.js, bank data/curr-en/tx4-k.js. */
'use strict';
const { makeTx4Type } = require('../_shared/curr-en-tx4.js');
module.exports = makeTx4Type({
  id: "K-837", slug: "read-cover-write-check-first-words", exerciseType: "sight-words",
  i18n: { en: { title: "Read, Cover, Write, Check: My First Words", instruction: "Read each word. Cover it. Write it. Check it." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "K-837"));
