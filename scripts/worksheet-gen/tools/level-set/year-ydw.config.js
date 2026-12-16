/** Level Set config: Year pages, German Vorschule Sachthemen (G5c), 2026-12-16. PDF only. K-563 Das Zimmer von oben
 *  (the maps maker's room-from-above template, German strings live since 2026-11-03): its first German pages, for the
 *  lesson «Unser Gruppenraum von oben» (dek-unser-kindergarten). Themeless. Noindex; the unit links the pages. */
'use strict';
const LOC = { 'K-563': 'de' };
module.exports = {
  prefix: 'ydw',
  themeless: true,
  interactive: false,   // PDF only
  titleMax: 100,
  maxCopies: 5,
  maxShared: 99,
  shareFrac: 0.5,
  seeds: 60,
  allowFewer: true,
  note: 'Level Set 2026-12-16: Year pages, German Vorschule Sachthemen. The room from above: match each thing seen from the side to its place on the plan, three levels, PDF only.',
  faces: Object.fromEntries(Object.keys(LOC).map((id) => [id, { levels: [2, 1, 3], noPublished: true }])),
  include: (loc, id) => LOC[id] === loc,
};
