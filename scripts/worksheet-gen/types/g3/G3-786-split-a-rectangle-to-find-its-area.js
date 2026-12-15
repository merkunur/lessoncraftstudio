/** G3-786 — Split a Rectangle to Find Its Area (English C3 batch T1, Daily Teaching System, 2026-12-14; 3.MD.C.7.c; unit g3-area-perimeter-volume). curr-en-t1.js mode 't1-split'. English only. */
'use strict';
const { makeT1Type } = require('../_shared/curr-en-t1.js');
module.exports = makeT1Type({
  id: 'G3-786', slug: 'split-a-rectangle-to-find-its-area', mode: 't1-split', exerciseType: 'geometry', gradeBand: 'G3',
  difficulty: { 1: {}, 2: {}, 3: {} },
  i18n: { en: { title: "Split a Rectangle to Find Its Area", instruction: "Split each rectangle into two rectangles. Find the two areas and add them." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'G3-786'));
