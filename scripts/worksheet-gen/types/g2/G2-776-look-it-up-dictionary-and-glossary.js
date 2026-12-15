/** G2-776 — Look It Up: Which Meaning Fits? (Dictionary and Glossary) (English C3 batch T3, Daily Teaching System, 2026-12-14; line 35 L.2.4.e; unit g2-spelling-and-word-building; American English only). curr-en-t3.js mode 'lookup'. */
'use strict';
const { makeCurrEnT3Type } = require('../_shared/curr-en-t3.js');
module.exports = makeCurrEnT3Type({
  id: "G2-776", slug: "look-it-up-dictionary-and-glossary", mode: "lookup", exerciseType: "word-building",
  i18n: { en: { title: "Look It Up: Which Meaning Fits? (Dictionary and Glossary)", instruction: "Find each bold word in the dictionary and circle the meaning that fits. Then use the glossary." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'G2-776'));
