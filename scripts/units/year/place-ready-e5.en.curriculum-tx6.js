#!/usr/bin/env node
/**
 * English E5, Texas batch TX6 (2026-12-16): part 4 of the TX5 placement. The 22 new English pre-K page types K-870 to
 * K-891 (Level Set ycj; points by scripts/units/year/add-points-tx6.en.js; K-882 joins K:write-my-name, K-887
 * K:me-and-a-friend) become preschool theme lessons in the P units their rows name (tx6/work/types-table.js), each at
 * the end of the daily block it fits: literacy (talk, words, sounds, writing), math (counting, capacity, my day),
 * science (feelings and friends, the bakery, technology, the flags: the block where the theme weeks teach social and
 * social-emotional lessons) and motor (clean-up: put the tools of the motor block back). Each lesson hands out exact
 * published pages: the level 1 page, and the level 2 or level 3 page too where the PK4 outcome is met only there
 * (counting to 30; the past tense and pronouns; revising and editing the class note; the birthday month; the hello of
 * home; the words for each listener; writing for four reasons; writing one's name alone; the one-sound pairs). A page
 * is handed out once in the year. Every lesson has its teacher note: scripts/units/notes/en-curriculum-tx6.js.
 *
 *   A daily block now holds at most FOUR lessons (scripts/units/assemble.js; was three since TX5): five blocks need a
 *   fourth (school literacy and science, all about me literacy, post office literacy, friendship science). A theme
 *   unit keeps its one or two weeks, so the preschool plan keeps its weeks (proved below). K-871 (clean-up) sits in
 *   the motor block of School, whose science block is full with the flags. K-891 (the two flags) is a Texas page; it
 *   is taught to every English class and its note says how a class outside Texas uses it.
 *
 *   node scripts/units/year/place-ready-e5.en.curriculum-tx6.js        (refuses to run twice; checks before it writes)
 * Then: notes/apply.js · assemble --loc=en · apply-pacing-to-defs · assemble --loc=en · gates · coverage --loc=en ·
 * curriculum-breadth · status.
 */
