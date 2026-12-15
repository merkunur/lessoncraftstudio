/** K-753 — Word Parts: One or More? (-s, un-, -less) (English C3 batch T2, Daily Teaching System, 2026-12-14; line 1 L.K.4.b; unit k-words-and-sentences; American English only). curr-en-t2.js mode 'kparts'. */
'use strict';
const { makeCurrEnT2Type } = require('../_shared/curr-en-t2.js');
module.exports = makeCurrEnT2Type({
  id: "K-753", slug: "word-parts-one-or-more-not-without", mode: "kparts", exerciseType: "word-building",
  i18n: { en: { title: "Word Parts: One or More? (-s, un-, -less)", instruction: "Listen to each word. Look at the part in red: -s (more than one), un- (not), -less (without). Circle the picture that shows the word." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'K-753'));
