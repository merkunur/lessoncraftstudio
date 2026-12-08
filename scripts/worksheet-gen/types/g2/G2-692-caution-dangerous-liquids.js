/** G2-692 — Vorsicht: gefährliche Flüssigkeiten (Batch SU-2, German Sachunterricht Klasse 2, Daily Teaching System, 2026-12-08; lesson de-su-2-024; German only). su-de-2.js mode 'gefahr'. */
'use strict';
const { makeSuDe2Type } = require('../_shared/su-de-2.js');
module.exports = makeSuDe2Type({
  id: "G2-692", slug: "caution-dangerous-liquids", mode: "gefahr", exerciseType: "science-sort",
  i18n: { en: { title: "Caution: Dangerous Liquids (German)", instruction: "May you drink it? Check. Then match each hazard sign with what it says." } },
});
