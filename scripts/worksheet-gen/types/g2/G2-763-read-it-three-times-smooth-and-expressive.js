/** G2-763 — Read It Three Times: Smooth Reading with Expression (English C3 batch T3, Daily Teaching System, 2026-12-14; line 4 RF.2.4.b; unit g2-stories-facts-and-writing; American English only). curr-en-t3.js mode 'reread'. */
'use strict';
const { makeCurrEnT3Type } = require('../_shared/curr-en-t3.js');
module.exports = makeCurrEnT3Type({
  id: "G2-763", slug: "read-it-three-times-smooth-and-expressive", mode: "reread", exerciseType: "reading-comprehension",
  i18n: { en: { title: "Read It Three Times: Smooth Reading with Expression", instruction: "Read the text aloud three times to a partner. Write how many words you read in one minute, and check what your partner heard." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'G2-763'));
