/** K-830 — Listen and Do: Follow the Steps in Order (English Texas batch TX4, Daily Teaching System, 2026-12-15; ELAR.K.1.B; unit k-talking-about-books; American English only). curr-en-tx4.js, bank data/curr-en/tx4-k.js. */
'use strict';
const { makeTx4Type } = require('../_shared/curr-en-tx4.js');
module.exports = makeTx4Type({
  id: "K-830", slug: "listen-and-do-follow-steps-in-order", exerciseType: "read-and-do",
  i18n: { en: { title: "Listen and Do: Follow the Steps in Order", instruction: "Listen to your teacher. Do the two steps on each row." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "K-830"));
