/** K-756 — A New Word in a Fact Text: Ask What It Means (English C3 batch T2, Daily Teaching System, 2026-12-14; line 3 RI.K.4; unit k-reading-to-learn-fact-texts; American English only). curr-en-t2.js mode 'knew:fact'. */
'use strict';
const { makeCurrEnT2Type } = require('../_shared/curr-en-t2.js');
module.exports = makeCurrEnT2Type({
  id: "K-756", slug: "a-new-word-in-a-fact-text", mode: "knew:fact", exerciseType: "reading-comprehension",
  i18n: { en: { title: "A New Word in a Fact Text: Ask What It Means", instruction: "Listen to each fact text. Ask: What does the new word mean? Circle the picture that shows it." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'K-756'));
