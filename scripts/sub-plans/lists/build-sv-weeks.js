#!/usr/bin/env node
/**
 * A Swedish vikarielektion for EVERY school week (Daily Teaching System, Part 5.4 in the lesson form; 2026-12-09):
 * one lesson of 45 minutes for every week 1..N of each Swedish year plan (frontend/content/units/units.sv.json,
 * Lgr22): matematik for förskoleklass and åk 1-3, svenska for förskoleklass and åk 1-3 (svenska åk 3 added 2026-12-13
 * at the end of ORDER). The NO and SO plans have no lessons yet; when one comes, add its pool (lists/sv-weeks-pools.js)
 * and its line at the END of ORDER below and run this file: every lesson that exists keeps its blocks and its pages.
 *
 * A week lesson is review only (scripts/sub-plans/position.js, refusedWeek): a point of an earlier school year, a
 * point no Swedish plan teaches, or a point whose lesson the plan teaches by the end of that week. Gate P8 checks it.
 * It is safe for a vikarie who does not know the class: pages a class does alone after one example, with pencils and
 * crayons; nothing to cut, glue or build, no experiment (EXCLUDED below).
 *
 * A lesson has four phases, 10 + 15 + 10 + 10 minutes: uppstart (an opening page), genomgång and eget arbete on the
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
 * The file defs/sv.json is written in the order of ORDER: the lessons of the three times of year
 * (lists/build-sv-defs.js) first, then the week lessons subject by subject. The assembler hands each school year's
 * pages out in the order of the file, and this file simulates that order, so a group added at the end of ORDER never
 * changes the pages of a group before it. A re-run keeps the type each slot had (--fresh: choose every slot anew).
 *
 *   node scripts/sub-plans/lists/build-sv-weeks.js          writes defs/sv.json, prints the report
 *   node scripts/sub-plans/lists/build-sv-weeks.js --plan   writes nothing; out/sub-plans/weeks-plan-sv.json lists
 *                                                           every block (the 21 lessons too) with the pages the
 *                                                           assembler will give it
 */
'use strict';
const fs = require('fs');
const path = require('path');
const REPO = path.join(__dirname, '..', '..', '..');
const { pagesOf } = require('../../units/catalog.js');
const { planWeeks, refused, holidayPage, SKIP_PAGE } = require('../position.js');
const OUT = path.join(REPO, 'frontend', 'content', 'sub-plans', 'defs', 'sv.json');
const PLAN_ONLY = process.argv.includes('--plan');
const readJson = (f) => JSON.parse(fs.readFileSync(f, 'utf8'));

const SUBJECTS = { math: { id: 'ma', word: 'matematik', slug: 'matematik' }, literacy: { id: 'sv', word: 'svenska', slug: 'svenska' } };
const GRADES = { K: { id: 'f', word: 'förskoleklass', slug: 'forskoleklass' }, 1: { id: '1', word: 'åk 1', slug: 'ak-1' }, 2: { id: '2', word: 'åk 2', slug: 'ak-2' }, 3: { id: '3', word: 'åk 3', slug: 'ak-3' } };
// [kinds the phase may take, main phase?, minutes]
const SLOTS = {
  math: [['morning', false, 10], ['math', true, 15], ['numbers|problems|logic', false, 10], ['closing', false, 10]],
  literacy: [['morning', false, 10], ['reading|phonics|writing', true, 15], ['writing|phonics|reading|logic', false, 10], ['closing', false, 10]],
  // logic (klura) as the second page: förskoleklass in the first weeks, when the plans have taught little to review
};
const POOLS = require('./sv-weeks-pools.js');
// The order of the file: [what, school year, subject]. 'fixed' = the three lessons of build-sv-defs.js, 'weeks' = the
// week lessons of the plan. A NEW group goes at the END (svenska åk 3: ['fixed', '3', 'literacy'], ['weeks', '3',
// 'literacy']), so the lessons before it keep their pages. A group whose plan does not exist is skipped. Förskoleklass
// svenska comes before förskoleklass matematik: its first weeks have few points to review and need the puzzle pages first.
const ORDER = [
  ['fixed', 'K', 'math'], ['fixed', 'K', 'literacy'], ['fixed', '1', 'math'], ['fixed', '1', 'literacy'], ['fixed', '2', 'math'], ['fixed', '2', 'literacy'], ['fixed', '3', 'math'],
  ['weeks', 'K', 'literacy'], ['weeks', 'K', 'math'], ['weeks', '1', 'math'], ['weeks', '1', 'literacy'], ['weeks', '2', 'math'], ['weeks', '2', 'literacy'], ['weeks', '3', 'math'],
  // svenska åk 3 (plan-3-literacy, 2026-12-13): at the end, so every lesson before it keeps its pages
  ['fixed', '3', 'literacy'], ['weeks', '3', 'literacy'],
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
  'K-393': 'the title carries a placeholder', 'K-394': 'the title carries a placeholder', 'K-388': 'the title carries a placeholder', 'K-391': 'the title carries a placeholder',
  // svenska åk 3 (SV-3a/SV-3b, read 2026-12-13)
  'G3-741': 'a log kept over the chapters of the child\'s own chapter book', 'G3-748': 'a whole story planned and written over two pages: longer than one phase',
  'G3-749': 'its hardest page works on the child\'s own earlier story', 'G3-752': 'its easiest page cuts out sentences and glues them in the diagram',
  'G3-753': 'a whole fairy tale planned and written over two pages: longer than one phase', 'G3-766': 'a fact text written from facts the class has gathered (the hardest page asks for the source)',
  'G3-770': 'sentences the class teacher reads aloud (a dictation)', 'G3-773': 'a class talk the class teacher leads', 'G3-774': 'listening to a text the class teacher reads aloud',
  'G3-776': 'a presentation prepared over several lessons (the hardest page uses a computer)', 'G3-777': 'listening to classmates present', 'G3-778': 'cards to cut out',
  'G3-781': 'a computer for every child', 'G3-782': 'its hardest page copies the child\'s own earlier text', 'G3-783': 'its hardest page makes the poster on a computer',
};

