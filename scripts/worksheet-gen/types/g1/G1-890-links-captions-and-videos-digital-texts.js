/** G1-890 — Links, Captions, and Videos: Digital Texts (English Texas batch TX4, Daily Teaching System, 2026-12-15; ELAR.1.9.F; unit g1-reading-informational-texts-closely; American English only). curr-en-tx4.js, bank data/curr-en/tx4-g1.js. */
'use strict';
const { makeTx4Type } = require('../_shared/curr-en-tx4.js');
module.exports = makeTx4Type({
  id: "G1-890", slug: "links-captions-and-videos-digital-texts", exerciseType: "reading-comprehension",
  i18n: { en: { title: "Links, Captions, and Videos: Digital Texts", instruction: "Read the box. Circle three answers about digital texts." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G1-890"));
