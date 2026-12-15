/** Level Set config: Year pages, English curriculum batch T4 (Daily Teaching System, English E5), 2026-12-15. PDF only.
 *  The 14 new English page types of the curriculum triage's last national lines: seven preschool theme pages (Head Start
 *  ELOF: working memory, plan-do-review, creativity, science talk, listening, multi-step directions, describing) and
 *  K-772, K-773, G1-802, G2-777, G2-778, G3-841, G3-842 (counting one-to-one, trusted adults, a life timeline, places and
 *  movement, a fair test, map and photos). One US preschool/K-3 teacher read them and I read a sample
 *  (stage-f/curr-en/t4/REVIEW-T4.tsv, every finding applied at the source). Themeless: a copy = a seed. Noindex. */
'use strict';
const IDS = ["K-768", "K-769", "K-770", "K-771", "K-772", "K-773", "K-774", "K-775", "K-776", "G1-802", "G2-777", "G2-778", "G3-841", "G3-842"];
const LOC = Object.fromEntries(IDS.map((id) => [id, 'en']));
module.exports = {
  prefix: 'ycd',
  themeless: true,
  interactive: false,   // PDF only
  titleMax: 100,
  maxCopies: 5,
  maxShared: 99,
  shareFrac: 0.5,
  seeds: 60,
  allowFewer: true,
  note: 'Level Set 2026-12-15: Year pages, English curriculum batch T4. Preschool theme pages (what is missing, plan-do-review, turn a shape into a picture, a bean journal, whole-body listening, listen and color, describe and find) and K-3 pages for the last open national lines (count and mark, trusted grown-ups, my timeline, places around the world, how people and goods move, a fair test, map and photos).',
  faces: Object.fromEntries(Object.keys(LOC).map((id) => [id, { levels: [2, 1, 3], noPublished: true }])),
  include: (loc, id) => LOC[id] === loc,
};
