/** Level Set config: Year pages, English Texas batch TX4 (Daily Teaching System, English E5 Texas C2), 2026-12-15. PDF only.
 *  The 69 new English reading and writing page types for the Texas TEKS ELAR (Chapter 110) lines no English page
 *  taught: listening and speaking, phonological awareness, phonics and spelling, vocabulary, comprehension, genres,
 *  author's craft, conventions and research. One Texas K-3 reading teacher read them and I read a sample
 *  (stage-f/curr-en/tx-c2/tx4/REVIEW-TX4.tsv, every finding applied at the source). Themeless: a copy = a seed. Noindex. */
'use strict';
const IDS = ["K-830", "K-831", "K-832", "K-833", "K-834", "K-835", "K-836", "K-837", "K-838", "K-839", "K-840", "K-841", "K-842", "K-843", "K-844", "K-845", "K-846", "K-847", "K-848", "G1-880", "G1-881", "G1-882", "G1-883", "G1-884", "G1-885", "G1-886", "G1-887", "G1-888", "G1-889", "G1-890", "G1-891", "G1-892", "G1-893", "G1-894", "G2-865", "G2-866", "G2-867", "G2-868", "G2-869", "G2-870", "G2-871", "G2-872", "G2-873", "G2-874", "G2-875", "G2-876", "G2-877", "G2-878", "G2-879", "G2-880", "G3-930", "G3-931", "G3-932", "G3-933", "G3-934", "G3-935", "G3-936", "G3-937", "G3-938", "G3-939", "G3-940", "G3-941", "G3-942", "G3-943", "G3-944", "G3-945", "G3-946", "G3-947", "G3-948"];
const LOC = Object.fromEntries(IDS.map((id) => [id, 'en']));
module.exports = {
  prefix: 'ych',
  themeless: true,
  interactive: false,   // PDF only
  titleMax: 100,
  maxCopies: 5,
  maxShared: 99,
  shareFrac: 0.5,
  seeds: 60,
  allowFewer: true,
  note: 'Level Set 2026-12-15: Year pages, English Texas batch TX4. K-3 reading and writing pages for the Texas TEKS ELAR: listening and speaking, sounds and phonics, spelling, vocabulary, comprehension, genres, author\'s craft, conventions and research.',
  faces: Object.fromEntries(Object.keys(LOC).map((id) => [id, { levels: [2, 1, 3], noPublished: true }])),
  include: (loc, id) => LOC[id] === loc,
};