function parsePool(grade, subject) {
  const out = [];
  for (const [kind, text] of Object.entries(POOLS[grade][subject])) {
    for (const raw of text.split(';').map((x) => x.trim()).filter(Boolean)) {
      const [point, type, ...rest] = raw.split(/\s+/);
      const e = { kind, point, type, order: out.length };
      for (const r of rest) { if (r === 'once') e.once = true; else if (/^to\d+$/.test(r)) e.to = Number(r.slice(2)); else if (/^from\d+$/.test(r)) e.from = Number(r.slice(4)); else throw new Error(grade + ' ' + subject + ' ' + raw + ': unknown "' + r + '"'); }
      out.push(e);
    }
  }
  return out;
}

const C = path.join(REPO, 'frontend', 'content');
const points = new Map(readJson(path.join(C, 'teaching-graph', 'points.json')).points.map((p) => [p.id, p]));
const strings = readJson(path.join(REPO, 'scripts', 'worksheet-gen', 'i18n', 'strings.sv.json'));
const unitsFile = readJson(path.join(C, 'units', 'units.sv.json'));
const weeksOf = planWeeks(unitsFile);
const pages = pagesOf('sv');
const PAGE_TITLES = readJson(path.join(__dirname, '..', 'page-titles.json')).titles;
const FAMILY = readJson(path.join(__dirname, '..', 'type-families.json')).types;
const keysOf = (f) => [f.family, f.topic].filter(Boolean);
const familyClash = (type, today) => { const a = FAMILY[type]; if (!a) return 'no family known for ' + type; for (const t of today) { const b = FAMILY[t]; if (!b || !keysOf(a).some((k) => keysOf(b).includes(k))) continue; if (a.family === 'reading-comprehension' && b.family === a.family && [a.kind, b.kind].sort().join() === 'info,story') continue; return true; } return false; };
const CAP_CLOSING = 3, CAP_LOWER_G3 = 2;
const KEEP = !process.argv.includes('--fresh');
const file = readJson(OUT);
const before = new Map(file.packs.filter((p) => p.position === 'week').map((p) => [p.id, p]));
const problems = [];
const planOf = (grade, subject) => unitsFile.plans.find((p) => p.id === 'plan-' + grade.toLowerCase() + '-' + subject);

/** the assembler's way of handing out pages (scripts/sub-plans/assemble.js): core (or hard), then hard, then easy */
// and the pages one school year's lessons of one subject do not hand out (skip-pages-lessons.json, as assemble.js)
const SKIP_IN = (() => { const f = path.join(__dirname, '..', 'skip-pages-lessons.json'); const out = {}; if (!fs.existsSync(f)) return out; for (const [scope, list] of Object.entries(readJson(f).sv || {})) out[scope] = new Set(list.map((x) => x.slug)); return out; })();
let SCOPE = '';
const free = (used) => (y) => !used.has(y.slug) && !holidayPage('sv', y.slug) && !SKIP_PAGE.has(y.slug) && !(SKIP_IN[SCOPE] && SKIP_IN[SCOPE].has(y.slug));
function takePages(used, type, level) {
  const pg = pages.get(type);
  const pick = (r) => { const x = pg[r].find(free(used)); if (x) used.add(x.slug); return x ? x.slug : null; };
  const up = level === 'hard';
  const core = pick(up ? 'hard' : 'core');
  if (!core) return null;
  return { core, hard: up ? null : pick('hard'), easy: pick(up ? 'core' : 'easy') };
}
const hasPage = (used, type) => { const pg = pages.get(type); return !!pg && pg.core.some(free(used)); };

