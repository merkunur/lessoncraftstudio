/** K-831 — Why Read It? Why Write It? Book Covers (English Texas batch TX4, Daily Teaching System, 2026-12-15; ELAR.K.5.A, ELAR.K.9.A; unit k-talking-about-books; American English only). curr-en-tx4.js, bank data/curr-en/tx4-k.js. */
'use strict';
const { makeTx4Type } = require('../_shared/curr-en-tx4.js');
module.exports = makeTx4Type({
  id: "K-831", slug: "why-read-it-why-write-it-book-covers", exerciseType: "reading-comprehension",
  i18n: { en: { title: "Why Read It? Why Write It? Book Covers", instruction: "Listen to each title. Circle why we read the book." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "K-831"));
