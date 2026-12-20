/** K-971 — Tiere achtsam beobachten und versorgen (Batch DE-SU-A, German Vorschule Sachthemen, Daily Teaching System, 2026-12-16; NEEDS de-su-12; German only). su-de-k.js mode 'achtsam'. */
'use strict';
const { makeSuDeKType } = require('../_shared/su-de-k.js');
module.exports = makeSuDeKType({
  id: "K-971", slug: "watching-and-caring-for-animals", mode: "achtsam", exerciseType: "science-sort",
  i18n: { en: { title: "Watching and Caring for Animals Gently (German)", instruction: 'A German Vorschule page: an adult reads every word aloud.' } },
});
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'K-971'));
