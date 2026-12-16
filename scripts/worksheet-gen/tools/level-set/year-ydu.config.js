/** Level Set config: Year pages, German Vorschule Sachthemen batch SU-A (Daily Teaching System G5c), 2026-12-16. PDF only.
 *  24 German-only pages (K-960 … K-983: Gruppenregeln, Helfer in der Kita, Baum im Jahr, Erntedank, Feste, Kinderkonferenz,
 *  Notruf 112, Säen und ernten, Boote, Strom, Reparieren, Schulweg; German twins of US pages) and the first German pages
 *  of 60 science/social/health types. A German Erzieherin read them (stage-f/vorschule-de/su/REVIEW-SUA.tsv, 65 rows,
 *  all applied at the source). Themeless. Noindex like every Level Set; the units link the pages. */
'use strict';
const LOC = Object.fromEntries(["K-687", "K-689", "K-690", "K-691", "K-692", "K-693", "K-694", "K-695", "K-696", "K-697", "K-698", "K-699", "K-700", "K-703", "K-704", "K-705", "K-708", "K-709", "K-711", "K-717", "K-721", "K-723", "K-724", "K-745", "K-747", "K-748", "K-749", "K-750", "K-751", "K-752", "K-771", "K-773", "K-800", "K-801", "K-802", "K-803", "K-804", "K-806", "K-807", "K-808", "K-813", "K-814", "K-825", "K-826", "K-827", "K-829", "K-850", "K-852", "K-853", "K-854", "K-887", "K-888", "K-889", "K-896", "K-897", "K-898", "K-900", "K-901", "K-902", "K-960", "K-961", "K-962", "K-963", "K-964", "K-965", "K-966", "K-967", "K-968", "K-969", "K-970", "K-971", "K-972", "K-973", "K-974", "K-975", "K-976", "K-977", "K-978", "K-979", "K-980", "K-981", "K-982", "K-983", "G1-647"].map((id) => [id, 'de']));
module.exports = {
  prefix: 'ydu',
  themeless: true,
  interactive: false,   // PDF only
  titleMax: 100,
  maxCopies: 5,
  maxShared: 99,
  shareFrac: 0.5,
  seeds: 60,
  allowFewer: true,
  note: 'Level Set 2026-12-16: Year pages, German Vorschule Sachthemen SU-A. Nature, seasons, body and health, safety, Feste, experiments and our town, three levels each, PDF only, German only.',
  faces: Object.fromEntries(Object.keys(LOC).map((id) => [id, { levels: [2, 1, 3], noPublished: true }])),
  include: (loc, id) => LOC[id] === loc,
};
