/** G2-877 — Print, Web Page, or Infographic? (English Texas batch TX4, Daily Teaching System, 2026-12-15; ELAR.2.9.F; unit g2-informational-texts-questions-words-reasons; American English only). curr-en-tx4.js, bank data/curr-en/tx4-g2.js. */
'use strict';
const { makeTx4Type } = require('../_shared/curr-en-tx4.js');
module.exports = makeTx4Type({
  id: "G2-877", slug: "print-web-page-or-infographic", exerciseType: "reading-comprehension",
  i18n: { en: { title: "Print, Web Page, or Infographic?", instruction: "Read the box. Circle four answers about print and digital texts." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G2-877"));
