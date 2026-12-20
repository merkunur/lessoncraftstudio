/** G3-268 — Lautlese-Tandem: Chor, Echo, Partner (Batch DE-LIT-C4, Daily Teaching System, 2026-12-17; German only). lit-de-c4.js mode 'c4tandem'. */
'use strict';
const { makeLitC4Type } = require('../_shared/lit-de-c4.js');
module.exports = makeLitC4Type({
  id: "G3-268", slug: "reading-aloud-tandem-chorus-echo-partner", mode: "c4tandem", band: "G3", exerciseType: "read-and-do",
  i18n: { en: { title: "Reading-Aloud Tandem: Chorus, Echo, Partner (German)", instruction: "Tick what reader and trainer do and circle the name of each reading method." } },
  skillSentence: { de: { full: "Die Kinder lesen im Lautlese-Tandem, im Chor und als Echo und kreuzen vorher und nachher an, wie flüssig sie lesen.", short: "Im Tandem laut und flüssig lesen." } },
});
