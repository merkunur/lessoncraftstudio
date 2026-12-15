/** G3-840 — Use a Root Word You Know to Read a New Word (English C3 batch T3, Daily Teaching System, 2026-12-14; line 37 L.3.4.c; unit g3-words-and-their-meanings; American English only). curr-en-t3.js mode 'rootclue'. */
'use strict';
const { makeCurrEnT3Type } = require('../_shared/curr-en-t3.js');
module.exports = makeCurrEnT3Type({
  id: "G3-840", slug: "use-a-root-word-you-know", mode: "rootclue", exerciseType: "word-building",
  i18n: { en: { title: "Use a Root Word You Know to Read a New Word", instruction: "Write the root word inside each bold word. Then check what the bold word means." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'G3-840'));
