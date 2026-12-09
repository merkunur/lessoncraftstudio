#!/usr/bin/env node
/**
 * Daily Teaching System, Stage F-4 (2026-12-09): Swedish svenska in åk 2 to the whole year. The 42 new lessons of the
 * Swedish year design (scripts/units/year/design.sv.literacy.json, grade 2), every one with its page published in
 * Swedish: 22 on the pages of batch SV-2a (Level Set yfo, G2-703 … G2-724), 17 on the pages of batch SV-2b (Level Set
 * yfp, G2-725 … G2-741) and 3 on pages that were already published in Swedish (the "exact" matches of
 * match.sv.literacy.json: G1-311 for the ng sound, G2-343 and G2-342 of the animal fact files).
 *
 * Where a lesson goes (the Stage E rule, PLAN.md 2026-11-26, as for German Klasse 2: place-ready-stage-f2.de.literacy.js):
 * into the unit of its design. A design unit that is not live becomes a NEW unit (each has at least four lessons and
 * takes no lesson out of a live unit): "Långa och korta vokaler och dubbelteckning", "Lässtrategier med läsfixarna",
 * "Ljud som stavas på flera sätt: ng, sj, tj och j", "Samtala, berätta och presentera", "Berättande text: inledning,
 * händelse och avslutning", "Faktatexter och instruktioner". The three live units of the design keep every lesson where
 * it is and get theirs appended (a live unit's check names its lessons by number: no number moves); their descriptions
 * change only their count of lektioner (scripts/units/apply-pacing-to-defs.js puts in the counted weeks).
 * Every lesson has two real assets (units/gates.js P3): a page and the classroom tool that models its point, or a page
 * and the hands-on routine of its teacher note (routine: true; notes/sv-literacy-f2.js). A lesson hands out only pages
 * of its own point. The points come first and are not run again here: scripts/units/year/add-points-f3sv2a.literacy.js
 * (SV-2a) and add-points-f3sv2b.literacy.js (SV-2b).
 * Tools, read in their code before they were chosen (`mini tools/<key>.js`), each used only in its free tier; no tool is
 * given a new point (tools.json is not changed):
 *   - Läsbågar (reading-easel) models 2:reading-in-phrases already (F-4 de): one sentence on the board, the teacher taps
 *     the gaps between words into arcs, the class reads it twice (word by word, then in arcs).
 *   - Bildordvägg (picture-word-wall) models 2:articles-definite-indefinite already (F-4 de): in Swedish each card says
 *     its word with en or ett and a colour strip for the gender, which decides the ending of the definite form
 *     (en katt, katten; ett hus, huset).
 *   - Not used, with the reason: Diktamensbänken for the ng lesson (it models 1:digraphs, but its free tier holds only
 *     the first collection, without ng words) and for the dictation lessons (it models 1:spell-picture-words and
 *     1:digraphs, not the vowel-length points); Ljudrutor (it models K:segment-phonemes); Sorteringsringar (it sorts
 *     library pictures by attribute, not words by sound); Sagolinan (it models retelling with starters, not the
 *     points of the summary or the oral event); Namnpinnar (a classroom tool, no point). Those lessons have a routine.
 *
 *   node scripts/units/year/place-ready-stage-f2.sv.literacy.js            (refuses to run twice)
 *   node scripts/units/year/place-ready-stage-f2.sv.literacy.js --list     (the lessons as JSON, for the note writer)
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
const GRADE = '2';
// L(key, types, tool, opts): key = point or point#id; tool = a key of tools.json or null (then routine: true)
const L = (key, types, tool, o = {}) => ({ key, types, tool, ...o });
const R = (key, types, design, o = {}) => L(key, types, null, { routine: true, design, ...o });

// the live units: lessons appended at the END, in design order
const PLACE = {
  'sv-2-sv-lasa-skriva-texter': [
    R('2:sentence-types', ['G2-725'], 'Frågetecken och utropstecken'),
    R('2:capitals-special-names', ['G2-726'], 'Stor bokstav i namn'),
  ],
  'sv-2-sv-substantiv': [
    L('2:articles-definite-indefinite', ['G2-717'], 'picture-word-wall', { design: 'Obestämd och bestämd form: en katt och katten' }),
    R('2:compare-with-adjectives', ['G2-718'], 'Stor, större, störst: adjektiv som jämför'),
  ],
  'sv-2-sv-ordkunskap': [R('2:two-meanings-in-sentences', ['G2-724'], 'Ord med två betydelser')],
};
// new units: `before` or `after` a unit of the definitions (the design's order)
const NEW_UNITS = [
  { before: 'sv-2-sv-ordkunskap', unit: { id: 'sv-2-sv-langa-korta-vokaler', slug: 'langa-och-korta-vokaler-och-dubbelteckning-ak-2', status: 'live', grade: '2', subject: 'literacy',
    title: 'Långa och korta vokaler och dubbelteckning', metaTitle: 'Långa och korta vokaler och dubbelteckning – lektionsplanering åk 2',
    metaDescription: 'Svenska åk 2: lektionsplanering om lång och kort vokal, dubbelteckning, ck, m eller mm, ordpar och diktamen. 7 lektioner med lärarkommentar och arbetsblad.', weeks: 3 },
    lessons: [
      R('2:short-or-long-vowel', ['G2-703'], 'Lång eller kort vokal? Lyssna och markera'),
      R('2:spelling-rules#dubbelteckning', ['G2-704'], 'Dubbelteckning: kort vokal och dubbel konsonant'),
      R('2:spelling-rules#kort-vokal-fore-tva-olika-konsonanter', ['G2-705'], 'Kort vokal före två olika konsonanter'),
      R('2:vowel-length-word-pairs', ['G2-706'], 'Ordpar: glas och glass, tak och tack'),
      R('2:spelling-rules#ck-i-stallet-for-kk', ['G2-707'], 'Ck i stället för kk'),
      R('2:m-or-mm', ['G2-708'], 'Inget dubbel-m i slutet: hem, rum och kom'),
      R('2:dictation-vowel-length', ['G2-709'], 'Diktamen med långa och korta vokaler'),
    ] },
  { after: 'sv-2-sv-lasa-skriva-texter', unit: { id: 'sv-2-sv-lasfixarna', slug: 'lasstrategier-med-lasfixarna-ak-2', status: 'live', grade: '2', subject: 'literacy',
    title: 'Lässtrategier med läsfixarna', metaTitle: 'Lässtrategier med läsfixarna – lektionsplanering åk 2',
    metaDescription: 'Svenska åk 2: lektionsplanering om läsflyt, läsfixarna Spågumman, Detektiven, Konstnären, Reportern och Cowboyen. 7 lektioner med lärarkommentar och arbetsblad.', weeks: 3 },
    lessons: [
      L('2:reading-in-phrases', ['G2-710'], 'reading-easel', { design: 'Läsa med flyt: läsa om och läsa i bågar' }),
      R('2:predict-and-check', ['G2-711'], 'Spågumman: gissa vad som ska hända'),
      R('2:hard-words-detective', ['G2-712'], 'Detektiven: svåra ord och oklarheter'),
      R('2:pictures-in-the-head', ['G2-713'], 'Konstnären: bilder i huvudet'),
      R('2:questions-on-and-between-lines', ['G2-714'], 'Reportern: frågor på och mellan raderna'),
      R('2:tell-the-most-important', ['G2-715'], 'Cowboyen: berätta det viktigaste'),
      R('2:book-profile', ['G2-716'], 'Författare och illustratör: vem gjorde boken?'),
    ] },
  { after: 'sv-2-sv-substantiv', unit: { id: 'sv-2-sv-ng-sj-tj-j-ljud', slug: 'ng-sj-tj-och-j-ljudet-ak-2', status: 'live', grade: '2', subject: 'literacy',
    title: 'Ljud som stavas på flera sätt: ng, sj, tj och j', metaTitle: 'Ng-, sj-, tj- och j-ljudet – lektionsplanering åk 2',
    metaDescription: 'Svenska åk 2: lektionsplanering om ng-ljudet, hårda och mjuka vokaler och hur sj-, tj- och j-ljudet stavas. 6 lektioner med lärarkommentar och arbetsblad.', weeks: 3 },
    lessons: [
      // the base copy is the ng sheet; the other two copies of G1-311 are ll and tt
      R('1:digraphs', ['G1-311'], 'Ng-ljudet: ng, n före k och g före n', { prefer: ['veckans-bokstav-g1311'] }),
      R('2:hard-and-soft-vowels', ['G2-719'], 'Mjuka och hårda vokaler'),
      R('2:sj-sound', ['G2-720'], 'Sj-ljudet: sj, sk, skj och stj'),
      R('2:tj-sound', ['G2-721'], 'Tj-ljudet: tj, k och kj'),
      // sj against tj builds directly on tj (native review): the sorting lesson follows the tj lesson
      R('2:sj-or-tj', ['G2-723'], 'Sj eller tj? Sortera efter ljudet'),
      R('2:j-sound', ['G2-722'], 'J-ljudet: j, g, gj, hj, dj och lj'),
    ] },
  { after: 'sv-2-sv-ng-sj-tj-j-ljud', unit: { id: 'sv-2-sv-samtala-presentera', slug: 'samtala-beratta-och-presentera-ak-2', status: 'live', grade: '2', subject: 'literacy',
    title: 'Samtala, berätta och presentera', metaTitle: 'Samtala, berätta och presentera – lektionsplanering åk 2',
    metaDescription: 'Svenska åk 2: lektionsplanering om samtal i grupp, att berätta och presentera, talspråk och skriftspråk. 6 lektioner med lärarkommentar och arbetsblad.', weeks: 3 },
    lessons: [
      R('2:build-on-others-talk', ['G2-727'], 'Samtal i grupp: bygga vidare och fråga'),
      R('2:tell-an-event-orally', ['G2-728'], 'Berätta om en händelse så att andra förstår'),
      R('2:spoken-and-written-language', ['G2-729'], 'Så säger vi, så skriver vi'),
      R('2:present-with-cue-cards', ['G2-730'], 'Min första presentation: mitt favoritdjur'),
      R('2:listen-and-comment', ['G2-731'], 'Lyssna och ge en kommentar'),
      R('2:give-oral-instructions', ['G2-732'], 'Muntliga instruktioner: rita det jag säger'),
    ] },
  { after: 'sv-2-sv-samtala-presentera', unit: { id: 'sv-2-sv-berattande-text', slug: 'berattande-text-inledning-handelse-och-avslutning-ak-2', status: 'live', grade: '2', subject: 'literacy',
    title: 'Berättande text: inledning, händelse och avslutning', metaTitle: 'Berättande text – lektionsplanering åk 2',
    metaDescription: 'Svenska åk 2: lektionsplanering om berättelsens tre delar, personbeskrivning, berättelsekarta och respons. 5 lektioner med lärarkommentar och arbetsblad.', weeks: 3 },
    lessons: [
      R('2:story-beginning-ending', ['G2-733'], 'Berättelsens tre delar'),
      R('2:describe-a-character', ['G2-734'], 'Personbeskrivning: hur ser hen ut och hur är hen?'),
      R('2:plan-story-map', ['G2-735'], 'Planera berättelsen med en berättelsekarta'),
      R('2:write-story-three-parts', ['G2-736'], 'Skriva en berättelse med inledning, händelse och avslutning'),
      R('2:revise-edit-story', ['G2-737'], 'Läsa för en kompis och förbättra texten'),
    ] },
  { after: 'sv-2-sv-berattande-text', unit: { id: 'sv-2-sv-faktatexter-instruktioner', slug: 'faktatexter-och-instruktioner-ak-2', status: 'live', grade: '2', subject: 'literacy',
    title: 'Faktatexter och instruktioner', metaTitle: 'Faktatexter och instruktioner – lektionsplanering åk 2',
    metaDescription: 'Svenska åk 2: lektionsplanering om djurgåtor, att jämföra djur, faktaböcker, faktatexter och instruktioner. 6 lektioner med lärarkommentar och arbetsblad.', weeks: 3 },
    lessons: [
      R('2:mystery-animal', ['G2-343'], 'Vem är jag? Gåtor om djur'),
      R('2:compare-two-animals', ['G2-342'], 'Jämför två djur'),
      R('2:text-features', ['G2-738'], 'Hitta fakta i en faktabok'),
      R('2:draft-facts-closing', ['G2-739'], 'Faktatext i stycken'),
      R('2:steps-in-order', ['G2-740'], 'Läsa och följa en instruktion'),
      R('2:write-an-instruction', ['G2-741'], 'Skriva en instruktion: så gör du'),
    ] },
];
// the order of the plan's units after placing: the live units keep their live order (ordkunskap, läsa och skriva
// texter, substantiv), so the sub packs still review only what is taught by then (units gate P8); the new units sit
// where the design puts them around them
const PLAN_ORDER = ['sv-2-sv-langa-korta-vokaler', 'sv-2-sv-ordkunskap', 'sv-2-sv-lasa-skriva-texter', 'sv-2-sv-lasfixarna',
  'sv-2-sv-substantiv', 'sv-2-sv-ng-sj-tj-j-ljud', 'sv-2-sv-samtala-presentera', 'sv-2-sv-berattande-text', 'sv-2-sv-faktatexter-instruktioner'];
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
  const p = points.get(l.point); if (!p) throw new Error(l.point + ' is no teaching point (add-points-f3sv2a/f3sv2b.literacy.js are committed: a point is missing)');
  for (const t of l.types) if (!p.types.includes(t)) throw new Error(keyOf(l) + ': ' + t + ' is no page of ' + l.point + ' (a lesson hands out only pages of its own point)');
  if (l.tool && !(tools[l.tool] && tools[l.tool].points.includes(l.point))) throw new Error(keyOf(l) + ': the tool ' + l.tool + ' does not model ' + l.point);
  return l;
};
for (const [uid, list] of Object.entries(PLACE)) {
  const u = defs.units.find((x) => x.id === uid); if (!u) throw new Error('no unit ' + uid);
  if (u.status !== 'live' || u.subject !== 'literacy' || u.grade !== GRADE) throw new Error(uid + ' is not a live literacy unit of åk 2');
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
  if (!m.includes(' ' + u.lessons.length + ' lektioner') || !/lektionsplanering/.test(m) || !/lärarkommentar/.test(m) || !/arbetsblad/.test(m) || m.length < 120 || m.length > 160 || !u.metaTitle.endsWith(' – lektionsplanering åk 2') || u.metaTitle.length > 70) throw new Error(u.id + ': its description (' + m.length + ') or meta title (' + u.metaTitle.length + ')');
  if (/\b(gratis|kostnadsfri\w*)\b/i.test(m + ' ' + u.metaTitle + ' ' + u.title)) throw new Error(u.id + ': a text says free');
  const anchor = n.before || n.after;
  const at = defs.units.findIndex((x) => x.id === anchor); if (at < 0) throw new Error('no unit ' + anchor);
  defs.units.splice(n.before ? at : at + 1, 0, u);
}
const plan = defs.plans.find((p) => p.subject === 'literacy' && p.grade === GRADE); if (!plan) throw new Error('no literacy plan of åk 2');
for (const id of plan.units) if (!PLAN_ORDER.includes(id)) throw new Error('plan unit ' + id + ' is not in PLAN_ORDER');
const mine = defs.units.filter((u) => u.subject === 'literacy' && u.grade === GRADE).map((u) => u.id);
for (const id of mine) if (!PLAN_ORDER.includes(id)) throw new Error('the unit ' + id + ' of åk 2 is not in PLAN_ORDER');
for (const id of PLAN_ORDER) if (!mine.includes(id)) throw new Error('PLAN_ORDER names ' + id + ', which is no literacy unit of åk 2');
plan.units = PLAN_ORDER.slice();
out.push([f, raw, defs]);
// the design rows
const marks = new Map(allLessons().map((x) => [x.design, x.key]));
const df = 'scripts/units/year/design.' + LOC + '.literacy.json'; const draw = read(df); const d = JSON.parse(draw);
let marked = 0;
for (const u of d[GRADE].units) for (const l of u.lessons) if (l.new && !l.placed && marks.has(l.title)) { l.placed = marks.get(l.title); marked++; }
if (marked !== marks.size) throw new Error('marked ' + marked + ' design rows of ' + marks.size + ' (a design title differs)');
const left = d[GRADE].units.flatMap((u) => u.lessons.filter((l) => l.new && !l.placed).map((l) => l.title));
out.push([df, draw, d]);
for (const [ff, r, obj] of out) writeJsonLike(ff, r, obj);
console.log(LOC + ': ' + defs.units.reduce((n, u) => n + u.lessons.length, 0) + ' lessons in ' + defs.units.length + ' units; svenska åk 2: ' + plan.units.length + ' units, ' + plan.units.reduce((n, id) => n + defs.units.find((x) => x.id === id).lessons.length, 0) + ' lessons; design rows of åk 2 not placed: ' + (left.length ? left.join(' · ') : 'none'));
