/** G3-686 — Einen Text zum Vorlesen vorbereiten (Batch DE-3b, Daily Teaching System Stage F-3, 2026-12-07; line de-3-270; German only). lit-de-3b.js mode 'vorlesen'. */
'use strict';
const { makeLitDe3bType } = require('../_shared/lit-de-3b.js');
module.exports = makeLitDe3bType({
  id: "G3-686", slug: "preparing-a-text-for-reading-aloud", mode: "vorlesen", exerciseType: "reading-comprehension",
  i18n: { en: { title: "Preparing a Text for Reading Aloud (German)", instruction: "Mark all the reading signs in the text: pauses, stress, arrows, louder and softer. Practice three times with a partner." } },
});
