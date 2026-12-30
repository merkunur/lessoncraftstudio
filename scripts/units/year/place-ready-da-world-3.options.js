'use strict';
// Natur/teknologi, historie, kristendomskundskab and the obligatory topics, 3. klasse (2026-12-30): 22 units, 130 lessons. See place-ready-units.js. Every choice was made with the text of the pages in view.
// planDays: the class hours of a lesson (default 1); two hours a week in natur/teknologi and two and a half in the social row are planned.
const TWO = ['3:weather-data', '3:improve-the-school-bag', '3:weigh-food-waste', '3:landscape-types-of-sweden', '3:graph-a-growing-plant', '3:identify-meadow-plants', '3:grain-to-bread', '3:wadden-sea-tides', '3:life-by-the-sea', '3:animal-welfare',
  '3:local-history-timeline', '3:safe-bicycle', '3:recovery-position', '3:kitchen-midden-ertebolle', '3:sun-chariot-and-egtved-girl', '3:ribe-market-viking-age', '3:church-wall-paintings', '3:grundtvig-hymns',
  '3:respond-to-bullying', '3:good-samaritan', '3:easter-days', '3:dilemma-cards', '3:childrens-rights', '3:what-our-place-remembers'];
const OPT = {};
const F = ['da-science-3', 'da-social-3'], LIST = F.flatMap((f) => require('../../../frontend/content/units/lists/' + f + '.json').units);
for (const u of LIST) for (const p of u.points) { const k = p.id || p.point; OPT[k] = { planDays: TWO.includes(k) ? 2 : 1, ...(OPT[k] || {}) }; }
const UNITS = Object.fromEntries(LIST.map((u) => [u.id, { endDays: 1 }]));
module.exports = {
  lists: F, grade: '3', UNITS, OPT,
  PLANS: [{
    id: 'plan-3-science', slug: 'aarsplan-natur-teknologi-3-klasse', grade: '3', subject: 'science',
    title: 'Natur/teknologi i 3. klasse: årsplan for {weeks} skoleuger',
    metaTitle: 'Årsplan for natur/teknologi i 3. klasse, uge for uge',
    metaDescription: 'Årsplan for natur/teknologi i 3. klasse: {units} forløb fra det første forsøg over krop, rum og strøm til Vadehavet, med lektioner og ark for {weeks} skoleuger.',
    units: LIST.filter((u) => u.subject === 'science').map((u) => u.id),
  }, {
    id: 'plan-3-social', slug: 'aarsplan-historie-kristendom-samfund-3-klasse', grade: '3', subject: 'social',
    title: 'Historie, kristendom og samfund i 3. klasse: årsplan for {weeks} skoleuger',
    metaTitle: 'Årsplan for historie og kristendom i 3. klasse',
    metaDescription: 'Årsplan for 3. klasse: {units} forløb om oldtid og vikinger, Bibelen, folkestyret, besættelsen, krop og grænser, trafik og job, for {weeks} skoleuger.',
    units: LIST.filter((u) => u.subject === 'social').map((u) => u.id),
  }],
};
