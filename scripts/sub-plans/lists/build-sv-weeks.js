#!/usr/bin/env node
/**
 * A Swedish vikarielektion for EVERY school week (Daily Teaching System, Part 5.4 in the lesson form; 2026-12-09):
 * one lesson of 45 minutes for every week 1..N of each Swedish year plan (frontend/content/units/units.sv.json,
 * Lgr22): matematik for förskoleklass and åk 1-3, svenska for förskoleklass and åk 1-3 (svenska åk 3 added 2026-12-13
 * at the end of ORDER), NO and SO for the same four school years (2026-12-21, last in ORDER). A new plan: add its pool
 * (lists/sv-weeks-pools.js) and its line at the END of ORDER below and run this file: every lesson that exists keeps its
 * blocks and its pages. A plan that grows by weeks (the NO and SO years of YEAR-ADAPT.sv.*.md): its group names the last
 * week it holds, and the new weeks are a group of their own at the end, e.g. ['weeks', 'K', 'science', 33, 31].
 *
 * A week lesson is review only (scripts/sub-plans/position.js, refusedWeek): a point of an earlier school year, a
 * point no Swedish plan teaches, or a point whose lesson the plan teaches by the end of that week. Gate P8 checks it.
 * It is safe for a vikarie who does not know the class: pages a class does alone after one example, with pencils and
 * crayons; nothing to cut, glue or build, no experiment (EXCLUDED below).
 *
 * Förskoleklass (2026-12-22): 10 minutes of play in the ring, page one, a movement break, page two, 5 minutes together; the
 * opening and the closing page are extra ones (ringForm below, lists/sv-rings.js).
 *
 * A lesson of åk 1-3 has four phases, 10 + 15 + 10 + 10 minutes: uppstart (an opening page), genomgång and eget arbete on the
 * main page, a second page, avslutning (a closing page). How each lesson is chosen from the POOLS
 * (lists/sv-weeks-pools.js), week by week, as the German lessons (lists/build-de-weeks.js):
 *   - no teaching point that the lesson of the same subject in the week before has (gate P8), none twice in a lesson;
 *   - the main page leans on what the plan of the subject taught in the last four weeks; the other phases take the
 *     point that has waited longest (spaced review);
 *   - a page is handed out once per school year (all subjects together, in the order of the file); a type whose pages
 *     are all handed out is not taken again and is reported;
 *   - no worksheet family twice in a lesson; a closing type at most 3 times in a school year; in åk 3 a type of a
 *     lower school year at most twice in one kind of phase (gate P8);
 *   - in a svenska lesson the second page is of another kind than the main page (reading, phonics, writing).
 *
 * NO and SO (2026-12-22, after the native review): every page is review in the week it stands, computed from the plans
 * (scripts/sub-plans/sv-taught.js: point AND page, and no page from förskoleklass in åk 3); the main page is always a NO or
 * SO page; the lesson ends together (lists/sv-closings.js), and the fourth page is a spare for children who finish early:
 * one page, no harder or easier one. New NO and SO lessons are written as pilot; `--live=science,social` opens them.
 *
 * The file defs/sv.json is written in the order of ORDER: the lessons of the three times of year
 * (lists/build-sv-defs.js) first, then the week lessons subject by subject. The assembler hands each school year's
 * pages out in the order of the file, and this file simulates that order, so a group added at the end of ORDER never
 * changes the pages of a group before it. A re-run keeps the type each slot had (--fresh: choose every slot anew; --fresh=K:math only this group).
 *
 *   node scripts/sub-plans/lists/build-sv-weeks.js          writes defs/sv.json, prints the report
 *   node scripts/sub-plans/lists/build-sv-weeks.js --plan   writes nothing; out/sub-plans/weeks-plan-sv.json lists
 *                                                           every block (the 21 lessons too) with the pages the
 *                                                           assembler will give it
 *   … --units=<file>   judge NO and SO by another units file (a year that is being placed); … --live=science,social
 */
'use strict';
const fs = require('fs');
const path = require('path');
const REPO = path.join(__dirname, '..', '..', '..');
const { pagesOf } = require('../../units/catalog.js');
const { planWeeks, refused, holidayPage, SKIP_PAGE } = require('../position.js');
const OUT = path.join(REPO, 'frontend', 'content', 'sub-plans', 'defs', 'sv.json');
const PLAN_ONLY = process.argv.includes('--plan');
const UNITS_ARG = (process.argv.find((a) => a.startsWith('--units=')) || '').slice(8);
const LIVE = new Set((process.argv.find((a) => a.startsWith('--live=')) || '--live=').slice(7).split(','));
const TAUGHT = require('../sv-taught.js');
const CLOSINGS = require('./sv-closings.js');
const { rings: RINGS, pauses: PAUSES } = require('./sv-rings.js');
const readJson = (f) => JSON.parse(fs.readFileSync(f, 'utf8'));

