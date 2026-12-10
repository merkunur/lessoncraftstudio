#!/usr/bin/env node
/**
 * Daily Teaching System, Stage F-4 (2026-12-10): Swedish svenska in åk 3 to the whole year. The 48 new lessons of the
 * Swedish year design (scripts/units/year/design.sv.literacy.json, grade 3), every one on its own new Swedish page:
 * 22 on the pages of batch SV-3a (G3-737 … G3-758) and 26 on the pages of batch SV-3b (G3-759 … G3-784). No grade-3
 * lesson of the design stands on a page that was published before.
 *
 * Where a lesson goes (the Stage E rule, PLAN.md 2026-11-26, as for German Klasse 3: place-ready-stage-f3.de.literacy.js):
 * into the unit of its design. A design unit that is not live becomes a NEW unit (each has at least five lessons and
 * takes no lesson out of a live unit): "Läsa och förstå berättelser", "Skriva en berättande text", "Sagor, myter och
 * dikter", "Faktatexter och informationssökning", "Skiljetecken och stavning", "Muntliga presentationer och samtal",
 * "Texter för olika mottagare". The two live units of the design, "Ordklasser, tempus och pronomen" and "Stavning,
 * ordbildning och ordval", keep every lesson where it is and get theirs appended (a live unit's check names its lessons
 * by number: no number moves); their descriptions change only their count of lektioner (scripts/units/apply-pacing-to-
 * defs.js puts in the counted weeks). Svenska åk 3 had two units and so no plan (a plan has at least three units): it
 * gets one, written like the plans of åk 1 and åk 2 ({units} and {weeks} are filled in by assemble.js), its units in
 * the design's order.
 * Every lesson has two real assets (units/gates.js P3): a page and the classroom tool that models its point, or a page
 * and the hands-on routine of its teacher note (routine: true; notes/sv-literacy-f3.js). A lesson hands out only pages
 * of its own point. The points come first and are not run again here: scripts/units/year/add-points-f3sv3a.literacy.js
 * (SV-3a) and add-points-f3sv3b.literacy.js (SV-3b).
 * Tools, read in their code before they were chosen (`mini tools/<key>.js`), each used only in its free tier; no tool is
 * given a new point (tools.json is not changed):
 *   - Läsbågar (reading-easel) models 3:prepare-reading-aloud already (F-4 de): one sentence of the story on the board,
 *     the teacher taps the gaps into arcs, the class reads it word by word and then in arcs, as the page asks.
 *   - Not used, with the reason: Diktamensbänken for "Stava vanliga ord rätt" (its free tier holds only the first
 *     collection, not the common words of the page); Sagolinan for the story lessons (it models retelling with starters,
 *     not the openings, the setting or the revision of the pages); Bildordvägg (it models en/ett and the definite form,
 *     not the word classes of a text). Those lessons have a routine.
 *
 *   node scripts/units/year/place-ready-stage-f3.sv.literacy.js            (refuses to run twice)
 *   node scripts/units/year/place-ready-stage-f3.sv.literacy.js --list     (the lessons as JSON, for the note writer)
 */
