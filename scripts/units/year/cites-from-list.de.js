#!/usr/bin/env node
/**
 * Gives every German Sachunterricht lesson placed from an add list (its `add` rows and its new units' points) its Länder `cites` (assemble.js requires them: the
 * unit page shows the NRW, Bayern and Sachsen line of each lesson). The list row's `line` names the codes; each code is
 * filed under the Land whose framework holds it (de-nw → nw, de-by → by, de-sn → sn). A lesson whose row names no line
 * of any Land takes the Länder rows of its teaching point that say `teaches` in the crosswalks (crosswalk.json).
 * A lesson that already has cites is left as it is.
 *
 *   node scripts/units/year/cites-from-list.de.js --list=frontend/content/units/lists/de-sachunterricht-add.json [--write]
 */
'use strict';
const fs = require('fs');
const path = require('path');
const REPO = path.join(__dirname, '..', '..', '..');
const arg = (k) => { const a = process.argv.find((x) => x.startsWith('--' + k + '=')); return a ? a.split('=').slice(1).join('=') : null; };
const WRITE = process.argv.includes('--write');
const F = path.join(REPO, 'frontend/content/units/defs/de.json');
const raw = fs.readFileSync(F, 'utf8');
const defs = JSON.parse(raw);
const list = JSON.parse(fs.readFileSync(path.join(REPO, arg('list')), 'utf8'));
const LANDS = [['nw', 'de-nw'], ['by', 'de-by'], ['sn', 'de-sn']];
const C = path.join(REPO, 'frontend/content/curricula');
const nodes = {}, cw = {};
for (const [land, reg] of LANDS) {
  nodes[land] = new Set(JSON.parse(fs.readFileSync(path.join(C, reg, 'framework.json'), 'utf8')).nodes.map((n) => n.id));
  const j = JSON.parse(fs.readFileSync(path.join(C, reg, 'crosswalk.json'), 'utf8'));
  cw[land] = j.points || {};
}
const keyOfRow = (r) => (r.id ? r.point + '#' + r.id : r.point);
const keyOf = (l) => l.id || l.point;
let given = 0, fromCw = 0, kept = 0, problems = 0;
// the rows: lessons added to existing units (`add`) and the lessons of the list's new units (`units[].points`)
const rows = (list.add || []).concat(...(list.units || []).map((nu) => (nu.points || []).map((p) => ({ ...p, unit: nu.id }))));
for (const r of rows) {
  const u = defs.units.find((x) => x.id === r.unit);
  if (!u || u.subject !== 'sachunterricht') continue;
  const L = u.lessons.find((l) => keyOf(l) === keyOfRow(r) || (!r.id && l.point === r.point && !l.id));
  if (!L) continue; // held (no published page): placed later
  if (L.cites) { kept++; continue; }
  const cites = {};
  for (const code of String(r.line || '').split(/[\s,;]+/).filter(Boolean)) {
    const land = LANDS.map(([l]) => l).find((l) => nodes[l].has(code));
    if (land) (cites[land] = cites[land] || []).includes(code) || cites[land].push(code);
  }
  if (!Object.keys(cites).length) {
    // the crosswalks: the Länder rows of the point that teach (any shape: an object of point -> rows or a list of rows)
    // crosswalk.json: points[<point>].rows = [{id, rel, grade}]; the lines that teach first, else every line it names
    for (const rel of ['teaches', null]) {
      for (const [land] of LANDS) {
        const rows = ((cw[land] || {})[L.point] || {}).rows || [];
        const ids = rows.filter((x) => !rel || x.rel === rel).map((x) => x.id).filter((x) => nodes[land].has(x));
        if (ids.length) cites[land] = [...new Set(ids)];
      }
      if (Object.keys(cites).length) break;
    }
    if (Object.keys(cites).length) fromCw++;
  } else given++;
  if (!Object.keys(cites).length) { problems++; console.log('NONE   ' + u.id + ' ' + keyOf(L) + ' (line: ' + (r.line || '-') + ')'); continue; }
  L.cites = cites;
}
console.log('cites from the list ' + given + ', from the crosswalks ' + fromCw + ', already there ' + kept + ', without a line ' + problems);
if (WRITE && !problems) { fs.writeFileSync(F, JSON.stringify(defs, null, 1) + (raw.endsWith('\n') ? '\n' : '')); console.log('written'); }
else if (problems) { console.log('nothing written'); process.exit(1); }