const SUBJECTS = { math: { id: 'ma', word: 'matematik', slug: 'matematik' }, literacy: { id: 'sv', word: 'svenska', slug: 'svenska' }, science: { id: 'no', word: 'NO', slug: 'no' }, social: { id: 'so', word: 'SO', slug: 'so' } };
const GRADES = { K: { id: 'f', word: 'förskoleklass', slug: 'forskoleklass' }, 1: { id: '1', word: 'åk 1', slug: 'ak-1' }, 2: { id: '2', word: 'åk 2', slug: 'ak-2' }, 3: { id: '3', word: 'åk 3', slug: 'ak-3' } };
// [kinds the phase may take, main phase?, minutes]
const SLOTS = {
  math: [['morning', false, 10], ['math', true, 15], ['numbers|problems|logic', false, 10], ['closing', false, 10]],
  literacy: [['morning', false, 10], ['reading|phonics|writing', true, 15], ['writing|phonics|reading|logic', false, 10], ['closing', false, 10]],
  // NO and SO (2026-12-21): the second page is another kind of work than the main page (klura, läsa, skriva or rita)
  // and the last five minutes are the class together, with a spare page for those who were done early (2026-12-22)
  science: [['morning', false, 10], ['science', true, 15], ['logic|reading|writing|drawing', false, 15], ['closing', false, 5]],
  social: [['morning', false, 10], ['social', true, 15], ['logic|reading|writing|drawing', false, 15], ['closing', false, 5]],
  // logic (klura) as the second page: förskoleklass in the first weeks, when the plans have taught little to review
};
const POOLS = require('./sv-weeks-pools.js');
// The order of the file: [what, school year, subject]. 'fixed' = the three lessons of build-sv-defs.js, 'weeks' = the
// week lessons of the plan. A NEW group goes at the END (svenska åk 3: ['fixed', '3', 'literacy'], ['weeks', '3',
// 'literacy']), so the lessons before it keep their pages. A group whose plan does not exist is skipped. Förskoleklass
// svenska comes before förskoleklass matematik: its first weeks have few points to review and need the puzzle pages first.
const ORDER = [
  ['fixed', 'K', 'math'], ['fixed', 'K', 'literacy'], ['fixed', '1', 'math'], ['fixed', '1', 'literacy'], ['fixed', '2', 'math'], ['fixed', '2', 'literacy'], ['fixed', '3', 'math'],
  ['weeks', 'K', 'literacy'], ['weeks', 'K', 'math'], ['weeks', '1', 'math'], ['weeks', '1', 'literacy', 29], ['weeks', '2', 'math'], ['weeks', '2', 'literacy', 29], ['weeks', '3', 'math'],
  // svenska åk 3 (plan-3-literacy, 2026-12-13): at the end, so every lesson before it keeps its pages
  ['fixed', '3', 'literacy'], ['weeks', '3', 'literacy', 29],
  // NO and SO (2026-12-21): last, for the same reason
  // [.., last week, first week (1 when left out)]: weeks a plan gains later are a group of their own at the end of this list
  ['weeks', 'K', 'science', 30], ['weeks', 'K', 'social', 30], ['weeks', '1', 'science', 32], ['weeks', '1', 'social', 32],
  ['weeks', '2', 'science', 34], ['weeks', '2', 'social', 33], ['weeks', '3', 'science', 32], ['weeks', '3', 'social', 30],
  // the longer NO year of förskoleklass (2026-12-22)
  ['weeks', 'K', 'science', 34, 31],
  // SO in åk 1 runs 33 weeks since the whole year is placed (2026-12-22)
  ['weeks', '1', 'social', 33, 33],
  // svenska in åk 1 to 3 runs 32, 33 and 32 weeks since the whole year is placed (sv-units-last, 2026-12-22)
  ['weeks', '1', 'literacy', 32, 30], ['weeks', '2', 'literacy', 33, 30], ['weeks', '3', 'literacy', 32, 30],
];