'use strict';
const fs = require('fs');
const path = require('path');
const REPO = path.join(__dirname, '..', '..', '..');
const file = (f) => path.join(REPO, f);
const read = (f) => fs.readFileSync(file(f), 'utf8');
const writeJsonLike = (f, raw, obj) => {   // keeps the file's indent and line ends
  const indent = (/^\{\r?\n(\s+)"/.exec(raw) || [, ' '])[1];
  let out = JSON.stringify(obj, null, indent); if (raw.includes('\r\n')) out = out.replace(/\n/g, '\r\n');
  fs.writeFileSync(file(f), out + (raw.endsWith('\n') ? (raw.includes('\r\n') ? '\r\n' : '\n') : ''));
};
const LOC = 'sv';
const GRADE = '3';
// L(key, types, tool, opts): key = point or point#id; tool = a key of tools.json or null (then routine: true)
const L = (key, types, tool, o = {}) => ({ key, types, tool, ...o });
const R = (key, types, design, o = {}) => L(key, types, null, { routine: true, design, ...o });

// the live units: lessons appended at the END, in design order
const PLACE = {
  'sv-3-sv-ordklasser': [
    R('3:future-tense', ['G3-742'], 'Verb i futurum: ska och kommer att'),
    R('3:parts-of-speech', ['G3-743'], 'Jaga ordklasser i en text'),
  ],
  'sv-3-sv-stavning-ordbildning': [R('3:och-or-att', ['G3-759'], 'Och eller att?')],
};
const U = (id, slug, title, metaTitle, metaDescription) => ({ id, slug, status: 'live', grade: GRADE, subject: 'literacy', title, metaTitle, metaDescription, weeks: 3 });
// new units in the design's order: `before` or `after` a unit of the definitions
const NEW_UNITS = [
  { before: 'sv-3-sv-ordklasser', unit: U('sv-3-sv-lasa-forsta-berattelser', 'lasa-och-forsta-berattelser-ak-3',
    'Läsa och förstå berättelser', 'Läsa och förstå berättelser – lektionsplanering åk 3',
    'Svenska åk 3: lektionsplanering om läsflyt, att läsa mellan raderna, personernas känslor, budskap och läslogg. 5 lektioner med lärarkommentar och arbetsblad.'),
    lessons: [
      L('3:prepare-reading-aloud', ['G3-737'], 'reading-easel', { design: 'Läsa med flyt och inlevelse' }),
      R('3:story-evidence', ['G3-738'], 'Svaret står i texten eller mellan raderna'),
      R('3:characters-actions', ['G3-739'], 'Vad känner huvudpersonen?'),
      R('3:central-message', ['G3-740'], 'Budskapet i berättelsen'),
      R('3:chapter-book-log', ['G3-741'], 'Kapitelbok och läslogg'),
    ] },
  { after: 'sv-3-sv-ordklasser', unit: U('sv-3-sv-berattande-text', 'skriva-en-berattande-text-ak-3',
    'Skriva en berättande text', 'Skriva en berättande text – lektionsplanering åk 3',
    'Svenska åk 3: lektionsplanering om inledningar, miljöbeskrivning, sambandsord, repliker, bearbetning och respons. 7 lektioner med lärarkommentar och arbetsblad.'),
    lessons: [
      R('3:story-opening', ['G3-744'], 'En inledning som väcker intresse'),
      R('3:describe-the-setting', ['G3-745'], 'Var är vi? Beskriva miljön med sinnena'),
      R('3:time-words-in-stories', ['G3-746'], 'Sambandsord som för berättelsen framåt'),
      R('3:dialogue-and-description', ['G3-747'], 'Repliker: när personerna pratar'),
      R('3:write-story-from-plan', ['G3-748'], 'Skriva en berättelse från plan till text'),
      R('3:revise-a-story', ['G3-749'], 'Bearbeta texten: lägga till, ta bort och byta ord'),
      R('3:revise-a-story#respons', ['G3-750'], 'Respons: två stjärnor och en önskan'),
    ] },
  { after: 'sv-3-sv-berattande-text', unit: U('sv-3-sv-sagor-myter-dikter', 'sagor-myter-och-dikter-ak-3',
    'Sagor, myter och dikter', 'Sagor, myter och dikter – lektionsplanering åk 3',
    'Svenska åk 3: lektionsplanering om folksagor, nordiska myter, dikter, Astrid Lindgren, Elsa Beskow och serier. 8 lektioner med lärarkommentar och arbetsblad.'),
    lessons: [
      R('3:folk-tale-features', ['G3-751'], 'Folksagans kännetecken'),
      R('3:tales-from-around-the-world', ['G3-752'], 'Sagor från olika delar av världen'),
      R('3:write-a-fairy-tale', ['G3-753'], 'Skriva en egen saga'),
      R('3:norse-myths', ['G3-754'], 'Nordiska myter: Tor, Oden och Loke'),
      R('3:poem-rhyme-simile-repetition', ['G3-755'], 'Dikter: rim, rytm och bilder'),
      R('3:write-a-poem', ['G3-756'], 'Skriva en egen dikt'),
      R('3:know-an-author', ['G3-757'], 'Barnboksförfattare: Astrid Lindgren och Elsa Beskow'),
      R('3:comics-and-picture-books', ['G3-758'], 'Serier och bilderböcker: ord och bild tillsammans'),
    ] },
  { after: 'sv-3-sv-stavning-ordbildning', unit: U('sv-3-sv-faktatexter', 'faktatexter-och-informationssokning-ak-3',
    'Faktatexter och informationssökning', 'Faktatexter och informationssökning – lektionsplanering åk 3',
    'Svenska åk 3: lektionsplanering om faktatexter, innehållsförteckning, register, sökord, källkritik och stödord. 7 lektioner med lärarkommentar och arbetsblad.'),
    lessons: [
      R('3:answer-with-evidence', ['G3-760'], 'Läsa och förstå en faktatext'),
      R('3:text-features-search-tools', ['G3-761'], 'Hitta i en faktabok: innehållsförteckning och register'),
      R('3:search-words', ['G3-762'], 'Söka på nätet med bra sökord'),
      R('3:who-wrote-it-and-why', ['G3-763'], 'Vem har skrivit texten och varför?'),
      R('3:take-notes-and-sort', ['G3-764'], 'Stödord: anteckna det viktigaste'),
      R('3:maps-diagrams-photos', ['G3-765'], 'Tabeller och diagram i faktatexter'),
      R('3:write-a-fact-text', ['G3-766'], 'Skriva en faktatext med egna ord'),
    ] },
  { after: 'sv-3-sv-faktatexter', unit: U('sv-3-sv-skiljetecken-stavning', 'skiljetecken-och-stavning-ak-3',
    'Skiljetecken och stavning', 'Skiljetecken och stavning – lektionsplanering åk 3',
    'Svenska åk 3: lektionsplanering om skiljetecken, stor bokstav, vanliga ord, ord som låter lika och ordlistan. 6 lektioner med lärarkommentar och arbetsblad.'),
    lessons: [
      R('3:end-marks-own-texts', ['G3-767'], 'Punkt, frågetecken och utropstecken i egna texter'),
      R('3:commas-in-lists', ['G3-768'], 'Kommatecken i uppräkningar'),
      R('3:capital-or-small-letter', ['G3-769'], 'Stor eller liten bokstav? Namn, dagar och månader'),
      R('3:spell-common-words', ['G3-770'], 'Stava vanliga ord rätt'),
      R('3:words-that-sound-alike', ['G3-771'], 'Ord som låter lika: jul och hjul'),
      R('3:dictionary-glossary', ['G3-772'], 'Slå upp ord i en ordlista'),
    ] },
  { after: 'sv-3-sv-skiljetecken-stavning', unit: U('sv-3-sv-muntliga-presentationer', 'muntliga-presentationer-och-samtal-ak-3',
    'Muntliga presentationer och samtal', 'Muntliga presentationer och samtal – lektionsplanering åk 3',
    'Svenska åk 3: lektionsplanering om åsikt och skäl, aktivt lyssnande, vägbeskrivningar och presentationer. 6 lektioner med lärarkommentar och arbetsblad.'),
    lessons: [
      R('3:opinion-and-reason-in-talk', ['G3-773'], 'Åsikt och skäl i samtal'),
      R('3:ask-and-summarize', ['G3-774'], 'Lyssna aktivt och återberätta'),
      R('3:give-and-follow-directions', ['G3-775'], 'Vägbeskrivning: ge och ta emot instruktioner'),
      R('3:short-talk', ['G3-776'], 'Förbereda en presentation med stödord och bild'),
      R('3:feedback-on-a-talk', ['G3-777'], 'Hålla presentationen: röst, blick och kroppsspråk'),
      R('3:tone-and-body-language', ['G3-778'], 'Samma mening på olika sätt: tonfall och kroppsspråk'),
    ] },
  { after: 'sv-3-sv-muntliga-presentationer', unit: U('sv-3-sv-texter-mottagare', 'texter-for-olika-mottagare-ak-3',
    'Texter för olika mottagare', 'Texter för olika mottagare – lektionsplanering åk 3',
    'Svenska åk 3: lektionsplanering om brev och inbjudan, bokrecension, handstil, affischer och att skriva på nätet. 6 lektioner med lärarkommentar och arbetsblad.'),
    lessons: [
      R('3:write-a-letter-or-invitation', ['G3-779'], 'Skriva ett brev eller en inbjudan'),
      R('3:book-review', ['G3-780'], 'Tipsa om en bok: en bokrecension'),
      R('3:write-on-a-computer', ['G3-781'], 'Skriva och redigera på dator'),
      R('3:final-copy', ['G3-782'], 'Handstil: läsligt och jämnt'),
      R('3:make-a-poster', ['G3-783'], 'Göra en affisch med ord och bild'),
      R('3:write-for-a-reader', ['G3-784'], 'Tänk på mottagaren när du skriver på nätet'),
    ] },
];
// the plan's units in the design's order
const PLAN_ORDER = ['sv-3-sv-lasa-forsta-berattelser', 'sv-3-sv-ordklasser', 'sv-3-sv-berattande-text', 'sv-3-sv-sagor-myter-dikter',
  'sv-3-sv-stavning-ordbildning', 'sv-3-sv-faktatexter', 'sv-3-sv-skiljetecken-stavning', 'sv-3-sv-muntliga-presentationer', 'sv-3-sv-texter-mottagare'];
const NEW_PLAN = { after: 'plan-2-literacy', plan: { id: 'plan-3-literacy', slug: 'planering-svenska-ak-3', grade: GRADE, subject: 'literacy',
  title: 'Svenska åk 3: planering för {weeks} veckor', metaTitle: 'Planering svenska åk 3 – {weeks} veckor',
  metaDescription: '{units} arbetsområden i svenska för åk 3 i den ordning ni arbetar med dem, cirka {weeks} veckor, med veckorna och lektionerna för varje arbetsområde.', units: [] } };
const COUNT_RE = /(\b)\d+( lektioner\b)/;

const toLesson = (x) => {
  const [point] = x.key.split('#');
  const l = { point };
  if (x.key !== point) l.id = x.key;
  l.types = x.types;
  if (x.titles) l.titles = x.titles;
  if (x.prefer) l.prefer = x.prefer;
  l.tool = x.tool; l.activity = null;
  return l;
};
const allLessons = () => [...Object.entries(PLACE).flatMap(([u, list]) => list.map((x) => ({ loc: LOC, grade: GRADE, unit: u, ...x }))),
  ...NEW_UNITS.flatMap((n) => n.lessons.map((x) => ({ loc: LOC, grade: GRADE, unit: n.unit.id, newUnit: true, ...x })))];
if (process.argv.includes('--list')) { console.log(JSON.stringify(allLessons(), null, 1)); process.exit(0); }

const out = [];
const gpoints = JSON.parse(read('frontend/content/teaching-graph/points.json')).points;
const points = new Map(gpoints.map((p) => [p.id, p]));
const tools = JSON.parse(read('frontend/content/teaching-graph/tools.json')).tools;
const f = 'frontend/content/units/defs/' + LOC + '.json'; const raw = read(f); const defs = JSON.parse(raw);
const keyOf = (l) => l.id || l.point;
const all = new Set(defs.units.flatMap((u) => u.lessons.map(keyOf)));
const fresh = (l) => {
  if (all.has(keyOf(l))) throw new Error(keyOf(l) + ' is placed already: this script ran before'); all.add(keyOf(l));
  const p = points.get(l.point); if (!p) throw new Error(l.point + ' is no teaching point (add-points-f3sv3a/f3sv3b.literacy.js are committed: a point is missing)');
  for (const t of l.types) if (!p.types.includes(t)) throw new Error(keyOf(l) + ': ' + t + ' is no page of ' + l.point + ' (a lesson hands out only pages of its own point)');
  if (l.tool && !(tools[l.tool] && tools[l.tool].points.includes(l.point))) throw new Error(keyOf(l) + ': the tool ' + l.tool + ' does not model ' + l.point);
  return l;
};
for (const [uid, list] of Object.entries(PLACE)) {
  const u = defs.units.find((x) => x.id === uid); if (!u) throw new Error('no unit ' + uid);
  if (u.status !== 'live' || u.subject !== 'literacy' || u.grade !== GRADE) throw new Error(uid + ' is not a live literacy unit of åk ' + GRADE);
  for (const x of list) u.lessons.push(fresh(toLesson(x)));
  const t = u.metaDescription.replace(COUNT_RE, '$1' + u.lessons.length + '$2');
  if (t === u.metaDescription || !t.includes(' ' + u.lessons.length + ' ')) throw new Error(uid + ': the count of "' + u.metaDescription + '" did not change');
  if (t.length < 110 || t.length > 170) throw new Error(uid + ': a description of ' + t.length + ' characters: ' + t);
  u.metaDescription = t;
}
for (const n of NEW_UNITS) {
  if (defs.units.some((x) => x.id === n.unit.id || x.slug === n.unit.slug)) throw new Error(n.unit.id + ' (or its slug) exists: this script ran before');
  const u = { ...n.unit, lessons: n.lessons.map((x) => fresh(toLesson(x))) };
  if (u.lessons.length < 4) throw new Error(u.id + ': fewer than four lessons');
  const m = u.metaDescription;
  if (!m.includes(' ' + u.lessons.length + ' lektioner') || !/lektionsplanering/.test(m) || !/lärarkommentar/.test(m) || !/arbetsblad/.test(m) || m.length < 120 || m.length > 160 || !u.metaTitle.endsWith(' – lektionsplanering åk ' + GRADE) || u.metaTitle.length > 70) throw new Error(u.id + ': its description (' + m.length + ') or meta title (' + u.metaTitle.length + ')');
  if (/(^|[^\p{L}])(gratis|kostnadsfri\p{L}*)(?!\p{L})/iu.test(m + ' ' + u.metaTitle + ' ' + u.title)) throw new Error(u.id + ': a text says free');
  const anchor = n.before || n.after;
  const at = defs.units.findIndex((x) => x.id === anchor); if (at < 0) throw new Error('no unit ' + anchor);
  defs.units.splice(n.before ? at : at + 1, 0, u);
}
{
  let plan = defs.plans.find((p) => p.subject === 'literacy' && p.grade === GRADE);
  if (!plan) {
    if (defs.plans.some((p) => p.id === NEW_PLAN.plan.id || p.slug === NEW_PLAN.plan.slug)) throw new Error(NEW_PLAN.plan.id + ' exists');
    plan = { ...NEW_PLAN.plan, units: [] };
    const at = defs.plans.findIndex((p) => p.id === NEW_PLAN.after); if (at < 0) throw new Error('no plan ' + NEW_PLAN.after);
    defs.plans.splice(at + 1, 0, plan);
  }
  for (const id of plan.units) if (!PLAN_ORDER.includes(id)) throw new Error('plan unit ' + id + ' is not in PLAN_ORDER');
  const mine = defs.units.filter((u) => u.subject === 'literacy' && u.grade === GRADE).map((u) => u.id);
  for (const id of mine) if (!PLAN_ORDER.includes(id)) throw new Error('the unit ' + id + ' of åk ' + GRADE + ' is not in PLAN_ORDER');
  for (const id of PLAN_ORDER) if (!mine.includes(id)) throw new Error('PLAN_ORDER names ' + id + ', which is no literacy unit of åk ' + GRADE);
  plan.units = PLAN_ORDER.slice();
}
out.push([f, raw, defs]);
// the design rows
const marks = new Map(allLessons().map((x) => [x.design, x.key]));
if (marks.size !== allLessons().length) throw new Error('two lessons carry one design title');
const df = 'scripts/units/year/design.' + LOC + '.literacy.json'; const draw = read(df); const d = JSON.parse(draw);
let marked = 0;
for (const u of d[GRADE].units) for (const l of u.lessons) if (l.new && !l.placed && marks.has(l.title)) { l.placed = marks.get(l.title); marked++; }
if (marked !== marks.size) throw new Error('marked ' + marked + ' design rows of ' + marks.size + ' (a design title differs)');
const left = d[GRADE].units.flatMap((u) => u.lessons.filter((l) => l.new && !l.placed).map((l) => l.title));
out.push([df, draw, d]);
for (const [ff, r, obj] of out) writeJsonLike(ff, r, obj);
const plan = defs.plans.find((p) => p.subject === 'literacy' && p.grade === GRADE);
console.log(LOC + ': ' + defs.units.reduce((n, u) => n + u.lessons.length, 0) + ' lessons in ' + defs.units.length + ' units; svenska åk 3: ' + plan.units.length + ' units, ' + plan.units.reduce((n, id) => n + defs.units.find((x) => x.id === id).lessons.length, 0) + ' lessons; design rows of åk 3 not placed: ' + (left.length ? left.join(' · ') : 'none'));
