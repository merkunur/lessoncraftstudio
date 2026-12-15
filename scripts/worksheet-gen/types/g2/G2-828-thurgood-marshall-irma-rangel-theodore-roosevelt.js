/** G2-828 — Thurgood Marshall, Irma Rangel and Theodore Roosevelt (English Texas batch TX2, Daily Teaching System, 2026-12-15; SS.2.2.A; unit g2-history-of-our-community; American English only; a sensitive topic, told as Texas social studies books tell it). curr-en-tx2.js, bank data/curr-en/tx2-g2.js. */
'use strict';
const { makeTx2Type } = require('../_shared/curr-en-tx2.js');
module.exports = makeTx2Type({
  id: "G2-828", slug: "thurgood-marshall-irma-rangel-theodore-roosevelt",
  i18n: { en: { title: "Thurgood Marshall, Irma Rangel and Theodore Roosevelt", instruction: "Read the box. Check what each person did." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G2-828"));
