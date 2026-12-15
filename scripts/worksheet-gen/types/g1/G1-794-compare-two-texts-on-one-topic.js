/** G1-794 — Two Texts, One Topic: Alike and Different (English C3 batch T2, Daily Teaching System, 2026-12-14; line 39 RI.1.9; unit g1-reading-to-learn-informational-texts; American English only). curr-en-t2.js mode 'compare:texts'. */
'use strict';
const { makeCurrEnT2Type } = require('../_shared/curr-en-t2.js');
module.exports = makeCurrEnT2Type({
  id: "G1-794", slug: "compare-two-texts-on-one-topic", mode: "compare:texts", exerciseType: "reading-comprehension",
  i18n: { en: { title: "Two Texts, One Topic: Alike and Different", instruction: "Which text tells it? Check one text, or both. Which text has a picture with labels?" } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'G1-794'));
