#!/usr/bin/env node
/**
 * Writes the two new German units of the C4 lists (2026-12-20) into frontend/content/units/defs/de.json as `pilot`:
 * de2-lesestrategien (lists/de-lit-c4-add.json) and de2-daten-kombinieren (lists/de-math-c4-add.json).
 * draft-defs.js refuses their lessons because each point has one print-only worksheet type (its two-asset drafting rule);
 * the C4 pages were built as print pages for exactly these lessons, as the English Texas print units were, so the units
 * are written from the reviewed lists directly. Idempotent: a unit already in defs is left alone.
 * Then place them in the year plans with place-add.de.js --plans (PLAN_PLACES).
 *
 *   node scripts/units/year/add-units-c4.de.js [--write]
 */
'use strict';
const fs = require('fs');
const path = require('path');
const REPO = path.join(__dirname, '..', '..', '..');
const F = path.join(REPO, 'frontend/content/units/defs/de.json');
const defs = JSON.parse(fs.readFileSync(F, 'utf8'));
const assets = JSON.parse(fs.readFileSync(path.join(REPO, 'frontend/content/teaching-graph/assets/de.json'), 'utf8'));
const published = (t) => assets.types[t] && assets.types[t].p.some((n) => n > 0);
let added = 0, problems = 0;
for (const f of ['de-lit-c4-add.json', 'de-math-c4-add.json']) {
  const list = JSON.parse(fs.readFileSync(path.join(REPO, 'frontend/content/units/lists', f), 'utf8'));
  for (const u of list.units || []) {
    if (defs.units.some((x) => x.id === u.id)) { console.log('have   ' + u.id); continue; }
    const lessons = [];
    for (const p of u.points) {
      const bad = p.types.filter((t) => !published(t));
      if (bad.length) { problems++; console.log('ERROR  ' + u.id + ': ' + p.point + ' has no German page for ' + bad.join(' ')); continue; }
      const l = { point: p.point };
      if (p.id) l.id = p.point + '#' + p.id;   // a lesson key is <point>#<name> (apply.js, assemble.js)
      l.types = p.types.slice();
      lessons.push(l);
    }
    const unit = { id: u.id, slug: u.slug, status: 'pilot', grade: String(u.grade), subject: u.subject, title: u.title,
      metaTitle: u.metaTitle, metaDescription: u.metaDescription, weeks: u.weeks, lessons };
    defs.units.push(unit);
    added++;
    console.log('add    ' + u.id + ' (' + lessons.length + ' lessons, ' + u.weeks + ' week(s))');
  }
}
if (problems) { console.log(problems + ' problem(s); nothing written'); process.exit(1); }
if (process.argv.includes('--write') && added) fs.writeFileSync(F, JSON.stringify(defs, null, 1) + '\n');
console.log(added + ' unit(s) ' + (process.argv.includes('--write') ? 'written' : 'to write (report only)'));
