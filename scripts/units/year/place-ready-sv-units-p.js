#!/usr/bin/env node
/**
 * Daily Teaching System, Swedish förskola (2026-12-22, batch sv-units-p): the theme year, 36 units of one or two weeks
 * and the year plan plan-p-theme, from the list frontend/content/units/lists/sv-forskola-teman.json into
 * frontend/content/units/defs/sv.json.
 *
 *  - A theme lesson hands out exact pages. 184 lessons of the list name them; the 50 lessons on the new pages (Level Set
 *    yhe) name a type, and this script takes its three levels, one copy each. Copies: level 1 = 6-10, level 2 = 1-5,
 *    level 3 = 11-15. Blad 1 is the first of each level, blad 2 the second: a type that stands in two themes prints
 *    the season by blad (odd: höst, pepparkakor, stövlar, torn; even: vår, semla, vantar, stock), see BLAD.
 *  - A page that is not online stops the script (nothing is written); --list shows what is missing.
 *  - A lesson names ONE goal of Lpfö 18 (part 2) and prints it in the words of the curriculum: scripts/units/year/sv-forskola-goals.json
 *    {lesson: {id, text}}. The registry must hold the goal for the point; a row that only prepares is taught in the lesson that
 *    works towards it (standardsRel). No Lgr22 line is ever shown on a preschool lesson.
 *  - PAGE_TITLES: a sheet of the maze and tracing sets is named by what is on it, not by the set's first sheet.
 *  - The words of a lesson (title, objective, routine, week, check, note) are in scripts/units/notes/sv-theme-p*.js.
 *
 *   node scripts/units/year/place-ready-sv-units-p.js             writes; refuses a second run
 *   … --replace      takes out the theme units and their plan and writes them again (a unit keeps its status)
 *   … --list         the lessons with their pages, and every page that is not online; nothing written
 *   … --defs=FILE --decks=FILE     another defs file or catalogue table (the proof on a copy)
 */
'use strict';
const fs = require('fs');
const path = require('path');
const { pagesOf } = require('../catalog.js');
const REPO = path.join(__dirname, '..', '..', '..');
const file = (f) => path.join(REPO, f);
const J = (f) => JSON.parse(fs.readFileSync(f, 'utf8'));
const arg = (k) => { const a = process.argv.find((x) => x.startsWith('--' + k + '=')); return a ? a.split('=').slice(1).join('=') : null; };
const has = (k) => process.argv.includes('--' + k);
const DF = arg('defs') || file('frontend/content/units/defs/sv.json');
/** sv-theme-1 … sv-theme-19 of the list → the types that were made for them */
const typeOfNeed = (n) => 'K-' + (140 + Number(/^sv-theme-(\d+)$/.exec(n)[1]));
/** the theme that takes the second blad of its type (the other theme, or the only one, takes the first) */
const BLAD = { 'P:baking-steps#forskola-bageri-och-semlor': 2, 'P:forest-bingo#forskola-vartecken': 2 };
/** the drawing pages print the figure in their title ("Rita {L} av enkla former"): the lesson names it */
const LABEL = {
  'rita-steg-for-steg-latt-k402-2': 'Rita en nalle steg för steg', 'rita-steg-for-steg-latt-k401-2': 'Rita en katt steg för steg', 'rita-steg-for-steg-latt-k402-4': 'Rita en båt steg för steg',
  'rita-steg-for-steg-latt-k401-4': 'Rita en ko steg för steg', 'rita-steg-for-steg-latt-k403-7': 'Rita färdigt grodan', 'rita-steg-for-steg-latt-k403-2': 'Rita färdigt tåget',
};
const PAGE_TITLES = {
  'labyrintpyssel-latt-k405-4': 'Labyrint: ekorren och kotten', 'labyrintpyssel-k405-15': 'Labyrint: musen och pumpan', 'labyrintpyssel-latt-k405-6': 'Labyrint: pulkan och stugan',
  'labyrintpyssel-latt-k405-3': 'Labyrint: snigeln och jordgubben', 'labyrintpyssel-latt-k405-8': 'Labyrint: brandmannen och bilen', 'labyrintpyssel-latt-k407-3': 'Labyrint: båten till ön', 'labyrintpyssel-latt-k413-5': 'Labyrint i havet',
  'spara-bilder-latt-k423-2': 'Spåra höstlöven', 'spara-bilder-latt-k430-3': 'Spåra former: huset', 'spara-bilder-latt-k429-2': 'Spåra bilden: bakdag före jul', 'spara-bilder-latt-k429-5': 'Spåra bilden: julfest',
  'spara-bilder-latt-k418-5': 'Spåra bilden: en regnig dag', 'spara-bilder-latt-k425-2': 'Spåra bilden: badstund', 'spara-bilder-latt-k419-3': 'Spåra bilden: raketen', 'spara-bilder-latt-k432-2': 'Stor, mellanstor och liten: delfinen och valen',
  'spara-bilder-latt-k420-3': 'Spåra bilden: ankan och fjärilen', 'spara-bilder-latt-k431-2': 'Spåra bilden: glassdag',
  'diagram-latt-k726-9': 'Vi röstar', 'diagram-latt-k726-10': 'Vi röstar', 'sortera-i-naturen-latt-k973-7': 'Småkryp på gården', 'sortera-i-naturen-latt-k973-6': 'Småkryp på gården',
};
/** the ingress on the page says what the children do (review 2026-12-22) */
const META = {
  'Min familj och mitt hem': ['visar en sak hemifrån, kryper in i lådan', 'berättar om en vana hemma, kryper in i lådan'],
  Advent: ['tänder ett ljus i taget', 'räknar adventsljusen'],
};
const LEVELS = [['easy', 5, 'lätt'], ['core', 0, 'mellan'], ['hard', 10, 'svår']];
const STRANDS = ['literacy', 'math', 'science', 'motor'];
const PLAN = {
  id: 'plan-p-theme', slug: 'temaplanering-forskola', grade: 'P', subject: 'theme',
  title: 'Förskolans temaår', metaTitle: 'Temaplanering för förskolan: {units} teman, augusti till juni',
  metaDescription: '{units} teman för förskolan i årets ordning, från välkomsten i augusti till midsommar: lek, sånger, utelek och utskrivbara blad för barn 3–5 år.',
};

