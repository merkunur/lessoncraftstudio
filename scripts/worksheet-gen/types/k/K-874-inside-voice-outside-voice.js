/** K-874 — Inside Voice, Outside Voice (English Texas batch TX6, pre-K, Daily Teaching System, 2026-12-15; PK4.II.B.4; unit p-theme-school; American English only). curr-en-tx6.js, mode voices, bank data/curr-en/tx6.js. */
'use strict';
const { makeTx6Type } = require('../_shared/curr-en-tx6.js');
module.exports = makeTx6Type({
  id: "K-874", slug: "inside-voice-outside-voice", mode: "voices", exerciseType: "read-and-do",
  i18n: { en: { title: "Inside Voice, Outside Voice", instruction: "Listen to each place. Circle the voice that fits." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "K-874"));
