/** G2-621 — Where Does It Come From? (Batch S2, Daily Teaching System Stage D-5, 2026-11-25; social en-2-047). dk-social-2.js mode 's2-labels'. English only. */
'use strict';
const { makeS2Type } = require('../_shared/dk-social-2.js');
module.exports = makeS2Type({
  id: 'G2-621', slug: 'where-does-it-come-from', mode: 's2-labels', exerciseType: 'maps',
  difficulty: {"1":{"n":2},"2":{"n":4},"3":{"n":4,"home":true}},
  i18n: { en: { title: "Where Does It Come From?", instruction: "Read each label. Find the country on the map, circle it and draw a line from it to the star." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'G2-621'));
