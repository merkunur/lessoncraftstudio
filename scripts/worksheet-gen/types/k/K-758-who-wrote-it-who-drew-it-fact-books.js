/** K-758 — Who Wrote It? Who Drew It? A Fact Book Cover (English C3 batch T2, Daily Teaching System, 2026-12-14; line 4 RI.K.6; unit k-reading-to-learn-fact-texts; American English only). curr-en-t2.js mode 'kcover:fact'. */
'use strict';
const { makeCurrEnT2Type } = require('../_shared/curr-en-t2.js');
module.exports = makeCurrEnT2Type({
  id: "K-758", slug: "who-wrote-it-who-drew-it-fact-books", mode: "kcover:fact", exerciseType: "reading-comprehension",
  i18n: { en: { title: "Who Wrote It? Who Drew It? A Fact Book Cover", instruction: "Look at the two covers. Who wrote the words? Who made the pictures? Circle the job of each person." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'K-758'));
