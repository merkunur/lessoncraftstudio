/** K-735 — Våra samtalsregler (Batch SV-B, Daily Teaching System Stage F-3, 2026-11-29; line sv-K-275; Swedish only). samtal-sv.js mode 'regler'. */
'use strict';
const { makeSamtalType } = require('../_shared/samtal-sv.js');
module.exports = makeSamtalType({
  id: "K-735", slug: "our-talk-rules", mode: "regler", exerciseType: "feelings",
  i18n: { en: { title: "Our Talk Rules (Swedish)", instruction: "Listen as your teacher reads the rule. Draw a line from the rule to the picture that shows it. Last, draw yourself listening." } },
});
Object.assign(module.exports, require('../_shared/sv-checks.js').hooks(module.exports, 'K-735'));
