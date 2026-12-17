/** Level Set config: Year pages, German Sachunterricht Klasse 3 batch SU-D (Daily Teaching System G5c), 2026-12-17. PDF only.
 *  39 new German-only pages (Landkreis und Verkehrswege, Gemeinderat, Ortsgeschichte, Museum und Archiv, Feuer und
 *  Feuerwehr, Brücken, Wippe und Balkenwaage, Kompass, Region oder weit her, Wetter und Klima …) and the first German
 *  pages of 52 science/social/health types (G2-746 with its new drawings). A German Grundschullehrerin read them in two
 *  parts (stage-f/vorschule-de/sud/REVIEW-SUD-A.tsv, -B.tsv, 153 rows, applied at the source). Themeless. Noindex;
 *  the units link the pages. */
'use strict';
const LOC = Object.fromEntries(["G3-863", "G3-864", "G3-865", "G3-866", "G3-867", "G3-868", "G3-869", "G3-886", "G3-887", "G3-888", "G3-889", "G3-901", "G3-902", "G3-903", "G3-904", "G3-927", "G3-928", "G3-929", "G3-412", "G3-413", "G3-414", "G3-415", "G3-416", "G3-417", "G3-418", "G3-419", "G3-420", "G3-421", "G3-422", "G3-423", "G3-424", "G3-425", "G3-426", "G3-427", "G3-428", "G3-429", "G3-430", "G3-431", "G3-432", "G3-581", "G3-582", "G3-583", "G3-584", "G3-594", "G3-597", "G3-598", "G3-601", "G3-605", "G3-610", "G3-607", "G2-592", "G3-612", "G3-616", "G3-626", "G3-627", "G3-623", "G3-628", "G3-860", "G3-862", "G3-881", "G3-882", "G3-883", "G3-877", "G3-875", "G3-876", "G2-837", "G3-898", "G3-919", "G3-920", "G3-924", "G3-915", "G3-921", "G3-916", "G2-860", "G3-954", "G3-965", "G3-969", "G3-967", "G3-790", "G3-789", "G3-804", "G3-813", "G3-815", "G3-798", "G3-861", "G3-841", "G2-777", "G2-742", "G2-746", "G2-747", "G2-748"].map((id) => [id, 'de']));
module.exports = {
  prefix: 'ygf',
  themeless: true,
  interactive: false,   // PDF only
  titleMax: 100,
  maxCopies: 5,
  maxShared: 99,
  shareFrac: 0.5,
  seeds: 60,
  allowFewer: true,
  note: 'Level Set 2026-12-17: Year pages, German Sachunterricht Klasse 3. District maps, town council, local history, fire and the fire brigade, bridges, compass, food from the region, weather and climate and 52 science and social pages in German, three levels each, PDF only.',
  faces: Object.fromEntries(Object.keys(LOC).map((id) => [id, { levels: [2, 1, 3], noPublished: true }])),
  include: (loc, id) => LOC[id] === loc,
};
