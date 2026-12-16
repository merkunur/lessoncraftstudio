/** K-894 — I Choose a Book and Read (English Texas batch TX7a, Daily Teaching System, 2026-12-16; ELAR.K.4; unit k-talking-about-books; American English only). curr-en-tx7a.js, bank data/curr-en/tx5-k.js. */
'use strict';
const { makeTx7aType } = require('../_shared/curr-en-tx7a.js');
module.exports = makeTx7aType({
  id: "K-894", slug: "i-choose-a-book-and-read", exerciseType: "read-and-do",
  i18n: { en: { title: "I Choose a Book and Read", instruction: "Circle how you chose your book. Read with the timer for one week, then color." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "K-894"));
