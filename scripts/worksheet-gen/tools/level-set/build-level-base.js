#!/usr/bin/env node
'use strict';
/**
 * build-level-base.js — writes i18n/level-base.json: the live Level Set pages (type, level, language) whose level has an
 * instruction of its own in OTHER languages only (a native page gave its language a better sentence). They print the
 * instruction of the face, as they did when they were published; without this list withLevelInstruction refuses them and
 * they can never be renewed (2026-12-23: 76 live Swedish pages of 17 types).
 * The level is the difficulty the catalogue gives the page: - level 2 (the face), easy level 1, hard level 3. The number of the copy does
 * not tell it: 2-4 are level 1 in a set of five, level 2 in a set of fifteen (2026-12-23: 156 pages of 90 levels were missing). Source of the live pages:
 * out/teaching-graph/decks.tsv (scripts/teaching-graph/pull-decks.sh). A NEW page is never added here by hand: it gets
 * its own native entry in level-instructions.json. An entry already in the list stays.
 */
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const OUT = path.join(ROOT, 'i18n', 'level-base.json');
const instr = JSON.parse(fs.readFileSync(path.join(ROOT, 'i18n', 'level-instructions.json'), 'utf8'));
const old = fs.existsSync(OUT) ? JSON.parse(fs.readFileSync(OUT, 'utf8')).types : {};
const set = {};
const put = (t, lv, loc) => { ((set[t] = set[t] || {})[lv] = set[t][lv] || new Set()).add(loc); };
for (const t of Object.keys(old)) for (const lv of Object.keys(old[t])) for (const loc of old[t][lv]) if (!((instr[t] || {})[lv] || {})[loc]) put(t, lv, loc);
let pages = 0;
for (const row of fs.readFileSync(path.join(ROOT, '..', '..', 'out', 'teaching-graph', 'decks.tsv'), 'utf8').split(/\r?\n/)) {
  const [loc, slug, , difficulty] = row.split('\t');
  const m = /-(k|g[123])(\d{3})(?:-\d{1,3})?$/.exec(slug || '');
  if (!m) continue;
  const t = m[1].toUpperCase() + '-' + m[2];
  const lv = { '-': '2', easy: '1', hard: '3' }[difficulty];
  if (!lv) throw new Error('level-base: ' + loc + ' ' + slug + ' has the difficulty ' + difficulty);
  const own = instr[t] && instr[t][lv];
  if (!own || own[loc]) continue;
  put(t, lv, loc);
  pages++;
}
const types = {};
for (const t of Object.keys(set).sort()) { types[t] = {}; for (const lv of Object.keys(set[t]).sort()) types[t][lv] = [...set[t][lv]].sort(); }
fs.writeFileSync(OUT, JSON.stringify({ $comment: 'Built by tools/level-set/build-level-base.js: live pages that print the instruction of the face although other languages have an own one for this level.', types }, null, 1) + '\n');
console.log(pages + ' live pages of ' + Object.keys(types).length + ' types print the instruction of the face');
