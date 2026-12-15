/** G2-778 — How and Why People, Goods, and Ideas Move (English C3 batch T4, Daily Teaching System, 2026-12-15; line 8 D2.Geo.7.K-2; unit g2-communities-near-and-far; American English only). curr-en-t4.js mode 'move'. */
'use strict';
const { makeCurrEnT4Type } = require('../_shared/curr-en-t4.js');
module.exports = makeCurrEnT4Type({
  id: "G2-778", slug: "how-and-why-people-goods-and-ideas-move", mode: "move", exerciseType: "maps",
  i18n: { en: { title: "How and Why People, Goods, and Ideas Move", instruction: "Circle what moves (people, goods, or ideas) and how it travels. Check why it moves." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'G2-778'));
