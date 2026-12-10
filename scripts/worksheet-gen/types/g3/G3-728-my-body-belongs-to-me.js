/** G3-728 — Mein Körper gehört mir: Gefühle und Grenzen (Batch SU-3, German Sachunterricht Klasse 3, Daily Teaching System, 2026-12-08; lesson de-su-3-024; German only). su-de-3.js mode 'grenzen'. */
'use strict';
const { makeSuDe3Type } = require('../_shared/su-de-3.js');
module.exports = makeSuDe3Type({
  id: "G3-728", slug: "my-body-belongs-to-me", mode: "grenzen", exerciseType: "feelings",
  i18n: { en: { title: "My Body Belongs to Me: Feelings and Boundaries (German)", instruction: "Check: is it a good secret or a bad secret? Check whether the sentence is true, and write the helpline number." } },
});
// NOSO-1 (2026-12-09): a Swedish build prints the Swedish NO/SO page of lesson sv-so-1-017 (noso-sv-1.js mode 'kropp'); every other build is unchanged.
module.exports = require('../_shared/noso-sv-1.js').withSwedish(module.exports, "kropp");
