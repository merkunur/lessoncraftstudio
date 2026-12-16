/** Level Set config: Year pages, English Texas batch TX6 (Daily Teaching System, English E5 Texas pre-K), 2026-12-16. PDF only.
 *  The 22 English pre-K page types for the 2022 Texas Prekindergarten Guidelines (PK4) outcomes no pre-K lesson taught:
 *  trying again, caring for materials, feelings, solving a conflict, voices, plurals, same or different words, compound
 *  words, sound boxes, writing (signs, a class note, my name, labels), sharing work, counting to 30, capacity, my day,
 *  like me and different, a pretend bakery, technology, and the U.S. and Texas flags. One Texas pre-K teacher read them
 *  and I read a sample (stage-f/curr-en/tx6/REVIEW-TX6.tsv, every finding applied at the source). Themeless. Noindex. */
'use strict';
const IDS = ["K-870", "K-871", "K-872", "K-873", "K-874", "K-875", "K-876", "K-877", "K-878", "K-879", "K-880", "K-881", "K-882", "K-883", "K-884", "K-885", "K-886", "K-887", "K-888", "K-889", "K-890", "K-891"];
const LOC = Object.fromEntries(IDS.map((id) => [id, 'en']));
module.exports = {
  prefix: 'ycj',
  themeless: true,
  interactive: false,   // PDF only
  titleMax: 100,
  maxCopies: 5,
  maxShared: 99,
  shareFrac: 0.5,
  seeds: 60,
  allowFewer: true,
  note: 'Level Set 2026-12-16: Year pages, English Texas batch TX6. Pre-K pages for the Texas Prekindergarten Guidelines: feelings and friends, sounds and words, early writing, counting and measuring, my day, pretend play, technology and our two flags.',
  faces: Object.fromEntries(Object.keys(LOC).map((id) => [id, { levels: [2, 1, 3], noPublished: true }])),
  include: (loc, id) => LOC[id] === loc,
};
