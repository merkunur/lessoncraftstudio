'use strict';
// Natur/teknologi, historie, kristendomskundskab and the obligatory topics, 2. klasse (2026-12-30): 19 units, 113 lessons. See place-ready-units.js. Every choice was made with the text of the pages in view.
// planDays: the class hours of a lesson (default 1); two hours a week in each subject are planned.
const TWO = ['2:forest-species-hunt', '2:vegetable-soup', '2:organs-in-my-body', '1:moon-journal', '2:why-we-sleep', '2:melt-freeze-back', '2:rolling-vehicles', '2:map-key-route',
  '2:class-agreement', '2:cycling-first-rules', '2:first-aid-in-four-steps', '2:old-photo-questions', '2:make-a-timeline', '2:when-someone-has-died', '2:three-wise-men-hymn', '2:nativity-play',
  '2:joseph-and-his-brothers', '2:moses-and-pesach', '2:thoughts-feelings-i-message', '2:the-good-samaritan', '2:class-flea-market', '2:interview-a-worker',
  '2:feasts-of-life', '2:pentecost', '2:local-church-long-ago', '1:ramadan-and-eid', '2:religions-symbols-places'];
const OPT = {};
const F = ['da-science-2', 'da-social-2'], LIST = F.flatMap((f) => require('../../../frontend/content/units/lists/' + f + '.json').units);
for (const u of LIST) for (const p of u.points) { const k = p.id || p.point; OPT[k] = { planDays: TWO.includes(k) ? 2 : 1, ...(OPT[k] || {}) }; }
const UNITS = Object.fromEntries(LIST.map((u) => [u.id, { endDays: u.id === 'da2-kri-livet' ? 2 : 1 }]));
module.exports = {
  lists: F, grade: '2', UNITS, OPT,
  PLANS: [{
    id: 'plan-2-science', slug: 'aarsplan-natur-teknologi-2-klasse', grade: '2', subject: 'science',
    title: 'Natur/teknologi i 2. klasse: årsplan for {weeks} skoleuger',
    metaTitle: 'Årsplan for natur/teknologi i 2. klasse, uge for uge',
    metaDescription: 'Årsplan for natur/teknologi i 2. klasse: {units} forløb fra artsjagt i skoven til dyrene på stranden, med lektioner, forsøg og arbejdsark for {weeks} skoleuger.',
    units: LIST.filter((u) => u.subject === 'science').map((u) => u.id),
  }, {
    id: 'plan-2-social', slug: 'aarsplan-kristendom-historie-samfund-2-klasse', grade: '2', subject: 'social',
    title: 'Historie, kristendom og samfund i 2. klasse: årsplan for {weeks} skoleuger',
    metaTitle: 'Årsplan for kristendom og samfund i 2. klasse',
    metaDescription: 'Årsplan for 2. klasse: {units} forløb om aftaler og love, trafik og førstehjælp, før og nu, Bibelens fortællinger, venskab, penge og job, for {weeks} skoleuger.',
    units: LIST.filter((u) => u.subject === 'social').map((u) => u.id),
  }],
};
