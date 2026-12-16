/** Level Set config: Year pages, German Deutsch Klasse 1-3 batch LIT-B (Daily Teaching System G5b), 2026-12-16. PDF only.
 *  24 German-only pages (G1-903 Wortabstände; G2-887 … G2-892 Geschichte oder Sachtext, Anfang und Schluss, Märchenfassungen,
 *  Wörterbuch, -el/-er/-en, Erweiterungsprobe; G3-970 … G3-986 Redensarten, Bindewörter, ABC nach dem dritten Buchstaben,
 *  Stichwörter, Fabeln, Märchen/Fabel/Sage, Elfchen, -ig/-lich, Nomentreppe, Sprachen vergleichen …) and the first German
 *  pages of G1-493 (Zwei Mitlaute am Anfang) and G1-495 (Langer oder kurzer Selbstlaut?). A German Grundschullehrerin
 *  read them (stage-f/vorschule-de/litb/REVIEW-LITB.tsv, 39 rows, all applied at the source). Themeless. Noindex. */
'use strict';
const LOC = Object.fromEntries(["G1-493", "G1-495", "G1-903", "G2-887", "G2-888", "G2-889", "G2-890", "G2-891", "G2-892", "G3-970", "G3-971", "G3-972", "G3-973", "G3-974", "G3-975", "G3-976", "G3-977", "G3-978", "G3-979", "G3-980", "G3-981", "G3-982", "G3-983", "G3-984", "G3-985", "G3-986"].map((t) => [t, 'de']));
module.exports = {
  prefix: 'ydy',
  themeless: true,
  interactive: false,   // PDF only
  titleMax: 100,
  maxCopies: 5,
  maxShared: 99,
  shareFrac: 0.5,
  seeds: 60,
  allowFewer: true,
  note: 'Level Set 2026-12-16: Year pages, German Deutsch Klasse 1-3. Text kinds, fables and Märchen, dictionary work, joining words, word endings, Elfchen and more, three levels each, PDF only, German only.',
  faces: Object.fromEntries(Object.keys(LOC).map((id) => [id, { levels: [2, 1, 3], noPublished: true }])),
  include: (loc, id) => LOC[id] === loc,
};
