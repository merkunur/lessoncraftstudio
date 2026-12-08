/** G1-755 — Mein Tag: morgens, mittags, abends (Batch SU-1, German Sachunterricht Klasse 1, Daily Teaching System, 2026-12-08; lesson de-su-1-021; German only). su-de-1.js mode 'tag'. */
'use strict';
const { makeSuDe1Type } = require('../_shared/su-de-1.js');
module.exports = makeSuDe1Type({
  id: "G1-755", slug: "my-day-morning-to-evening", mode: "tag", exerciseType: "calendar",
  i18n: { en: { title: "My Day: Morning to Evening (German)", instruction: "What do you do first? Write 1 to 5 in the boxes. Then check: morning or evening?" } },
});
