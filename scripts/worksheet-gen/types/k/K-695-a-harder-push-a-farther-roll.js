/** K-695 — A Harder Push, a Farther Roll (Batch K, Daily Teaching System Stage D-5, 2026-11-23; science en-K-015). dk-kinder.js mode 'harder-push'. English only. */
'use strict';
const { makeDkKinderType } = require('../_shared/dk-kinder.js');
// German page (Batch DE-SU-A, 2026-12-16): the English build unchanged; German texts in data/sach/su-de-k-german.js
const { germanK } = require('../_shared/su-de-k-german.js');
module.exports = germanK(makeDkKinderType({
  id: 'K-695', slug: 'a-harder-push-a-farther-roll', mode: 'harder-push', exerciseType: 'science-sort',
  difficulty: {"1":{"tests":2},"2":{"tests":3,"circle":true},"3":{"tests":3,"circle":true,"count":true}},
  i18n: { en: { title: "A Harder Push, a Farther Roll", instruction: "Roll the ball with each push. Color its arrow and draw the ball where it stopped. If it rolled past the end, color the end box. Circle the push that sent it farthest." } },
}));
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'K-695'));
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'K-695'));
