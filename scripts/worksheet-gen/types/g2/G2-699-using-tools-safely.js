/** G2-699 — Werkzeuge sicher benutzen (Batch SU-2, German Sachunterricht Klasse 2, Daily Teaching System, 2026-12-08; lesson de-su-2-033; German only). su-de-2.js mode 'werkzeug'. */
'use strict';
const { makeSuDe2Type } = require('../_shared/su-de-2.js');
module.exports = makeSuDe2Type({
  id: "G2-699", slug: "using-tools-safely", mode: "werkzeug", exerciseType: "science-match",
  i18n: { en: { title: "Using Tools Safely (German)", instruction: "What do you need the tool for? Draw a line. Then read the question and check." } },
});
