/** K-751 — Barnkonventionen: rättigheter för alla barn (Batch NOSO-1, Swedish SO förskoleklass, Daily Teaching System, 2026-12-09; lesson sv-so-k-005; Swedish only). noso-sv-1.js mode 'rattigheter'. */
'use strict';
const { makeNosoType } = require('../_shared/noso-sv-1.js');
// German page (Batch DE-SU-A, 2026-12-16): the Swedish build unchanged; German texts in data/sach/su-de-k-german.js
const { germanK } = require('../_shared/su-de-k-german.js');
module.exports = germanK(makeNosoType({
  id: "K-751", slug: "rights-every-child-has", mode: "rattigheter", exerciseType: "science-match", gradeBand: "K",
  i18n: { en: { title: "Rights Every Child Has (Swedish)", instruction: "Is it a right every child has, or something you would like to have? Check." } },
}), 'sv');
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'K-751'));
