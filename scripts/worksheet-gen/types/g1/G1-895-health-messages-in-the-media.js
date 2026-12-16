/** G1-895 — Health Messages in the Media: Eat Well, Move More (English Texas batch TX5, Daily Teaching System, 2026-12-15; HE.1.7; unit g1-whats-in-our-food; American English only). curr-en-tx5.js, bank data/curr-en/tx5-g1.js. */
'use strict';
const { makeTx5Type } = require('../_shared/curr-en-tx5.js');
module.exports = makeTx5Type({
  id: "G1-895", slug: "health-messages-in-the-media", exerciseType: "healthy-habits",
  i18n: { en: { title: "Health Messages in the Media: Eat Well, Move More", instruction: "Read each message. Circle if it helps you be healthy." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G1-895"));
