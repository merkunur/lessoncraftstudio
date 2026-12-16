/** G3-972 — Nach dem dritten Buchstaben ordnen (Batch DE-LIT-B, Daily Teaching System G5b, 2026-12-16; twin of G3-937 (3:abc-order-third-letter); German only). lit-de-litb.js mode 'abc3'. */
'use strict';
const { makeLitDeLitbType } = require('../_shared/lit-de-litb.js');
module.exports = makeLitDeLitbType({
  id: "G3-972", slug: "abc-order-by-the-third-letter", mode: "abc3", exerciseType: "alphabetical-order",
  i18n: { en: { title: "ABC Order by the Third Letter (German)", instruction: "Number the four words of each row in ABC order." } },
});
