/** K-982 — Wie ist es hier? Land, Wasser und Wetter (Batch DE-SU-A, German Vorschule Sachthemen, 2026-12-16; lesson
 * «Wie ist es an diesem Ort?», dek-unterwegs). The German-only twin of K-899 (What Is This Place Like?), whose level 3
 * compares two towns in Texas (a desert town, a beach town with palm trees): the K-899 layout (curr-en-tx7b.js) with a
 * German entry (two places in Germany: by the sea and in the mountains) in data/sach/su-de-k-banks.js, put in the
 * factory's bank for each German build only. German only. */
'use strict';
const { makeTx7bType } = require('../_shared/curr-en-tx7b.js');
const { germanTwin } = require('../_shared/su-de-k-german.js');
module.exports = germanTwin('K-982', () => makeTx7bType({
  id: 'K-982', slug: 'what-is-this-place-like-germany', exerciseType: 'maps',
  i18n: { en: { title: "What Is This Place Like? (German)", instruction: "Listen. Circle the picture, land or water, or the place." } },
}));
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'K-982'));