'use strict';
const fs = require('fs');
const path = require('path');
const REPO = path.join(__dirname, '..', '..', '..');
const file = (f) => path.join(REPO, f);
const read = (f) => fs.readFileSync(file(f), 'utf8');
const jsonLike = (raw, obj) => {   // keeps the file's indent and line ends
  const indent = (/^\{\r?\n(\s+)"/.exec(raw) || [, ' '])[1];
  let out = JSON.stringify(obj, null, indent); if (raw.includes('\r\n')) out = out.replace(/\n/g, '\r\n');
  return out + (/\r?\n$/.test(raw) ? (raw.includes('\r\n') ? '\r\n' : '\n') : '');
};
const NOTES_FILE = 'scripts/units/notes/en-curriculum-tx6.js';
const TYPES = require('C:/Users/rkgen/lcs-stage-d/stage-f/curr-en/tx6/work/types-table.js');
const MAX_BLOCK = 4;
const THEME_STRANDS = ['literacy', 'math', 'science', 'motor'];
// T(unit, block, point, type, pages, titles): a new lesson at the end of its block, id <point>#p-<theme>; a lesson of
// two or three pages gives each page its own label (the titles field), as the clothes lesson does
const T = (unit, strand, point, type, pages, titles) => ({ unit, type, lesson: Object.assign({ strand, point, id: point + '#' + unit.replace(/^p-theme-/, 'p-'), pages }, titles ? { titles: Object.fromEntries(pages.map((p, i) => [p, titles[i]])) } : {}) });
const THEME = [
  T('p-theme-school', 'literacy', 'K:voice-that-fits', 'K-874', ['read-and-do-easy-k874-2', 'read-and-do-hard-k874-3'], ["Inside Voice, Outside Voice: Which Voice Fits?","Inside Voice, Outside Voice: Who Is There, and Where?"]),
  T('p-theme-school', 'science', 'K:our-two-flags', 'K-891', ['visual-discrimination-easy-k891-2']),
  T('p-theme-school', 'motor', 'K:put-materials-back', 'K-871', ['matching-easy-k871-2']),
  T('p-theme-all-about-me', 'literacy', 'K:write-my-name', 'K-882', ['letter-tracing-easy-k882-2', 'letter-tracing-k882'], ["My Name: Trace It and Copy It","My Name: Write It by Myself"]),
  T('p-theme-all-about-me', 'science', 'K:me-and-a-friend', 'K-887', ['all-about-me-easy-k887-5', 'all-about-me-k887'], ["Like Me, Different From Me: Me and a Friend","Like Me, Different From Me: Hello and Breakfast"]),
  T('p-theme-feelings', 'science', 'K:feelings-and-what-helps', 'K-872', ['feelings-easy-k872-4']),
  T('p-theme-family', 'math', 'K:my-day', 'K-886', ['calendar-easy-k886-2', 'calendar-hard-k886-3'], ["My Day: Morning, Afternoon, Night","My Day: Before Lunch and My Birthday"]),
  T('p-theme-farm', 'literacy', 'K:same-or-different-words', 'K-876', ['phonological-awareness-easy-k876-6', 'phonological-awareness-hard-k876-11'], ["Same or Different? Listen to the Words","Same or Different? Circle the Word You Hear"]),
  T('p-theme-construction', 'science', 'K:keep-trying', 'K-870', ['feelings-easy-k870-4']),
  T('p-theme-pets', 'literacy', 'K:say-it-right', 'K-875', ['singular-plural-easy-k875-6', 'singular-plural-k875', 'singular-plural-hard-k875-11'], ["Say It Right: One or More?","Say It Right: What Happened Yesterday","Say It Right: Her, His and They"]),
  T('p-theme-thanksgiving', 'literacy', 'K:class-thank-you-note', 'K-880', ['picture-writing-easy-k880-2', 'picture-writing-hard-k880-6'], ["Our Class Thank-You Note: My Idea","Our Class Thank-You Note: We Made It Better"]),
  T('p-theme-cooking-baking', 'science', 'K:pretend-bakery', 'K-888', ['money-easy-k888-8']),
  T('p-theme-space', 'literacy', 'K:label-first-sounds', 'K-883', ['beginning-sounds-easy-k883-4']),
  T('p-theme-space', 'science', 'K:digital-tools-safely', 'K-889', ['matching-easy-k889-2']),
  T('p-theme-winter', 'math', 'K:count-to-30', 'K-884', ['counting-pictures-easy-k884-6', 'counting-pictures-k884'], ["Count to 30: First to 20","Count to 30: All the Way to 30"]),
  T('p-theme-post-office', 'literacy', 'K:write-for-a-reason', 'K-879', ['pre-writing-easy-k879-2', 'pre-writing-k879'], ["Write It My Way: A Card and a Sign","Write It My Way: Four Reasons to Write"]),
  T('p-theme-friendship-valentines', 'science', 'K:solve-a-toy-problem', 'K-873', ['feelings-easy-k873-2']),
  T('p-theme-plants-gardens', 'literacy', 'K:two-words-make-one', 'K-877', ['compound-words-easy-k877-7']),
  T('p-theme-spring-babies-birds', 'literacy', 'K:share-and-celebrate', 'K-881', ['picture-writing-easy-k881-2']),
  T('p-theme-ocean', 'science', 'K:we-found-out', 'K-890', ['picture-writing-easy-k890-6']),
  T('p-theme-beach-summer', 'literacy', 'K:push-the-sounds', 'K-878', ['sound-boxes-easy-k878-6']),
  T('p-theme-beach-summer', 'math', 'K:which-holds-more', 'K-885', ['measurement-easy-k885-6']),
];
// the check part lines (gate T20): each TX6 type with check cards (scripts/worksheet-gen/types/_shared/en-check-items-tx6.js)
const CHECK_TYPES = ['K-870', 'K-871', 'K-872', 'K-873', 'K-874', 'K-875', 'K-876', 'K-877', 'K-878', 'K-883', 'K-884', 'K-885', 'K-886', 'K-887', 'K-888', 'K-889', 'K-891'];
const INSTRUCTION = 'Listen as your teacher reads each question and its answers. Circle the right answer.';

// ---- everything is read and checked first
const notes = require(file(NOTES_FILE)).points;
const newTheme = THEME.map((x) => x.lesson);
{ // every TX6 type is handed out exactly once, in the unit its row names
  const given = new Map(THEME.map((x) => [x.type, x.unit]));
  if (given.size !== TYPES.length || THEME.length !== TYPES.length) throw new Error(given.size + ' TX6 types placed; the table has ' + TYPES.length);
  for (const t of TYPES) if (given.get(t.id) !== t.unit) throw new Error(t.id + ' is placed in ' + given.get(t.id) + ', its row names ' + t.unit);
}
const TICK_AS_MARK = /\btick(ed|ing)?\b(?! (bite|check|hides|bit))(?=\s+(the|a|an|each|every|one|all|what|your|it|them|off|box|mark)\b)|\bticked\b|\bticking\b|\btick marks?\b/i;
for (const l of newTheme) {
  const k = l.id, n = notes[k];
  if (!n || !n.title || !n.objective || !n.routine || !n.note || !n.note.mistake || !n.note.words || !n.note.watch) throw new Error('no whole teacher note of ' + k + ' in ' + NOTES_FILE);
  const all = [n.title, n.objective, n.routine, n.note.mistake, n.note.words, n.note.watch].concat(n.week || [], n.check || []).join(' ');
  if (/[‘’“”]/.test(all)) throw new Error('the note of ' + k + ' has curly quotation marks');
  if (/\bfree\b|Premium/i.test(all) || TICK_AS_MARK.test(all)) throw new Error('the note of ' + k + ' says free, Premium or tick as a mark');
  if (/\b(colour|favourite|centre|practise|maths)\b/i.test(all)) throw new Error('the note of ' + k + ' is not in American English');
  if (n.routine.length < 120 || n.routine.length > 450) throw new Error('the routine of ' + k + ': ' + n.routine.length + ' characters (120 to 450)');
  const len = n.objective.length + n.note.mistake.length + n.note.words.length + n.note.watch.length + n.routine.length;
  if (len > 1900) throw new Error('the note of ' + k + ' has ' + len + ' letters');
  const weeks = JSON.parse(read('frontend/content/units/defs/en.json')).units.find((u) => u.id === THEME.find((x) => x.lesson === l).unit).weeks;
  if (!n.week || n.week.length !== 5 * weeks || !n.check || n.check.length > 90 || n.week.some((s) => s.length > 110)) throw new Error(k + ': a theme lesson needs its week (5 lines a week, each 110 or fewer) and its check (90 or fewer)');
}
if (Object.keys(notes).length !== newTheme.length) throw new Error(NOTES_FILE + ' holds ' + Object.keys(notes).length + ' notes for ' + newTheme.length + ' lessons');
const allPts = new Map(JSON.parse(read('frontend/content/teaching-graph/points.json')).points.map((p) => [p.id, p]));
const published = new Set(read('out/teaching-graph/decks.tsv').split(/\r?\n/).filter((r) => r.startsWith('en\t')).map((r) => r.split('\t')[1]));
const typeOfPage = (slug) => { const m = /-(k|g\d)(\d{3})(?:-\d+)?(?:-[a-z])?$/.exec(slug); return m && (m[1] === 'k' ? 'K' : 'G' + m[1][1]) + '-' + m[2]; };
const levelOfPage = (slug) => (/-easy-[kg]\d/.test(slug) ? 1 : /-hard-[kg]\d/.test(slug) ? 3 : 2);
for (const x of THEME) {
  const p = allPts.get(x.lesson.point); if (!p) throw new Error('no teaching point ' + x.lesson.point);
  if (!p.types.includes(x.type)) throw new Error(x.type + ' is not a type of ' + x.lesson.point);
  if (!x.lesson.pages.length || x.lesson.pages.length > 3) throw new Error(x.lesson.id + ': 1 to 3 pages');
  for (const s of x.lesson.pages) {
    if (!published.has(s)) throw new Error(s + ' is not a published English page');
    if (typeOfPage(s) !== x.type) throw new Error(s + ' is not a page of ' + x.type);
  }
  if (x.lesson.pages.length > 1 && (!x.lesson.titles || Object.keys(x.lesson.titles).length !== x.lesson.pages.length || new Set(Object.values(x.lesson.titles)).size !== x.lesson.pages.length)) throw new Error(x.lesson.id + ': each page needs a label of its own');
  if (levelOfPage(x.lesson.pages[0]) !== 1) throw new Error(x.lesson.id + ': its first page is not the level 1 page');
  const lv = x.lesson.pages.map(levelOfPage); if (lv.some((v, i) => i && v <= lv[i - 1])) throw new Error(x.lesson.id + ': the pages do not rise in level');
}
const out = [];
{
  const f = 'frontend/content/units/defs/en.json', raw = read(f), defs = JSON.parse(raw);
  const unit = (id) => { const u = defs.units.find((x) => x.id === id); if (!u) throw new Error('no unit ' + id); return u; };
  const taught = new Set(defs.units.flatMap((u) => u.lessons.map((l) => l.id || l.point)));
  for (const l of newTheme) if (taught.has(l.id)) throw new Error(l.id + ' is taught already: this script ran before');
  const used = new Map(defs.units.flatMap((u) => u.lessons.flatMap((l) => (l.pages || []).map((s) => [s, u.id]))));
  for (const l of newTheme) for (const s of l.pages) if (used.has(s)) throw new Error(s + ' is handed out by ' + used.get(s));
  const plan = defs.plans.find((p) => p.id === 'plan-p-theme'); if (!plan) throw new Error('no plan plan-p-theme');
  const planWeeks = () => plan.units.reduce((s, u) => s + (unit(u).weeks || 0), 0);
  const weeksBefore = planWeeks();
  const before = new Map(defs.units.map((u) => [u.id, JSON.stringify(u.lessons)]));
  for (const x of THEME) {
    const u = unit(x.unit); if (u.subject !== 'theme' || !plan.units.includes(u.id)) throw new Error(x.unit + ' is no theme unit of the preschool plan');
    const at = u.lessons.map((y) => y.strand).lastIndexOf(x.lesson.strand); if (at < 0) throw new Error(x.unit + ' has no ' + x.lesson.strand + ' block');
    u.lessons.splice(at + 1, 0, JSON.parse(JSON.stringify(x.lesson)));
  }
  const full = [];
  for (const u of defs.units.filter((y) => y.subject === 'theme')) {
    const strands = u.lessons.map((y) => y.strand), idx = strands.map((s) => THEME_STRANDS.indexOf(s));
    if (!idx.every((v, i) => v >= 0 && (i === 0 || v >= idx[i - 1]))) throw new Error(u.id + ': the blocks are out of order: ' + strands.join(', '));
    for (const s of THEME_STRANDS) { const n = strands.filter((y) => y === s).length; if (n > MAX_BLOCK) throw new Error(u.id + ': the ' + s + ' block has ' + n + ' lessons'); if (n === MAX_BLOCK) full.push(u.id.replace('p-theme-', '') + ' ' + s); }
  }
  // proof: every lesson that was there keeps its definition and its order
  const added = new Set(newTheme.map((l) => l.id));
  for (const u of defs.units) {
    if (JSON.stringify(u.lessons.filter((l) => !added.has(l.id))) !== before.get(u.id)) throw new Error('a lesson of ' + u.id + ' changed');
    if (u.lessons.some((l) => added.has(l.id))) console.log(u.id + ': ' + u.lessons.map((l) => l.strand[0] + ' ' + (l.id || l.point).replace(/#p-[a-z-]+$/, '').replace(/^K:/, '') + (added.has(l.id) ? ' (new)' : '')).join(' · '));
  }
  if (planWeeks() !== weeksBefore) throw new Error('the preschool plan changed its weeks');
  console.log('blocks with four lessons: ' + full.join(', ') + '; plan-p-theme weeks ' + weeksBefore + ' -> ' + planWeeks());
  out.push([f, jsonLike(raw, defs)]);
}
{ // the check part lines: added after the last line of `instruction`, the file's own indent and line ends
  const f = 'scripts/assessments/lists/en.json', raw = read(f), j = JSON.parse(raw);
  for (const t of CHECK_TYPES) if (j.instruction[t]) throw new Error('the check part line of ' + t + ' is there already');
  const cards = read('scripts/worksheet-gen/types/_shared/en-check-items-tx6.js');
  for (const t of CHECK_TYPES) if (!cards.includes("'" + t + "'")) throw new Error(t + ' has no check cards');
  const keys = Object.keys(j.instruction), last = keys[keys.length - 1];
  const nl = raw.includes('\r\n') ? '\r\n' : '\n';
  const m = new RegExp('(\\n([ \\t]*)"' + last + '": ' + JSON.stringify(j.instruction[last]).replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')(\\r?\\n)').exec(raw);
  if (!m) throw new Error('the last instruction line of ' + f + ' is not found');
  const lines = CHECK_TYPES.map((t) => m[2] + JSON.stringify(t) + ': ' + JSON.stringify(INSTRUCTION)).join(',' + nl);
  const text = raw.slice(0, m.index) + m[1] + ',' + nl + lines + m[3] + raw.slice(m.index + m[0].length);
  const back = JSON.parse(text); if (Object.keys(back.instruction).length !== keys.length + CHECK_TYPES.length) throw new Error('the check part lines did not land');
  out.push([f, text]);
}
// ---- then everything is written
for (const [f, text] of out) fs.writeFileSync(file(f), text);
console.log(newTheme.length + ' theme lessons placed (' + newTheme.reduce((s, l) => s + l.pages.length, 0) + ' pages); ' + CHECK_TYPES.length + ' check part lines added');
