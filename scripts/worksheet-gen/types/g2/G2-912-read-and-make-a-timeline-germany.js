/** G2-912 — Eine Zeitleiste lesen und anlegen (Batch DE-SU-C, German Sachunterricht Klasse 2, 2026-12-17; Stunde «Eine Zeitleiste lesen und anlegen»,
 * de2-su-frueher-heute-morgen). The German-only twin of G2-832 (Read and Make a Timeline), whose timelines are Texas history: the G2-832 layout (curr-en-tx2.js) with a German
 * entry in data/sach/su-de-2c-banks.js (or German labels in data/sach/su-de-2c-german.js), put in place for each German
 * build only. German only. */
'use strict';
const { makeTx2Type } = require('../_shared/curr-en-tx2.js');
const { germanTwin } = require('../_shared/su-de-k-german.js');
module.exports = germanTwin('G2-912', () => makeTx2Type({
  id: 'G2-912', slug: 'read-and-make-a-timeline-germany',
  i18n: { en: { title: "Read and Make a Timeline (German)", instruction: "Read the timeline. Circle the right answers." } },
}));
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'G2-912'));
