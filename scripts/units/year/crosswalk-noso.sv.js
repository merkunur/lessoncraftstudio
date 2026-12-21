#!/usr/bin/env node
/**
 * Daily Teaching System, Swedish NO and SO units (2026-12-21): the Lgr22 lines each placed lesson teaches (`cites` of its
 * row in the year design) written into the Swedish crosswalk, for the teaching points that were unread for Sweden or
 * whose row said "prepares" only. Rows that exist are kept; a cited line becomes `teaches`. Idempotent.
 *   node scripts/units/year/crosswalk-noso.sv.js [--check]   then: node scripts/curricula/build-sv.js · scripts/curricula/gates.js
 */
'use strict';
const fs = require('fs');
const path = require('path');
const REPO = path.join(__dirname, '..', '..', '..');
const F = path.join(REPO, 'frontend', 'content', 'curricula', 'sv', 'crosswalk-authored.json');
const raw = fs.readFileSync(F, 'utf8'), j = JSON.parse(raw), holder = j.points;
const ids = new Set(JSON.parse(fs.readFileSync(path.join(REPO, 'frontend', 'content', 'curricula', 'sv', 'framework.json'), 'utf8')).nodes.map((n) => n.id));
const defs = JSON.parse(fs.readFileSync(path.join(REPO, 'frontend', 'content', 'units', 'defs', 'sv.json'), 'utf8')).units.filter((u) => ['science', 'social'].includes(u.subject));
// the criteria for the end of åk 3 (and one line of idrott) that a whole lesson practises (not in the design's cites, which name content lines)
const CRITERIA = { '3:pond-dipping-field-sheet': ['NO.K3.1'], '3:fair-test-ramp': ['NO.K3.1'], '3:where-people-live-sweden': ['SO.K3.1'], '3:why-people-move': ['SO.K3.1'], '3:timeline-thousands-of-years': ['SO.K3.2'], '3:check-sources': ['SO.K3.2'], 'K:right-of-public-access': ['IDH.1-3.2.3'] };
let added = 0; const touched = new Set();
for (const u of defs) for (const l of u.lessons) for (const id of [...l.cites.lgr22, ...(CRITERIA[l.point] || [])]) {
  if (!ids.has(id)) throw new Error(l.point + ': ' + id + ' is no line of the Swedish registry');
  const e = holder[l.point] && holder[l.point].rows ? holder[l.point] : (holder[l.point] = { rows: [], why: 'The Swedish year design of NO/SO teaches this point in the unit ' + u.id + '.', review: 'sv year design NO/SO, 2026-12-09; placed 2026-12-21' });
  const r = e.rows.find((x) => x.id === id);
  if (r && r.rel === 'teaches') continue;
  if (r) r.rel = 'teaches'; else e.rows.push({ id, rel: 'teaches' });
  added++; if (!touched.has(l.point)) { touched.add(l.point); if (!/unit sv-/.test(e.why || '')) e.why = ((e.why || '') + ' The Swedish NO/SO unit ' + u.id + ' teaches the cited line with it (2026-12-21).').trim(); }
}
console.log(added + ' rows on ' + touched.size + ' points');
if (process.argv.includes('--check')) process.exit(added ? 1 : 0);
if (added) { let out = JSON.stringify(j, null, 1) + '\n'; if (raw.includes('\r\n')) out = out.replace(/\n/g, '\r\n'); fs.writeFileSync(F, out); }
