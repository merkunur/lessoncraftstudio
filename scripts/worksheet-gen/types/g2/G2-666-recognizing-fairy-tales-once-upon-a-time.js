/** G2-666 — Märchen erkennen: Es war einmal … (Batch DE-2b, Daily Teaching System Stage F-3, 2026-12-07; line de-2-192; German only). lit-de-2b.js mode 'maerchen'. */
'use strict';
const { makeLitDe2bType } = require('../_shared/lit-de-2b.js');
module.exports = makeLitDe2bType({
  id: "G2-666", slug: "recognizing-fairy-tales-once-upon-a-time", mode: "maerchen", exerciseType: "reading-comprehension",
  i18n: { en: { title: "Recognizing Fairy Tales: Once Upon a Time … (German)", instruction: "Read the two fairy tales on the next pages. What happens in each one? Tick in the table. Copy the fairy-tale beginning and ending." } },
});
