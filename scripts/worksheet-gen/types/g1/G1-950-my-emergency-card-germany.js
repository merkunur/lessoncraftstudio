/** G1-950 — Meine Notfallkarte (Batch DE-SU-B, German Sachunterricht Klasse 1, 2026-12-16; Stunde «Meine Notfallkarte: wen
 * ich anrufen kann», de1-su-gefuehle-und-hilfe). The German-only twin of G1-839 (My Safety Card: A Grown-Up’s Phone
 * Number), whose number is American (ten digits in three groups, a question on the one right US grouping; 911): the
 * G1-839 layout (curr-en-tx1.js) with a German entry (Vorwahl and Rufnummer; Notruf 112) in data/sach/su-de-1b-banks.js,
 * put in the factory's bank for each German build only. German only. */
'use strict';
const { makeTx1Type } = require('../_shared/curr-en-tx1.js');
const { germanTwin } = require('../_shared/su-de-k-german.js');
module.exports = germanTwin('G1-950', () => makeTx1Type({
  id: 'G1-950', slug: 'my-emergency-card-germany',
  i18n: { en: { title: "My Emergency Card (German)", instruction: "Read the box. Find the phone number. Fill in your card with a grown-up." } },
}));
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'G1-950'));
