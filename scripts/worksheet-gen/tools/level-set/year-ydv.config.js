/** Level Set config: Year pages, German Vorschule Deutsch batch LIT-A2 (Daily Teaching System G5b), 2026-12-16. PDF only.
 *  31 German-only pages (K-921 … K-951) for the Vorschule Deutsch lessons that had only US pages: Name, Gesprächsregeln,
 *  Zuhören, Buch, Erzählen, Stimme, Hilfe holen, Mal-Diktat, Märchen (Grimm), Fabel, Puppenspiel, Sachbilderbuch,
 *  Bildanleitung, Medien, Plakat, Projekt, Bücherwahl. A German Erzieherin read them (stage-f/vorschule-de/lit2/
 *  REVIEW-LITA2.tsv, 42 rows, all applied at the source). Themeless. Noindex like every Level Set; the units link them. */
'use strict';
const LOC = Object.fromEntries(["K-921", "K-922", "K-923", "K-924", "K-925", "K-926", "K-927", "K-928", "K-929", "K-930", "K-931", "K-932", "K-933", "K-934", "K-935", "K-936", "K-937", "K-938", "K-939", "K-940", "K-941", "K-942", "K-943", "K-944", "K-945", "K-946", "K-947", "K-948", "K-949", "K-950", "K-951"].map((id) => [id, 'de']));
module.exports = {
  prefix: 'ydv',
  themeless: true,
  interactive: false,   // PDF only
  titleMax: 100,
  maxCopies: 5,
  maxShared: 99,
  shareFrac: 0.5,
  seeds: 60,
  allowFewer: true,
  note: 'Level Set 2026-12-16: Year pages, German Vorschule Deutsch LIT-A2. Talking and listening, books, Märchen, Sachbuch and media, three levels each, PDF only, German only.',
  faces: Object.fromEntries(Object.keys(LOC).map((id) => [id, { levels: [2, 1, 3], noPublished: true }])),
  include: (loc, id) => LOC[id] === loc,
};
