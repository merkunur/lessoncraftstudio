/** G3-467 — Medien als Werkzeug: Was nutze ich wofür? (Batch DE-LIT-C2, Daily Teaching System, 2026-12-17; German only). lit-de-c2.js mode 'medien'. */
'use strict';
const { makeLitC2Type } = require('../_shared/lit-de-c2.js');
module.exports = makeLitC2Type({
  id: "G3-467", slug: "media-as-tools-what-do-i-use-for-what", mode: "medien", band: "G3", exerciseType: "sorting-categories",
  i18n: { en: { title: "Media as Tools: What Do I Use for What? (German)", instruction: "Circle the right device. Tick what four programmes want." } },
});
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'G3-467'));
