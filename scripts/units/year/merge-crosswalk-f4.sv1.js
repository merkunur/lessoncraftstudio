#!/usr/bin/env node
/**
 * Daily Teaching System, Stage F-4 (2026-11-30): the Lgr22 rows the Swedish note writer read for the 18 teaching points
 * of the Swedish förskoleklass and åk 1 svenska lessons that had none ("not yet read against this curriculum"):
 * lcs-stage-d/stage-f/f4-sv-1/crosswalk.sv.json, `{ "$comment", "points": { "<point>": {…} } }`, one curriculum (sv:
 * lgr22-forskoleklass + lgr22-svenska). Each entry REPLACES the point's entry in frontend/content/curricula/sv/
 * crosswalk-authored.json. Every id must exist in sv/framework.json; an entry the file already holds verbatim is left.
 *
 *   node scripts/units/year/merge-crosswalk-f4.sv1.js <crosswalk.sv.json>
 * Then: node scripts/curricula/build-sv.js · scripts/curricula/gates.js
 */
'use strict';
const fs = require('fs');
const path = require('path');
const REPO = path.join(__dirname, '..', '..', '..');
const src = process.argv[2];
if (!src) { console.error('usage: merge-crosswalk-f4.sv1.js <crosswalk.sv.json>'); process.exit(2); }
const input = JSON.parse(fs.readFileSync(src, 'utf8'));
const entries = input.points;
if (!entries || typeof entries !== 'object') throw new Error('no "points" map in ' + src);
const points = new Set(JSON.parse(fs.readFileSync(path.join(REPO, 'frontend/content/teaching-graph/points.json'), 'utf8')).points.map((p) => p.id));
const f = path.join(REPO, 'frontend/content/curricula/sv/crosswalk-authored.json');
const raw = fs.readFileSync(f, 'utf8'); const j = JSON.parse(raw); const holder = j.points || j;
const fw = JSON.parse(fs.readFileSync(path.join(REPO, 'frontend/content/curricula/sv/framework.json'), 'utf8'));
const ids = new Set(JSON.stringify(fw).match(/"id":\s*"[^"]+"/g).map((x) => x.replace(/"id":\s*"/, '').slice(0, -1)));
let changed = 0;
for (const [p, e] of Object.entries(entries)) {
  if (!points.has(p)) throw new Error(p + ' is no teaching point');
  if (!e.why || !e.review || !(Array.isArray(e.rows) && e.rows.length) === !e.none) throw new Error(p + ': an entry needs rows or none, a why and a review');
  for (const r of e.rows || []) { if (!ids.has(r.id)) throw new Error(p + ': ' + r.id + ' is not in framework.json'); if (!['teaches', 'prepares', 'extends'].includes(r.rel)) throw new Error(p + ': rel ' + r.rel); }
  if (JSON.stringify(holder[p]) === JSON.stringify(e)) continue;
  holder[p] = e; changed++;
}
const indent = (/^\{\r?\n(\s+)"/.exec(raw) || [, ' '])[1];
let out = JSON.stringify(j, null, indent); if (raw.includes('\r\n')) out = out.replace(/\n/g, '\r\n');
fs.writeFileSync(f, out + (/\r?\n$/.test(raw) ? (raw.includes('\r\n') ? '\r\n' : '\n') : ''));
console.log('crosswalk entries written: ' + changed + ' of ' + Object.keys(entries).length);
