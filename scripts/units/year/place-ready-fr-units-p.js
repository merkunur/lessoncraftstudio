#!/usr/bin/env node
/**
 * Daily Teaching System, French petite and moyenne section (2026-12-22, batch fr-units-p): the theme year, 36 units of
 * one week for the 36 weeks of the French school year and the year plan plan-p-theme, from the list
 * frontend/content/units/lists/fr-maternelle-themes.json into frontend/content/units/defs/fr.json.
 *
 *  - A theme lesson hands out exact pages (`pages`), or names a type and its copies (`copies`: [copy, age]): copies 6-10
 *    are the sheets for three-year-olds (level 1), 1-5 those for four-year-olds (level 2). Used for the pages of the Level
 *    Sets yqn (native French theme pages, sheet for 3 and for 4 years), yqa and yqb (one sheet each).
 *  - A page that is not online stops the script (nothing is written); --list shows what is missing.
 *  - `lines` are the objectives of the maternelle programmes the lesson works on (three at most, rows of the point in the
 *    registry); a row that only prepares is taught in the lesson that works on it (standardsRel).
 *  - The words of a lesson (title, objective, routine, week, check, note) are in scripts/units/notes/fr-theme-p*.js.
 *
 *   node scripts/units/year/place-ready-fr-units-p.js             writes; refuses a second run
 *   … --replace      takes out the theme units and their plan and writes them again (a unit keeps its status)
 *   … --list         the lessons with their pages, and every page that is not online; nothing written
 *   … --defs=FILE --decks=FILE --crosswalk=FILE --units=FILE     other files (the proof on a copy)
 */
'use strict';
const fs = require('fs');
const path = require('path');
const REPO = process.env.LCS_REPO || path.join(__dirname, '..', '..', '..');
const { pagesOf } = require(path.join(REPO, 'scripts', 'units', 'catalog.js'));
const file = (f) => path.join(REPO, f);
const J = (f) => JSON.parse(fs.readFileSync(f, 'utf8'));
const arg = (k) => { const a = process.argv.find((x) => x.startsWith('--' + k + '=')); return a ? a.split('=').slice(1).join('=') : null; };
const has = (k) => process.argv.includes('--' + k);
const DF = arg('defs') || file('frontend/content/units/defs/fr.json');
const STRANDS = ['literacy', 'math', 'science', 'motor'];
const PLAN = {
  id: 'plan-p-theme', slug: 'progression-par-themes-petite-moyenne-section', grade: 'P', subject: 'theme',
  title: 'L’année par thèmes en petite et moyenne section', metaTitle: 'Thèmes de maternelle PS-MS : {units} semaines, de septembre à juillet',
  metaDescription: '{units} thèmes pour la petite et la moyenne section, de la rentrée au début de juillet : langage, mathématiques, monde et motricité, avec les fiches de chaque semaine.',
};

// The registry files these objectives under a part of the programme whose name (balance on wheels, snow and water) says the
// opposite of what a mushroom, a reflector or a road-crossing lesson does: the lesson shows the heading that fits it.
const HEADINGS = {
  'C1.2.2.M4.2': 'Comprendre l’intérêt des règles de sécurité',
  'C1.2.2.M3.1': 'Développer de nouveaux équilibres', 'C1.2.2.M3.2': 'Développer de nouveaux équilibres', 'C1.2.2.M4.1': 'Développer de nouveaux équilibres',
  ...Object.fromEntries(['C1.3.3.M3.1', 'C1.3.3.M3.2', 'C1.3.3.M3.3', 'C1.3.3.M4.1', 'C1.3.3.M4.2', 'C1.3.3.M4.3'].map((g) => [g, 'Le spectacle vivant : jouer un rôle'])),
};

const list = J(arg('units') || file('frontend/content/units/lists/fr-maternelle-themes.json'));
const points = new Map(J(file('frontend/content/teaching-graph/points.json')).points.map((p) => [p.id, p]));
const cw = J(arg('crosswalk') || file('frontend/content/curricula/fr/crosswalk.json')).points;
const strings = J(file('scripts/worksheet-gen/i18n/strings.fr.json'));
const pages = pagesOf('fr', arg('decks') ? fs.readFileSync(arg('decks'), 'utf8') : undefined);
const all = new Map([...pages.entries()].map(([t, p]) => [t, ['easy', 'core', 'hard'].flatMap((r) => p[r].map((x) => x.slug))]));
const live = new Set([...all.values()].flat());
const problems = [], missing = [], out = [], used = new Map();

