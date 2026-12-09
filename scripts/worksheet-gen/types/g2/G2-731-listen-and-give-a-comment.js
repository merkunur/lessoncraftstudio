/** G2-731 — Lyssna och ge en kommentar (Batch SV-2b, Daily Teaching System Stage F-3, 2026-12-09; line sv-2-365; Swedish only). tala-sv-2b.js mode 'lyssna'. */
'use strict';
const { makeTalaSv2bType } = require('../_shared/tala-sv-2b.js');
module.exports = makeTalaSv2bType({
  id: "G2-731", slug: "listen-and-give-a-comment", mode: "lyssna", exerciseType: "feelings",
  i18n: { en: { title: "Listen and Give a Comment (Swedish)", instruction: "Listen as a friend tells. Write the friend's name, something that was good and a question you want to ask." } },
});
