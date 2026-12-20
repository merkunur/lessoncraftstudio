/** G3-265 — Eine Bitte an die Schulleitung schreiben (Batch DE-LIT-C4, Daily Teaching System, 2026-12-17; German only). lit-de-c4.js mode 'c4bittbrief'. */
'use strict';
const { makeLitC4Type } = require('../_shared/lit-de-c4.js');
module.exports = makeLitC4Type({
  id: "G3-265", slug: "writing-a-request-to-the-head-teacher", mode: "c4bittbrief", band: "G3", exerciseType: "picture-writing",
  i18n: { en: { title: "Writing a Request to the Head Teacher (German)", instruction: "Tick the reason that fits and circle the greeting and the closing." } },
  skillSentence: { de: { full: "Die Kinder schreiben einen Brief an die Schulleitung mit Anrede, Bitte, Begründung und Gruß.", short: "Einen Bittbrief mit Begründung schreiben." } },
});
