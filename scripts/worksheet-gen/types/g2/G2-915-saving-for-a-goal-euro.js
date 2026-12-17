/** G2-915 — Sparen für ein Ziel (Batch DE-SU-C, German Sachunterricht Klasse 2, 2026-12-17; Stunde «Sparen für ein Ziel»,
 * su2-familie-wuensche-werbung). The German-only twin of G1-668 (Saving for a Goal), whose savings and prices are in dollars: the G1-668 layout (dk-social-1.js) with a German
 * entry in data/sach/su-de-2c-banks.js (or German labels in data/sach/su-de-2c-german.js), put in place for each German
 * build only. German only. */
'use strict';
const { makeS1Type } = require('../_shared/dk-social-1.js');
const { germanTwin } = require('../_shared/su-de-k-german.js');
module.exports = germanTwin('G2-915', () => makeS1Type({
  id: 'G2-915', slug: 'saving-for-a-goal-euro', mode: 's1-saving', exerciseType: 'money', difficulty: {"1":{"price":3},"2":{"price":5,"after":true},"3":{"price":10,"per":2,"own":true,"after":true}},
  i18n: { en: { title: "Saving for a Goal (German)", instruction: "Color one part of the jar for each week the child saves. Write how many weeks it takes." } },
}));
