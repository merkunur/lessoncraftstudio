/** G3-613 — Our Class Constitution (Batch S3, Daily Teaching System Stage D-5, 2026-11-25; social en-3-058). dk-social-3.js mode 's3-constitution'. English only. */
'use strict';
const { makeS3Type } = require('../_shared/dk-social-3.js');
module.exports = makeS3Type({
  id: 'G3-613', slug: 'our-class-constitution', mode: 's3-constitution', exerciseType: 'feelings',
  difficulty: {"1":{"match":true},"2":{},"3":{"protect":true}},
  i18n: { en: { title: "Our Class Constitution", instruction: "Read the first words of the Constitution and the three freedoms. Then write four rules for our class and why we need each one." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'G3-613'));
