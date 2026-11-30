/** Level Set config: Year pages, literacy Stage F-3 batch DE-2a (Daily Teaching System), 2026-11-30. PDF only.
 *  The 17 German Klasse 2 Deutsch page types of batch DE-2a (types/_shared/lit-de-2a.js, lit-de-2a-art.js, cursive-de-2a.js;
 *  lessons: lcs-stage-d/stage-f/batch-de-2a/LINES.md; one German Grundschullehrerin read them in three rounds, 9 must and
 *  32 should + 1 must and 5 should applied): G2-638 … G2-654 (Satzarten, Begleiter, Schreibschrift in the VA, Abschreiben,
 *  Verlängern, Ableiten, Doppelkonsonanten, ck/tz, ie, Dehnungs-h, ß, Rechtschreibgespräch, Oberbegriffe, Teekesselchen,
 *  Sinnschritte, Lesetandem). Themeless: a copy = a seed. Every face is NEW (noPublished). Noindex like every Level Set. */
'use strict';
const LOC = {"G2-638":"de","G2-639":"de","G2-640":"de","G2-641":"de","G2-642":"de","G2-643":"de","G2-644":"de","G2-645":"de","G2-646":"de","G2-647":"de","G2-648":"de","G2-649":"de","G2-650":"de","G2-651":"de","G2-652":"de","G2-653":"de","G2-654":"de"};
module.exports = {
  prefix: 'yfd',
  themeless: true,
  interactive: false,   // PDF only
  titleMax: 100,
  maxCopies: 5,
  maxShared: 99,
  shareFrac: 0.5,
  seeds: 60,
  allowFewer: true,
  note: 'Level Set 2026-11-30: Year pages, literacy F-3 DE-2a. Seventeen German Klasse 2 Deutsch page types for lessons of the year design (sentence types, articles, cursive VA, copying, spelling strategies, fluency), three levels each, PDF only.',
  faces: Object.fromEntries(Object.keys(LOC).map((id) => [id, { levels: [2, 1, 3], noPublished: true }])),
  include: (loc, id) => LOC[id] === loc,
};
