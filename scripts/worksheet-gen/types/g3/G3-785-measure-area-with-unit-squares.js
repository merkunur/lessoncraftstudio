/** G3-785 — Measure Area With Unit Squares (English C3 batch T1, Daily Teaching System, 2026-12-14; 3.MD.C.5.a, 3.MD.C.5.b; unit g3-area-perimeter-volume). curr-en-t1.js mode 't1-unitsq'. English only. */
'use strict';
const { makeT1Type } = require('../_shared/curr-en-t1.js');
module.exports = makeT1Type({
  id: 'G3-785', slug: 'measure-area-with-unit-squares', mode: 't1-unitsq', exerciseType: 'geometry', gradeBand: 'G3',
  difficulty: { 1: {}, 2: {}, 3: {} },
  i18n: { en: { title: "Measure Area With Unit Squares", instruction: "Find the unit square. Count the unit squares to find each area. Circle the rectangle covered with no gaps and no overlaps." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'G3-785'));
