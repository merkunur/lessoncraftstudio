/** G3-587 — A Problem Magnets Could Solve (Batch 3, Daily Teaching System Stage D-5, 2026-11-24; science en-3-095). dk-g3.js mode 'g3-magnet-problem'. English only. */
'use strict';
const { makeG3Type } = require('../_shared/dk-g3.js');
module.exports = makeG3Type({
  id: 'G3-587', slug: 'a-problem-magnets-could-solve', mode: 'g3-magnet-problem', exerciseType: 'science-sort',
  difficulty: {"1":{"choose":true},"2":{"frames":true},"3":{"two":true}},
  i18n: { en: { title: "A Problem Magnets Could Solve", instruction: "Write the problem, what a good solution must do and what you can use. Sketch the problem." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'G3-587'));
