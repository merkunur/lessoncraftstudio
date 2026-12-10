/** Level Set config: Year pages, Swedish NO and SO batch NOSO-1 (Daily Teaching System), 2026-12-10. PDF only.
 *  The Swedish förskoleklass and åk 1 NO/SO page types that need no new drawing: 7 new Swedish types K-745 … K-751,
 *  7 new åk 1 types (G1-770, G1-771, G1-773, G1-774, G1-777, G1-778, G1-753 made Swedish without its ekorre) and the
 *  Swedish pages of types made Swedish (G1-756, G2-687, G2-695, G2-700, K-712, K-713, K-716, K-726, G1-658, G2-595,
 *  G3-610; noso-sv-1.js, noso-sv-1-swedish.js). One Swedish förskollärare/lågstadielärare read them (13 must, 52 should
 *  applied). G1-754, G1-758, G1-764, G1-765, G1-769, G1-772, G1-775, G1-776, G3-710, G3-719, G3-728, G3-736 wait for
 *  drawings. Themeless: a copy = a seed. Every Swedish face is NEW (noPublished). Noindex. */
'use strict';
const IDS = ['K-745', 'K-746', 'K-747', 'K-748', 'K-749', 'K-750', 'K-751', 'G1-753', 'G1-756', 'G1-770', 'G1-771', 'G1-773',
  'G1-774', 'G1-777', 'G1-778', 'G2-687', 'G2-695', 'G2-700', 'K-712', 'K-713', 'K-716', 'K-726', 'G1-658', 'G2-595', 'G3-610'];
const LOC = Object.fromEntries(IDS.map((id) => [id, 'sv']));
module.exports = {
  prefix: 'yfs',
  themeless: true,
  interactive: false,   // PDF only
  titleMax: 100,
  maxCopies: 5,
  maxShared: 99,
  shareFrac: 0.5,
  seeds: 60,
  allowFewer: true,
  note: 'Level Set 2026-12-10: Year pages, Swedish NO and SO NOSO-1. Förskoleklass and åk 1 NO/SO page types (an autumn walk, allemansrätten, snow, everyday things, towers, this is me, children\'s rights, animals in winter, a timeline, the senses, the plate model, a class council, an interview, the way to school, a field sheet, jobs, the schoolyard, class rules, then and now, ice, making up) in Swedish, three levels each, PDF only.',
  faces: Object.fromEntries(Object.keys(LOC).map((id) => [id, { levels: [2, 1, 3], noPublished: true }])),
  include: (loc, id) => LOC[id] === loc,
};