const out = [], plan = [], report = {};
const TYPES_TAKEN = new Set(), POINTS_TAKEN = new Set(), REUSE = Number((process.argv.find((a) => a.startsWith('--reuse=')) || '=40').split('=')[1]);
const YEAR = new Map();
const yearOf = (grade) => { if (!YEAR.has(grade)) YEAR.set(grade, { used: new Set(), kindTypeUses: new Map() }); return YEAR.get(grade); };
for (const [what, grade, subject] of ORDER) {
  if (!planOf(grade, subject)) { console.log('note  ' + what + ' ' + grade + ' ' + subject + ': no plan in units.sv.json yet, skipped'); continue; }
  const { used, kindTypeUses } = yearOf(grade);
  SCOPE = grade + ' ' + subject;
  const S = SUBJECTS[subject], G = GRADES[grade];
  if (what === 'fixed') {
    for (const d of file.packs.filter((x) => x.position !== 'week' && String(x.grade) === grade && x.subject === subject)) {
      for (const b of d.blocks) {
        const pg = takePages(used, b.type, b.level);
        if (!pg) { problems.push(d.id + ' ' + b.key + ': no page of ' + b.type + ' is left'); continue; }
        kindTypeUses.set(b.key + ' ' + b.type, (kindTypeUses.get(b.key + ' ' + b.type) || 0) + 1);
        TYPES_TAKEN.add(b.type); POINTS_TAKEN.add(b.point);
        plan.push({ grade, subject, id: d.id, position: d.position, key: b.key, minutes: b.minutes, point: b.point, type: b.type, ...pg });
      }
      out.push(d);
    }
    continue;
  }
  const N = planOf(grade, subject).weeks;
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
    else if (/\{[A-Za-z_]+\}/.test(strings[e.type].printTitle || strings[e.type].title)) problems.push(grade + ' ' + subject + ' pool: the title of ' + e.type + ' carries a placeholder');
    if (!FAMILY[e.type]) problems.push(grade + ' ' + subject + ' pool: no family known for ' + e.type + ' (scripts/sub-plans/type-families.js)');
  }
  if (problems.length > had) continue;
  const firstWeek = new Map();
  for (const e of pool) if (!firstWeek.has(e.point)) { let f = null; for (let w = 1; w <= N; w++) if (!refused(points.get(e.point), grade, 'week', weeksOf, w)) { f = w; break; } firstWeek.set(e.point, f); }
  const lastUse = new Map(), entryUses = new Map();
  let prev = new Set();
  for (let w = 1; w <= N; w++) {
    const today = new Set(), todayTypes = [], todayKinds = new Set(), blocks = [];
    const id = S.id + G.id + '-vecka-' + w;
    // a re-run keeps the type each slot had in the lessons already reviewed wherever that type is still allowed
    const was = (before.get(id) || { blocks: [] }).blocks;
    for (const [kinds, main, minutes] of SLOTS[subject]) {
      const keep = KEEP ? (was[blocks.length] || {}).type : null;
      const allowedKinds = kinds.split('|');
      let best = null;
      for (const e of pool) {
        if (!allowedKinds.includes(e.kind) || todayKinds.has(e.kind)) continue;
        const f = firstWeek.get(e.point);
        if (f == null || w < f || (e.from && w < e.from) || (e.to && w > e.to)) continue;
        if (today.has(e.point) || prev.has(e.point)) continue;
        if (e.once && entryUses.get(e)) continue;
        const ktu = kindTypeUses.get(e.kind + ' ' + e.type) || 0;
        if (e.kind === 'closing' && ktu >= CAP_CLOSING) continue;
        if (grade === '3' && !e.type.startsWith('G3-') && ktu >= CAP_LOWER_G3) continue;
        const clash = familyClash(e.type, todayTypes);
        if (typeof clash === 'string') { problems.push(grade + ' pool: ' + clash); continue; }
        if (clash) continue;
        if (!hasPage(used, e.type)) { R.ranOut.add(e.type); continue; }
        const gap = lastUse.has(e.point) ? w - lastUse.get(e.point) : 99;
        const taughtIn = (weeksOf.get(e.point) || {}).grade || points.get(e.point).grade;
        const fresh = w - f <= 3 && taughtIn === grade && f > 1;
        // a type that already has its script comes before a new one: fewer scripts, each read from its pages
        const score = (main ? (fresh ? 200 : 0) : (fresh ? 8 : 0)) + Math.min(gap, 14) * 3 + (lastUse.has(e.point) ? 0 : 6) + ((TYPES_TAKEN.has(e.type) ? REUSE : 0) + (POINTS_TAKEN.has(e.point) ? REUSE : 0)) * (main ? 1 : 2) - e.order * 0.01 + (keep && keep === e.type ? 10000 : 0);
        if (!best || score > best.score) best = { e, score, fresh };
      }
      if (!best) {
        const why = pool.filter((e) => allowedKinds.includes(e.kind)).map((e) => e.type + (today.has(e.point) ? ' (point today)' : prev.has(e.point) ? ' (point last week)' : firstWeek.get(e.point) == null || w < firstWeek.get(e.point) ? ' (not taught yet)' : (e.from && w < e.from) || (e.to && w > e.to) ? ' (from/to)' : todayKinds.has(e.kind) ? ' (kind today)' : familyClash(e.type, todayTypes) === true ? ' (family today)' : !hasPage(used, e.type) ? ' (no page left)' : ' (cap or once)'));
        problems.push(grade + ' ' + subject + ' week ' + w + ': no point is left for the phase ' + kinds + ': ' + why.join(', '));
        continue;
      }
      const e = best.e;
      if (main && best.fresh) R.fresh++;
      const pg = takePages(used, e.type);
      today.add(e.point); todayTypes.push(e.type); todayKinds.add(e.kind); lastUse.set(e.point, w); entryUses.set(e, (entryUses.get(e) || 0) + 1);
      kindTypeUses.set(e.kind + ' ' + e.type, (kindTypeUses.get(e.kind + ' ' + e.type) || 0) + 1);
      const printed = PAGE_TITLES[pg.core];
      blocks.push({ key: e.kind, minutes, point: e.point, type: e.type, ...(printed ? { title: printed } : {}) });
      plan.push({ grade, subject, id, week: w, key: e.kind, minutes, point: e.point, type: e.type, ...pg });
      R.points.add(e.point); R.types.add(e.type); TYPES_TAKEN.add(e.type); POINTS_TAKEN.add(e.point);
    }
    prev = today;
    R.days++;
    out.push({
      id, slug: 'vikarielektion-' + S.slug + '-' + G.slug + '-vecka-' + w, status: (before.get(id) || {}).status || 'live', grade, position: 'week', week: w, form: 'lesson', subject,
      title: 'Vikarielektion i ' + S.word + ', ' + G.word + ': vecka ' + w,
      metaTitle: 'Vikarielektion ' + S.word + ' ' + G.word + ', vecka ' + w + ': repetition',
      metaDescription: 'Vikarielektion i ' + S.word + ' för ' + G.word + ', vecka ' + w + ' av läsåret: ' + blocks.length + ' arbetsblad som bara repeterar det klassen har lärt sig, 45 minuter, med lektionsplanering.',
      blocks,
    });
  }
}
for (const p of out) if (p.position === 'week') { if (p.metaTitle.length > 60) problems.push(p.id + ': metaTitle has ' + p.metaTitle.length + ' characters'); if (p.metaDescription.length < 120 || p.metaDescription.length > 160) problems.push(p.id + ': the meta description has ' + p.metaDescription.length + ' characters'); }
const lost = file.packs.filter((p) => !out.includes(p) && p.position !== 'week');
for (const p of lost) problems.push(p.id + ': a lesson of defs/sv.json that ORDER does not place');
if (problems.length) { for (const p of problems) console.log('FAIL  ' + p); console.log(problems.length + ' problem(s); nothing written'); process.exit(1); }

for (const [k, R] of Object.entries(report)) console.log((k[0] === 'K' ? 'förskoleklass' : 'åk ' + k[0]) + k.slice(1) + ': ' + R.days + ' lessons, ' + R.points.size + ' points, ' + R.types.size + ' worksheet types, main page taught in the last four weeks in ' + R.fresh + (R.ranOut.size ? '; ran out of pages: ' + [...R.ranOut].sort().join(', ') : ''));
fs.mkdirSync(path.join(REPO, 'out', 'sub-plans'), { recursive: true });
fs.writeFileSync(path.join(REPO, 'out', 'sub-plans', 'weeks-plan-sv.json'), JSON.stringify(plan, null, 1) + '\n');
if (PLAN_ONLY) { console.log('plan only: out/sub-plans/weeks-plan-sv.json (' + plan.length + ' blocks); nothing written'); process.exit(0); }
fs.writeFileSync(OUT, JSON.stringify({ $comment: file.$comment, packs: out }, null, 1) + '\n');
console.log('sv: ' + out.filter((p) => p.position !== 'week').length + ' lessons of the times of year, ' + out.filter((p) => p.position === 'week').length + ' week lessons → ' + path.relative(REPO, OUT));
