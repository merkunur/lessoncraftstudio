/** G2-820 — Why We Celebrate: Veterans Day, Memorial Day, Independence Day (English Texas batch TX2, Daily Teaching System, 2026-12-15; SS.2.1.A; unit g2-our-class-and-community; American English only; a sensitive topic, told as Texas social studies books tell it). curr-en-tx2.js, bank data/curr-en/tx2-g2.js. */
'use strict';
const { makeTx2Type } = require('../_shared/curr-en-tx2.js');
module.exports = makeTx2Type({
  id: "G2-820", slug: "why-we-celebrate",
  i18n: { en: { title: "Why We Celebrate: Veterans Day, Memorial Day, Independence Day", instruction: "Read the box. Check why we celebrate each day." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G2-820"));
