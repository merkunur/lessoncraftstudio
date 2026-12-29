'use strict';
// Natur/teknologi, historie, kristendomskundskab and the obligatory topics, 1. klasse (2026-12-29): 18 units, 105 lessons. See place-ready-units.js. Every choice was made with the text of the pages in view.
// planDays: the class hours of a lesson (default 1); two hours a week in each subject are planned.
const D = {
  '1:i-wonder-i-find-out': 2, '1:same-spot-four-seasons': 2, '1:migrating-birds': 2, '1:mushrooms-look-never-taste': 2, '1:tree-parts': 2, '1:tree-leaves-fruits': 3,
  '1:weather': 2, '1:temperature-log': 2, '1:winter-birds': 2, '1:design-a-raft': 2,
  '1:class-meeting': 2, '1:my-way-to-school-map': 2, '2:scooter-course': 2, '1:saint-martin-and-the-geese': 2, '1:festivals-of-the-year': 2, '1:advent-lucia-christmas': 4, '1:christmas-story': 2,
  '1:philosophical-circle': 2, '1:my-body-belongs-to-me': 2, '1:creation-in-seven-days': 2, '1:noah-story': 2, '1:david-and-goliath': 2, '1:lost-sheep': 2,
  '1:explore-the-neighbourhood': 2, '1:our-town-places': 2, '1:many-jobs-one-good': 2, '1:caring-for-places': 2, '1:denmark-first-map': 2,
};
const OPT = {
  'kort-og-signaturforklaring': { tool: 'arrow-strip' },
};
const F = ['da-science-1', 'da-social-1'], LIST = F.flatMap((f) => require('../../../frontend/content/units/lists/' + f + '.json').units);
for (const u of LIST) for (const p of u.points) { const k = p.id || p.point; OPT[k] = { planDays: D[k] || 1, ...(OPT[k] || {}) }; }
const ONE = ['da1-nat-krop', 'da1-nat-vinterdyr', 'da1-nat-lys-lyd', 'da1-nat-foraar', 'da1-nat-ting', 'da1-nat-dyr', 'da1-sam-klassen', 'da1-sam-trafik', 'da1-sam-familie', 'da1-kri-undren', 'da1-sam-krop', 'da1-kri-paaske'];
const UNITS = Object.fromEntries(LIST.map((u) => [u.id, { endDays: ONE.includes(u.id) ? 1 : 2 }]));
module.exports = {
  lists: F, grade: '1', UNITS, OPT,
  PLANS: [{
    id: 'plan-1-science', slug: 'aarsplan-natur-teknologi-1-klasse', grade: '1', subject: 'science',
    title: 'Natur/teknologi i 1. klasse: årsplan for {weeks} skoleuger',
    metaTitle: 'Årsplan for natur/teknologi i 1. klasse, uge for uge',
    metaDescription: 'Årsplan for natur/teknologi i 1. klasse: {units} forløb fra efterårets træer og svampe til gårdens dyr, med lektioner og arbejdsark for {weeks} skoleuger.',
    units: LIST.filter((u) => u.subject === 'science').map((u) => u.id),
  }, {
    id: 'plan-1-social', slug: 'aarsplan-kristendom-historie-samfund-1-klasse', grade: '1', subject: 'social',
    title: 'Historie, kristendom og samfund i 1. klasse: årsplan for {weeks} skoleuger',
    metaTitle: 'Årsplan for kristendom og samfund i 1. klasse',
    metaDescription: 'Årsplan for 1. klasse: {units} forløb om klassen, trafik, familien før og nu, højtider, Bibelens fortællinger, krop og grænser og Danmark, for {weeks} skoleuger.',
    units: LIST.filter((u) => u.subject === 'social').map((u) => u.id),
  }],
};