// types looked at and left out (the reason, read from the page)
const EXCLUDED = {
  'K-240': 'cut and paste', 'K-264': 'cut and paste', 'K-381': 'cut and paste', 'K-350': 'cards to cut out', 'K-324': 'cards to cut out', 'K-347': 'cards to cut out', 'K-349': 'cards to cut out',
  'K-353': 'tangram pieces to cut out', 'G1-354': 'a tangram set for every child', 'G1-324': 'cards to cut out', 'G1-747': 'a bookmark to cut out', 'G2-732': 'cards to cut apart', 'G2-733': 'cut and paste',
  'G1-111': 'dice', 'G1-150': 'clock partners', 'G1-369': 'sharing with friends', 'G1-481': 'asks eight children of the class', 'G2-508': 'a bag of counters to draw from', 'G2-507': 'drawing from a bag',
  'G1-574': 'paper clips', 'K-642': 'the teacher reads the stories aloud', 'K-643': 'the teacher reads the stories aloud', 'G3-632': 'a survey of the class', 'G2-637': 'measuring things in the room with a ruler',
  'G2-515': 'a ruler', 'G3-652': 'a ruler', 'G3-650': 'measuring with the body in the room', 'G1-428': 'a gingerbread man: Christmas pictures', 'K-429': 'Christmas Eve', 'K-727': 'its last task draws the cups the class used to fill a jar together (a class experiment)', 'G1-744': 'cut out the sentence strips and glue them', 'K-343': 'each child draws its own family',
  'G1-736': 'songs and rhymes the class teacher leads', 'G1-732': 'a talk the class teacher leads', 'G2-727': 'a group talk the class teacher leads', 'G2-731': 'listening to classmates present',
  'G2-730': 'a presentation prepared over several lessons', 'G2-728': 'telling the class', 'G1-743': 'a keyboard', 'G1-723': 'a dictation the class teacher gives', 'G2-709': 'a dictation the class teacher gives',
  'K-388': 'the title carries a placeholder', 'K-391': 'the title carries a placeholder',
  // svenska åk 3 (SV-3a/SV-3b, read 2026-12-13)
  'G3-741': 'a log kept over the chapters of the child\'s own chapter book', 'G3-748': 'a whole story planned and written over two pages: longer than one phase',
  'G3-749': 'its hardest page works on the child\'s own earlier story', 'G3-752': 'its easiest page cuts out sentences and glues them in the diagram',
  'G3-753': 'a whole fairy tale planned and written over two pages: longer than one phase', 'G3-766': 'a fact text written from facts the class has gathered (the hardest page asks for the source)',
  'G3-770': 'sentences the class teacher reads aloud (a dictation)', 'G3-773': 'a class talk the class teacher leads', 'G3-774': 'listening to a text the class teacher reads aloud',
  'G3-776': 'a presentation prepared over several lessons (the hardest page uses a computer)', 'G3-777': 'listening to classmates present', 'G3-778': 'cards to cut out',
  // NO and SO (read 2026-12-21): a vikarie does no experiment and takes no class outdoors, and a page that writes down what
  // the class did or gathered asks for the lesson it belongs to
  'K-747': 'an experiment with snow', 'K-749': 'building with blocks', 'K-364': 'a weather diary over a week', 'G1-388': 'cut and paste', 'G1-389': 'cut and paste',
  'G1-399': 'things tested in water', 'G1-405': 'a diary over a week', 'G1-626': 'sound stations', 'G1-630': 'materials tested with a lamp', 'G1-765': 'ticks off spring flowers outdoors', 'G1-770': 'sense stations',
  'G1-773': 'the minutes of a class meeting', 'G1-774': 'an interview at home', 'G1-756': 'the ages of the child\'s own life, asked at home', 'G1-775': 'Advent, Lucia and Christmas', 'G1-776': 'the Christmas story', 'G1-778': 'a walk outdoors',
  'G1-387': 'the child\'s own family tree', 'G3-610': 'steps to cut out and glue', 'G2-752': 'a visit to the church', 'G3-728': 'good and bad secrets: a talk with a grown-up the children know',
  'G2-382': 'an experiment with clay in water', 'G2-595': 'an experiment with ice', 'G2-600': 'seeds tested on fabric, scissors', 'G2-601': 'a pollination game outdoors', 'G2-691': 'an experiment with water', 'G2-695': 'picking up litter outdoors',
  'G2-700': 'building a tower', 'G2-701': 'building a vehicle', 'G2-742': 'a species hunt outdoors', 'G2-743': 'catching small animals outdoors', 'G2-744': 'a measuring diary over a week', 'G2-745': 'an experiment with water',
  'G3-216': 'pulse after jumping', 'G3-725': 'its easiest page sends the children round the school', 'G3-218': 'falling balls, dropped by the teacher', 'G3-219': 'a test with a ramp', 'G3-226': 'a field study by the water', 'G3-227': 'weighing food waste', 'G3-228': 'a plan the class makes together',
  // förskoleklass NO and SO, second part (read 2026-12-22)
  'K-702': 'a diary of seeds the class has sown', 'K-897': 'things tested with a magnet', 'K-974': 'boats tested in water', 'K-099': 'things tested on surfaces', 'K-101': 'movements outdoors',
  'K-098': 'a diary of the moon over four nights', 'K-968': 'a ring for every time the teeth are brushed at home', 'K-983': 'the child\'s own address', 'K-978': 'what the family does at home', 'K-965': 'what the family celebrates at home',
  'K-779': 'how the family eats at home', 'K-706': 'the child\'s own evening', 'K-707': 'the grown-ups the child trusts: a talk with a grown-up the children know', 'K-710': 'the body and its limits: a talk with a grown-up the children know',
  'K-690': 'how the child itself is dressed', 'K-104': 'the Sami national day, on its own day',
  'G3-400': 'the report of an experiment', 'G3-583': 'a test with blocks and surfaces', 'G3-585': 'things tested with a magnet',
  'G3-781': 'a computer for every child', 'G3-782': 'its hardest page copies the child\'s own earlier text', 'G3-783': 'its hardest page makes the poster on a computer',
};

