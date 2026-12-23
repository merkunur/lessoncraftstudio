#!/usr/bin/env node
/**
 * A German Vertretungsstunde for EVERY school week (Daily Teaching System, Part 5.4 in the German lesson form, Stage
 * F-5): for Klasse 1, 2 and 3, one Mathe lesson and one Deutsch lesson of 45 minutes for every week 1..N of the
 * Klasse's year plan of that subject (frontend/content/units/units.de.json: plan-<k>-math and plan-<k>-literacy; the
 * week counts are read from the plans), and since Stage F (2026-12-08) one Sachunterricht lesson for every week of
 * plan-<k>-sachunterricht, written after all Mathe and Deutsch lessons. A Sachunterricht lesson is safe for a teacher
 * who does not know the class: sorting, reading, labelling, drawing, talking and writing pages only, no experiment
 * (nothing with fire, electricity, heat, knives or tasting). Written into frontend/content/sub-plans/defs/de.json AFTER the 18 lessons of
 * lists/build-de-defs.js, which stay as they are (ids, slugs, titles, pages): the assembler hands each Klasse's pages
 * out in the order of the file, and this file simulates that order.
 *
 * A week lesson is review only (scripts/sub-plans/position.js, refusedWeek): a point of an earlier school year, a
 * point no German plan teaches, or a point whose lesson the Klasse's plan teaches by the end of that week. Gate P8
 * checks it.
 *
 * A lesson has the form of the 18 (lists/build-de-defs.js, PART-5-DESIGN.md §4): four phases, 10 + 15 + 10 + 10
 * minutes; an opening page, the main page, a second page, a closing page. How each lesson is chosen from the POOLS
 * (lists/de-weeks-pools.js), week by week:
 *   - no teaching point that the lesson of the same subject in the week before has (gate P8), none twice in a lesson;
 *   - the main page leans on what the plan of the subject taught in the last four weeks; the other phases take the
 *     point that has waited longest (spaced review);
 *   - a page is handed out once per Klasse (Mathe and Deutsch together, the 18 lessons first); a type whose pages are
 *     all handed out is not taken again and is reported;
 *   - no worksheet family twice in a lesson; a closing type at most 3 times in a Klasse; in Klasse 3 a type of a
 *     lower school year at most twice in one kind of phase (gate P8);
 *   - in a German lesson the second page is of another kind than the main page (reading, words, writing).
 *
 *   node scripts/sub-plans/lists/build-de-weeks.js          writes defs/de.json, prints the report
 *   node scripts/sub-plans/lists/build-de-weeks.js --plan   writes nothing; out/sub-plans/weeks-plan-de.json lists
 *                                                           every block with the pages the assembler will give it
 */
'use strict';
const fs = require('fs');
const path = require('path');
const REPO = path.join(__dirname, '..', '..', '..');
const { pagesOf } = require('../../units/catalog.js');
const { planWeeks, refused, holidayPage, SKIP_PAGE } = require('../position.js');
const HOLIDAY_PAGE = { test: (slug) => holidayPage('de', slug) };   // the general holiday words and the German ones (4-juli)
const OUT = path.join(REPO, 'frontend', 'content', 'sub-plans', 'defs', 'de.json');
const PLAN_ONLY = process.argv.includes('--plan');
const readJson = (f) => JSON.parse(fs.readFileSync(f, 'utf8'));

