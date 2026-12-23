#!/usr/bin/env node
/**
 * Daily Teaching System, Dutch rekenen groep 2 (2026-12-22, batch nl-math-gaps): the 29 lessons for the goals of SLO's
 * aanbodsdoelen rekenen (JK.K.REK) that had no lesson, in frontend/content/units/defs/nl.json.
 *
 *  - 18 lessons go into the ten live units they belong to, 11 make two new units: time, and measuring with real material.
 *  - A lesson hands out only pages of its own teaching point; no lesson leaves a unit, no address changes.
 *  - The year keeps 40 school weeks: the plan gives up its spare weeks 7, 12, 18, 25, 30 and 37 and keeps the start, the two
 *    checks and a spare week before and after the last check. Pairs (`with`) are one instruction with two sheets.
 *  - {L} and {W} are counted by assemble.js. The words of the lessons stand in scripts/units/notes/nl-math-gapk.js.
 *
 *   node scripts/units/year/place-ready-nl-math-gaps.js             writes; refuses a second run
 *   node scripts/units/year/place-ready-nl-math-gaps.js --replace   writes the same lessons again
 *   … --list                                                        the lessons and their pages, nothing written
 */
'use strict';
const fs = require('fs');
const path = require('path');
const REPO = path.join(__dirname, '..', '..', '..');
const DF = path.join(REPO, 'frontend/content/units/defs/nl.json');
const points = new Map(JSON.parse(fs.readFileSync(path.join(REPO, 'frontend/content/teaching-graph/points.json'), 'utf8')).points.map((p) => [p.id, p]));
// a string = a lesson that is there (its id, or its point); an array = a new lesson: [point, name, page type, days or 'with <lesson before it>']
const N = (point, name, type, time, more) => ({ point, ...(name ? { id: point + '#' + name } : {}), types: [type], ...more, time });
const ORDER = {
  'nlk-plaats-en-richting': ['K:position-words', 'K:position-words#plaats-en-richting', 'K:position-words#plaats-en-richting-2', N('K:what-is-in-the-wrong-place', null, 'K-140', 2), 'K:scene-search', N('K:arrow-code-paths', null, 'K-958', 2)],
  'nlk-tellen-tot-10': ['K:one-to-one', 'K:count-how-many', 'K:subitize', 'K:count-how-many#tellen-tot-10-2', 'K:count-out-n', N('K:zero', null, 'K-129', 2)],
  'nlk-groot-en-klein': ['K:compare-size-extremes', 'K:order-by-size', N('K:grows-along', null, 'K-131', 'with'), 'K:heavy-light', '1:measure-length-units'],
  'nlk-meer-minder-evenveel': ['K:compare-groups', 'K:compare-groups#meer-minder-evenveel', 'K:conservation', N('K:check-more-fewer-same', null, 'K-128', 'with'), 'K:one-more-one-less'],
  'nlk-vormen': ['K:shape-naming', 'K:scene-search#vormen', 'K:count-sides', '2:solids-in-real-life', N('K:build-by-steps', null, 'K-106', 2), 'K:compose-shapes', N('K:compose-shapes', 'welk-stuk-past', 'K-109', 1, { activity: null }), N('K:fold-and-cut-shapes', null, 'K-107', 2), 'K:mirror-image', N('K:mirror-image', 'spiegeltje-op-de-lijn', 'K-108', 'with')],
  'nlk-cijfers': ['K:numeral-formation#cijfers', 'K:numeral-formation#cijfers-2', 'K:numeral-formation', N('K:numbers-around-us', null, 'K-955', 1), 'K:colour-by-number'],
  'nlk-op-volgorde': ['K:dot-to-dot-sequence', 'K:count-forward-missing', 'K:before-after-back', 'K:before-after-back#op-volgorde-2', N('K:near-and-far-numbers', null, 'K-126', 1), N('K:find-the-counting-mistake', null, 'K-127', 1), 'K:ordinal-position'],
  'nlk-sorteren-turven-tijd': ['K:classify-count-kinds', '1:sort-three-groups', '1:picture-graphs-sort-count', N('K:make-a-picture-graph', null, 'K-823', 'with'), 'K:tally-marks'],
  'nlk-tijd': [N('K:my-day', null, 'K-886', 2), N('K:read-a-day-plan', null, 'K-110', 1), N('K:simple-calendar', null, 'K-137', 1), N('K:how-long-does-it-take', null, 'K-138', 2), N('K:tell-full-hours', null, 'K-136', 2)],
  'nlk-erbij-en-eraf': ['K:combine-groups', N('K:recipe-for-two', null, 'K-132', 'with'), 'K:take-away', '1:word-problems', '2:share-and-group', N('K:fair-shares', null, 'K-130', 'with')],
  'nlk-meten': [N('K:measure-fair', null, 'K-956', 2), N('K:estimate-with-hands-and-feet', null, 'K-180', 1), N('K:compare-area', null, 'K-133', 1), N('K:compare-capacity', null, 'K-727', 1), N('K:pour-and-compare', null, 'K-134', 1), N('K:weigh-with-a-balance', null, 'K-135', 2)],
  'nlk-tellen-tot-20': ['K:teen-numbers', 'K:teen-numbers#tellen-tot-20', 'K:count-how-many#tellen-tot-20', 'K:count-forward-missing#tellen-tot-20', N('K:compare-numbers-to-20', null, 'K-820', 1), 'K:count-on', N('K:name-the-coins', null, 'K-849', 1), N('K:pay-with-whole-euros', null, 'K-139', 1)],
};
/** an old lesson that takes one day beside a new one */
const DAYS = { 'nlk-cijfers': { 'K:colour-by-number': 1 } };
const META = {
  'nlk-plaats-en-richting': { metaDescription: '{L} lessen in {W} weken: op, onder, naast, binnen en buiten, links en rechts, zien wat er verkeerd staat, zoeken in een plaat en een route volgen met pijlen.' },
  'nlk-tellen-tot-10': { metaDescription: '{L} lessen in {W} weken: synchroon en resultatief tellen, één voor elk, snel zien hoeveel, precies zoveel kleuren, het tienraam vullen en het getal nul.' },
  'nlk-groot-en-klein': { metaDescription: '{L} lessen in {W} weken: vergelijken op grootte, hoogte en lengte, ordenen van klein naar groot, wat groeit er mee, wat is zwaar en meten hokje voor hokje.' },
  'nlk-meer-minder-evenveel': { metaDescription: '{L} lessen in {W} weken: hoeveelheden vergelijken door paren te maken, controleren of het klopt, evenveel als ze anders liggen, en één erbij en één eraf.' },
  'nlk-vormen': { metaDescription: '{L} lessen in {W} weken: vlakke figuren, zijden tellen, bouwen van een bouwkaart, tangram en passende stukken, vouwen en knippen en kijken met een spiegeltje.' },
  'nlk-cijfers': { metaDescription: '{L} lessen in {W} weken: kleuters trekken de cijfers 0 tot en met 9 en de getallen tot 10 na, zoeken getallen om zich heen en kleuren op nummer.' },
  'nlk-op-volgorde': { metaDescription: '{L} lessen in {W} weken: van stip naar stip, ervoor en erna, terugtellen vanaf 10, dichtbij of ver weg op de telrij, fouten zoeken en eerste, tweede, derde.' },
  'nlk-sorteren-turven-tijd': { metaDescription: '{L} lessen in {W} weken: elke soort tellen, sorteren in drie groepen, aantallen in een tabel, een plaatjesgrafiek en een staafdiagram zetten, en turfjes.' },
  'nlk-erbij-en-eraf': { metaDescription: '{L} lessen in {W} weken: kleuters voegen samen, lezen een recept voor twee, halen weg in het tienraam, tekenen rekenverhalen en verdelen eerlijk.' },
  'nlk-tellen-tot-20': { metaDescription: '{L} lessen in {W} weken: tien en nog wat, tellen en schrijven tot 20, getallen vergelijken, doortellen vanaf de doos en betalen met hele euro’s.', endDays: 2 },
};
const NEW = {
  'nlk-tijd': { after: 'nlk-sorteren-turven-tijd', slug: 'dag-week-en-klok-groep-2', title: 'Dag, week en klok', metaTitle: 'Rekenen groep 2: Dag, week en klok | Lessenserie', endDays: 2,
    metaDescription: '{L} lessen in {W} weken: kleuters zetten de dag op volgorde, lezen de dagplanning en de kalender, meten hoelang iets duurt en lezen hele uren op de klok.' },
  'nlk-meten': { after: 'nlk-erbij-en-eraf', slug: 'meten-gieten-en-wegen-groep-2', title: 'Meten, gieten en wegen', metaTitle: 'Rekenen groep 2: Meten, gieten en wegen | Lessenserie', endDays: 2,
    metaDescription: '{L} lessen in {W} weken: eerlijk meten met blokjes, handen en voeten, kleden vergelijken, bekers vullen en overgieten, en wegen met een balans.' },
};
const FREE = [[1, 'start'], [18, 'middle'], [38, 'spare'], [39, 'end'], [40, 'spare']];

