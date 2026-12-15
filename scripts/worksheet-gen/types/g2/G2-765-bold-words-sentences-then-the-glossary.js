/** G2-765 — Bold Words: Use the Sentences, Then Check the Glossary (English C3 batch T3, Daily Teaching System, 2026-12-14; line 6 RI.2.4; unit g2-reading-to-learn-informational-texts; American English only). curr-en-t3.js mode 'bold'. */
'use strict';
const { makeCurrEnT3Type } = require('../_shared/curr-en-t3.js');
module.exports = makeCurrEnT3Type({
  id: "G2-765", slug: "bold-words-sentences-then-the-glossary", mode: "bold", exerciseType: "reading-comprehension",
  i18n: { en: { title: "Bold Words: Use the Sentences, Then Check the Glossary", instruction: "Fold the glossary under. Read the text. Use the sentences to check what each of the four bold words means. Then check the glossary." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'G2-765'));
