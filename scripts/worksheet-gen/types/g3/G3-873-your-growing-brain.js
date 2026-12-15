/** G3-873 — Your Growing Brain: Keep It Healthy (English Texas batch TX1, Daily Teaching System, 2026-12-15; HE.3.3.C; unit g3-wellness-and-health-care; American English only). curr-en-tx1.js, bank data/curr-en/tx1-g3.js. */
'use strict';
const { makeTx1Type } = require('../_shared/curr-en-tx1.js');
module.exports = makeTx1Type({
  id: "G3-873", slug: "your-growing-brain",
  i18n: { en: { title: "Your Growing Brain: Keep It Healthy", instruction: "Read the box. Does it help or hurt your brain? Circle one." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G3-873"));
