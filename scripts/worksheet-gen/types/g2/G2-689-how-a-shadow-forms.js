/** G2-689 — Wie ein Schatten entsteht (Batch SU-2, German Sachunterricht Klasse 2, Daily Teaching System, 2026-12-08; lesson de-su-2-019; German only). su-de-2.js mode 'schatten'. */
'use strict';
const { makeSuDe2Type } = require('../_shared/su-de-2.js');
module.exports = makeSuDe2Type({
  id: "G2-689", slug: "how-a-shadow-forms", mode: "schatten", exerciseType: "science-match",
  i18n: { en: { title: "How a Shadow Forms (German)", instruction: "Where is the shadow in the right place? Check. Then check where the shadow on the wall is bigger, and whether each sentence is true." } },
});
// NOSO-2 (2026-12-10): a Swedish build prints the Swedish NO/SO page of lesson sv-no-2-045 (noso-sv-2.js mode 'skugga'); every other build is unchanged.
module.exports = require('../_shared/noso-sv-2.js').withSwedish2(module.exports, "skugga");
