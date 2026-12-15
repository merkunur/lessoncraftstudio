/** K-759 — The Author's Reasons: Why Does the Author Say So? (English C3 batch T2, Daily Teaching System, 2026-12-14; line 5 RI.K.8; unit k-reading-to-learn-fact-texts; American English only). curr-en-t2.js mode 'kreasons'. */
'use strict';
const { makeCurrEnT2Type } = require('../_shared/curr-en-t2.js');
module.exports = makeCurrEnT2Type({
  id: "K-759", slug: "the-authors-reasons", mode: "kreasons", exerciseType: "reading-comprehension",
  i18n: { en: { title: "The Author's Reasons: Why Does the Author Say So?", instruction: "Listen to the author's point and each sentence. Circle the picture of each reason the author gives." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'K-759'));