const copyOf = (type, copy) => {
  const re = new RegExp('-' + type.toLowerCase().replace('-', '') + (copy === 1 ? '' : '-' + copy) + '$');
  return (all.get(type) || []).find((s) => re.test(s));
};
const lessonOf = (u, p) => {
  const id = p.point + '#' + p.id, P = points.get(p.point), l = { strand: p.strand, point: p.point, id };
  if (!P) { problems.push('no teaching point ' + p.point); return l; }
  for (const t of p.types) if (!(P.types || []).includes(t) && !(P.sharedTypes || []).includes(t)) problems.push(id + ': ' + t + ' is not a type of ' + p.point);
  l.pages = [];
  if (p.pages) {
    l.pages = p.pages.slice();
    for (const s of l.pages) if (!live.has(s)) missing.push(id + ' ' + s);
    if (p.titles) l.titles = Object.assign({}, p.titles);
  } else {
    const type = p.types[0], name = strings[type] && strings[type].title;
    if (!name) problems.push(id + ': no French title of ' + type);
    for (const [copy, age] of p.copies) {
      const s = copyOf(type, copy);
      if (!s) { missing.push(id + ' ' + type + ' copy ' + copy); continue; }
      l.pages.push(s);
      if (age) (l.titles = l.titles || {})[s] = name + ' (' + age + ')';
    }
  }
  for (const s of l.pages) { if (used.has(s)) problems.push(s + ' is handed out by ' + used.get(s) + ' and ' + id); used.set(s, id); }
  const rel = new Map((((cw[p.point] || {}).rows) || []).map((r) => [r.id, r.rel]));
  if (!p.lines.length || p.lines.length > 3) problems.push(id + ': ' + p.lines.length + ' objectives (1 to 3)');
  for (const g of p.lines) if (!rel.has(g)) problems.push(id + ': ' + g + ' is no row of ' + p.point + ' in the registry');
  l.standards = p.lines.slice();
  const prep = p.prepares || [], up = p.lines.filter((g) => prep.includes(g) || (rel.has(g) && rel.get(g) !== 'teaches'));
  if (up.length) l.standardsRel = Object.fromEntries(up.map((g) => [g, prep.includes(g) ? 'prepares' : 'teaches']));
  const heads = p.lines.filter((g) => HEADINGS[g]);
  if (heads.length) l.headings = Object.fromEntries(heads.map((g) => [g, HEADINGS[g]]));
  return l;
};

const defs = J(DF);
const ids = new Set(list.units.map((u) => u.id));
const status = new Map(defs.units.filter((u) => ids.has(u.id)).map((u) => [u.id, u.status]));
if (status.size && !has('replace') && !has('list')) { console.error('the theme units exist: this script ran before (--replace)'); process.exit(1); }
defs.units = defs.units.filter((u) => !ids.has(u.id));
defs.plans = defs.plans.filter((p) => p.id !== PLAN.id);
const slugs = new Set(defs.units.concat(defs.plans).map((u) => u.slug));
if (slugs.has(PLAN.slug)) problems.push('the address of the plan exists');
for (const u of list.units) {
  if (slugs.has(u.slug)) problems.push(u.id + ': the address ' + u.slug + ' exists'); slugs.add(u.slug);
  const lessons = u.points.map((p) => lessonOf(u, p));
  const strands = lessons.map((l) => STRANDS.indexOf(l.strand));
  if (strands.some((s, i) => s < 0 || (i && s < strands[i - 1])) || new Set(strands).size !== 4) problems.push(u.id + ': the blocks are not ' + STRANDS.join(', '));
  out.push({ id: u.id, slug: u.slug, status: status.get(u.id) || 'live', grade: 'P', subject: 'theme', month: u.month, title: u.title, metaTitle: u.metaTitle, metaDescription: u.metaDescription, weeks: u.weeks, lessons });
}
if (has('list')) for (const u of out) { console.log('\n' + u.id + '  ' + u.month + '  ' + u.weeks + ' sem.'); for (const l of u.lessons) console.log('  ' + l.strand.padEnd(9) + l.id + '  ' + l.pages.join(' + ') + '  [' + l.standards.join(' ') + ']'); }
if (problems.length) console.log('PROBLEMS (' + problems.length + ')\n  ' + problems.slice(0, 40).join('\n  '));
if (missing.length) console.log('NOT ONLINE (' + missing.length + ')\n  ' + missing.slice(0, 20).join('\n  ') + (missing.length > 20 ? '\n  …' : ''));
const n = out.reduce((a, u) => a + u.lessons.length, 0);
console.log(out.length + ' units, ' + out.reduce((a, u) => a + u.weeks, 0) + ' weeks, ' + n + ' lessons, ' + used.size + ' pages');
if (has('list')) process.exit(0);
if (problems.length || missing.length) { console.error('nothing written'); process.exit(1); }
defs.units.push(...out);
defs.plans.push(Object.assign({}, PLAN, { units: list.plans.P.slice() }));
fs.writeFileSync(DF, JSON.stringify(defs, null, 1) + '\n');
console.log('written: ' + path.basename(DF));
