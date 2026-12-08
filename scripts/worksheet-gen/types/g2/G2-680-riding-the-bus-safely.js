/** G2-680 — Sicher unterwegs mit dem Bus (Batch SU-2, German Sachunterricht Klasse 2, Daily Teaching System, 2026-12-08; lesson de-su-2-007; German only). su-de-2.js mode 'bus'. */
'use strict';
const { makeSuDe2Type } = require('../_shared/su-de-2.js');
module.exports = makeSuDe2Type({
  id: "G2-680", slug: "riding-the-bus-safely", mode: "bus", exerciseType: "road-safety",
  i18n: { en: { title: "Riding the Bus Safely (German)", instruction: "In what order? Write 1 to 4. Then check when you cross the street, and whether each sentence is true." } },
});
