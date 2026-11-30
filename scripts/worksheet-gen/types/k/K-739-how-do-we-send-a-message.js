/** K-739 — Hur skickar vi ett meddelande? (Batch SV-B, Daily Teaching System Stage F-3, 2026-11-29; line sv-K-282; Swedish only). samtal-sv.js mode 'meddelande'. */
'use strict';
const { makeSamtalType } = require('../_shared/samtal-sv.js');
module.exports = makeSamtalType({
  id: "K-739", slug: "how-do-we-send-a-message", mode: "meddelande", exerciseType: "sorting-categories",
  i18n: { en: { title: "How Do We Send a Message? (Swedish)", instruction: "Listen as your teacher tells about the pictures on the left. Draw a line from each picture to a way of sending the message that fits. Several ways can fit." } },
});
