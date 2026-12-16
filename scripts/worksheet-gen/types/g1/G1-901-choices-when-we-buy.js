/** G1-901 — Choices When We Buy Goods and Services (English Texas batch TX7b, Daily Teaching System, 2026-12-16; SS.1.8.C; unit g1-goods-services-money; American English only). curr-en-tx7b.js, bank data/curr-en/tx7b.js. */
'use strict';
const { makeTx7bType } = require('../_shared/curr-en-tx7b.js');
module.exports = makeTx7bType({
  id: "G1-901", slug: "choices-when-we-buy", exerciseType: "money",
  i18n: { en: { title: "Choices When We Buy Goods and Services", instruction: "Circle the need. Then circle good or service." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G1-901"));
