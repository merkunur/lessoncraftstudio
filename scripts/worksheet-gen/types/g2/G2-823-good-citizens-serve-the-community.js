/** G2-823 — Good Citizens Serve the Community (English Texas batch TX2, Daily Teaching System, 2026-12-15; SS.2.10.C; unit g2-our-class-and-community; American English only). curr-en-tx2.js, bank data/curr-en/tx2-g2.js. */
'use strict';
const { makeTx2Type } = require('../_shared/curr-en-tx2.js');
module.exports = makeTx2Type({
  id: "G2-823", slug: "good-citizens-serve-the-community",
  i18n: { en: { title: "Good Citizens Serve the Community", instruction: "Read the box. Circle good citizenship or not." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G2-823"));
