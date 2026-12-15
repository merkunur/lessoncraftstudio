/** G3-944 — Comic, Web Page, or Audiobook? (English Texas batch TX4, Daily Teaching System, 2026-12-15; ELAR.3.9.F; unit g3-reading-to-learn-informational-texts; American English only). curr-en-tx4.js, bank data/curr-en/tx4-g3.js. */
'use strict';
const { makeTx4Type } = require('../_shared/curr-en-tx4.js');
module.exports = makeTx4Type({
  id: "G3-944", slug: "comic-web-page-or-audiobook", exerciseType: "reading-comprehension",
  i18n: { en: { title: "Comic, Web Page, or Audiobook?", instruction: "Read the box. Check four answers about comics, web pages, and audiobooks." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G3-944"));
