/** G2-822 — Mayor, Governor and President: Elected or Appointed (English Texas batch TX2, Daily Teaching System, 2026-12-15; SS.2.9.A, SS.2.9.C; unit g2-our-class-and-community; American English only). curr-en-tx2.js, bank data/curr-en/tx2-g2.js. */
'use strict';
const { makeTx2Type } = require('../_shared/curr-en-tx2.js');
module.exports = makeTx2Type({
  id: "G2-822", slug: "mayor-governor-president-elected-or-appointed",
  i18n: { en: { title: "Mayor, Governor and President: Elected or Appointed", instruction: "Read the box. Circle what each leader does. Write the names of our leaders." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G2-822"));
