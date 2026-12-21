/** G3-731 — Das verkehrssichere Fahrrad (Batch SU-3, German Sachunterricht Klasse 3, Daily Teaching System, 2026-12-08; lesson de-su-3-028; German only). su-de-3.js mode 'fahrrad'. */
'use strict';
const { makeSuDe3Type } = require('../_shared/su-de-3.js');
module.exports = makeSuDe3Type({
  id: "G3-731", slug: "the-roadworthy-bicycle", mode: "fahrrad", exerciseType: "road-safety",
  i18n: { en: { title: "The Roadworthy Bicycle (German)", instruction: "Label the whole bicycle with the numbers. Answer the question, and check whether the sentence is true." } },
});
// NOSO-3 (2026-12-21): a Swedish build prints the Swedish NO/SO page of lesson sv-so-3-079; every other build is unchanged.
module.exports = require('../_shared/noso-sv-3.js').withSwedish3(module.exports, "cykel");
