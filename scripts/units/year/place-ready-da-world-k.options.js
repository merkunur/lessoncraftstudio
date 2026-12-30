'use strict';
// Natur, krop og sundhed, fællesskab, færdsel, familie og job, børnehaveklassen / 0. klasse (2026-12-29): 17 units, 118 lessons. See place-ready-units.js. Every choice was made with the text of the pages in view.
// planDays: the class hours of a lesson (default 1); two hours a week in each subject are planned.
const D = {
  'K:autumn-finds-sort': 2, 'K:our-tree-through-the-year': 2, 'K:seasons': 2, 'P:mushroom-show-an-adult': 2, 'K:human-body': 2, 'K:recycling': 2, 'K:seed-journal': 2, 'K:kita-garden': 2, 'K:garden-minibeasts': 2, 'K:observe-rocks': 2,
  'K:me-and-a-friend': 2, 'K:class-rules': 2, 'K:places-on-the-school-map': 2, 'K:road-safety': 2, 'stop-ved-kantstenen-hvor-gaar-vi': 2, 'K:school-way-practice': 2, 'K:rights-of-every-child': 2, 'K:different-and-equally-good': 2, 'K:children-conference': 2,
  'K:festivals-of-the-world': 2, 'K:songs-from-around-the-world': 2, 'K:fastelavn': 2, 'K:feelings': 2, 'K:pretend-bakery': 2, 'K:goodbye-kindergarten': 2,
};
// Ten live lessons for substitutes in matematik hand out every copy of K-202 and K-204: the lesson on animals takes K-209, the one on fruit the easy pages (August, the first weeks of school).
const OPT = {
  'K:animal-groups-homes': { types: ['K-209'] },
  'K:fruit-vegetable': { core: { 'K-202': 1 }, noHard: ['K-202'], prefer: ['let-k202-6'], avoid: ['let-k202-2', 'let-k202-3', 'let-k202-4'] },
};
const F = ['da-science-k', 'da-social-k'], LIST = F.flatMap((f) => require('../../../frontend/content/units/lists/' + f + '.json').units);
for (const u of LIST) for (const p of u.points) { const k = p.id || p.point; OPT[k] = { planDays: D[k] || 1, ...(OPT[k] || {}) }; }
const UNITS = Object.fromEntries(LIST.map((u) => [u.id, { endDays: 1 }]));
module.exports = {
  lists: F, grade: 'K', UNITS, OPT,
  PLANS: [{
    id: 'plan-k-science', slug: 'aarsplan-natur-krop-boernehaveklassen', grade: 'K', subject: 'science',
    title: 'Natur, krop og sundhed i børnehaveklassen: årsplan for {weeks} skoleuger',
    metaTitle: 'Årsplan for natur og krop i 0. klasse, uge for uge',
    metaDescription: 'Årsplan for natur i børnehaveklassen: {units} forløb fra efterårets skov til Sankt Hans, om krop, mad, vejr, lys og små forsøg, for {weeks} skoleuger.',
    units: LIST.filter((u) => u.subject === 'science').map((u) => u.id),
  }, {
    id: 'plan-k-social', slug: 'aarsplan-faellesskab-hverdag-boernehaveklassen', grade: 'K', subject: 'social',
    title: 'Fællesskab og hverdag i børnehaveklassen: årsplan for {weeks} skoleuger',
    metaTitle: 'Årsplan for fællesskab i 0. klasse, uge for uge',
    metaDescription: 'Årsplan for fællesskab i børnehaveklassen: {units} forløb om klassen, trafik, rettigheder, fester, følelser, familie og job i byen, for {weeks} skoleuger.',
    units: LIST.filter((u) => u.subject === 'social').map((u) => u.id),
  }],
};
