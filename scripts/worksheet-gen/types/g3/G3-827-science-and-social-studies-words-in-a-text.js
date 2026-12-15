/** G3-827 — Science and Social Studies Words in a Text (English C3 batch T3, Daily Teaching System, 2026-12-14; line 21 RI.3.4; unit g3-reading-to-learn-informational-texts; American English only). curr-en-t3.js mode 'bold3'. */
'use strict';
const { makeCurrEnT3Type } = require('../_shared/curr-en-t3.js');
module.exports = makeCurrEnT3Type({
  id: "G3-827", slug: "science-and-social-studies-words-in-a-text", mode: "bold3", exerciseType: "reading-comprehension",
  i18n: { en: { title: "Science and Social Studies Words in a Text", instruction: "Use the sentences to check what each bold word means. Then circle: a subject word or a word for any subject." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'G3-827'));
