/** G2-872 — Silent Letters: kn, gn, wr, mb (English Texas batch TX4, Daily Teaching System, 2026-12-15; ELAR.2.2.B.ii, ELAR.2.2.C.ii; unit g2-bossy-r-and-longer-words; American English only). curr-en-tx4.js, bank data/curr-en/tx4-g2.js. */
'use strict';
const { makeTx4Type } = require('../_shared/curr-en-tx4.js');
module.exports = makeTx4Type({
  id: "G2-872", slug: "silent-letters-kn-gn-wr-mb", exerciseType: "spelling-rules",
  i18n: { en: { title: "Silent Letters: kn, gn, wr, mb", instruction: "Read the box. Read each word and circle the silent letter." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G2-872"));
