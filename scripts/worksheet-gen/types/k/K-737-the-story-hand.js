/** K-737 — Berättarhanden (Batch SV-B, Daily Teaching System Stage F-3, 2026-11-29; line sv-K-277; Swedish only). samtal-sv.js mode 'hand'. */
'use strict';
const { makeSamtalType } = require('../_shared/samtal-sv.js');
module.exports = makeSamtalType({
  id: "K-737", slug: "the-story-hand", mode: "hand", exerciseType: "story-sequencing",
  i18n: { en: { title: "The Story Hand (Swedish)", instruction: "Think of something you have done. Draw one thing in each finger: who, where, when, what happened and how it felt. Then tell a friend." } },
});
Object.assign(module.exports, require('../_shared/sv-checks.js').hooks(module.exports, 'K-737'));
