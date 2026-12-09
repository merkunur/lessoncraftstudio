/** K-720 — Martin Luther King Jr. (Batch SK, Daily Teaching System Stage D-5, 2026-11-24; social en-K-013). dk-social-k.js mode 'sk-mlk'. English only. */
'use strict';
const { makeSkType } = require('../_shared/dk-social-k.js');
module.exports = makeSkType({
  id: 'K-720', slug: 'martin-luther-king-jr', mode: 'sk-mlk', exerciseType: 'feelings',
  difficulty: {"1":{"level":1},"2":{"level":2},"3":{"level":3,"word":true}},
  i18n: { en: { title: "Martin Luther King Jr.", instruction: "Look at Martin Luther King Jr. speaking to a big crowd. Draw children playing a game where everyone gets a turn." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'K-720'));
