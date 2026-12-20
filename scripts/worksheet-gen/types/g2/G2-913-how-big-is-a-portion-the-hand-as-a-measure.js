/** G2-913 — Wie groß ist eine Portion? Die Hand als Maß (Batch DE-SU-C, German Sachunterricht Klasse 2, 2026-12-17; Stunde «Wie groß ist eine Portion? Die Hand als Maß»,
 * de2-su-was-im-essen-steckt). The German-only twin of G1-832 (How Big Is a Portion?), whose portions are measured with a baseball, a deck of cards, a golf ball and a frisbee: the G1-832 layout (curr-en-tx1.js) with a German
 * entry in data/sach/su-de-2c-banks.js (or German labels in data/sach/su-de-2c-german.js), put in place for each German
 * build only. German only. */
'use strict';
const { makeTx1Type } = require('../_shared/curr-en-tx1.js');
const { germanTwin } = require('../_shared/su-de-k-german.js');
module.exports = germanTwin('G2-913', () => makeTx1Type({
  id: 'G2-913', slug: 'how-big-is-a-portion-the-hand-as-a-measure',
  i18n: { en: { title: "How Big Is a Portion? The Hand as a Measure (German)", instruction: "Compare each food with your hand. Circle the right size." } },
}));
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'G2-913'));
