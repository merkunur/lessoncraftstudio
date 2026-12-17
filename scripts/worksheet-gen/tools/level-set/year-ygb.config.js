/** Level Set config: Year pages, German Sachunterricht Klasse 1 batch SU-B (Daily Teaching System G5c), 2026-12-17. PDF only.
 *  9 German-only pages (G1-951 Nadelbäume, G1-952 Zugvögel und Standvögel, G1-953 Mein Körper gehört mir, G1-954 Gesunde
 *  Pausenbrotdose, G1-955 Säen und pflanzen, G1-956 Advent, Nikolaus und Weihnachten, G1-957 Vögel am Futterhaus, G1-958
 *  Medien in meinem Tag, G1-959 Orte in unserem Ort; 14 drawings from art batches SUB-1/SUB-2) and the first German
 *  pages of 45 science/social/health types incl. G1-950 Mein Notfallkärtchen. A German Grundschullehrerin read them
 *  (stage-f/vorschule-de/sub/REVIEW-SUB.tsv, 87 rows, applied at the source). Themeless. Noindex; the units link the pages. */
'use strict';
const LOC = Object.fromEntries(["G1-837", "G2-815", "G1-833", "G1-835", "G1-836", "G1-838", "G1-840", "G1-841", "G1-950", "G1-852", "G1-854", "G1-876", "G1-867", "G2-859", "G1-870", "G1-868", "G1-874", "G1-875", "G2-884", "G1-896", "G1-898", "G1-899", "G1-900", "G1-653", "G1-669", "G1-654", "G1-656", "G1-660", "G1-626", "G1-627", "G1-628", "G1-629", "G1-633", "G1-636", "G1-635", "G1-637", "G1-638", "G1-640", "G1-641", "G1-652", "G1-773", "G1-777", "G1-778", "G1-769", "G1-772", "G1-951", "G1-952", "G1-953", "G1-954", "G1-955", "G1-956", "G1-957", "G1-958", "G1-959"].map((id) => [id, 'de']));
module.exports = {
  prefix: 'ygb',
  themeless: true,
  interactive: false,   // PDF only
  titleMax: 100,
  maxCopies: 5,
  maxShared: 99,
  shareFrac: 0.5,
  seeds: 60,
  allowFewer: true,
  note: 'Level Set 2026-12-17: Year pages, German Sachunterricht Klasse 1. Conifers, migrating birds, my body belongs to me, healthy snack box, garden tools, Advent and Nikolaus, birds at the feeder, media, places in town, and 45 science and social pages made German, three levels each, PDF only.',
  faces: Object.fromEntries(Object.keys(LOC).map((id) => [id, { levels: [2, 1, 3], noPublished: true }])),
  include: (loc, id) => LOC[id] === loc,
};