const raw = fs.readFileSync(DF, 'utf8'), crlf = raw.includes('\r\n'), defs = JSON.parse(raw);
const list = process.argv.includes('--list'), again = process.argv.includes('--replace');
const keyOf = (l) => (typeof l === 'string' ? l : l.id || l.point);
if (!list && !again && defs.units.some((u) => NEW[u.id])) throw new Error('this script ran before (--replace)');
for (const [id, n] of Object.entries(NEW)) {
  if (defs.units.some((u) => u.id === id)) continue;
  if (defs.units.some((u) => u.slug === n.slug)) throw new Error(id + ': the address exists');
  defs.units.splice(defs.units.findIndex((x) => x.id === n.after) + 1, 0, { id, slug: n.slug, status: 'pilot', grade: 'K', subject: 'math', title: n.title, metaTitle: n.metaTitle, metaDescription: n.metaDescription, weeks: 2, endDays: n.endDays, lessons: [] });
}
const unit = new Map(defs.units.map((u) => [u.id, u]));
const fresh = new Set(Object.values(ORDER).flat().filter((l) => typeof l === 'object').map(keyOf));
for (const [id, order] of Object.entries(ORDER)) {
  const u = unit.get(id); if (!u) throw new Error('no unit ' + id);
  const old = new Map(u.lessons.map((l) => [keyOf(l), l])), lost = [...old.keys()].filter((k) => !order.map(keyOf).includes(k));
  if (lost.length) throw new Error(id + ': the order loses ' + lost.join(', '));
  u.lessons = order.map((l, i) => {
    if (typeof l === 'string') { if (!old.has(l)) throw new Error(id + ': no lesson ' + l); return old.get(l); }
    const p = points.get(l.point); if (!p) throw new Error('no teaching point ' + l.point);
    for (const t of l.types) if (!p.types.includes(t)) throw new Error(keyOf(l) + ': type ' + t + ' is not of this point');
    const { time, ...rest } = l;
    return { ...rest, ...(time === 'with' ? { withLesson: i } : { planDays: time }) };   // the lesson before it has number i
  });
  for (const [k, n] of Object.entries(DAYS[id] || {})) u.lessons.find((l) => keyOf(l) === k).planDays = n;
  Object.assign(u, META[id] || {});
  const L = u.lessons; delete u.lessons; u.lessons = L;
}
const plan = defs.plans.find((p) => p.id === 'plan-k-math');
for (const [id, n] of Object.entries(NEW)) if (!plan.units.includes(id)) plan.units.splice(plan.units.indexOf(n.after) + 1, 0, id);
plan.free = FREE.map(([week, what]) => ({ week, what }));
const seen = new Map(); for (const u of defs.units) for (const l of u.lessons) { const k = keyOf(l); if (seen.has(k)) throw new Error(k + ' stands in ' + seen.get(k) + ' and ' + u.id); seen.set(k, u.id); }
if (list) { for (const id of Object.keys(ORDER)) for (const l of unit.get(id).lessons) if (fresh.has(keyOf(l))) console.log(id + ' | ' + keyOf(l) + ' | ' + l.types.join(',') + ' | ' + (l.withLesson ? 'with ' + l.withLesson : l.planDays + ' d')); process.exit(0); }
let out = JSON.stringify(defs, null, (/^\{\r?\n(\s+)"/.exec(raw) || [, ' '])[1]) + (raw.endsWith('\n') ? '\n' : ''); if (crlf) out = out.replace(/\n/g, '\r\n');
fs.writeFileSync(DF, out);
console.log(fresh.size + ' lessons in ' + Object.keys(ORDER).length + ' units written, ' + Object.keys(NEW).length + ' units new');
