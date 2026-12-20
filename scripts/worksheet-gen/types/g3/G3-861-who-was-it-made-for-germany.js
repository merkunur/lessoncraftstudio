/** G3-861 — Alte Quellen: Für wen und warum? (Batch DE-SU-D, German Sachunterricht Klasse 3, 2026-12-17; Stunde «Quellen
 * befragen», su3-geschichte-ort). The German-only twin of G3-799 (Old Sources: Who Was It Made For, and Why?), whose
 * sources are a 1918 army letter, a 1943 war poster and a sign for trains to Chicago: the G3-799 layout (curr-en-t1.js mode
 * 't1-audience') with five German sources of 1890-1952 (data/sach/su-de-3d-tx.js, put in place for each German build
 * only). German only. */
'use strict';
const { makeT1Type } = require('../_shared/curr-en-t1.js');
const { germanTwin } = require('../_shared/su-de-k-german.js');
module.exports = germanTwin('G3-861', () => makeT1Type({
  id: 'G3-861', slug: 'who-was-it-made-for-germany', mode: 't1-audience', exerciseType: 'reading-comprehension', gradeBand: 'G3',
  difficulty: { 1: {}, 2: {}, 3: {} },
  i18n: { en: { title: "Old Sources: Who Was It Made For, and Why? (German)", instruction: "Read each old source. Circle who it was made for and why it was made." } },
}));
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'G3-861'));
