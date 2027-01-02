/**
 * The engine of the WEEK LESSONS of a language whose sub packs are lessons (Daily Teaching System, Part 5.4 in the lesson
 * form): one 45-minute lesson of review for every week 1..N of each year plan of frontend/content/units/units.<loc>.json.
 * Made on 2026-12-21 from lists/build-sv-weeks.js (its head explains how a lesson is chosen, week by week); French, Dutch
 * and Norwegian share it. With the Swedish names and pools it gives the Swedish lessons block for block.
 *
 * Everything a language decides stands in two files of its own:
 *   <loc>-lessons.js      the names, the order of the groups, the types left out, the lessons of the three times of year
 *   <loc>-weeks-pools.js  the worksheet types each phase may take
 * and it is started by build-<loc>-weeks.js [--plan] [--fresh] [--reuse=<n>].
 *
 * A NEW group (a school year or a subject) goes at the END of ORDER: the lessons before it keep their pages.
 */
'use strict';
const fs = require('fs');
const path = require('path');
const REPO = path.join(__dirname, '..', '..', '..');
const { pagesOf } = require('../../units/catalog.js');
const { planWeeks, refused, holidayPage, SKIP_PAGE } = require('../position.js');
const { LOCS: NEWER, inSeason, weeksIn } = require('../../daily/languages.js');   // (2026-12-28) da, it, es, pt: the school year and its seasons
const PLAN_ONLY = process.argv.includes('--plan');
const readJson = (f) => JSON.parse(fs.readFileSync(f, 'utf8'));