const list = J(file('frontend/content/units/lists/sv-forskola-teman.json'));
const points = new Map(J(file('frontend/content/teaching-graph/points.json')).points.map((p) => [p.id, p]));
const GOALS = J(arg('goals') || file('scripts/units/year/sv-forskola-goals.json'));
const cw = J(arg('crosswalk') || file('frontend/content/curricula/sv/crosswalk.json')).points;
const strings = J(file('scripts/worksheet-gen/i18n/strings.sv.json'));
const pages = pagesOf('sv', arg('decks') ? fs.readFileSync(arg('decks'), 'utf8') : undefined);
const live = new Set([...pages.values()].flatMap((t) => LEVELS.flatMap(([r]) => t[r].map((x) => x.slug))));
const problems = [], missing = [], noLine = [], out = [], used = new Map();

const copyIn = (type, rung, copy) => {
  const re = new RegExp('-' + type.toLowerCase().replace('-', '') + (copy === 1 ? '' : '-' + copy) + '$');
  return ((pages.get(type) || {})[rung] || []).find((x) => re.test(x.slug));
};
const lessonOf = (u, p) => {
  const id = p.point + '#' + p.id, P = points.get(p.point), l = { strand: p.strand, point: p.point, id };
  if (!P) { problems.push('no teaching point ' + p.point); return l; }
  if (p.pages) {
    l.pages = p.pages.slice();
    for (const s of l.pages) if (!live.has(s)) missing.push(id + ' ' + s);
    const own = Object.fromEntries(l.pages.filter((x) => LABEL[x] || PAGE_TITLES[x]).map((x) => [x, LABEL[x] || PAGE_TITLES[x]]));
    if (p.titles || Object.keys(own).length) l.titles = Object.assign({}, p.titles, own);
  } else {
    const type = p.needs ? typeOfNeed(p.needs) : p.types[0], blad = BLAD[id] || 1;
    const name = strings[type] && strings[type].title;
    if (!(P.types || []).includes(type)) problems.push(id + ': ' + type + ' is not a type of ' + p.point);
    if (!name) problems.push(id + ': no Swedish title of ' + type);
    l.pages = []; l.titles = {};
    for (const [rung, base, word] of LEVELS) {
      const x = copyIn(type, rung, base + blad);
      if (!x) { missing.push(id + ' ' + type + ' ' + rung + ' copy ' + (base + blad)); continue; }
      l.pages.push(x.slug); l.titles[x.slug] = String(name).replace(/[:?!.]?\s*$/, (m) => (/[?!]/.test(m) ? m.trim() : '')) + ' (' + word + ')';
    }
  }
  for (const s of l.pages) { if (used.has(s)) problems.push(s + ' is handed out by ' + used.get(s) + ' and ' + id); used.set(s, id); }
  const rel = new Map((((cw[p.point] || {}).rows) || []).filter((r) => /^LPFO\./.test(r.id)).map((r) => [r.id, r.rel]));
  const goal = GOALS[id];
  if (!goal) { problems.push(id + ': no goal of Lpfö 18'); return l; }
  l.standards = rel.has(goal.id) ? [goal.id] : [];
  if (rel.has(goal.id) && rel.get(goal.id) !== 'teaches') l.standardsRel = { [goal.id]: 'teaches' };
  l.goal = goal.text;
  if (!l.standards.length) noLine.push(id);
  return l;
};

