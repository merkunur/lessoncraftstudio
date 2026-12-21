/** Level Set config: Year pages, German Sachunterricht, Deutsch and Kita for the last 28 open curriculum lines (batch DE-G6),
 *  2026-12-21. PDF only. 25 German-only types: Kita/Vorschule K-183, K-184, Klasse 1 G1-161, G1-162, Klasse 2 G2-412 … 417,
 *  Klasse 3 G3-200 … 214 (Schatzkarte, Körperbild, Töne aus Luft, Wetter, Figurenbeschreibung, Freizeit, Wiese und Hecke,
 *  Unfallquellen, Hebel und Zahnräder, Bauanleitung, Code, Modell, Radfahren, Wiesenpflanzen …), serving the 28 lines of
 *  LehrplanPLUS Bayern, NRW, Sachsen and the NRW Bildungsgrundsätze. A German Grundschullehrerin read them
 *  (stage-f/vorschule-de/g6/REVIEW-G6.tsv, 49 rows, applied at the source). Themeless. Noindex; the units link the pages. */
'use strict';
const LOC = Object.fromEntries(["K-183","K-184","G1-161","G1-162","G2-412","G2-413","G2-414","G2-415","G2-416","G2-417","G3-200","G3-201","G3-202","G3-203","G3-204","G3-205","G3-206","G3-207","G3-208","G3-209","G3-210","G3-211","G3-212","G3-213","G3-214"].map((id) => [id, 'de']));
module.exports = {
  prefix: 'ygi',
  themeless: true,
  interactive: false,   // PDF only
  titleMax: 100,
  maxCopies: 5,
  maxShared: 99,
  shareFrac: 0.5,
  seeds: 60,
  allowFewer: true,
  note: 'Level Set 2026-12-21: Year pages, German Sachunterricht, Deutsch and Kita for the last open curriculum lines: Schatzkarte, Körperbild, Töne, Wetter, Freizeit, Unfallquellen, Technik, Bauanleitung, Code, Radfahren, Wiesenpflanzen, three levels each, PDF only.',
  faces: Object.fromEntries(Object.keys(LOC).map((id) => [id, { levels: [2, 1, 3], noPublished: true }])),
  include: (loc, id) => LOC[id] === loc,
};
