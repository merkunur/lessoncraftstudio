/** G2-676 — Einkaufen mit Taschengeld (Batch SU-2, German Sachunterricht Klasse 2, Daily Teaching System, 2026-12-08; lesson de-su-2-003; German only). su-de-2.js mode 'geld'. */
'use strict';
const { makeSuDe2Type } = require('../_shared/su-de-2.js');
module.exports = makeSuDe2Type({
  id: "G2-676", slug: "shopping-with-pocket-money", mode: "geld", exerciseType: "money",
  i18n: { en: { title: "Shopping with Pocket Money (German)", instruction: "Look at the prices. You have 5 euros: check whether the money is enough. Then work out how much money is left." } },
});
