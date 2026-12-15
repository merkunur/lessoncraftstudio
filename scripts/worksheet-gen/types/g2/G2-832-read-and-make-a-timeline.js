/** G2-832 — Read and Make a Timeline (English Texas batch TX2, Daily Teaching System, 2026-12-15; SS.2.16.C; unit g2-history-of-our-community; American English only). curr-en-tx2.js, bank data/curr-en/tx2-g2.js. */
'use strict';
const { makeTx2Type } = require('../_shared/curr-en-tx2.js');
module.exports = makeTx2Type({
  id: "G2-832", slug: "read-and-make-a-timeline",
  i18n: { en: { title: "Read and Make a Timeline", instruction: "Read the timeline. Mark the right answers." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G2-832"));