function parsePool(grade, subject) {
  const out = [];
  for (const [kind, text] of Object.entries(POOLS[grade][subject])) {
    for (const raw of text.split(';').map((x) => x.trim()).filter(Boolean)) {
      const [point, type, ...rest] = raw.split(/\s+/);
      const e = { kind, point, type, order: out.length };
      for (const r of rest) { if (r === 'once') e.once = true; else if (/^to\d+$/.test(r)) e.to = Number(r.slice(2)); else if (/^from\d+$/.test(r)) e.from = Number(r.slice(4)); else if (/^at\d+(,\d+)*$/.test(r)) e.at = new Set(r.slice(2).split(',').map(Number)); else throw new Error(grade + ' ' + subject + ' ' + raw + ': unknown "' + r + '"'); }
      out.push(e);
    }
  }
  return out;
}

const C = path.join(REPO, 'frontend', 'content');
const points = new Map(readJson(path.join(C, 'teaching-graph', 'points.json')).points.map((p) => [p.id, p]));
const strings = readJson(path.join(REPO, 'scripts', 'worksheet-gen', 'i18n', 'strings.sv.json'));
const unitsLive = readJson(path.join(C, 'units', 'units.sv.json'));
const unitsFile = UNITS_ARG ? readJson(UNITS_ARG) : unitsLive;                 // --units judges the NO and SO lessons only
const T = TAUGHT.taught(unitsFile), noReview = TAUGHT.judge(T);
const weeksLive = planWeeks(unitsLive), weeksGiven = UNITS_ARG ? planWeeks(unitsFile) : weeksLive;
const pages = pagesOf('sv');
const PAGE_TITLES = readJson(path.join(__dirname, '..', 'page-titles.json')).titles;
const FAMILY = readJson(path.join(__dirname, '..', 'type-families.json')).types;
const keysOf = (f) => [f.family, f.topic].filter(Boolean);
const familyClash = (type, today) => { const a = FAMILY[type]; if (!a) return 'no family known for ' + type; for (const t of today) { const b = FAMILY[t]; if (!b || !keysOf(a).some((k) => keysOf(b).includes(k))) continue; if (a.family === 'reading-comprehension' && b.family === a.family && [a.kind, b.kind].sort().join() === 'info,story') continue; return true; } return false; };
const CAP_CLOSING = 3, CAP_LOWER_G3 = 2, CAP_SPARE = 5;             // a spare page is another picture each time and for a few children only
const KEEP = !process.argv.includes('--fresh');
const FRESH = new Set((process.argv.find((x) => x.startsWith('--fresh=')) || '--fresh=').slice(8).split(','));   // --fresh=K:math,K:literacy: these groups are chosen anew (their year has changed)
const file = readJson(OUT);
const before = new Map(file.packs.filter((p) => p.position === 'week').map((p) => [p.id, p]));
const problems = [];
const closingUses = new Map();
const planOf = (grade, subject) => (['science', 'social'].includes(subject) ? unitsFile : unitsLive).plans.find((p) => p.id === 'plan-' + grade.toLowerCase() + '-' + subject);

