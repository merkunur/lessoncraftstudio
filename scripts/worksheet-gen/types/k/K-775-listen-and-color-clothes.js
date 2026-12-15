/** K-775 — Listen and Color: Clothes (English C3 batch T4, Daily Teaching System, 2026-12-15; line 13 P-LC 2; unit p-theme-clothes; American English only). curr-en-t4.js mode 'listencolor'. */
'use strict';
const { makeCurrEnT4Type } = require('../_shared/curr-en-t4.js');
module.exports = makeCurrEnT4Type({
  id: "K-775", slug: "listen-and-color-clothes", mode: "listencolor", exerciseType: "read-and-color",
  i18n: { en: { title: "Listen and Color: Clothes", instruction: "Listen to two steps at a time: big or small, which color, where to draw a line. Do both steps." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'K-775'));
