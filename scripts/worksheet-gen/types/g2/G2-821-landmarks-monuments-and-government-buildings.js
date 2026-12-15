/** G2-821 — Landmarks: Monuments and Government Buildings (English Texas batch TX2, Daily Teaching System, 2026-12-15; SS.2.1.B; unit g2-our-class-and-community; American English only). curr-en-tx2.js, bank data/curr-en/tx2-g2.js. */
'use strict';
const { makeTx2Type } = require('../_shared/curr-en-tx2.js');
module.exports = makeTx2Type({
  id: "G2-821", slug: "landmarks-monuments-and-government-buildings",
  i18n: { en: { title: "Landmarks: Monuments and Government Buildings", instruction: "Read the box. Check what each landmark is." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G2-821"));
