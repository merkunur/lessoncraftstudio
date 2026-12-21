#!/usr/bin/env node
/**
 * curriculum-breadth.js — does each language have ITS OWN curriculum, exhaustively? (operator 2026-12-14: "I shouldn't
 * need to remind you for every language. Analyze thoroughly and make sure that each language has the corresponding
 * curriculum exhaustively.")
 *
 * For every language it measures two things and writes docs/daily-teaching-system/CURRICULUM-BREADTH.md:
 *  1. CURRICULUM LINES. Every registry of the language (frontend/content/curricula/<loc>, <loc>-<state>), every framework
 *     in it, every objective (a node no other node names as parent) of the grades the site serves (the preschool band,
 *     the year before school, grades 1-3; a range such as 1-4 counts when it reaches into them): TAUGHT when a live lesson
 *     of the language (units.<loc>.json) has a teaching point whose crosswalk row says `teaches` for it; NEAR when the
 *     rows only say `prepares`/`extends`; OPEN when no live lesson touches it. A framework whose subject the language
 *     teaches no unit of shows as "no units".
 *  2. BREADTH AGAINST ENGLISH, as scripts/daily/status.js does: per band (P, K, 1-3) and subject group, lessons against
 *     the English year.
 * Arts and physical education frameworks are listed but are not owed (the site's subjects are mathematics, literacy,
 * the world subjects (science, social studies, health), thinking and preschool themes).
 *
 *   node scripts/daily/curriculum-breadth.js            all languages → CURRICULUM-BREADTH.md
 *   node scripts/daily/curriculum-breadth.js --loc=de   one language, printed
 */
'use strict';
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const C = path.join(ROOT, 'frontend', 'content');
const ORDER = ['en', 'de', 'sv', 'fr', 'no', 'nl', 'fi', 'da', 'it', 'es', 'pt'];
const only = (process.argv.find((a) => a.startsWith('--loc=')) || '').slice(6);
const read = (f) => { try { return JSON.parse(fs.readFileSync(f, 'utf8')); } catch { return null; } };
const arr = (j) => (!j ? [] : Array.isArray(j) ? j : j.units || []);
const live = (a) => a.filter((u) => !u.status || u.status === 'live');
const NOT_OWED = new Set(['arts', 'pe']);
const HEADINGS = new Set(['domain', 'cluster', 'strand', 'topic', 'area', 'subarea']);

// a node's grade reaches the site's bands (P, the year before school, 1-3)
function inScope(g) {
  const s = String(g == null ? '' : g).trim();
  if (!s) return true;
  const m = /^(\d+)\s*-\s*(\d+)$/.exec(s);
  if (m) return Number(m[1]) <= 3;
  if (/^\d+$/.test(s)) return Number(s) >= 0 && Number(s) <= 3;
  return true; // P, K, F, M4, M5, preschool bands
}
const grp = (s) => (['science', 'social', 'health', 'sachunterricht', 'noso', 'world', 'science-social', 'math-science'].includes(s) ? 'world' : s === 'ela' ? 'literacy' : s);
const band = (g) => (g === 'P' || g === 'K' ? g : '1-3');

function lessonsOf(units) { return units.flatMap((u) => (u.lessons || []).map((l) => ({ unit: u, point: l.point }))); }

