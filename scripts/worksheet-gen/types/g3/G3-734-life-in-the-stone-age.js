/** G3-734 — Leben in der Steinzeit (Batch SU-3, German Sachunterricht Klasse 3, Daily Teaching System, 2026-12-08; lesson de-su-3-031; German only). su-de-3.js mode 'steinzeit'. */
'use strict';
const { makeSuDe3Type } = require('../_shared/su-de-3.js');
module.exports = makeSuDe3Type({
  id: "G3-734", slug: "life-in-the-stone-age", mode: "steinzeit", exerciseType: "science-sort",
  i18n: { en: { title: "Life in the Stone Age (German)", instruction: "Check: was it in the Stone Age, or is it like that today? Then number from 1 to 3: how did people settle down?" } },
});
// NOSO-3 (2026-12-21): a Swedish build prints the Swedish NO/SO page of lesson sv-so-3-061; every other build is unchanged.
module.exports = require('../_shared/noso-sv-3.js').withSwedish3(module.exports, "bonder");
