/** G1-743 — Skriva på tangentbord (Batch SV-B, Daily Teaching System Stage F-3, 2026-11-29; line sv-1-330; Swedish only). samtal-sv.js mode 'tangent'. */
'use strict';
const { makeSamtalType } = require('../_shared/samtal-sv.js');
module.exports = makeSamtalType({
  id: "G1-743", slug: "typing-on-a-keyboard", mode: "tangent", exerciseType: "letter-knowledge",
  i18n: { en: { title: "Typing on a Keyboard (Swedish)", instruction: "Write your name and colour its letters on the keyboard. Ring shift, the space bar and the full stop. Point out the sentence key by key." } },
});
