/** G2-867 — Why the Setting Matters (English Texas batch TX4, Daily Teaching System, 2026-12-15; ELAR.2.8.D; unit g2-stories-beginnings-endings-and-versions; American English only). curr-en-tx4.js, bank data/curr-en/tx4-g2.js. */
'use strict';
const { makeTx4Type } = require('../_shared/curr-en-tx4.js');
module.exports = makeTx4Type({
  id: "G2-867", slug: "why-the-setting-matters", exerciseType: "reading-comprehension",
  i18n: { en: { title: "Why the Setting Matters", instruction: "Read the box and the story. Circle three answers." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G2-867"));
