/** G1-891 — Fix the Spelling and Publish (English Texas batch TX4, Daily Teaching System, 2026-12-15; ELAR.1.11.D.x, ELAR.1.11.E; unit g1-writing-stories-opinions-and-facts; American English only). curr-en-tx4.js, bank data/curr-en/tx4-g1.js. */
'use strict';
const { makeTx4Type } = require('../_shared/curr-en-tx4.js');
module.exports = makeTx4Type({
  id: "G1-891", slug: "fix-the-spelling-and-publish", exerciseType: "spelling-rules",
  i18n: { en: { title: "Fix the Spelling and Publish", instruction: "Fix three sentences. Then circle who would enjoy your work." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G1-891"));
