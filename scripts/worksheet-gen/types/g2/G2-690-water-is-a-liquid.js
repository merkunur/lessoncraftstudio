/** G2-690 — Wasser ist flüssig (Batch SU-2, German Sachunterricht Klasse 2, Daily Teaching System, 2026-12-08; lesson de-su-2-021; German only). su-de-2.js mode 'wasser'. */
'use strict';
const { makeSuDe2Type } = require('../_shared/su-de-2.js');
module.exports = makeSuDe2Type({
  id: "G2-690", slug: "water-is-a-liquid", mode: "wasser", exerciseType: "science-sort",
  i18n: { en: { title: "Water Is a Liquid (German)", instruction: "Does it soak up water? Check. Then check what happens to the drop, and whether the sentence is true." } },
});
