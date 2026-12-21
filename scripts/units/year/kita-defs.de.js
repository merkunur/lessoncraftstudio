#!/usr/bin/env node
/**
 * The German Kita-Themen units (G5d, 2026-12-16) in frontend/content/units/defs/de.json, rebuilt from their list
 * frontend/content/units/lists/de-kita-themen.json in one step, so the list stays the single source:
 *   1. the old dep-* units and the plan plan-p-theme are taken out;
 *   2. scripts/units/draft-defs.js --repeat --routines --write drafts the units from the list again;
 *   3. each unit gets its month from the list (the plan page groups the weeks by month) and each lesson its daily
 *      block (`strand`) from the list; the lessons are put in the order of the blocks (literacy, math, science, motor:
 *      assemble.js THEME_STRANDS), the list's order kept inside a block;
 *   4. the year plan plan-p-theme «Kita-Themen im Jahreslauf» is written from the list's plan order.
 * A unit without one of the four blocks, or a block with more than four lessons, is reported (assemble refuses it).
 *
 *   node scripts/units/year/kita-defs.de.js
 */
'use strict';
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');
const REPO = path.join(__dirname, '..', '..', '..');
const F = path.join(REPO, 'frontend/content/units/defs/de.json');
const LIST = 'frontend/content/units/lists/de-kita-themen.json';
const STRANDS = ['literacy', 'math', 'science', 'motor'];
const list = JSON.parse(fs.readFileSync(path.join(REPO, LIST), 'utf8'));
const ids = new Set(list.units.map((u) => u.id));
const save = (d) => fs.writeFileSync(F, JSON.stringify(d, null, 1) + '\n');

let defs = JSON.parse(fs.readFileSync(F, 'utf8'));
// (2026-12-20) a redrafted unit keeps the status it had (draft-defs writes `pilot`; a live Kita unit stays live)
const statusBefore = new Map(defs.units.filter((u) => ids.has(u.id)).map((u) => [u.id, u.status]));
defs.units = defs.units.filter((u) => !ids.has(u.id));
defs.plans = defs.plans.filter((p) => p.id !== 'plan-p-theme');
save(defs);
const out = execFileSync(process.execPath, [path.join(REPO, 'scripts/units/draft-defs.js'), '--loc=de', '--list=' + LIST, '--repeat', '--routines', '--write'], { cwd: REPO, encoding: 'utf8' });
const last = out.trim().split('\n').pop();
if (!/written:/.test(last)) { console.log(out); process.exit(1); }

defs = JSON.parse(fs.readFileSync(F, 'utf8'));
let problems = 0;
for (const lu of list.units) {
  const u = defs.units.find((x) => x.id === lu.id);
  if (!u) { problems++; console.log('ERROR  ' + lu.id + ' was not drafted'); continue; }
  if (statusBefore.get(lu.id)) u.status = statusBefore.get(lu.id);
  if (lu.month) {
    const { id, slug, status, grade, subject, ...rest } = u;
    Object.keys(u).forEach((k) => delete u[k]);
    Object.assign(u, { id, slug, status, grade, subject, month: lu.month }, rest);
  }
  const strandOf = new Map();
  for (const p of lu.points) strandOf.set(p.id ? p.point + '#' + p.id : p.point, p.strand);
  // draft-defs gives the first use of a point no id; a theme lesson always names itself (assemble), so the list's id goes on
  const taken = new Set(u.lessons.map((L) => L.id).filter(Boolean));
  for (const L of u.lessons) {
    if (L.id) continue;
    const row = lu.points.find((p) => p.point === L.point && p.id && !taken.has(p.point + '#' + p.id));
    if (row) { const { point, ...rest } = L; Object.keys(L).forEach((k) => delete L[k]); Object.assign(L, { point, id: point + '#' + row.id }, rest); taken.add(L.id); }
  }
  u.lessons.forEach((L) => { const s = strandOf.get(L.id || L.point); if (s) L.strand = s; });
  // a theme lesson hands out the exact pages scripts/units/year/kita-pages.de.js chose into the list, never types
  for (const L of u.lessons) {
    const row = lu.points.find((p) => (p.id ? p.point + '#' + p.id : p.point) === L.id);
    if (!row || !row.pages) { problems++; console.log('PAGES  ' + u.id + ': ' + (L.id || L.point) + ' has no pages in the list (run kita-pages.de.js)'); continue; }
    for (const k of ['types', 'led', 'days', 'noHard', 'noEasy', 'prefer']) delete L[k];
    L.pages = row.pages.slice();
    if (row.titles) L.titles = { ...row.titles }; // a page whose type has no fixed title (the picture books) shows the page's own title
  }
  const missing = u.lessons.filter((L) => !STRANDS.includes(L.strand));
  if (missing.length) { problems++; console.log('ERROR  ' + u.id + ': lessons without a daily block: ' + missing.map((L) => L.id || L.point).join(' ')); }
  u.lessons = u.lessons
    .map((L, i) => ({ L, i }))
    .sort((a, b) => STRANDS.indexOf(a.L.strand) - STRANDS.indexOf(b.L.strand) || a.i - b.i)
    .map((x) => {
      const { strand, ...rest } = x.L;
      return { strand, ...rest };
    });
  const has = STRANDS.filter((s) => u.lessons.some((L) => L.strand === s));
  if (has.length < 4) { problems++; console.log('BLOCK  ' + u.id + ': no ' + STRANDS.filter((s) => !has.includes(s)).join(', ') + ' lesson'); }
  for (const s of STRANDS) if (u.lessons.filter((L) => L.strand === s).length > 4) { problems++; console.log('BLOCK  ' + u.id + ': more than four ' + s + ' lessons'); }
}
defs.plans.unshift({
  id: 'plan-p-theme', slug: 'kita-themen-jahresplan', grade: 'P', subject: 'theme',
  title: 'Kita-Themen im Jahreslauf',
  metaTitle: 'Kita-Themen im Jahreslauf: {units} Themen mit Wochenplänen',
  metaDescription: '{units} Kita-Themen in der Reihenfolge des Kita-Jahres, von der Eingewöhnung bis zum Sommer: jedes Thema mit Angeboten, Arbeitsblättern und Beobachtungsbogen.',
  units: list.plans.P,
});
save(defs);
const n = defs.units.filter((u) => ids.has(u.id));
console.log('Kita units ' + n.length + ', lessons ' + n.reduce((k, u) => k + u.lessons.length, 0) + ', problems ' + problems);
process.exit(problems ? 1 : 0);
