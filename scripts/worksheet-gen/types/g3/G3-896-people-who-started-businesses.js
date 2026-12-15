/** G3-896 — People Who Started Businesses: Ford, Walton and Texas Entrepreneurs (English Texas batch TX2, Daily Teaching System, 2026-12-15; SS.3.6.D; unit g3-money-choices-and-work; American English only). curr-en-tx2.js, bank data/curr-en/tx2-g3.js. */
'use strict';
const { makeTx2Type } = require('../_shared/curr-en-tx2.js');
module.exports = makeTx2Type({
  id: "G3-896", slug: "people-who-started-businesses",
  i18n: { en: { title: "People Who Started Businesses: Ford, Walton and Texas Entrepreneurs", instruction: "Read the box. Check what each person started." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G3-896"));
