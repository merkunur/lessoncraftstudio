/** G3-914 — Plan a Push and Pull Test (English Texas batch TX3, Daily Teaching System, 2026-12-15; SCI.3.7.B, SCI.3.3.C; unit g3-forces-and-motion; American English only). curr-en-tx3.js, bank data/curr-en/tx3-g3.js. */
'use strict';
const { makeTx3Type } = require('../_shared/curr-en-tx3.js');
module.exports = makeTx3Type({
  id: "G3-914", slug: "plan-a-push-and-pull-test",
  i18n: { en: { title: "Plan a Push and Pull Test", instruction: "Check what changes the motion and what to keep the same." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G3-914"));
