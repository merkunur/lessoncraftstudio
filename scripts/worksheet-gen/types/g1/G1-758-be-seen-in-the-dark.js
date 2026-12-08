/** G1-758 — Sichtbar im Dunkeln (Batch SU-1, German Sachunterricht Klasse 1, Daily Teaching System, 2026-12-08; lesson de-su-1-007; German only). su-de-1.js mode 'sichtbar'. */
'use strict';
const { makeSuDe1Type } = require('../_shared/su-de-1.js');
module.exports = makeSuDe1Type({
  id: "G1-758", slug: "be-seen-in-the-dark", mode: "sichtbar", exerciseType: "road-safety",
  i18n: { en: { title: "Be Seen in the Dark (German)", instruction: "Is it true? Check. Then check what helps people see you in the dark." } },
});
