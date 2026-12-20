/** G2-930 — Vorlesen mit Zeichen: Takt, Pause, laut und leise (Batch DE-LIT-C4, Daily Teaching System, 2026-12-17; German only). lit-de-c4.js mode 'c4vorlesen'. */
'use strict';
const { makeLitC4Type } = require('../_shared/lit-de-c4.js');
module.exports = makeLitC4Type({
  id: "G2-930", slug: "reading-aloud-with-marks-beat-pause-loud-and-soft", mode: "c4vorlesen", band: "G2", exerciseType: "syllable-reading",
  i18n: { en: { title: "Reading Aloud with Marks: Beat, Pause, Loud and Soft (German)", instruction: "Tick the sound words and circle how you read each sentence: loud, soft or asking." } },
  skillSentence: { de: { full: "Die Kinder bereiten das Vorlesen mit Zeichen vor: Klatschzeichen auf betonten Silben, Pause, laut, leise und die Frage.", short: "Vorlesen mit Betonungszeichen vorbereiten." } },
});