/** the assembler's way of handing out pages (scripts/sub-plans/assemble.js): core (or hard), then hard, then easy */
// and the pages one school year's lessons of one subject do not hand out (skip-pages-lessons.json, as assemble.js)
const SKIP_IN = (() => { const f = path.join(__dirname, '..', 'skip-pages-lessons.json'); const out = {}; if (!fs.existsSync(f)) return out; for (const [scope, list] of Object.entries(readJson(f).sv || {})) out[scope] = new Set(list.map((x) => x.slug)); return out; })();
let SCOPE = '';
const free = (used) => (y) => !used.has(y.slug) && !holidayPage('sv', y.slug) && !SKIP_PAGE.has(y.slug) && !(SKIP_IN[SCOPE] && SKIP_IN[SCOPE].has(y.slug));
// (2026-12-22) a lesson hands out a copy no lesson of the units hands out, as assemble.js does (fresh-copies.json). A page of ONE letter
// or numeral is no copy of another one: it stays the one the class has met, and the block is pinned to it (`pin`).
const LESSON_COPIES = readJson(path.join(__dirname, '..', 'fresh-copies.json')).locales.includes('sv') ? require('../assemble.js').lessonPages(readJson(path.join(REPO, 'frontend', 'content', 'units', 'units.sv.json')).units) : null;
const ONE_SIGN = new Set(['K-237', 'K-238']);
const NOT_EXIT = (list, ok, x) => require('../assemble.js').notExit('sv', unitsLive.units, SCOPE.split(' ')[0], list, ok, x);   // never the exit sheet of a lesson of the class (fresh-copies.json `exit`)
function takePages(used, type, level, spare, pin) {
  const pg = pages.get(type), re = pin ? new RegExp(pin) : null, ok = (y) => (!re || re.test(y.slug)) && free(used)(y);
  const pick = (r) => { let x = (LESSON_COPIES && !ONE_SIGN.has(type) && pg[r].find((y) => ok(y) && !LESSON_COPIES.has(y.slug))) || pg[r].find(ok); x = NOT_EXIT(pg[r], ok, x); if (x) used.add(x.slug); return x ? x.slug : null; };
  const up = level === 'hard';
  const core = pick(up ? 'hard' : 'core');
  if (!core) return null;
  if (spare) return { core, hard: null, easy: null };
  return { core, hard: up ? null : pick('hard'), easy: pick(up ? 'core' : 'easy') };
}
const pinOf = (type, pg) => (LESSON_COPIES && ONE_SIGN.has(type) ? { pin: '^(' + [pg.core, pg.hard, pg.easy].filter(Boolean).join('|') + ')$' } : {});
const hasPage = (used, type) => { const pg = pages.get(type), ok = free(used); return !!pg && !!NOT_EXIT(pg.core, ok, (LESSON_COPIES && !ONE_SIGN.has(type) && pg.core.find((y) => ok(y) && !LESSON_COPIES.has(y.slug))) || pg.core.find(ok)); };

const out = [], plan = [], report = {};
/**
 * The form of every förskoleklass lesson (2026-12-22, after the native review: four sheets in 45 minutes is no lesson for
 * six-year-olds): 10 minutes of play in the ring (lists/sv-rings.js), 15 minutes page one, a printed movement break, 15
 * minutes page two, 5 minutes together (lists/sv-closings.js). The opening page and the closing page are extra ones.
 */