const defs = J(DF);
const ids = new Set(list.units.map((u) => u.id));
const status = new Map(defs.units.filter((u) => ids.has(u.id)).map((u) => [u.id, u.status]));
if (status.size && !has('replace') && !has('list')) { console.error('the theme units exist: this script ran before (--replace)'); process.exit(1); }
defs.units = defs.units.filter((u) => !ids.has(u.id));
defs.plans = defs.plans.filter((p) => p.id !== PLAN.id);
const slugs = new Set(defs.units.map((u) => u.slug)), metaUsed = [];
for (const u of list.units) {
  if (slugs.has(u.slug)) problems.push(u.id + ': the address ' + u.slug + ' exists'); slugs.add(u.slug);
  const lessons = u.points.map((p) => lessonOf(u, p));
  const strands = lessons.map((l) => STRANDS.indexOf(l.strand));
  if (strands.some((s, i) => s < 0 || (i && s < strands[i - 1])) || new Set(strands).size !== 4) problems.push(u.id + ': the blocks are not ' + STRANDS.join(', '));
  out.push({ id: u.id, slug: u.slug, status: status.get(u.id) || 'live', grade: 'P', subject: 'theme', month: u.month, title: u.title, metaTitle: u.metaTitle, metaDescription: META[u.title] ? u.metaDescription.replace(META[u.title][0], () => { metaUsed.push(u.title); return META[u.title][1]; }) : u.metaDescription, weeks: u.weeks, lessons });
}
for (const t of Object.keys(META)) if (!metaUsed.includes(t)) problems.push('the ingress of ' + t + ' has changed');
for (const s of [...Object.keys(LABEL), ...Object.keys(PAGE_TITLES)]) if (!used.has(s)) problems.push('a title for a page no lesson hands out: ' + s);
if (has('list')) for (const u of out) { console.log('\n' + u.id + '  ' + u.month + '  ' + u.weeks + 'v'); for (const l of u.lessons) console.log('  ' + l.strand.padEnd(9) + l.id + '  ' + l.pages.join(' + ') + '  [' + l.standards.join(' ') + ']'); }
if (noLine.length) console.log('lessons without a line of Lpfö 18 in the crosswalk (' + noLine.length + '): ' + noLine.join(' · '));
if (problems.length) console.log('PROBLEMS (' + problems.length + ')\n  ' + problems.join('\n  '));
if (missing.length) console.log('NOT ONLINE (' + missing.length + ')\n  ' + missing.slice(0, 20).join('\n  ') + (missing.length > 20 ? '\n  …' : ''));
const n = out.reduce((a, u) => a + u.lessons.length, 0);
console.log(out.length + ' units, ' + out.reduce((a, u) => a + u.weeks, 0) + ' weeks, ' + n + ' lessons, ' + used.size + ' pages');
if (has('list')) process.exit(0);
if (problems.length || missing.length) { console.error('nothing written'); process.exit(1); }
defs.units.push(...out);
defs.plans.push(Object.assign({}, PLAN, { units: list.plans.P.slice() }));
fs.writeFileSync(DF, JSON.stringify(defs, null, 1) + '\n');
console.log('written: ' + path.relative(REPO, DF).split(path.sep).join('/'));
