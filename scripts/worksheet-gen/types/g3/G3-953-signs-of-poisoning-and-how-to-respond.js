/** G3-953 — Signs of Poisoning and How to Respond (English Texas batch TX5, Daily Teaching System, 2026-12-15; HE.3.16; unit g3-wellness-and-health-care; American English only). curr-en-tx5.js, bank data/curr-en/tx5-g3.js. */
'use strict';
const { makeTx5Type } = require('../_shared/curr-en-tx5.js');
module.exports = makeTx5Type({
  id: "G3-953", slug: "signs-of-poisoning-and-how-to-respond", exerciseType: "healthy-habits",
  i18n: { en: { title: "Signs of Poisoning and How to Respond", instruction: "Check the best answer. Then number the steps." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G3-953"));
