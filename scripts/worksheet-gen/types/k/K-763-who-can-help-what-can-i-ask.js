/** K-763 — Who Can Help? What Can I Ask? (English C3 batch T2, Daily Teaching System, 2026-12-14; line 11 SL.K.3; unit k-words-and-sentences; American English only). curr-en-t2.js mode 'kaskhelp'. */
'use strict';
const { makeCurrEnT2Type } = require('../_shared/curr-en-t2.js');
module.exports = makeCurrEnT2Type({
  id: "K-763", slug: "who-can-help-what-can-i-ask", mode: "kaskhelp", exerciseType: "reading-comprehension",
  i18n: { en: { title: "Who Can Help? What Can I Ask?", instruction: "Listen to each problem. Circle who can help. Check the question you can ask." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'K-763'));
