/** G3-885 — Body Systems and Refusal Skills (English Texas batch TX1, Daily Teaching System, 2026-12-15; HE.3.8.B; unit g3-healthy-body-healthy-choices; American English only; a sensitive topic, worded as US elementary health curricula do). curr-en-tx1.js, bank data/curr-en/tx1-g3.js. */
'use strict';
const { makeTx1Type } = require('../_shared/curr-en-tx1.js');
module.exports = makeTx1Type({
  id: "G3-885", slug: "body-systems-and-refusal-skills",
  i18n: { en: { title: "Body Systems and Refusal Skills", instruction: "Read the box. Circle the body system each one harms most." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G3-885"));
