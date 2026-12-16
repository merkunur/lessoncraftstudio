/** G3-955 — Harmful to How We Think, Feel, and Get Along (English Texas batch TX5, Daily Teaching System, 2026-12-15; HE.3.15; unit g3-friendships-and-staying-safe; American English only). curr-en-tx5.js, bank data/curr-en/tx5-g3.js. */
'use strict';
const { makeTx5Type } = require('../_shared/curr-en-tx5.js');
module.exports = makeTx5Type({
  id: "G3-955", slug: "harmful-to-mental-and-social-health", exerciseType: "healthy-habits",
  i18n: { en: { title: "Harmful to How We Think, Feel, and Get Along", instruction: "Read each effect. Circle mental health or social health." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G3-955"));
