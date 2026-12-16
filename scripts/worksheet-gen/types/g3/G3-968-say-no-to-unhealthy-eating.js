/** G3-968 — Say No to Unhealthy Eating (English Texas batch TX7b, Daily Teaching System, 2026-12-16; HE.3.8.B; unit g3-medicine-drugs-and-saying-no; American English only). curr-en-tx7b.js, bank data/curr-en/tx7b.js. */
'use strict';
const { makeTx7bType } = require('../_shared/curr-en-tx7b.js');
module.exports = makeTx7bType({
  id: "G3-968", slug: "say-no-to-unhealthy-eating", exerciseType: "healthy-habits",
  i18n: { en: { title: "Say No to Unhealthy Eating", instruction: "Check the best way to say no." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G3-968"));
