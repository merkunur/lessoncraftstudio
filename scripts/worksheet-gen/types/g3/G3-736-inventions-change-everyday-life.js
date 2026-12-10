/** G3-736 — Erfindungen verändern den Alltag (Batch SU-3, German Sachunterricht Klasse 3, Daily Teaching System, 2026-12-08; lesson de-su-3-033; German only). su-de-3.js mode 'erfindung'. */
'use strict';
const { makeSuDe3Type } = require('../_shared/su-de-3.js');
module.exports = makeSuDe3Type({
  id: "G3-736", slug: "inventions-change-everyday-life", mode: "erfindung", exerciseType: "science-sequence",
  i18n: { en: { title: "Inventions Change Everyday Life (German)", instruction: "Number from 1 to 4: from the first bicycle to today. Then match what makes work easier, and check the answer." } },
});
// NOSO-1 (2026-12-09): a Swedish build prints the Swedish NO/SO page of lesson sv-no-1-029 (noso-sv-1.js mode 'forrnu'); every other build is unchanged.
module.exports = require('../_shared/noso-sv-1.js').withSwedish(module.exports, "forrnu");
