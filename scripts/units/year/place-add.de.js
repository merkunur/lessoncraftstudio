#!/usr/bin/env node
/**
 * Places the `add` rows of a German adaptation list (G5, 2026-12-16: lists/de-literacy-add.json,
 * de-sachunterricht-add.json) into the live units of frontend/content/units/defs/de.json: each row becomes a lesson
 * {point, id?, types} put after the lesson its `after` names (rows of the same list may name each other: they are placed
 * in list order). A row whose page is not published in German yet (`needs` without `types`, or a type with no German
 * page) is held and reported, never placed half. A row already placed is skipped, so the script can run again after
 * more pages are published. With --plans, the list's new units (already written by draft-defs --write) are put into the
 * year plans at the places named below, which the adaptation records chose by subject and season.
 *
 *   node scripts/units/year/place-add.de.js --list=frontend/content/units/lists/de-literacy-add.json [--plans] [--write]
 */
'use strict';
const fs = require('fs');
const path = require('path');
const REPO = path.join(__dirname, '..', '..', '..');
const arg = (k, d) => { const a = process.argv.find((x) => x.startsWith('--' + k + '=')); return a ? a.split('=').slice(1).join('=') : d; };
const WRITE = process.argv.includes('--write');
const listFile = arg('list');
if (!listFile) { console.error('usage: place-add.de.js --list=<list.json> [--plans] [--write]'); process.exit(2); }
const list = JSON.parse(fs.readFileSync(path.join(REPO, listFile), 'utf8'));
const F = path.join(REPO, 'frontend/content/units/defs/de.json');
const raw = fs.readFileSync(F, 'utf8');
const defs = JSON.parse(raw);
const assets = JSON.parse(fs.readFileSync(path.join(REPO, 'frontend/content/teaching-graph/assets/de.json'), 'utf8'));
const published = (t) => assets.types[t] && assets.types[t].p.some((n) => n > 0);
const keyOf = (l) => l.id || l.point;
const keyOfRow = (r) => (r.id ? r.point + '#' + r.id : r.point);
const all = new Map();
for (const u of defs.units) for (const l of u.lessons) all.set(keyOf(l), u.id);

// where the list's new units stand in the year plans: [plan, unit, the unit it follows]
const PLAN_PLACES = {
  // Sachunterricht Klasse 1-3 additions (2026-12-17): their 34 new units are NOT placed in the year plans here; they
  // form the plans «weitere Themen zur Auswahl» (scripts/units/year/su-themen-plans.de.js), so the year plans stay in season
  // Deutsch C3 (2026-12-17, lists/de-lit-c2-add.json): spelling practice after the dictionary unit, media and sources
  // after reading strategies for factual texts, learning and presenting after presenting books
  'de-lit-c2-add.json': [
    ['plan-3-literacy', 'de3-rechtschreibung-trainieren', 'de3-woerterbuch-und-rechtschreibung'],
    ['plan-3-literacy', 'de3-medien-und-quellen', 'de3-sachtexte-und-lesestrategien'],
    ['plan-3-literacy', 'de3-lernen-und-praesentieren', 'de3-buecher-vorstellen'],
  ],
  // C3 math (2026-12-17, lists/de-math-c2-add.json): symbol-free Vorschule story sums after «mehr, weniger, gleich viele»;
  // converting money and time after Größen und Daten; nets, views and plans after area and perimeter
  'de-math-c2-add.json': [
    ['plan-k-math', 'dek-dazu-und-weg', 'dek-mehr-weniger-gleich-viele'],
    ['plan-2-math', 'de2-zeit-geld-umwandeln', 'de2-groessen-daten'],
    ['plan-3-math', 'g3-raum-und-form', 'g3-area-perimeter-volume'],
  ],
  // C4 (2026-12-20): reading strategies after stories and facts (Klasse 2); data and combinations after Größen und Daten
  'de-lit-c4-add.json': [
    ['plan-2-literacy', 'de2-lesestrategien', 'g2-stories-facts-and-writing'],
  ],
  'de-math-c4-add.json': [
    ['plan-2-math', 'de2-daten-kombinieren', 'de2-malnehmen'],   // its combinations count "Hosen mal T-Shirts"
  ],
  'de-literacy-add.json': [
    ['plan-1-literacy', 'de1-laute-reime-silben', 'de1-umlaute-und-seltene-buchstaben'],
    ['plan-1-literacy', 'de1-lesen-ueben', 'de1-umlaute-und-seltene-buchstaben'],
    ['plan-2-literacy', 'de2-wortarten-und-saetze', 'g2-sentences-and-grammar'],
    ['plan-2-literacy', 'de2-richtig-schreiben', 'de2-rechtschreibstrategien'],
    ['plan-3-literacy', 'de3-maerchen-fabeln-sagen', 'de3-buecher-vorstellen'],
  ],
};

let placed = 0, skipped = 0, problems = 0;
const held = [];
for (const r of list.add || []) {
  const key = keyOfRow(r);
  const u = defs.units.find((x) => x.id === r.unit);
  if (!u) { problems++; console.log('ERROR  no unit ' + r.unit + ' for ' + key); continue; }
  if (all.has(key)) {
    if (all.get(key) === u.id) { skipped++; continue; }
    problems++; console.log('ERROR  ' + key + ' is already a lesson of ' + all.get(key) + ' (give the row its own id)'); continue;
  }
  const types = r.types || [];
  if (!types.length || !types.every(published)) { held.push(key + ' (' + (r.needs || types.filter((t) => !published(t)).join(' ')) + ')'); continue; }
  const i = r.after ? u.lessons.findIndex((l) => keyOf(l) === r.after) : u.lessons.length - 1;
  if (i < 0) { problems++; console.log('ERROR  ' + u.id + ': no lesson ' + r.after + ' to follow (for ' + key + ')'); continue; }
  const L = r.id ? { point: r.point, id: key, types } : { point: r.point, types };
  u.lessons.splice(i + 1, 0, L);
  all.set(key, u.id);
  placed++;
}
let planned = 0;
if (process.argv.includes('--plans')) {
  for (const [planId, unitId, afterId] of PLAN_PLACES[path.basename(listFile)] || []) {
    const p = defs.plans.find((x) => x.id === planId);
    if (!p) { problems++; console.log('ERROR  no plan ' + planId); continue; }
    if (!defs.units.some((x) => x.id === unitId)) { problems++; console.log('ERROR  ' + unitId + ' is not written yet (draft-defs --write first)'); continue; }
    if (p.units.includes(unitId)) continue;
    const i = p.units.indexOf(afterId);
    if (i < 0) { problems++; console.log('ERROR  ' + planId + ' has no unit ' + afterId); continue; }
    p.units.splice(i + 1, 0, unitId);
    planned++;
  }
}
console.log('placed ' + placed + ', already there ' + skipped + ', held ' + held.length + ', plan places ' + planned + ', problems ' + problems);
for (const h of held) console.log('held   ' + h);
if (problems) { console.log('nothing written'); process.exit(1); }
if (WRITE) { fs.writeFileSync(F, JSON.stringify(defs, null, 1) + (raw.endsWith('\n') ? '\n' : '')); console.log('written: ' + path.relative(REPO, F)); }
else console.log('(report only; --write writes)');
