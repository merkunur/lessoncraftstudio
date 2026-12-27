#!/usr/bin/env node
/**
 * Daily Teaching System, Finnish varhaiskasvatus, 3 to 5 years (2026-12-27, lanes fi-units-themes-a and -b): the theme year,
 * units of one week from August to July and the year plan plan-p-theme, from the list
 * frontend/content/units/lists/fi-varhaiskasvatus-teemat.json into frontend/content/units/defs/fi.json.
 *
 *  - The list holds 40 themes; a theme is placed when the words of ALL its lessons are in scripts/units/notes/fi-theme-p*.js
 *    (themes 1-20: p1-p4, themes 21-40: p5-p8). The others wait, and the plan holds the placed ones: the same program runs
 *    again (--replace) when the other lane is there.
 *  - A theme lesson hands out exact pages (`pages`), or names a type and its copies (`copies`: [copy, age]): copies 6-10
 *    are the sheets for three-year-olds (level 1), 1-5 those for four-year-olds (level 2).
 *  - A page that is not online stops the script (nothing is written); --list shows what is missing.
 *  - `lines` are the lines of Varhaiskasvatussuunnitelman perusteet 2022 the lesson works on (three at most, rows of the point
 *    in the registry); a row that only prepares is worked on in the lesson that names it (standardsRel).
 *
 *   node scripts/units/year/place-ready-fi-themes-p.js            writes; refuses a second run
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
const DF = arg('defs') || file('frontend/content/units/defs/fi.json');
const STRANDS = ['literacy', 'math', 'science', 'motor'];
const MONTHS = ['August', 'September', 'October', 'November', 'December', 'January', 'February', 'March', 'April', 'May', 'June', 'July'];
const FROM = ['elokuusta', 'syyskuusta', 'lokakuusta', 'marraskuusta', 'joulukuusta', 'tammikuusta', 'helmikuusta', 'maaliskuusta', 'huhtikuusta', 'toukokuusta', 'kesäkuusta', 'heinäkuusta'];
const TO = ['elokuuhun', 'syyskuuhun', 'lokakuuhun', 'marraskuuhun', 'joulukuuhun', 'tammikuuhun', 'helmikuuhun', 'maaliskuuhun', 'huhtikuuhun', 'toukokuuhun', 'kesäkuuhun', 'heinäkuuhun'];
const PLAN = {
  id: 'plan-p-theme', slug: 'vuosisuunnitelma-teemat-varhaiskasvatus-3-5-v', grade: 'P', subject: 'theme',
  title: 'Teemavuosi varhaiskasvatuksessa', metaTitle: 'Varhaiskasvatuksen vuosisuunnitelma: {units} teemaa viikoittain',
  metaDescription: '{units} valmista teemaa päiväkotiin 3–5-vuotiaille, {from} {to}: leikkiä, loruja, ulkoilua ja tutkimista viikko viikolta, tulostettavat arkit mukana.',
};

const list = J(arg('units') || file('frontend/content/units/lists/fi-varhaiskasvatus-teemat.json'));
const points = new Map(J(file('frontend/content/teaching-graph/points.json')).points.map((p) => [p.id, p]));
const cw = J(arg('crosswalk') || file('frontend/content/curricula/fi/crosswalk.json')).points;
const strings = J(file('scripts/worksheet-gen/i18n/strings.fi.json'));
const pages = pagesOf('fi', arg('decks') ? fs.readFileSync(arg('decks'), 'utf8') : undefined);
const all = new Map([...pages.entries()].map(([t, p]) => [t, ['easy', 'core', 'hard'].flatMap((r) => p[r].map((x) => x.slug))]));
const live = new Set([...all.values()].flat());
const noted = new Set();
for (const f of fs.readdirSync(file('scripts/units/notes')).filter((x) => /^fi-theme-p\d+\.js$/.test(x))) for (const k of Object.keys(require(file('scripts/units/notes/' + f)).points)) noted.add(k);
const waiting = list.units.filter((u) => u.points.some((p) => !noted.has(p.point + '#' + p.id)));
list.units = list.units.filter((u) => !waiting.includes(u));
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
    if (!name) problems.push(id + ': no Finnish title of ' + type);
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
  out.push({ id: u.id, slug: u.slug, status: status.get(u.id) || 'live', grade: 'P', subject: 'theme', month: u.month, title: u.title, metaTitle: u.metaTitle, metaDescription: u.metaDescription.replace('{L}', String(lessons.length)), weeks: u.weeks, lessons });
}
if (has('list')) for (const u of out) { console.log('\n' + u.id + '  ' + u.month + '  ' + u.weeks + ' week'); for (const l of u.lessons) console.log('  ' + l.strand.padEnd(9) + l.id + '  ' + l.pages.join(' + ') + '  [' + l.standards.join(' ') + ']'); }
if (problems.length) console.log('PROBLEMS (' + problems.length + ')\n  ' + problems.slice(0, 40).join('\n  '));
if (missing.length) console.log('NOT ONLINE (' + missing.length + ')\n  ' + missing.slice(0, 20).join('\n  ') + (missing.length > 20 ? '\n  …' : ''));
const n = out.reduce((a, u) => a + u.lessons.length, 0);
if (waiting.length) console.log('WAITING for their words (' + waiting.length + '): ' + waiting.map((u) => u.id).join(' '));
console.log(out.length + ' units, ' + out.reduce((a, u) => a + u.weeks, 0) + ' weeks, ' + n + ' lessons, ' + used.size + ' pages');
if (has('list')) process.exit(0);
if (problems.length || missing.length) { console.error('nothing written'); process.exit(1); }
defs.units.push(...out);
const order = list.plans.P.filter((id) => out.some((u) => u.id === id)), month = (id) => MONTHS.indexOf(out.find((u) => u.id === id).month);
if (order.length !== out.length) { console.error('a theme is not in the order of the year; nothing written'); process.exit(1); }
defs.plans.push(Object.assign({}, PLAN, { metaDescription: PLAN.metaDescription.replace('{from}', FROM[month(order[0])]).replace('{to}', TO[month(order[order.length - 1])]), units: order }));
fs.writeFileSync(DF, JSON.stringify(defs, null, 1) + '\n');
console.log('written: ' + path.basename(DF));
