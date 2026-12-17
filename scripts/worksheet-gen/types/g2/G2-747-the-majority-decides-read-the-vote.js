/** G2-747 — Majoriteten bestämmer: läs omröstningen (Batch NOSO-2, Swedish SO åk 2, Daily Teaching System, 2026-12-10; lesson sv-so-2-036; Swedish only). noso-sv-2.js mode 'majoritet'. */
'use strict';
const { makeNoso2Type } = require('../_shared/noso-sv-2.js');
// German page (Batch DE-SU-D, 2026-12-17): the Swedish build unchanged; German texts in data/sach/su-de-3d-german.js
const { germanK } = require('../_shared/su-de-k-german.js');
module.exports = germanK(makeNoso2Type({
  id: "G2-747", slug: "the-majority-decides-read-the-vote", mode: "majoritet", exerciseType: "graphing-data", gradeBand: "G2",
  i18n: { en: { title: "The Majority Decides: Read the Vote (Swedish)", instruction: "Count the tally marks of the vote. Check what won and write how many voted for something else." } },
}), 'sv');
