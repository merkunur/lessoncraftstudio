/** G3-622 — Ways to Decide (Batch S3, Daily Teaching System Stage D-5, 2026-11-25; social en-3-068). dk-social-3.js mode 's3-ways'. English only. */
'use strict';
const { makeS3Type } = require('../_shared/dk-social-3.js');
module.exports = makeS3Type({
  id: 'G3-622', slug: 'ways-to-decide', mode: 's3-ways', exerciseType: 'reading-comprehension',
  difficulty: {"1":{"model":true},"2":{},"3":{"field":true}},
  i18n: { en: { title: "Ways to Decide", instruction: "Read the three texts. Fill in the chart: who decides, how they decide, and how people have a say." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'G3-622'));
