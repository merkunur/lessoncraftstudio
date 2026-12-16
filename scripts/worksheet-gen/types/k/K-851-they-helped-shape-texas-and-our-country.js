/** K-851 — They Helped Shape Texas and Our Country (English Texas batch TX5, Daily Teaching System, 2026-12-15; SS.K.2; unit k-our-country-being-fair; American English only). curr-en-tx5.js, bank data/curr-en/tx5-k.js. */
'use strict';
const { makeTx5Type } = require('../_shared/curr-en-tx5.js');
module.exports = makeTx5Type({
  id: "K-851", slug: "they-helped-shape-texas-and-our-country", exerciseType: "reading-comprehension",
  i18n: { en: { title: "They Helped Shape Texas and Our Country", instruction: "Listen to each card. Circle who did it." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "K-851"));
