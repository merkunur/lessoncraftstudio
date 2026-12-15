/** K-845 — Books, Screens, and Sounds: What Each Text Uses (English Texas batch TX4, Daily Teaching System, 2026-12-15; ELAR.K.8.F; unit k-how-books-and-print-work; American English only). curr-en-tx4.js, bank data/curr-en/tx4-k.js. */
'use strict';
const { makeTx4Type } = require('../_shared/curr-en-tx4.js');
module.exports = makeTx4Type({
  id: "K-845", slug: "books-screens-and-sounds-what-each-uses", exerciseType: "sorting-categories",
  i18n: { en: { title: "Books, Screens, and Sounds: What Each Text Uses", instruction: "Listen to the box. Circle what each text uses." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "K-845"));
