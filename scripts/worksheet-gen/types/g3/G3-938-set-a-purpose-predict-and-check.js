/** G3-938 — Set a Purpose, Predict, and Check (English Texas batch TX4, Daily Teaching System, 2026-12-15; ELAR.3.6.A, ELAR.3.6.C; unit g3-stories-evidence-lessons-characters; American English only). curr-en-tx4.js, bank data/curr-en/tx4-g3.js. */
'use strict';
const { makeTx4Type } = require('../_shared/curr-en-tx4.js');
module.exports = makeTx4Type({
  id: "G3-938", slug: "set-a-purpose-predict-and-check", exerciseType: "reading-comprehension",
  i18n: { en: { title: "Set a Purpose, Predict, and Check", instruction: "Write your purpose and prediction. Read the text. Circle three answers." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G3-938"));
