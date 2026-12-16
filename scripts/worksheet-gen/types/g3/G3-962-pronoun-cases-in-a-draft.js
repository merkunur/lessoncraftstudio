/** G3-962 — Pronoun Cases: Fix the Draft (English Texas batch TX7a, Daily Teaching System, 2026-12-16; ELAR.3.11.D.vii; unit g3-sentences-and-conventions; American English only). curr-en-tx7a.js, bank data/curr-en/tx5-g3.js. */
'use strict';
const { makeTx7aType } = require('../_shared/curr-en-tx7a.js');
module.exports = makeTx7aType({
  id: "G3-962", slug: "pronoun-cases-in-a-draft", exerciseType: "pronouns",
  i18n: { en: { title: "Pronoun Cases: Fix the Draft", instruction: "Circle the pronoun that fits each blank." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G3-962"));
