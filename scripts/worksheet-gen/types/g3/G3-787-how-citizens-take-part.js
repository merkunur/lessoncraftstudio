/** G3-787 — How Citizens Take Part in a Democracy (English C3 batch T1, Daily Teaching System, 2026-12-14; D2.Civ.2.3-5; unit g3-how-our-government-works). curr-en-t1.js mode 't1-takepart'. English only. */
'use strict';
const { makeT1Type } = require('../_shared/curr-en-t1.js');
module.exports = makeT1Type({
  id: 'G3-787', slug: 'how-citizens-take-part', mode: 't1-takepart', exerciseType: 'science-match', gradeBand: 'G3',
  difficulty: { 1: {}, 2: {}, 3: {} },
  i18n: { en: { title: "How Citizens Take Part in a Democracy", instruction: "Draw a line from each way citizens take part to why a democracy needs it." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'G3-787'));