// an extra page is done alone while the adult is with the others: none that is listened to or read out word by word
const SCRIPTS = readJson(path.join(C, 'sub-plans', 'scripts', 'sv.json')).points;
const READ_OUT = new Set(['K-064', 'K-319', 'K-332', 'K-334', 'K-356', 'K-361', 'K-368', 'K-370', 'K-372', 'K-375']);
const needsReader = (e) => { const b = SCRIPTS[e.point] || {}, s = Object.assign({}, b, (b.byType || {})[e.type]); return READ_OUT.has(e.type) || /lyssna|lärare/i.test((strings[e.type] || {}).instruction || '') || /det du läser högt|allt du läser högt|du ska läsa|du ska säga/.test(s.first || ''); };
const ringUses = new Map();
let pauseAt = 0;
function ringForm(d, subject, w) {
  const [a, b, c, z] = d.blocks, list = RINGS[subject];
  const at = (i) => ringUses.get(subject + i) || 0;
  // the play that has waited longest, among those the class can do by this week; a new one first
  const pick = list.map((x, i) => i).filter((i) => list[i][0] <= w).sort((p, q) => at(p) - at(q) || list[q][0] - list[p][0])[0];
  ringUses.set(subject + pick, ++pauseAt);
  Object.assign(a, { minutes: 10, spare: true, together: list[pick][1] });
  Object.assign(b, { minutes: 15, pause: PAUSES[pauseAt % PAUSES.length] });
  c.minutes = 15;
  if (d.position) {                                                   // a lesson of a time of year: its closing by its main point
    const n = closingUses.get('K' + b.point) || 0, texts = CLOSINGS.main[b.point];
    closingUses.set('K' + b.point, n + 1);
    if (!texts || n >= texts.length) problems.push(d.id + ': lists/sv-closings.js has ' + (texts || []).length + ' closing(s) for ' + b.point + ', this is lesson ' + (n + 1) + ' of the year on it');
    else z.together = texts[n] + ' ' + CLOSINGS.end.young[pauseAt % CLOSINGS.end.young.length];
    d.metaDescription = d.metaDescription.replace(/:? ?(fyra|4) arbetsblad[^.]*\./, ': lek i ringen, två arbetsblad som repeterar, två extra blad och en gemensam avslutning.');
  }
  Object.assign(z, { minutes: 5, spare: true });
  // an extra page with words to listen to: the adult gathers the children who are ready and does it with them
  for (const x of [a, z]) if (needsReader(x)) x.group = true;
}
// NO and SO lessons spread the worksheet types (many have several pages) and lean on the types of their own school year
const SPREAD = new Set(['science', 'social']);
const levelOf = (type) => (type.startsWith('K-') ? 'K' : type[1]);
// the drawing pages and picture searches carry the name of their picture in the title: the page's own title is printed
// (page-titles.json, written from the pages); checked again on the finished lessons below
const TITLED_PER_PAGE = new Set(['K-393', 'K-394', 'K-395', 'K-396', 'K-397', 'K-401', 'K-402', 'K-403', 'K-404', 'G1-417', 'G1-418', 'G1-419', 'G2-390', 'G2-391']);
const TYPES_TAKEN = new Set(), POINTS_TAKEN = new Set(), REUSE = Number((process.argv.find((a) => a.startsWith('--reuse=')) || '=40').split('=')[1]);
const YEAR = new Map();
const yearOf = (grade) => { if (!YEAR.has(grade)) YEAR.set(grade, { used: new Set(), kindTypeUses: new Map() }); return YEAR.get(grade); };
const LAST_POINTS = new Map();
for (const [what, grade, subject, toWeek, fromWeek = 1] of ORDER) {
  if (!planOf(grade, subject)) { console.log('note  ' + what + ' ' + grade + ' ' + subject + ': no plan in units.sv.json yet, skipped'); continue; }
  const { used, kindTypeUses } = yearOf(grade);
  const typeUses = (type) => { let n = 0; for (const [k, v] of kindTypeUses) if (k.endsWith(' ' + type)) n += v; return n; };
  SCOPE = grade + ' ' + subject;
  const S = SUBJECTS[subject], G = GRADES[grade], weeksOf = SPREAD.has(subject) ? weeksGiven : weeksLive;
  if (what === 'fixed') {
    for (const d of file.packs.filter((x) => x.position !== 'week' && String(x.grade) === grade && x.subject === subject)) {
      if (grade === 'K') ringForm(d, subject, { early: 1, middle: Math.round(planOf(grade, subject).weeks / 2), late: planOf(grade, subject).weeks }[d.position] || 1);
      for (const b of d.blocks) {
        const pg = takePages(used, b.type, b.level, b.spare, b.pin);
        if (!pg) { problems.push(d.id + ' ' + b.key + ': no page of ' + b.type + ' is left'); continue; }
        Object.assign(b, pinOf(b.type, pg)); if (b.title && PAGE_TITLES[pg.core]) b.title = PAGE_TITLES[pg.core];
        kindTypeUses.set(b.key + ' ' + b.type, (kindTypeUses.get(b.key + ' ' + b.type) || 0) + 1);
        TYPES_TAKEN.add(b.type); POINTS_TAKEN.add(b.point);
        plan.push({ grade, subject, id: d.id, position: d.position, key: b.key, minutes: b.minutes, point: b.point, type: b.type, ...pg });
      }
      out.push(d);
    }
    continue;
  }
  const N = Math.min(planOf(grade, subject).weeks, toWeek || 99);
  if (!POOLS[grade] || !POOLS[grade][subject]) { problems.push(grade + ' ' + subject + ': the plan exists and has no pool in lists/sv-weeks-pools.js'); continue; }
  const pool = parsePool(grade, subject);
  const had = problems.length;
  const R = (report[grade + ' ' + subject] = { days: 0, points: new Set(), types: new Set(), ranOut: new Set(), fresh: 0 });
  for (const e of pool) {
    const p = points.get(e.point);
    if (!p) { problems.push(grade + ' ' + subject + ' pool: no teaching point ' + e.point); continue; }
    if (!p.types.includes(e.type)) problems.push(grade + ' ' + subject + ' pool: ' + e.type + ' is no type of ' + e.point);
    if (EXCLUDED[e.type]) problems.push(grade + ' ' + subject + ' pool: ' + e.type + ' is on the list of types left out (' + EXCLUDED[e.type] + ')');
    if (!pages.get(e.type) || !strings[e.type]) problems.push(grade + ' ' + subject + ' pool: ' + e.type + ' has no published page or no strings');
    else if (!TITLED_PER_PAGE.has(e.type) && /\{[A-Za-z_]+\}/.test(strings[e.type].printTitle || strings[e.type].title)) problems.push(grade + ' ' + subject + ' pool: the title of ' + e.type + ' carries a placeholder');
    if (!FAMILY[e.type]) problems.push(grade + ' ' + subject + ' pool: no family known for ' + e.type + ' (scripts/sub-plans/type-families.js)');
  }
  if (problems.length > had) continue;
  const firstWeek = new Map();
  for (const e of pool) if (!firstWeek.has(e.point)) { let f = null; for (let w = 1; w <= N; w++) if (!refused(points.get(e.point), grade, 'week', weeksOf, w) && !(SPREAD.has(subject) && noReview(grade, w, e.point, e.type))) { f = w; break; } firstWeek.set(e.point, f); }
  const lastUse = new Map(), entryUses = new Map();
  let prev = LAST_POINTS.get(grade + ' ' + subject) || new Set();
  for (let w = fromWeek; w <= N; w++) {
    const today = new Set(), todayTypes = [], todayKinds = new Set(), blocks = [];
    const id = S.id + G.id + '-vecka-' + w;
    // a re-run keeps the type each slot had in the lessons already reviewed wherever that type is still allowed
    const was = (before.get(id) || { blocks: [] }).blocks;
    for (const [kinds, main, minutes] of SLOTS[subject]) {
      const keep = KEEP && !FRESH.has(grade + ':' + subject) ? (was[blocks.length] || {}).type : null;
      const kRing = grade === 'K' && blocks.length === 0;
      const allowedKinds = (kRing ? 'morning|closing' : kinds).split('|');
      let best = null;
      for (const e of pool) {
        if (!allowedKinds.includes(e.kind) || todayKinds.has(e.kind)) continue;
        const f = firstWeek.get(e.point);
        if (f == null || w < f || (e.from && w < e.from) || (e.to && w > e.to)) continue;
        if (today.has(e.point) || prev.has(e.point)) continue;
        if (SPREAD.has(subject)) {                                 // review in this week, and a page for this age
          if (noReview(grade, w, e.point, e.type)) continue;
          if (main && !T.byPoint.has(e.point) && !TAUGHT.NEEDS[e.type]) continue;
          if (grade === '3' && (e.type.startsWith('K-') || (e.type.startsWith('G1-') && todayTypes.some((t) => t.startsWith('G1-'))))) continue;
        }
        if (e.once && entryUses.get(e)) continue;
        const ktu = kindTypeUses.get(e.kind + ' ' + e.type) || 0;
        if (e.kind === 'closing' && ktu >= (SPREAD.has(subject) ? CAP_SPARE : CAP_CLOSING)) continue;
        if (grade === '3' && !e.type.startsWith('G3-') && !(SPREAD.has(subject) && e.kind === 'closing') && ktu >= (SPREAD.has(subject) ? 3 : CAP_LOWER_G3)) continue;
        const clash = familyClash(e.type, todayTypes);
        if (typeof clash === 'string') { problems.push(grade + ' pool: ' + clash); continue; }
        if (clash) continue;
        if (!hasPage(used, e.type)) { R.ranOut.add(e.type); continue; }
        const gap = lastUse.has(e.point) ? w - lastUse.get(e.point) : 99;
        const taughtIn = (weeksOf.get(e.point) || {}).grade || points.get(e.point).grade;
        const f0 = SPREAD.has(subject) ? Math.max(f, e.from || 1) : f;
        const fresh = w - f0 <= 3 && taughtIn === grade && f0 > 1;
        // a type that already has its script comes before a new one: fewer scripts, each read from its pages
        let score = (main ? (fresh ? 200 : 0) : (fresh ? 8 : 0)) + Math.min(gap, 14) * 3 + (lastUse.has(e.point) ? 0 : 6) + ((TYPES_TAKEN.has(e.type) ? REUSE : 0) + (POINTS_TAKEN.has(e.point) ? REUSE : 0)) * (main ? 1 : 2) - (SPREAD.has(subject) ? typeUses(e.type) * 30 - (main && levelOf(e.type) === grade ? 40 : 0) : 0) - e.order * 0.01 + (keep && keep === e.type && !(e.at && !e.at.has(w)) ? 10000 : 0) + (e.at && e.at.has(w) ? 20000 : 0);
        if (grade === 'K' && (e.kind === 'closing' || kRing) && needsReader(e)) score -= 5000;
        if (!best || score > best.score) best = { e, score, fresh };
      }
      if (!best) {
        const why = pool.filter((e) => allowedKinds.includes(e.kind)).map((e) => e.type + (today.has(e.point) ? ' (point today)' : prev.has(e.point) ? ' (point last week)' : firstWeek.get(e.point) == null || w < firstWeek.get(e.point) ? ' (not taught yet)' : (e.from && w < e.from) || (e.to && w > e.to) ? ' (from/to)' : todayKinds.has(e.kind) ? ' (kind today)' : familyClash(e.type, todayTypes) === true ? ' (family today)' : !hasPage(used, e.type) ? ' (no page left)' : ' (cap or once)'));
        problems.push(grade + ' ' + subject + ' week ' + w + ': no point is left for the phase ' + kinds + ': ' + why.join(', '));
        continue;
      }
      const e = best.e;
      if (main && best.fresh) R.fresh++;
      const spare = (grade === 'K' && blocks.length === 0) || ((SPREAD.has(subject) || grade === 'K') && e.kind === 'closing');
      const pg = takePages(used, e.type, null, spare);
      const key = kRing ? 'morning' : e.kind;
      today.add(e.point); todayTypes.push(e.type); todayKinds.add(key); lastUse.set(e.point, w); entryUses.set(e, (entryUses.get(e) || 0) + 1);
      kindTypeUses.set(key + ' ' + e.type, (kindTypeUses.get(key + ' ' + e.type) || 0) + 1);
      const printed = PAGE_TITLES[pg.core];
      blocks.push({ key, minutes, point: e.point, type: e.type, ...(printed ? { title: printed } : {}), ...(spare ? { spare: true } : {}), ...pinOf(e.type, pg) });
      plan.push({ grade, subject, id, week: w, key, minutes, point: e.point, type: e.type, ...pg });
      R.points.add(e.point); R.types.add(e.type); TYPES_TAKEN.add(e.type); POINTS_TAKEN.add(e.point);
    }
    prev = today;
    LAST_POINTS.set(grade + ' ' + subject, today);
    R.days++;
    // the last five minutes together: a closing that belongs to the lesson's main page, another one each time it returns
    if (grade === 'K') for (const b of blocks) if (b.key === 'morning' || b.key === 'closing') b.spare = true;
    if ((SPREAD.has(subject) || grade === 'K') && blocks.length === 4) {
      const p = blocks[1].point, list = CLOSINGS.main[p], end = CLOSINGS.end[grade === 'K' || grade === '1' ? 'young' : 'older'];
      const n = closingUses.get(grade + p) || 0;
      closingUses.set(grade + p, n + 1);
      if (!list || n >= list.length) problems.push(id + ': lists/sv-closings.js has ' + (list || []).length + ' closing(s) for ' + p + ', this is lesson ' + (n + 1) + ' of the year on it');
      else blocks[3].together = list[(n + ('K123'.indexOf(grade))) % list.length] + ' ' + end[(w + (subject === 'social' ? 3 : 0)) % end.length];
    }
    if (grade === 'K' && blocks.length === 4) ringForm({ id, blocks }, subject, w);
    out.push({
      id, slug: 'vikarielektion-' + S.slug + '-' + G.slug + '-vecka-' + w, status: SPREAD.has(subject) ? (LIVE.has(subject) ? 'live' : (before.get(id) || {}).status || 'pilot') : (before.get(id) || {}).status || 'live', grade, position: 'week', week: w, form: 'lesson', subject,
      title: 'Vikarielektion i ' + S.word + ', ' + G.word + ': vecka ' + w,
      metaTitle: 'Vikarielektion ' + S.word + ' ' + G.word + ', vecka ' + w + ': repetition',
      metaDescription: 'Vikarielektion i ' + S.word + ' för ' + G.word + ', vecka ' + w + (grade === 'K' ? ': lek i ringen, två arbetsblad som repeterar, två extra blad och en gemensam avslutning. 45 minuter.' : ' av läsåret: ' + blocks.length + ' arbetsblad som bara repeterar det klassen har lärt sig, 45 minuter, med lektionsplanering.'),
      blocks,
    });
  }
}
for (const p of out) if (p.position === 'week') { if (p.metaTitle.length > 60) problems.push(p.id + ': metaTitle has ' + p.metaTitle.length + ' characters'); if (p.metaDescription.length < 120 || p.metaDescription.length > 160) problems.push(p.id + ': the meta description has ' + p.metaDescription.length + ' characters'); }
if (!PLAN_ONLY) for (const p of out) for (const b of p.blocks) if (TITLED_PER_PAGE.has(b.type) && !b.title) problems.push(p.id + ' ' + b.key + ': the page of ' + b.type + ' has no title of its own (run fetch-pages.js --text and page-titles.js --loc=sv)');
const lost = file.packs.filter((p) => !out.includes(p) && p.position !== 'week');
for (const p of lost) problems.push(p.id + ': a lesson of defs/sv.json that ORDER does not place');
if (problems.length) { for (const p of problems) console.log('FAIL  ' + p); console.log(problems.length + ' problem(s); nothing written'); process.exit(1); }

for (const [k, R] of Object.entries(report)) console.log((k[0] === 'K' ? 'förskoleklass' : 'åk ' + k[0]) + k.slice(1) + ': ' + R.days + ' lessons, ' + R.points.size + ' points, ' + R.types.size + ' worksheet types, main page taught in the last four weeks in ' + R.fresh + (R.ranOut.size ? '; ran out of pages: ' + [...R.ranOut].sort().join(', ') : ''));
fs.mkdirSync(path.join(REPO, 'out', 'sub-plans'), { recursive: true });
fs.writeFileSync(path.join(REPO, 'out', 'sub-plans', 'weeks-plan-sv.json'), JSON.stringify(plan, null, 1) + '\n');
if (PLAN_ONLY) { console.log('plan only: out/sub-plans/weeks-plan-sv.json (' + plan.length + ' blocks); nothing written'); process.exit(0); }
fs.writeFileSync(OUT, JSON.stringify({ $comment: file.$comment, packs: out }, null, 1) + '\n');
console.log('sv: ' + out.filter((p) => p.position !== 'week').length + ' lessons of the times of year, ' + out.filter((p) => p.position === 'week').length + ' week lessons → ' + path.relative(REPO, OUT));
