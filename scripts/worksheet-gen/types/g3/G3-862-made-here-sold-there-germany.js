/** G3-862 — Hier gemacht, dort verkauft: Deutschland handelt (Batch DE-SU-D, German Sachunterricht Klasse 3, 2026-12-17;
 * Stunde «Handel und Waren», su3-arbeit-wirtschaft). The German-only twin of G2-622 (Made Here, Sold There), whose country
 * is the United States: the G2-622 layout (dk-social-2.js mode 's2-trade') with Germany's goods (data/sach/su-de-3d-dk.js,
 * put in place for each German build only) and the outline of Germany (data/sach/de-outline.js). German only, Klasse 3. */
'use strict';
const { makeS2Type } = require('../_shared/dk-social-2.js');
const { germanTwin } = require('../_shared/su-de-k-german.js');
module.exports = Object.assign(germanTwin('G3-862', () => makeS2Type({
  id: 'G3-862', slug: 'made-here-sold-there-germany', mode: 's2-trade', exerciseType: 'science-sort',
  difficulty: {"1":{"n":4},"2":{"n":6},"3":{"n":6,"frame":true}},
  i18n: { en: { title: "Made Here, Sold There: Germany (German)", instruction: "Read each card. Write each thing in the right arrow." } },
})), { gradeBand: 'G3' });
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'G3-862'));
