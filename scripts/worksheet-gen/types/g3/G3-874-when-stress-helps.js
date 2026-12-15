/** G3-874 — When Stress Helps: Focus, Energy, Drive (English Texas batch TX1, Daily Teaching System, 2026-12-15; HE.3.5.C; unit g3-wellness-and-health-care; American English only). curr-en-tx1.js, bank data/curr-en/tx1-g3.js. */
'use strict';
const { makeTx1Type } = require('../_shared/curr-en-tx1.js');
module.exports = makeTx1Type({
  id: "G3-874", slug: "when-stress-helps",
  i18n: { en: { title: "When Stress Helps: Focus, Energy, Drive", instruction: "Read the box. Circle the good outcome of stress in each story." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G3-874"));
