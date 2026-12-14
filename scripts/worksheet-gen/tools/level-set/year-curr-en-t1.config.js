/** Level Set config: Year pages, English curriculum batch T1 (Daily Teaching System, English E5), 2026-12-14. PDF only.
 *  The 41 new English page types the curriculum triage asked for (math, science, social studies, health; types/_shared/
 *  curr-en-t1*.js): G2-756, G3-785/786, K-752, G2-757/758/759, G3-787 … G3-820. One US K-3 teacher read them
 *  (stage-f/curr-en/t1/REVIEW-T1.tsv, every finding applied at the source). Themeless: a copy = a seed. Noindex. */
'use strict';
const IDS = ['G2-756', 'G3-785', 'G3-786', 'K-752', 'G2-757', 'G3-787', 'G3-788', 'G3-789', 'G3-790', 'G3-791', 'G3-792', 'G3-793', 'G3-794', 'G3-795', 'G3-796', 'G3-797', 'G3-798', 'G3-799', 'G3-800', 'G3-801', 'G3-802', 'G3-803', 'G3-804', 'G3-805', 'G3-806', 'G3-807', 'G3-808', 'G3-809', 'G3-810', 'G3-811', 'G3-812', 'G3-813', 'G3-814', 'G3-815', 'G3-816', 'G3-817', 'G3-818', 'G3-819', 'G3-820', 'G2-758', 'G2-759'];
const LOC = Object.fromEntries(IDS.map((id) => [id, 'en']));
module.exports = {
  prefix: 'yca',
  themeless: true,
  interactive: false,   // PDF only
  titleMax: 100,
  maxCopies: 5,
  maxShared: 99,
  shareFrac: 0.5,
  seeds: 60,
  allowFewer: true,
  note: 'Level Set 2026-12-14: Year pages, English curriculum batch T1. Grade K-3 page types for Common Core, NGSS, C3 and NHES objectives the year did not yet teach (area, place value, community economy, historical sources, health decisions, goals and advocacy).',
  faces: Object.fromEntries(Object.keys(LOC).map((id) => [id, { levels: [2, 1, 3], noPublished: true }])),
  include: (loc, id) => LOC[id] === loc,
};
