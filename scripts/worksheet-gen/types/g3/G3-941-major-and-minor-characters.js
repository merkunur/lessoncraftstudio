/** G3-941 — Major and Minor Characters (English Texas batch TX4, Daily Teaching System, 2026-12-15; ELAR.3.8.B; unit g3-stories-evidence-lessons-characters; American English only). curr-en-tx4.js, bank data/curr-en/tx4-g3.js. */
'use strict';
const { makeTx4Type } = require('../_shared/curr-en-tx4.js');
module.exports = makeTx4Type({
  id: "G3-941", slug: "major-and-minor-characters", exerciseType: "reading-comprehension",
  i18n: { en: { title: "Major and Minor Characters", instruction: "Read the box and the story. Circle three answers." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G3-941"));
