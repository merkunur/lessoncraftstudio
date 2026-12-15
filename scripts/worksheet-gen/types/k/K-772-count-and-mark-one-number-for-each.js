/** K-772 — Count and Mark: One Number for Each (English C3 batch T4, Daily Teaching System, 2026-12-15; line 5 K.CC.B.4.a; unit k-counting-to-10; American English only). curr-en-t4.js mode 'countmark'. */
'use strict';
const { makeCurrEnT4Type } = require('../_shared/curr-en-t4.js');
module.exports = makeCurrEnT4Type({
  id: "K-772", slug: "count-and-mark-one-number-for-each", mode: "countmark", exerciseType: "counting-pictures",
  i18n: { en: { title: "Count and Mark: One Number for Each", instruction: "Count each group: write one number in each box, never skipping one or counting one twice. Write how many." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'K-772'));
