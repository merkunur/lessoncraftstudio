#!/usr/bin/env node
/**
 * Daily Teaching System, Stage F-4 (2026-11-30): the curriculum rows the German note writer read for the teaching points
 * of the German Klasse-1 Deutsch lessons (lcs-stage-d/stage-f/f4-de-1/crosswalk.de.json, grouped by curriculum: de =
 * KMK, de-by, de-nw, de-sn). Each entry REPLACES the point's entry in that curriculum's crosswalk-authored.json: the
 * "not yet read against this curriculum" rows of add-points-f3a, and the KMK row of 1:write-a-sentence it corrected.
 * Every id must exist in the curriculum's framework.json; an entry the file already holds verbatim is left as it is.
 *
 *   node scripts/units/year/merge-crosswalk-f4.de1.js <crosswalk.de.json>
 * Then: every scripts/curricula/build-<x>.js · scripts/curricula/gates.js
 */
'use strict';
const fs = require('fs');
const path = require('path');
const REPO = path.join(__dirname, '..', '..', '..');
const src = process.argv[2];
if (!src) { console.error('usage: merge-crosswalk-f4.de1.js <crosswalk.de.json>'); process.exit(2); }
const input = JSON.parse(fs.readFileSync(src, 'utf8'));
const points = new Set(JSON.parse(fs.readFileSync(path.join(REPO, 'frontend/content/teaching-graph/points.json'), 'utf8')).points.map((p) => p.id));
let changed = 0;
for (const [c, entries] of Object.entries(input)) {
  if (!['de', 'de-by', 'de-nw', 'de-sn'].includes(c)) throw new Error('not a German curriculum: ' + c);
  const f = path.join(REPO, 'frontend/content/curricula', c, 'crosswalk-authored.json');
  const raw = fs.readFileSync(f, 'utf8'); const j = JSON.parse(raw); const holder = j.points || j;
  const fw = JSON.parse(fs.readFileSync(path.join(REPO, 'frontend/content/curricula', c, 'framework.json'), 'utf8'));
  const ids = new Set(JSON.stringify(fw).match(/"id":\s*"[^"]+"/g).map((x) => x.replace(/"id":\s*"/, '').slice(0, -1)));
  for (const [p, e] of Object.entries(entries)) {
    if (!points.has(p)) throw new Error(c + ': ' + p + ' is no teaching point');
    if (!e.why || !e.review || !(Array.isArray(e.rows) && e.rows.length) === !e.none) throw new Error(c + ' ' + p + ': an entry needs rows or none, a why and a review');
    for (const r of e.rows || []) { if (!ids.has(r.id)) throw new Error(c + ' ' + p + ': ' + r.id + ' is not in framework.json'); if (!['teaches', 'prepares', 'extends'].includes(r.rel)) throw new Error(c + ' ' + p + ': rel ' + r.rel); }
    if (JSON.stringify(holder[p]) === JSON.stringify(e)) continue;
    holder[p] = e; changed++;
  }
  const indent = (/^\{\r?\n(\s+)"/.exec(raw) || [, ' '])[1];
  let out = JSON.stringify(j, null, indent); if (raw.includes('\r\n')) out = out.replace(/\n/g, '\r\n');
  fs.writeFileSync(f, out + (/\r?\n$/.test(raw) ? (raw.includes('\r\n') ? '\r\n' : '\n') : ''));
}
console.log('crosswalk entries written: ' + changed);
