/** G3-860 — Eine doppelte Zeitleiste: unser Ort und Deutschland (Batch DE-SU-D, German Sachunterricht Klasse 3, 2026-12-17;
 * Stunde «Zeitleisten», su3-geschichte-ort). The German-only twin of G3-625 (A Double Timeline), whose second line is the
 * history of the United States: the G3-625 layout (dk-social-3.js mode 's3-timeline') with three German events of 1860-1940
 * (data/sach/su-de-3d-dk.js, put in place for each German build only). German only. */
'use strict';
const { makeS3Type } = require('../_shared/dk-social-3.js');
const { germanTwin } = require('../_shared/su-de-k-german.js');
module.exports = germanTwin('G3-860', () => makeS3Type({
  id: 'G3-860', slug: 'a-double-timeline-germany', mode: 's3-timeline', exerciseType: 'family',
  difficulty: {"1":{"n":4},"2":{"n":7},"3":{"n":7,"own":true}},
  i18n: { en: { title: "A Double Timeline: Our Town and Germany (German)", instruction: "Write each event's letter above its year on its timeline. Then draw a line between each two events, one on each timeline, that happened within five years of each other." } },
}));
