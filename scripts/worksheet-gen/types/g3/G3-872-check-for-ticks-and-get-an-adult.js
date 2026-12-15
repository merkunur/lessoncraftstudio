/** G3-872 — Check for Ticks and Get an Adult (English Texas batch TX1, Daily Teaching System, 2026-12-15; HE.3.2.G; unit g3-wellness-and-health-care; American English only). curr-en-tx1.js, bank data/curr-en/tx1-g3.js. */
'use strict';
const { makeTx1Type } = require('../_shared/curr-en-tx1.js');
module.exports = makeTx1Type({
  id: "G3-872", slug: "check-for-ticks-and-get-an-adult",
  i18n: { en: { title: "Check for Ticks and Get an Adult", instruction: "Read the box. Number the steps. Then sort the places." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G3-872"));
