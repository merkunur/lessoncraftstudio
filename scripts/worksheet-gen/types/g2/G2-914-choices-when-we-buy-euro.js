/** G2-914 — Gut überlegt kaufen (Batch DE-SU-C, German Sachunterricht Klasse 2, 2026-12-17; Stunde «Gut überlegt kaufen»,
 * de2-su-kaufen-und-verkaufen). The German-only twin of G1-901 (Choices When We Buy), whose prices and budgets are in dollars: the G1-901 layout (curr-en-tx7b.js) with a German
 * entry in data/sach/su-de-2c-banks.js (or German labels in data/sach/su-de-2c-german.js), put in place for each German
 * build only. German only. */
'use strict';
const { makeTx7bType } = require('../_shared/curr-en-tx7b.js');
const { germanTwin } = require('../_shared/su-de-k-german.js');
module.exports = germanTwin('G2-914', () => makeTx7bType({
  id: 'G2-914', slug: 'choices-when-we-buy-euro', exerciseType: 'money',
  i18n: { en: { title: "Choices When We Buy (German)", instruction: "Read each card. Circle the need first. Which two can the family buy?" } },
}));
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'G2-914'));
