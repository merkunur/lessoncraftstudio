/** G1-663 — George Washington and Abraham Lincoln (Batch S1, Daily Teaching System Stage D-5, 2026-11-24; social en-1-031). dk-social-1.js mode 's1-sources'. English only. */
'use strict';
const { makeS1Type } = require('../_shared/dk-social-1.js');
module.exports = makeS1Type({
  id: 'G1-663', slug: 'george-washington-and-abraham-lincoln', mode: 's1-sources', exerciseType: 'write-the-word',
  difficulty: {"1":{"n":2},"2":{"n":4},"3":{"n":4,"frame":true}},
  i18n: { en: { title: "George Washington and Abraham Lincoln", instruction: "Write the kind of source under each picture. Then circle the president it tells about." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'G1-663'));
