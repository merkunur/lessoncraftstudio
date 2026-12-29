#!/usr/bin/env node
/**
 * Gives every REPEATED teaching point of a language's unit lists (frontend/content/units/lists/<loc>-*.json) an id (2026-12-29, it-trial):
 * a lesson's key is its point, or point#id where a point has several lessons. scripts/units/year/place-ready-units.js refuses two lessons
 * with one key, and the mathematics, science and social lists of it, es and pt came without a single id (about 310 lessons).
 *   node scripts/daily/list-ids.js <loc>            shows what it would write, changes nothing; exit 1 while a key is double
 *   node scripts/daily/list-ids.js <loc> --apply    writes the ids (only ids: words, types, order stay byte for byte)
 *   … --list=it-math-1.json                         writes this list only (it still looks at all lists of the language)
 * The lesson that keeps the point's own key: the first one in the list of the school year its point names, else the first of all
 * (position.js places the point by that lesson). An id is the first six words of the title without accents, as in the lists that have ids.
 * An id that stands is never changed: notes, options and pacing files name it.
 */
'use strict';
const fs = require('fs'), path = require('path');
const DIR = path.join(__dirname, '..', '..', 'frontend', 'content', 'units', 'lists'), loc = process.argv[2], apply = process.argv.includes('--apply');
if (!/^[a-z]{2}$/.test(loc || '')) throw new Error('node scripts/daily/list-ids.js <loc> [--apply] [--list=<file>]');
const only = (process.argv.find((a) => a.startsWith('--list=')) || '').slice(7);
const slug = (t) => t.toLowerCase().replace(/ß/g, 'ss').replace(/[æœ]/g, (c) => (c === 'æ' ? 'ae' : 'oe')).replace(/ø/g, 'oe').replace(/å/g, 'aa').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').split('-').slice(0, 6).join('-');
const files = fs.readdirSync(DIR).filter((f) => f.startsWith(loc + '-') && f.endsWith('.json')).map((f) => ({ f, d: JSON.parse(fs.readFileSync(path.join(DIR, f), 'utf8')), raw: fs.readFileSync(path.join(DIR, f), 'utf8') }));
if (only && !files.some((x) => x.f === only)) throw new Error('no list ' + only);
const rows = files.flatMap((x) => x.d.units.flatMap((u) => u.points.map((p) => ({ f: x.f, u, p }))));
const keyOf = (p) => p.point + (p.id ? '#' + p.id : ''), taken = new Set(rows.filter((r) => r.p.id).map((r) => keyOf(r.p)));
const by = new Map(); for (const r of rows) if (!r.p.id) by.set(r.p.point, (by.get(r.p.point) || []).concat(r));
let n = 0, left = 0; const touched = new Set();
for (const [point, rs] of by) {
  if (rs.length < 2) continue;
  const own = rs.find((r) => String(r.u.grade) === point.split(':')[0]) || rs[0];
  for (const r of rs) {
    if (r === own) continue;
    if (only && r.f !== only) { left++; continue; }
    let id = slug(r.p.title), k = 2; if (!id) throw new Error(r.u.id + ' ' + point + ': no title'); const base = id; while (taken.has(point + '#' + id)) id = base + '-' + k++;
    taken.add(point + '#' + id); n++; touched.add(r.f); console.log(r.f + ' | ' + r.u.id + ' | ' + point + '#' + id);
    const rest = { ...r.p }; for (const q of Object.keys(r.p)) delete r.p[q]; r.p.point = rest.point; r.p.id = id; delete rest.point; Object.assign(r.p, rest);
  }
}
const again = new Map(); for (const r of rows) again.set(keyOf(r.p), (again.get(keyOf(r.p)) || 0) + 1);
const dup = [...again].filter(([, c]) => c > 1).length;
if (apply) for (const x of files) if (touched.has(x.f)) fs.writeFileSync(path.join(DIR, x.f), JSON.stringify(x.d, null, 1) + (x.raw.endsWith('\n') ? '\n' : ''));
console.log(loc + ': ' + n + ' lesson(s) ' + (apply ? 'got' : 'need') + ' an id' + (only ? ' in ' + only + ', ' + left + ' in other lists' : '') + (dup ? '; ' + dup + ' key(s) still double' : ''));
process.exit(dup || (!apply && n) ? 1 : 0);
