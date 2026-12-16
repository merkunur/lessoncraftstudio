/** G3-950 — Choose a Chapter Book and Keep a Reading Log (English Texas batch TX5, Daily Teaching System, 2026-12-15; ELAR.3.5; unit g3-discussing-stories-and-reading-aloud; American English only). curr-en-tx5.js, bank data/curr-en/tx5-g3.js. */
'use strict';
const { makeTx5Type } = require('../_shared/curr-en-tx5.js');
module.exports = makeTx5Type({
  id: "G3-950", slug: "choose-a-chapter-book-my-reading-log", exerciseType: "reading-comprehension",
  i18n: { en: { title: "Choose a Chapter Book and Keep a Reading Log", instruction: "Read the box. Check the answers. Then fill in the card for your chapter book." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G3-950"));
