/** G2-801 — Asthma, Diabetes and Epilepsy: Signs to Know (English Texas batch TX1, Daily Teaching System, 2026-12-15; HE.2.2.E; unit g2-healthy-choices-and-goals; American English only). curr-en-tx1.js, bank data/curr-en/tx1-g2.js. */
'use strict';
const { makeTx1Type } = require('../_shared/curr-en-tx1.js');
module.exports = makeTx1Type({
  id: "G2-801", slug: "asthma-diabetes-and-epilepsy-signs-to-know",
  i18n: { en: { title: "Asthma, Diabetes and Epilepsy: Signs to Know", instruction: "Read the box. Which illness is it? Circle one for each card." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G2-801"));
