/** G3-906 — Work, Skills, Income, and Credit (English Texas batch TX3, Daily Teaching System, 2026-12-15; 3.9.A, 3.9.D; unit g3-money-choices-and-work; American English only). curr-en-tx3.js, bank data/curr-en/tx3-g3.js. */
'use strict';
const { makeTx3Type } = require('../_shared/curr-en-tx3.js');
module.exports = makeTx3Type({
  id: "G3-906", slug: "work-skills-income-and-credit",
  i18n: { en: { title: "Work, Skills, Income, and Credit", instruction: "Check how skills and work connect to income." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G3-906"));
