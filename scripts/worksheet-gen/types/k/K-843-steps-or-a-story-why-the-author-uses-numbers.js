/** K-843 — Steps or a Story? Why the Author Uses Numbers (English Texas batch TX4, Daily Teaching System, 2026-12-15; ELAR.K.9.B; unit k-reading-to-learn-fact-texts; American English only). curr-en-tx4.js, bank data/curr-en/tx4-k.js. */
'use strict';
const { makeTx4Type } = require('../_shared/curr-en-tx4.js');
module.exports = makeTx4Type({
  id: "K-843", slug: "steps-or-a-story-why-the-author-uses-numbers", exerciseType: "reading-comprehension",
  i18n: { en: { title: "Steps or a Story? Why the Author Uses Numbers", instruction: "Listen to the how-to. Circle the answers. Then circle how-to or story." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "K-843"));
