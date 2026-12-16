/** G2-881 — Choose a Just-Right Book and Keep a Reading Log (English Texas batch TX5, Daily Teaching System, 2026-12-15; ELAR.2.5; unit g2-stories-facts-and-writing; American English only). curr-en-tx5.js, bank data/curr-en/tx5-g2.js. */
'use strict';
const { makeTx5Type } = require('../_shared/curr-en-tx5.js');
module.exports = makeTx5Type({
  id: "G2-881", slug: "choose-a-just-right-book-my-reading-log", exerciseType: "reading-comprehension",
  i18n: { en: { title: "Choose a Just-Right Book and Keep a Reading Log", instruction: "Read the box. Check the answers. Then fill in the card for your book." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G2-881"));
