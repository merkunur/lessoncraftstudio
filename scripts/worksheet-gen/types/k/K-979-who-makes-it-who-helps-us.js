/** K-979 — Wer stellt es her? Wer hilft uns? (Batch DE-SU-A, German Vorschule Sachthemen, 2026-12-16; lesson «Wer stellt es
 * her? Wer hilft uns?», dek-fair-teilen-wuenschen). The German-only twin of K-718 (Who Makes It? Who Does It?), whose
 * mail carrier brings a letter to an American roadside mailbox: the K-718 layout (dk-social-k.js mode 'sk-workers') with
 * the letter alone (library post office/letter); the swap and the German texts are in data/sach/su-de-k-german.js.
 * German only. */
'use strict';
const { makeSkType } = require('../_shared/dk-social-k.js');
const { germanTwin } = require('../_shared/su-de-k-german.js');
module.exports = germanTwin('K-979', () => makeSkType({
  id: 'K-979', slug: 'who-makes-it-who-helps-us', mode: 'sk-workers', exerciseType: 'science-match',
  difficulty: {"1":{"n":2},"2":{"n":4},"3":{"n":4,"draw":true}},
  i18n: { en: { title: "Who Makes It? Who Helps Us? (German)", instruction: "Draw a line from each worker to what they make or do." } },
}));
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'K-979'));
