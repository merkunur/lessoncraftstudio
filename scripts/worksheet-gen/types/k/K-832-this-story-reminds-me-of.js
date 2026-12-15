/** K-832 — This Story Reminds Me Of … (English Texas batch TX4, Daily Teaching System, 2026-12-15; ELAR.K.6.A; unit k-talking-about-books; American English only). curr-en-tx4.js, bank data/curr-en/tx4-k.js. */
'use strict';
const { makeTx4Type } = require('../_shared/curr-en-tx4.js');
module.exports = makeTx4Type({
  id: "K-832", slug: "this-story-reminds-me-of", exerciseType: "reading-comprehension",
  i18n: { en: { title: "This Story Reminds Me Of …", instruction: "Listen to the story. Circle the connection. Then draw one of your own." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "K-832"));
