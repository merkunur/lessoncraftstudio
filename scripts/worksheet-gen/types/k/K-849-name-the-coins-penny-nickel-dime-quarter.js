/** K-849 — Name the Coins: Penny, Nickel, Dime, Quarter (English Texas batch TX5, Daily Teaching System, 2026-12-15; K.4; unit k-teen-numbers-and-counting-to-100; American English only). curr-en-tx5.js, bank data/curr-en/tx5-k.js. */
'use strict';
const { makeTx5Type } = require('../_shared/curr-en-tx5.js');
module.exports = makeTx5Type({
  id: "K-849", slug: "name-the-coins-penny-nickel-dime-quarter", exerciseType: "money",
  i18n: { en: { title: "Name the Coins: Penny, Nickel, Dime, Quarter", instruction: "Look at each coin. Circle its name." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "K-849"));
