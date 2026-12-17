/** G2-910 — Wie Familien Silvester feiern (Batch DE-SU-C, German Sachunterricht Klasse 2, 2026-12-17; Stunde «Wie Familien feiern»,
 * su2-familie-wuensche-werbung). The German-only twin of G1-845 (How Families Celebrate and Keep Traditions), whose two families celebrate Thanksgiving: the G1-845 layout (curr-en-tx2.js) with a German
 * entry in data/sach/su-de-2c-banks.js (or German labels in data/sach/su-de-2c-german.js), put in place for each German
 * build only. German only. */
'use strict';
const { makeTx2Type } = require('../_shared/curr-en-tx2.js');
const { germanTwin } = require('../_shared/su-de-k-german.js');
module.exports = germanTwin('G2-910', () => makeTx2Type({
  id: 'G2-910', slug: 'how-families-celebrate-new-years-eve',
  i18n: { en: { title: "How Families Celebrate New Year’s Eve (German)", instruction: "Read about the two families. Circle who does it." } },
}));
