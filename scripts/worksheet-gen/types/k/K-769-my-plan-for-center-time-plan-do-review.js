/** K-769 — My Plan for Center Time: Plan, Do, Review (English C3 batch T4, Daily Teaching System, 2026-12-15; line 2 P-ATL 10; unit p-theme-school; American English only). curr-en-t4.js mode 'plan'. */
'use strict';
const { makeCurrEnT4Type } = require('../_shared/curr-en-t4.js');
// German page (Batch DE-KITA, 2026-12-16): the English build unchanged; German texts in data/kita/kita-de-german.js
const { germanKita } = require('../_shared/kita-de-german.js');
module.exports = germanKita(makeCurrEnT4Type({
  id: "K-769", slug: "my-plan-for-center-time-plan-do-review", mode: "plan", exerciseType: "feelings",
  i18n: { en: { title: "My Plan for Center Time: Plan, Do, Review", instruction: "Circle where you will play and draw your plan. After you play, circle a face: did you do your plan? Tell a friend." } },
}));
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'K-769'));
