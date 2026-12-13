/** G3-726 — Das Auge (Batch SU-3, German Sachunterricht Klasse 3, Daily Teaching System, 2026-12-08; lesson de-su-3-021; German only). su-de-3.js mode 'auge'. */
'use strict';
const { makeSuDe3Type } = require('../_shared/su-de-3.js');
module.exports = makeSuDe3Type({
  id: "G3-726", slug: "the-eye", mode: "auge", exerciseType: "human-body",
  i18n: { en: { title: "The Eye (German)", instruction: "Label the whole eye with the numbers. Then check the matching eye and answer the question." } },
});
// NOSO-2 (2026-12-10): a Swedish build prints the Swedish NO/SO page of lesson sv-no-2-048 (noso-sv-2.js mode 'oga'); every other build is unchanged.
module.exports = require('../_shared/noso-sv-2.js').withSwedish2(module.exports, "oga");