const SUBJECTS = { math: { id: 'm', word: 'Mathe', slug: 'mathe' }, literacy: { id: 'd', word: 'Deutsch', slug: 'deutsch' }, sachunterricht: { id: 's', word: 'Sachunterricht', slug: 'sachunterricht' }, vorschule: { id: 'v', word: 'Vorschule', slug: 'vorschule' } };
// [kinds the phase may take, main phase?, minutes]
const SLOTS = {
  math: [['morning', false, 10], ['math', true, 15], ['numbers|problems', false, 10], ['closing', false, 10]],
  literacy: [['morning', false, 10], ['reading|phonics|writing', true, 15], ['writing|phonics|reading', false, 10], ['closing', false, 10]],
  // Sachunterricht (Stage F, 2026-12-08): the main page and the second page are one of nature and technology
  // (science) and one of people, living together, health and the way to school (social)
  sachunterricht: [['morning', false, 10], ['science|social', true, 15], ['social|science', false, 10], ['closing', false, 10]],
  // Vorschule (2026-12-17): ONE lesson a week for the Vorschulgruppe of a Kita, Mathe and Sprache together (a Kita does not
  // split its Vorschule work into subjects): a warm-up, the main page (Mathe in odd weeks, Sprache in even weeks), a page of
  // the other area, a closing page; the circle and the movement between pages are in the script
  vorschule: [['morning', false, 10], ['math|sprache', true, 15], ['sprache|math', false, 10], ['closing', false, 10]],
};
const POOLS = require('./de-weeks-pools.js');