/** cfg: scripts/sub-plans/lists/<loc>-lessons.js */
module.exports = function buildWeeks(cfg) {
const loc = cfg.locale;
const OUT = path.join(REPO, 'frontend', 'content', 'sub-plans', 'defs', loc + '.json');
const { SUBJECTS, GRADES, SLOTS, ORDER, EXCLUDED } = cfg;
const POOLS = require('./' + loc + '-weeks-pools.js');

function parsePool(grade, subject) {
  const out = [];
  for (const [kind, text0] of Object.entries(POOLS[grade][subject])) {
    const last = cfg.lastResort ? cfg.lastResort(grade, subject, kind) : '', text = text0 + (last ? '; ' + last : '');   // (fi-units-math-k) sheets marked last come only when nothing else is left
    for (const raw of text.split(';').map((x) => x.trim()).filter(Boolean)) {
      const [point, type, ...rest] = raw.split(/\s+/);
      const e = { kind, point, type, order: out.length };
      for (const r of rest) { if (r === 'once') e.once = true; else if (/^to\d+$/.test(r)) e.to = Number(r.slice(2)); else if (/^from\d+$/.test(r)) e.from = Number(r.slice(4)); else if (r === 'last') e.last = true; else if (r.startsWith('pg:')) e.pin = r.slice(3); else if (r.startsWith('in:')) e.in = r.slice(3).split('+').flatMap((x) => weeksIn(loc, x)); else throw new Error(grade + ' ' + subject + ' ' + raw + ': unknown "' + r + '"'); }
      out.push(e);
    }
  }
  return out;
}

const C = path.join(REPO, 'frontend', 'content');
const points = new Map(readJson(path.join(C, 'teaching-graph', 'points.json')).points.map((p) => [p.id, p]));
const strings = readJson(path.join(REPO, 'scripts', 'worksheet-gen', 'i18n', 'strings.' + loc + '.json'));
const unitsFile = readJson(path.join(C, 'units', 'units.' + loc + '.json'));
const weeksOf = planWeeks(unitsFile);
const pages = pagesOf(loc);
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
const SKIP_IN = (() => { const f = path.join(__dirname, '..', 'skip-pages-lessons.json'); const out = {}; if (!fs.existsSync(f)) return out; for (const [scope, list] of Object.entries(readJson(f)[loc] || {})) out[scope] = new Set(list.map((x) => x.slug)); return out; })();
let SCOPE = '', WEEK;   // WEEK: undefined in a lesson for a third of the year
const { lessonsUpTo, lessonsOf } = require('../assemble.js');
const free = (used) => (y) => !((FRESH.own || []).includes(loc + ' ' + SCOPE) && lessonsOf(loc, unitsFile.units, SCOPE.split(' ')[0]).has(y.slug)) && !((FRESH.never || []).includes(loc + ' ' + SCOPE) && lessonsUpTo(loc, unitsFile.units, SCOPE.split(' ')[0]).has(y.slug)) && !used.has(y.slug) && !holidayPage(loc, y.slug) && inSeason(loc, y.slug, WEEK) && !SKIP_PAGE.has(y.slug) && !(SKIP_IN[SCOPE] && SKIP_IN[SCOPE].has(y.slug));
// (fr-units-2, 2026-12-22) the planner hands out the copy assemble.js will: no copy of a lesson, where fresh-copies.json says so
const FRESH = readJson(path.join(__dirname, '..', 'fresh-copies.json')), ALL_LESSON_COPIES = require('../assemble.js').lessonPages(unitsFile.units);
// (fi-units-lit-k) fi: a sheet of a lesson of esiopetus is another class's sheet for 1. to 3. luokka (assemble.js schoolCopies)
const SCHOOL_COPIES = loc === 'fi' || NEWER.includes(loc) ? require('../assemble.js').lessonPages(unitsFile.units.filter((u) => !/^[PK]$/.test(u.grade))) : null, lessonCopiesHere = () => (SCHOOL_COPIES && !/^[PK]/.test(SCOPE) ? SCHOOL_COPIES : ALL_LESSON_COPIES);
const ACROSS = (FRESH.acrossYears || []).includes(loc) ? new Map() : null;
const freshHere = () => FRESH.locales.includes(loc) || (FRESH.years || []).includes(loc + ' ' + SCOPE);
// (nl-math-checks review, 2026-12-22) cfg.preferFresh: points off for a type whose next page a lesson of this language hands out already (or another school year does), so another type of the same time of year comes first
const hasOwnPage = (used, type, pin, g) => { const pg = pages.get(type); return !!pg && pg.core.filter(pinned(pin)).some((y) => free(used)(y) && !lessonCopiesHere().has(y.slug) && !(ACROSS && ACROSS.has(y.slug) && ACROSS.get(y.slug) !== g)); };
// (fr-units-1, 2026-12-22) pin: the block hands out only pages whose address ends like this (pool: pg:-chou$ = the page of one sound)
const pinned = (pin) => { const re = pin ? new RegExp(pin) : null; return (y) => !re || re.test(y.slug); };
// (fr-units-k, 2026-12-22) cfg.oral(grade, subject, week or time of year, key): what the class does together in a moment without a
// sheet (the French grande section); the sheet of that moment is a spare one, one page and no easier or harder one, as in assemble.js
const NOT_EXIT = (list, ok, x) => require('../assemble.js').notExit(loc, unitsFile.units, SCOPE.split(' ')[0], list, ok, x);   // never the exit sheet of a lesson of the class (fresh-copies.json `exit`)
function takePages(used, type, level, pin, spare) {
  const pg = pages.get(type);
  const g0 = SCOPE.split(' ')[0], elsewhere = (y) => ACROSS && ACROSS.has(y.slug) && ACROSS.get(y.slug) !== g0;   // (fresh-copies.json acrossYears, as assemble.js)
  const LESSON_COPIES = (FRESH.never || []).includes(loc + ' ' + SCOPE) ? lessonsUpTo(loc, unitsFile.units, g0) : lessonCopiesHere();
  const pick = (r) => { const all = pg[r].filter(pinned(pin)); let x = (freshHere() && ACROSS && all.find((y) => free(used)(y) && !LESSON_COPIES.has(y.slug) && !elsewhere(y))) || (freshHere() && all.find((y) => free(used)(y) && !LESSON_COPIES.has(y.slug))) || (ACROSS && all.find((y) => free(used)(y) && !elsewhere(y))) || all.find(free(used)); x = NOT_EXIT(all, free(used), x); if (x) { used.add(x.slug); if (ACROSS && !ACROSS.has(x.slug)) ACROSS.set(x.slug, g0); } return x ? x.slug : null; };
  const up = level === 'hard';
  const core = pick(up ? 'hard' : level === 'soft' ? 'easy' : 'core');
  if (!core) return null;
  if (spare) return { core, hard: null, easy: null };
  return { core, hard: up ? null : pick('hard'), easy: pick(up ? 'core' : 'easy') };
}
const hasPage = (used, type, pin) => { const pg = pages.get(type), ok = free(used); if (!pg) return false; const all = pg.core.filter(pinned(pin)); return !!NOT_EXIT(all, ok, (freshHere() && all.find((y) => ok(y) && !lessonCopiesHere().has(y.slug))) || all.find(ok)); };

const out = [], plan = [], report = {};
const TYPES_TAKEN = new Set(), POINTS_TAKEN = new Set(), REUSE = Number((process.argv.find((a) => a.startsWith('--reuse=')) || '=40').split('=')[1]);
const YEAR = new Map();
const yearOf = (grade) => { if (!YEAR.has(grade)) YEAR.set(grade, { used: new Set(), kindTypeUses: new Map(), typeUses: new Map() }); return YEAR.get(grade); };
for (const [what, grade, subject] of ORDER) {
  if (!planOf(grade, subject) && !(what === 'fixed' && cfg.beforePlan && cfg.beforePlan(grade, subject))) { console.log('note  ' + what + ' ' + grade + ' ' + subject + ': no plan in units.' + loc + '.json yet, skipped'); continue; }
  const { used, kindTypeUses, typeUses } = yearOf(grade);
  SCOPE = grade + ' ' + subject; WEEK = undefined;
  const S = SUBJECTS[subject], G = GRADES[grade];
  if (what === 'fixed') {
    for (const d of file.packs.filter((x) => x.position !== 'week' && String(x.grade) === grade && x.subject === subject)) {
      for (const b of d.blocks) {
        const pg = takePages(used, b.type, b.level, b.pin, b.spare);
        if (!pg) { problems.push(d.id + ' ' + b.key + ': no page of ' + b.type + ' is left'); continue; }
        kindTypeUses.set(b.key + ' ' + b.type, (kindTypeUses.get(b.key + ' ' + b.type) || 0) + 1);
        typeUses.set(b.type, (typeUses.get(b.type) || 0) + 1);
        TYPES_TAKEN.add(b.type); POINTS_TAKEN.add(b.point);
        plan.push({ grade, subject, id: d.id, position: d.position, key: b.key, minutes: b.minutes, point: b.point, type: b.type, ...pg });
      }
      out.push(d);
    }
    continue;
  }
  // (2026-12-22) cfg.schoolWeeks: a lesson has no week beyond the school year of the country, also where the plan of the year is longer
  const N = Math.min(planOf(grade, subject).weeks, (cfg.weeksFor && cfg.weeksFor(grade, subject)) || cfg.schoolWeeks || 99);
  // a group nobody has filled yet is left out and named, so a team can work school year by school year (its pages come from the
  // same store as the other subjects of that school year: fill the groups in the order of ORDER)
  if (!POOLS[grade] || !POOLS[grade][subject]) { console.log('note  ' + grade + ' ' + subject + ': the plan exists and has no pool in lists/' + loc + '-weeks-pools.js, skipped'); continue; }
  const pool = parsePool(grade, subject);
  const had = problems.length;
  const R = (report[grade + ' ' + subject] = { days: 0, points: new Set(), types: new Set(), ranOut: new Set(), fresh: 0 });
  for (const e of pool) {
    const p = points.get(e.point);
    if (!p) { problems.push(grade + ' ' + subject + ' pool: no teaching point ' + e.point); continue; }
    if (!p.types.includes(e.type) && !(p.sharedTypes || []).includes(e.type)) problems.push(grade + ' ' + subject + ' pool: ' + e.type + ' is no type of ' + e.point);
    if (EXCLUDED[e.type]) problems.push(grade + ' ' + subject + ' pool: ' + e.type + ' is on the list of types left out (' + EXCLUDED[e.type] + ')');
    if (!pages.get(e.type) || !strings[e.type]) problems.push(grade + ' ' + subject + ' pool: ' + e.type + ' has no published page or no strings');
    else if (!e.pin && /\{[A-Za-z_]+\}/.test(strings[e.type].printTitle || strings[e.type].title)) problems.push(grade + ' ' + subject + ' pool: the title of ' + e.type + ' carries a placeholder');
    if (!FAMILY[e.type]) problems.push(grade + ' ' + subject + ' pool: no family known for ' + e.type + ' (scripts/sub-plans/type-families.js)');
  }
  if (problems.length > had) continue;
  const firstWeek = new Map();
  for (const e of pool) if (!firstWeek.has(e.point)) { let f = null; for (let w = 1; w <= N; w++) if (!refused(points.get(e.point), grade, 'week', weeksOf, w)) { f = w; break; } firstWeek.set(e.point, f); }
  const lastUse = new Map(), entryUses = new Map(), perSubject = (v) => (typeof v === 'function' ? v(grade, subject) : v);
  let prev = new Set();
  for (let w = 1; w <= N; w++) {
    WEEK = w;
    const today = new Set(), todayTypes = [], todayKinds = new Set(), blocks = [];
    const id = S.id + G.id + '-' + cfg.weekSlug + '-' + w;
    // a re-run keeps the type each slot had in the lessons already reviewed wherever that type is still allowed
    const was = (before.get(id) || { blocks: [] }).blocks;
    for (const [kinds, main, minutes] of SLOTS[subject]) {
      const keep = KEEP ? (was[blocks.length] || {}).type : null;
      const allowedKinds = kinds.split('|');
      let best = null;
      for (const e of pool) {
        if (!allowedKinds.includes(e.kind) || todayKinds.has(e.kind)) continue;
        const f = firstWeek.get(e.point);
        if (f == null || w < f || (e.from && w < e.from) || (e.to && w > e.to) || (e.in && !e.in.includes(w))) continue;
        if (today.has(e.point) || prev.has(e.point)) continue;
        if (e.once && entryUses.get(e)) continue;
        const ktu = kindTypeUses.get(e.kind + ' ' + e.type) || 0;
        if (e.kind === 'closing' && ktu >= ((cfg.capClosing && cfg.capClosing(grade, subject, e)) || CAP_CLOSING)) continue;   // (fr-units-world-k, 2026-12-22) capClosing: a spare sheet with a new drawing every time may come back more often
        // (no, 2026-12-22) cfg.typeCap: a worksheet type at most this many times a school year, so a class does not hear the same speech week after week
        // (nl-units-1, 2026-12-22) typeCap and preferFresh may be a function of the subject: the rulings of one subject's review do not move another's weeks
        if (perSubject(cfg.typeCap) && (typeUses.get(e.type) || 0) >= perSubject(cfg.typeCap)) continue;
        if (grade === '3' && !e.type.startsWith('G3-') && ktu >= ((cfg.capLowerG3 && cfg.capLowerG3(grade, subject, e)) || ((e.kind === 'closing' && cfg.capClosing && cfg.capClosing(grade, subject, e)) || CAP_LOWER_G3))) continue;   // (no-units-world-3, 2026-12-23) capLowerG3: one subject may use a sheet of a lower year more often   // (nl-units-world-3) a quiet spare sheet follows capClosing
        const clash = familyClash(e.type, todayTypes);
        if (typeof clash === 'string') { problems.push(grade + ' pool: ' + clash); continue; }
        if (clash) continue;
        if (!hasPage(used, e.type, e.pin)) { R.ranOut.add(e.type); continue; }
        const gap = lastUse.has(e.point) ? w - lastUse.get(e.point) : 99;
        const taughtIn = (weeksOf.get(e.point) || {}).grade || points.get(e.point).grade;
        const fresh = w - f <= 3 && taughtIn === grade && f > 1;
        // a type that already has its script comes before a new one: fewer scripts, each read from its pages
        const score = (main ? (fresh ? 200 : 0) : (fresh ? 8 : 0)) + Math.min(gap, 14) * 3 + (lastUse.has(e.point) ? 0 : 6) + ((TYPES_TAKEN.has(e.type) ? REUSE : 0) + (POINTS_TAKEN.has(e.point) ? REUSE : 0)) * (main ? 1 : 2) - e.order * 0.01 - (e.last ? 1e6 : 0) + (keep && keep === e.type ? 10000 : 0) - (perSubject(cfg.preferFresh) && !hasOwnPage(used, e.type, e.pin, grade) ? perSubject(cfg.preferFresh) : 0);
        if (!best || score > best.score) best = { e, score, fresh };
      }
      if (!best) {
        const why = pool.filter((e) => allowedKinds.includes(e.kind)).map((e) => e.type + (today.has(e.point) ? ' (point today)' : prev.has(e.point) ? ' (point last week)' : firstWeek.get(e.point) == null || w < firstWeek.get(e.point) ? ' (not taught yet)' : (e.from && w < e.from) || (e.to && w > e.to) || (e.in && !e.in.includes(w)) ? ' (from/to/in)' : todayKinds.has(e.kind) ? ' (kind today)' : familyClash(e.type, todayTypes) === true ? ' (family today)' : !hasPage(used, e.type) ? ' (no page left)' : ' (cap or once)'));
        problems.push(grade + ' ' + subject + ' week ' + w + ': no point is left for the phase ' + kinds + ': ' + why.join(', '));
        continue;
      }
      // cfg.workshop: this block is played with things of the classroom; the sheet it names is a spare one (French grande section, REVIEW-3)
      const shop = cfg.workshop ? cfg.workshop(grade, subject, w, best.e.kind) : null;
      const reserve = shop ? shop.spare.map((x) => x.split(' ')).find(([p, y]) => hasPage(used, y) && !today.has(p) && !prev.has(p) && !familyClash(y, todayTypes)) : null, e = reserve ? { ...best.e, point: reserve[0], type: reserve[1] } : best.e;
      if (shop && !reserve) problems.push(grade + ' ' + subject + ' week ' + w + ': no spare sheet is left for the workshop « ' + shop.title + ' »');
      if (main && best.fresh) R.fresh++;
      const together = shop ? shop.title : cfg.oral ? cfg.oral(grade, subject, w, e.kind) : null, pause = cfg.pause ? cfg.pause(grade, subject, w, e.kind) : null;   // cfg.pause: a movement break after this sheet (groep 2)
      const soft = cfg.easyFor ? cfg.easyFor(grade, subject, w, e.type) : null;   // (fi-units-math-k) the easier copy is the sheet for everyone
      const pg = takePages(used, e.type, soft ? 'soft' : null, soft || e.pin, !!together);
      today.add(e.point); todayTypes.push(e.type); todayKinds.add(e.kind); lastUse.set(e.point, w); entryUses.set(e, (entryUses.get(e) || 0) + 1);
      kindTypeUses.set(e.kind + ' ' + e.type, (kindTypeUses.get(e.kind + ' ' + e.type) || 0) + 1);
      typeUses.set(e.type, (typeUses.get(e.type) || 0) + 1);
      const printed = PAGE_TITLES[pg.core];
      // (nl-units-1, 2026-12-22) cfg.keyOf: the name a block carries on the page where the pool's kind would be wrong (a picture task under "reading")
      blocks.push({ key: (cfg.keyOf && cfg.keyOf(subject, e)) || e.kind, minutes, point: e.point, type: e.type, ...(soft ? { level: 'easy', pin: soft } : e.pin ? { pin: e.pin } : {}), ...(printed ? { title: printed } : {}), ...(together ? { spare: true, together } : {}), ...(shop ? { workshop: { kit: shop.kit, say: shop.say, first: shop.first, stuck: shop.stuck } } : {}), ...(pause ? { pause } : {}) });
      plan.push({ grade, subject, id, week: w, key: e.kind, minutes, point: e.point, type: e.type, ...pg });
      R.points.add(e.point); R.types.add(e.type); TYPES_TAKEN.add(e.type); POINTS_TAKEN.add(e.point);
    }
    prev = today;
    R.days++;
    out.push({
      id, slug: cfg.slug(S, G) + '-' + cfg.weekSlug + '-' + w, status: (before.get(id) || {}).status || 'live', grade, position: 'week', week: w, form: 'lesson', subject,
      ...cfg.week(S, G, w, blocks.length, blocks),
      blocks,
    });
  }
}
for (const p of out) if (p.position === 'week') { if (p.metaTitle.length > 60) problems.push(p.id + ': metaTitle has ' + p.metaTitle.length + ' characters'); if (p.metaDescription.length < 120 || p.metaDescription.length > 160) problems.push(p.id + ': the meta description has ' + p.metaDescription.length + ' characters'); }
const lost = file.packs.filter((p) => !out.includes(p) && p.position !== 'week');
for (const p of lost) problems.push(p.id + ': a lesson of defs/' + loc + '.json that ORDER does not place');
if (problems.length) { for (const p of problems) console.log('FAIL  ' + p); console.log(problems.length + ' problem(s); nothing written'); process.exit(1); }
if (!out.length) { console.log(loc + ': no lessons yet (fill lists/' + loc + '-lessons.js and lists/' + loc + '-weeks-pools.js); nothing written'); return; }

for (const [k, R] of Object.entries(report)) console.log(GRADES[k[0]].word + k.slice(1) + ': ' + R.days + ' lessons, ' + R.points.size + ' points, ' + R.types.size + ' worksheet types, main page taught in the last four weeks in ' + R.fresh + (R.ranOut.size ? '; ran out of pages: ' + [...R.ranOut].sort().join(', ') : ''));
fs.mkdirSync(path.join(REPO, 'out', 'sub-plans'), { recursive: true });
fs.writeFileSync(path.join(REPO, 'out', 'sub-plans', 'weeks-plan-' + loc + '.json'), JSON.stringify(plan, null, 1) + '\n');
if (PLAN_ONLY) { console.log('plan only: out/sub-plans/weeks-plan-' + loc + '.json (' + plan.length + ' blocks); nothing written'); process.exit(0); }
fs.writeFileSync(OUT, JSON.stringify({ $comment: file.$comment, packs: out }, null, 1) + '\n');
console.log(loc + ': ' + out.filter((p) => p.position !== 'week').length + ' lessons of the times of year, ' + out.filter((p) => p.position === 'week').length + ' week lessons → ' + path.relative(REPO, OUT));
};
