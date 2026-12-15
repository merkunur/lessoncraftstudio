/** G1-787 — How Are They Connected? Because and So (English C3 batch T2, Daily Teaching System, 2026-12-14; line 24 RI.1.3; unit g1-reading-to-learn-informational-texts; American English only). curr-en-t2.js mode 'connect'. */
'use strict';
const { makeCurrEnT2Type } = require('../_shared/curr-en-t2.js');
module.exports = makeCurrEnT2Type({
  id: "G1-787", slug: "how-are-they-connected-because-so", mode: "connect", exerciseType: "reading-comprehension",
  i18n: { en: { title: "How Are They Connected? Because and So", instruction: "Read the text. Check the ending that tells the connection. Then write one." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'G1-787'));
