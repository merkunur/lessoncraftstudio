/** G3-829 — How Sentences Connect: Compare, Cause and Effect, Order (English C3 batch T3, Daily Teaching System, 2026-12-14; line 23 RI.3.8; unit g3-reading-to-learn-informational-texts; American English only). curr-en-t3.js mode 'connect3'. */
'use strict';
const { makeCurrEnT3Type } = require('../_shared/curr-en-t3.js');
module.exports = makeCurrEnT3Type({
  id: "G3-829", slug: "how-sentences-connect-compare-cause-sequence", mode: "connect3", exerciseType: "reading-comprehension",
  i18n: { en: { title: "How Sentences Connect: Compare, Cause and Effect, Order", instruction: "Check how the sentences are connected and circle the signal word. Then check the cause." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'G3-829'));
