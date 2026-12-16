/** G3-961 — Write a Poem: Plan and Draft (English Texas batch TX7a, Daily Teaching System, 2026-12-16; ELAR.3.12.A; unit g3-narrative-writing; American English only). curr-en-tx7a.js, bank data/curr-en/tx5-g3.js. */
'use strict';
const { makeTx7aType } = require('../_shared/curr-en-tx7a.js');
module.exports = makeTx7aType({
  id: "G3-961", slug: "write-a-poem-plan-and-draft", exerciseType: "picture-writing",
  i18n: { en: { title: "Write a Poem: Plan and Draft", instruction: "Plan a poem with your senses, then finish two rhyming poems with words from the bank." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G3-961"));