// types looked at and left out (the reason, read from the page)
const EXCLUDED = {
  'K-240': 'cut and paste', 'K-381': 'cut and paste', 'K-324': 'cards to cut out', 'K-347': 'cards to cut out', 'K-349': 'cards to cut out', 'K-348': 'cards to cut out',
  'G1-324': 'cards to cut out', 'G1-683': 'a strip to cut out and slide behind a window',
  'G1-111': 'dice (as in English)', 'G1-150': 'clock partners (as in English)', 'G1-369': 'sharing with friends (as in English)', 'G1-481': 'asks eight children of the class',
  'G2-508': 'a bag of counters to draw from', 'G1-574': 'paper clips (as in English)', 'K-642': 'the teacher reads the stories aloud', 'K-643': 'the teacher reads the stories aloud',
  'G2-656': 'the teacher reads the text aloud twice', 'G2-654': 'reading in pairs with a stopwatch', 'G1-680': 'the teacher writes the names of each child\'s languages',
  'G1-685': 'needs crayons in the colours of the boxes and a talk about letters, words and sentences that the teacher leads',
  'G3-693': 'a class discussion', 'G3-695': 'an interview with a partner', 'G3-683': 'an interview', 'G3-694': 'opinions said aloud in the class', 'G3-698': 'a story planned together with the class',
  'G3-659': 'the words are cut out and laid into sentences', 'G3-675': 'eight cards are cut out and stuck on a cluster',
  'G2-666': 'two fairy tales over several pages', 'G2-640': 'joined handwriting: the page shows one school script, the class may write another', 'G2-641': 'joined handwriting',
  'G2-377': 'joined handwriting', 'G2-384': 'joined handwriting', 'G2-385': 'joined handwriting', 'G2-386': 'joined handwriting', 'G2-387': 'joined handwriting', 'G3-401': 'joined handwriting',
  'K-328': 'its pages print other titles than the type (G oder J?)', 'G1-426': 'the title of its pages carries a placeholder letter',
  'G3-315': 'fractions: German schools teach them from Klasse 5', 'G3-316': 'fractions', 'G3-317': 'fractions', 'G3-318': 'fractions', 'G3-319': 'fractions', 'G3-320': 'fractions', 'G3-321': 'fractions', 'G3-322': 'fractions', 'G3-406': 'fractions',
  'G2-319': 'logic grid (as in English)', 'G2-344': 'logic grid', 'G2-345': 'logic grid', 'G3-378': 'logic grid', 'G3-379': 'logic grid', 'G1-349': 'logic grid',
  'G3-355': 'the 24-hour clock (as in English)', 'G2-507': 'chance', 'G2-209': 'adding equal groups again and again: the multiplication pages of the same unit say it better',
  // Sachunterricht (Stage F, 2026-12-08): what a guest teacher cannot do safely or without knowing the class
  'K-702': 'a bean journal over several days', 'G1-760': 'sowing cress and watching it grow', 'G2-682': 'experiments with air', 'G1-630': 'an experiment with a torch',
  'G3-585': 'testing things with a magnet', 'G2-691': 'dissolving things in water', 'G2-600': 'seeds to cut out and a model to build', 'G2-700': 'building a tower', 'G2-701': 'building and testing a car',
  'G3-400': 'the record of an experiment', 'K-384': 'an experiment with water', 'G1-399': 'an experiment with water', 'G2-382': 'an experiment with water', 'K-688': 'watching the wind outside',
  'K-364': 'the weather of a whole week', 'G2-595': 'watching ice melt for an hour', 'G2-596': 'warming and cooling things', 'G2-602': 'counting animals and plants outside', 'G1-634': 'shadows over a whole day',
  'G1-405': 'a plan for a whole week', 'G1-761': 'a plan for a whole week', 'K-706': 'cut and paste', 'G1-388': 'cut and paste', 'G1-389': 'cut and paste',
  'G1-387': 'each child draws its own family', 'K-714': 'each child draws its own family', 'G1-365': 'each child draws what it sorts at home', 'G2-381': 'a research sheet at a pond',
  'G1-657': 'an interview with an older person at home', 'K-726': 'the class votes', 'G3-629': 'the class decides together in groups',
  'G1-651': 'saying no to a touch: the class teacher leads this talk', 'K-707': 'adults a child trusts: the class teacher leads this talk', 'G3-728': 'good and bad secrets: the class teacher leads this talk',
  'G1-766': 'festivals: they belong to their time of the year', 'G3-710': 'festivals of religions: they belong to their time of the year',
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
const strings = readJson(path.join(REPO, 'scripts', 'worksheet-gen', 'i18n', 'strings.de.json'));
const unitsFile = readJson(path.join(C, 'units', 'units.de.json'));
const weeksOf = planWeeks(unitsFile);
const pages = pagesOf('de');
const PAGE_TITLES = readJson(path.join(__dirname, '..', 'page-titles.json')).titles;
const FAMILY = readJson(path.join(__dirname, '..', 'type-families.json')).types;
const keysOf = (f) => [f.family, f.topic].filter(Boolean);
const familyClash = (type, today) => { const a = FAMILY[type]; if (!a) return 'no family known for ' + type; for (const t of today) { const b = FAMILY[t]; if (!b || !keysOf(a).some((k) => keysOf(b).includes(k))) continue; if (a.family === 'reading-comprehension' && b.family === a.family && [a.kind, b.kind].sort().join() === 'info,story') continue; return true; } return false; };
const CAP_CLOSING = 3, CAP_LOWER_G3 = 2;
const KEEP = !process.argv.includes('--fresh');
const file = readJson(OUT);
const fixed = file.packs.filter((p) => p.position !== 'week');
const before = new Map(file.packs.filter((p) => p.position === 'week').map((p) => [p.id, p]));
const problems = [];

/** the assembler's way of handing out pages (scripts/sub-plans/assemble.js): core (or hard), then hard, then easy */
let GRADE = '';
const freeOf = (used) => (y) => !used.has(y.slug) && !HOLIDAY_PAGE.test(y.slug) && !SKIP_PAGE.has(y.slug);
const NOT_EXIT = (list, ok) => require('../assemble.js').notExit('de', unitsFile.units, GRADE, list, ok, list.find(ok));   // never the exit sheet of a lesson of the class (fresh-copies.json `exit`)
function takePages(used, type, level) {
  const pg = pages.get(type);
  const pick = (r) => { const x = NOT_EXIT(pg[r], freeOf(used)); if (x) used.add(x.slug); return x ? x.slug : null; };
  const up = level === 'hard';
  const core = pick(up ? 'hard' : 'core');
  if (!core) return null;
  return { core, hard: up ? null : pick('hard'), easy: pick(up ? 'core' : 'easy') };
}
const hasPage = (used, type) => { const pg = pages.get(type); return !!pg && !!NOT_EXIT(pg.core, freeOf(used)); };

const weekPacks = [], plan = [], report = {};
const TYPES_TAKEN = new Set(), POINTS_TAKEN = new Set(), REUSE = Number((process.argv.find((a) => a.startsWith('--reuse=')) || '=40').split('=')[1]);
// Mathe and Deutsch of every Klasse first, Sachunterricht after them (Stage F, 2026-12-08): the Sachunterricht lessons
// stand at the end of the file, so the Mathe and Deutsch lessons get the same pages as before they existed; the pages
// handed out and the phase counts stay one per Klasse across the three subjects
const ORDER = [['1', 'math'], ['1', 'literacy'], ['2', 'math'], ['2', 'literacy'], ['3', 'math'], ['3', 'literacy'], ['1', 'sachunterricht'], ['2', 'sachunterricht'], ['3', 'sachunterricht'], ['K', 'vorschule']];
const KLASSE = new Map();
for (const [grade, subject] of ORDER) {
  GRADE = grade;
  if (!KLASSE.has(grade)) {
    const used = new Set();
    for (const d of fixed.filter((x) => String(x.grade) === grade)) for (const b of d.blocks) takePages(used, b.type, b.level);
    KLASSE.set(grade, { used, kindTypeUses: new Map() });
  }
  const { used, kindTypeUses } = KLASSE.get(grade);
  {
    const S = SUBJECTS[subject];
    // one lesson for every SCHOOL week: a German school year has at most 40 (2026-12-17: the Sachunterricht plans hold the
    // units of three Länder curricula, up to 110 weeks of lessons, from which a teacher chooses; a year has no week 41)
    // Vorschule: the weeks of the longer of its two plans (Mathe, Sprache)
    const planOfWeeks = (s) => unitsFile.plans.find((p) => p.id === 'plan-' + grade.toLowerCase() + '-' + s).weeks;
    const N = Math.min(40, subject === 'vorschule' ? Math.max(planOfWeeks('math'), planOfWeeks('literacy')) : planOfWeeks(subject));
    const pool = parsePool(grade, subject);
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
    if (problems.length) continue;
    const firstWeek = new Map();
    for (const e of pool) if (!firstWeek.has(e.point)) { let f = null; for (let w = 1; w <= N; w++) if (!refused(points.get(e.point), grade, 'week', weeksOf, w)) { f = w; break; } firstWeek.set(e.point, f); }
    const lastUse = new Map(), entryUses = new Map(), typeUses = new Map();
    let prev = new Set();
    for (let w = 1; w <= N; w++) {
      const today = new Set(), todayTypes = [], todayKinds = new Set(), blocks = [];
      // a re-run keeps the type each slot had in the lessons already reviewed (defs/de.json before this run) wherever
      // that type is still allowed, so a pool change moves only the slots it touches (--fresh: choose every slot anew)
      const was = (before.get(S.id + grade.toLowerCase() + '-woche-' + w) || { blocks: [] }).blocks;
      for (const [kinds, main, minutes] of SLOTS[subject]) {
        const keep = KEEP ? (was[blocks.length] || {}).type : null;
        const allowedKinds = subject === 'vorschule' && main ? [w % 2 ? 'math' : 'sprache'] : kinds.split('|');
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
          // Sachunterricht: the school year in which a German plan teaches the point (a Kindergarten point of the US
          // catalogue that the Klasse 1 plan teaches is Klasse 1 content here)
          const taughtIn = subject === 'sachunterricht' || subject === 'vorschule' ? ((weeksOf.get(e.point) || {}).grade || points.get(e.point).grade) : points.get(e.point).grade;
          const fresh = w - f <= 3 && taughtIn === grade && !(taughtIn === '1' && f === 1);
          // a type that already has its script (in any Klasse) comes before a new one: fewer scripts, each read from its pages
          const score = (main ? (fresh ? 200 : 0) : (fresh ? 8 : 0)) + Math.min(gap, 14) * 3 + (lastUse.has(e.point) ? 0 : 6) + ((TYPES_TAKEN.has(e.type) ? REUSE : 0) + (POINTS_TAKEN.has(e.point) ? REUSE : 0)) * (main ? 1 : 2) - e.order * 0.01 + (keep && keep === e.type ? 10000 : 0)
            // Sachunterricht: a type the lessons of the Klasse already had waits behind one they had less often, so the
            // same sorting page does not open lesson after lesson
            - (subject === 'sachunterricht' ? (typeUses.get(e.type) || 0) * 80 : 0);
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
        today.add(e.point); todayTypes.push(e.type); todayKinds.add(e.kind); lastUse.set(e.point, w); entryUses.set(e, (entryUses.get(e) || 0) + 1); typeUses.set(e.type, (typeUses.get(e.type) || 0) + 1);
        kindTypeUses.set(e.kind + ' ' + e.type, (kindTypeUses.get(e.kind + ' ' + e.type) || 0) + 1);
        const printed = PAGE_TITLES[pg.core];
        blocks.push({ key: e.kind, minutes, point: e.point, type: e.type, ...(printed ? { title: printed } : {}) });
        plan.push({ grade, subject, week: w, key: e.kind, minutes, point: e.point, type: e.type, ...pg });
        R.points.add(e.point); R.types.add(e.type); TYPES_TAKEN.add(e.type); POINTS_TAKEN.add(e.point);
      }
      prev = today;
      R.days++;
      const id = S.id + grade.toLowerCase() + '-woche-' + w;
      if (subject === 'vorschule') {
        weekPacks.push({
          id, slug: 'vertretung-vorschule-woche-' + w, status: (before.get(id) || {}).status || 'pilot', grade, position: 'week', week: w, form: 'lesson', subject,
          title: 'Vertretung in der Vorschulgruppe: Woche ' + w,
          metaTitle: 'Vertretung Vorschule, Woche ' + w + ': Wiederholung',
          metaDescription: 'Vertretung für die Vorschulgruppe in Woche ' + w + ' des Kita-Jahres: ' + blocks.length + ' Blätter, die nur Bekanntes wiederholen, für 45 Minuten, mit Ablauf für die Vertretung.',
          blocks,
        });
        continue;
      }
      weekPacks.push({
        id, slug: 'vertretungsstunde-' + S.slug + '-klasse-' + grade + '-woche-' + w, status: (before.get(id) || {}).status || 'live', grade, position: 'week', week: w, form: 'lesson', subject,
        title: 'Vertretungsstunde ' + S.word + ' Klasse ' + grade + ': Woche ' + w,
        metaTitle: 'Vertretungsstunde ' + S.word + ' Klasse ' + grade + ', Woche ' + w + ': Wiederholung',
        metaDescription: 'Vertretungsstunde ' + S.word + ' für Klasse ' + grade + ' in Woche ' + w + ' des Schuljahres: ' + blocks.length + ' Arbeitsblätter, die nur Gelerntes wiederholen, für 45 Minuten, mit Ablauf für die Vertretung.',
        blocks,
      });
    }
  }
}
for (const p of weekPacks) { if (p.metaTitle.length > 70) problems.push(p.id + ': metaTitle has ' + p.metaTitle.length + ' characters'); if (p.metaDescription.length < 110 || p.metaDescription.length > 170) problems.push(p.id + ': the meta description has ' + p.metaDescription.length + ' characters'); }
if (problems.length) { for (const p of problems) console.log('FAIL  ' + p); console.log(problems.length + ' problem(s); nothing written'); process.exit(1); }

for (const [k, R] of Object.entries(report)) console.log('Klasse ' + k + ': ' + R.days + ' lessons, ' + R.points.size + ' points, ' + R.types.size + ' worksheet types, main page taught in the last four weeks in ' + R.fresh + (R.ranOut.size ? '; ran out of pages: ' + [...R.ranOut].sort().join(', ') : ''));
fs.mkdirSync(path.join(REPO, 'out', 'sub-plans'), { recursive: true });
fs.writeFileSync(path.join(REPO, 'out', 'sub-plans', 'weeks-plan-de.json'), JSON.stringify(plan, null, 1) + '\n');
if (PLAN_ONLY) { console.log('plan only: out/sub-plans/weeks-plan-de.json (' + plan.length + ' blocks); nothing written'); process.exit(0); }
fs.writeFileSync(OUT, JSON.stringify({ $comment: file.$comment, packs: fixed.concat(weekPacks) }, null, 1) + '\n');
console.log('de: ' + fixed.length + ' lessons kept, ' + weekPacks.length + ' week lessons → ' + path.relative(REPO, OUT));
