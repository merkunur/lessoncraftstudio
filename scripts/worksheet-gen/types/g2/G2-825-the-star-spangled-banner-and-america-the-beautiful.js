/** G2-825 — “The Star-Spangled Banner” and “America the Beautiful” (English Texas batch TX2, Daily Teaching System, 2026-12-15; SS.2.11.B; unit g2-our-class-and-community; American English only). curr-en-tx2.js, bank data/curr-en/tx2-g2.js. */
'use strict';
const { makeTx2Type } = require('../_shared/curr-en-tx2.js');
module.exports = makeTx2Type({
  id: "G2-825", slug: "the-star-spangled-banner-and-america-the-beautiful",
  i18n: { en: { title: "“The Star-Spangled Banner” and “America the Beautiful”", instruction: "Sing or read “America the Beautiful.” Check what its words mean." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G2-825"));
