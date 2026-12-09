/** G1-665 — People Who Made Life Fairer (Batch S1, Daily Teaching System Stage D-5, 2026-11-24; social en-1-033). dk-social-1.js mode 's1-fairer'. English only. */
'use strict';
const { makeS1Type } = require('../_shared/dk-social-1.js');
module.exports = makeS1Type({
  id: 'G1-665', slug: 'people-who-made-life-fairer', mode: 's1-fairer', exerciseType: 'feelings',
  difficulty: {"1":{"n":2},"2":{"n":4},"3":{"n":4,"two":true}},
  i18n: { en: { title: "People Who Made Life Fairer", instruction: "Read about each person. Circle the person you want to ask. Circle Why or How and write your question." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'G1-665'));
