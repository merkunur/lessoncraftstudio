/** G3-789 — Why People See a Town Question Differently (English C3 batch T1, Daily Teaching System, 2026-12-14; D2.Civ.10.3-5; unit g3-citizens-rules-and-laws). curr-en-t1.js mode 't1-views'. English only. */
'use strict';
const { makeT1Type } = require('../_shared/curr-en-t1.js');
// German page (Batch DE-SU-D, 2026-12-17): the English build unchanged; German texts in data/sach/su-de-3d-german.js
const { germanK } = require('../_shared/su-de-k-german.js');
module.exports = germanK(makeT1Type({
  id: 'G3-789', slug: 'why-people-see-it-differently', mode: 't1-views', exerciseType: 'science-match', gradeBand: 'G3',
  difficulty: { 1: {}, 2: {}, 3: {} },
  i18n: { en: { title: "Why People See a Town Question Differently", instruction: "Read what each person says. Draw a line to what shapes the view." } },
}));
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'G3-789'));
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'G3-789'));
