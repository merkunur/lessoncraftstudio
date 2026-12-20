/** G2-911 — Früher, heute und morgen (Batch DE-SU-C, German Sachunterricht Klasse 2, 2026-12-17; Stunde «Gestern, heute, morgen»,
 * de2-su-frueher-heute-morgen). The German-only twin of G2-831 (Past, Present and Future), whose past is Texas history (1836, the Chisholm Trail, the Pony Express): the G2-831 layout (curr-en-tx2.js) with a German
 * entry in data/sach/su-de-2c-banks.js (or German labels in data/sach/su-de-2c-german.js), put in place for each German
 * build only. German only. */
'use strict';
const { makeTx2Type } = require('../_shared/curr-en-tx2.js');
const { germanTwin } = require('../_shared/su-de-k-german.js');
module.exports = germanTwin('G2-911', () => makeTx2Type({
  id: 'G2-911', slug: 'past-present-and-future-germany',
  i18n: { en: { title: "Past, Present and Future (German)", instruction: "Read each card. Circle past, present or future." } },
}));
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'G2-911'));