function measure(loc, enUnits) {
  const units = live(arr(read(path.join(C, 'units', `units.${loc}.json`))));
  const lessons = lessonsOf(units);
  const pointsTaught = new Set(lessons.map((l) => l.point).filter(Boolean));
  const unitSubjects = new Set(units.map((u) => grp(u.subject)));
  const regs = fs.readdirSync(path.join(C, 'curricula')).filter((r) => r === loc || r.startsWith(loc + '-'));
  const fws = [];
  for (const r of regs) {
    const f = read(path.join(C, 'curricula', r, 'framework.json'));
    const cw = read(path.join(C, 'curricula', r, 'crosswalk.json'));
    if (!f) continue;
    const parents = new Set(f.nodes.map((n) => n.parent).filter(Boolean));
    // node id → best relation of a live lesson
    const rel = new Map();
    const cwHas = new Set();
    for (const [pt, e] of Object.entries((cw && cw.points) || {})) {
      for (const row of e.rows || []) {
        cwHas.add(row.id);
        if (!pointsTaught.has(pt)) continue;
        const prev = rel.get(row.id);
        if (row.rel === 'teaches' || !prev) rel.set(row.id, row.rel === 'teaches' ? 'teaches' : prev || 'near');
      }
    }
    for (const fw of f.frameworks || []) {
      // an objective: not a heading (domain, cluster, topic, area, strand — scripts/curriculum-pages/assemble.js HEADINGS)
      // and not a parent of other objectives
      const leaves = f.nodes.filter((n) => n.f === fw.key && !parents.has(n.id) && !HEADINGS.has(n.kind) && inScope(n.grade));
      const taught = leaves.filter((n) => rel.get(n.id) === 'teaches');
      // a line ruled out with a reason (docs/daily-teaching-system/curriculum-rulings/<registry>.json: { "<node id>":
      // "<why the site does not teach it, ≥ 40 characters>" }) is done; a ruling on a line a lesson teaches is ignored.
      // A line a lesson only prepares or extends (near) may be ruled out, e.g. Klasse 4 content the Klasse 3 units prepare.
      const rf = read(path.join(ROOT, 'docs', 'daily-teaching-system', 'curriculum-rulings', r + '.json')) || {};
      const ruled = leaves.filter((n) => rel.get(n.id) !== 'teaches' && typeof rf[n.id] === 'string' && rf[n.id].trim().length >= 40);
      const near = leaves.filter((n) => rel.has(n.id) && rel.get(n.id) !== 'teaches' && !ruled.includes(n));
      const open = leaves.filter((n) => !rel.has(n.id) && !ruled.includes(n));
      const mapped = leaves.filter((n) => cwHas.has(n.id)).length;
      const subj = fw.subject;
      const owed = !NOT_OWED.has(subj);
      const hasUnits = subj === 'preschool' || subj === 'preschool-class' ? units.some((u) => u.grade === 'P' || u.grade === 'K')
        : subj === 'math-science' ? unitSubjects.has('math') || unitSubjects.has('world') : unitSubjects.has(grp(subj));
      fws.push({ reg: r, key: fw.key, subject: subj, owed, hasUnits, n: leaves.length, taught: taught.length, near: near.length, nearNodes: near, ruled: ruled.length, open, mapped });
    }
  }
  // breadth against English
  const tally = (list) => { const t = {}; for (const u of list) { const k = band(String(u.grade)) + ' ' + grp(u.subject); t[k] = (t[k] || 0) + (u.lessons || []).length; } return t; };
  const te = tally(enUnits), tl = tally(units);
  const short = loc === 'en' ? [] : Object.keys(te).filter((k) => (tl[k] || 0) < 0.8 * te[k]).map((k) => ({ k, has: tl[k] || 0, en: te[k] }));
  return { loc, units, lessons, fws, short };
}

module.exports = { measure };
if (require.main !== module) return;
const pct = (a, b) => (b ? Math.round((100 * a) / b) + ' %' : '—');
const en = live(arr(read(path.join(C, 'units', 'units.en.json'))));
const out = ['# Curriculum breadth per language — measured', '',
  `Generated by \`node scripts/daily/curriculum-breadth.js\` on ${new Date().toISOString().slice(0, 10)}. Operator 2026-12-14: "make sure that`,
  'each language has the corresponding curriculum exhaustively." A language is complete only when (a) every OWED framework',
  'of its registries (mathematics, literacy, the world subjects, health, the preschool band and the year before school;',
  'arts and PE are listed, not owed) has units, and its in-scope objectives are TAUGHT or deliberately ruled out in',
  'the framework\'s own rulings, and (b) every band and subject group has at least 80 % of the English year\'s lessons.',
  'TAUGHT = a live lesson\'s teaching point `teaches` the objective (crosswalk); NEAR = only prepares/extends; OPEN = nothing.',
  '"mapped" = objectives the crosswalk links to ANY teaching point (an objective no point is mapped to needs a crosswalk',
  'row or a new teaching point before a lesson can teach it).', ''];
for (const loc of ORDER) {
  if (only && loc !== only) continue;
  const m = measure(loc, en);
  out.push(`## ${loc} — ${m.units.length} units, ${m.lessons.length} lessons`, '');
  out.push('| registry / framework | subject | owed | units | objectives (P-3) | taught | near | ruled out | open | mapped |', '|---|---|---|---|---:|---:|---:|---:|---:|---:|');
  for (const f of m.fws) out.push(`| ${f.reg} / ${f.key} | ${f.subject} | ${f.owed ? 'yes' : 'no'} | ${f.hasUnits ? 'yes' : '**NO**'} | ${f.n} | ${f.taught} (${pct(f.taught, f.n)}) | ${f.near} | ${f.ruled} | ${f.open.length} | ${f.mapped} |`);
  out.push('');
  if (loc !== 'en') out.push(m.short.length ? `Breadth against English, short (lessons in band and subject group): ${m.short.map((s) => `${s.k} ${s.has}/${s.en}`).join(', ')}` : 'Breadth against English: every band and subject group ≥ 80 %.', '');
  if (only) {
    for (const f of m.fws.filter((x) => x.owed && x.open.length)) out.push(`### open in ${f.reg}/${f.key}`, ...f.open.map((n) => `- ${n.id} [${n.grade}] ${String(n.text || '').slice(0, 140)}`), '');
  }
}
const text = out.join('\n') + '\n';
if (only) process.stdout.write(text);
else { fs.writeFileSync(path.join(ROOT, 'docs', 'daily-teaching-system', 'CURRICULUM-BREADTH.md'), text); console.log('wrote docs/daily-teaching-system/CURRICULUM-BREADTH.md'); }
