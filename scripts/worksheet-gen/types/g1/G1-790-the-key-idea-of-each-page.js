/** G1-790 — The Key Idea of Each Page: Pictures, Captions, Words (English C3 batch T2, Daily Teaching System, 2026-12-14; line 27 RI.1.7; unit g1-reading-to-learn-informational-texts; American English only). curr-en-t2.js mode 'keyidea'. */
'use strict';
const { makeCurrEnT2Type } = require('../_shared/curr-en-t2.js');
module.exports = makeCurrEnT2Type({
  id: "G1-790", slug: "the-key-idea-of-each-page", mode: "keyidea", exerciseType: "reading-comprehension",
  i18n: { en: { title: "The Key Idea of Each Page: Pictures, Captions, Words", instruction: "Use the picture, the caption, and the words. What is each page mostly about? Check." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'G1-790'));
