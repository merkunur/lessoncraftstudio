/** G3-937 — ABC Order to the Third Letter (English Texas batch TX4, Daily Teaching System, 2026-12-15; ELAR.3.2.C; unit g3-words-and-their-meanings; American English only). curr-en-tx4.js, bank data/curr-en/tx4-g3.js. */
'use strict';
const { makeTx4Type } = require('../_shared/curr-en-tx4.js');
module.exports = makeTx4Type({
  id: "G3-937", slug: "abc-order-to-the-third-letter", exerciseType: "alphabetical-order",
  i18n: { en: { title: "ABC Order to the Third Letter", instruction: "Read the box. Circle the word that comes first in ABC order." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G3-937"));
