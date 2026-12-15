/** G2-880 — Research Questions and My Sources (English Texas batch TX4, Daily Teaching System, 2026-12-15; ELAR.2.13.A, ELAR.2.13.F; unit g2-writing-to-inform; American English only). curr-en-tx4.js, bank data/curr-en/tx4-g2.js. */
'use strict';
const { makeTx4Type } = require('../_shared/curr-en-tx4.js');
module.exports = makeTx4Type({
  id: "G2-880", slug: "research-questions-and-my-sources", exerciseType: "reading-comprehension",
  i18n: { en: { title: "Research Questions and My Sources", instruction: "Check the best research questions. Then read two book covers and circle the answers." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G2-880"));
