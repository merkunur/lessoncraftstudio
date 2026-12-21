#!/usr/bin/env node
'use strict';
/**
 * (Stage F, T3, 2026-12-13) build-checks.js --screen takes the cards of a check form by their committed fingerprints
 * from today's pools. A worksheet type changed since the form was printed (a picture fixed at its source, a word bank
 * corrected) no longer cuts some of those cards, so the printed card is not in today's pool. It is still in the cut
 * cache (out/assessments/_cut-cache keeps every entry it ever wrote): this finds it there, once, for every committed
 * fingerprint of every language that today's pools may miss, and writes the index
 * out/assessments/_screen-recover.json  { "<loc>|<sig>": { "f": <cache file>, "i": <card index> } }.
 *
 * A cache entry names its worksheet type by its title (the type's title in its language, i18n/strings.<loc>.json):
 * a card is matched only under a type whose title is the entry's — the same picture key cut by two types ("fox" in
 * "first sound" and in "last sound") is two different cards.
 *
 *   node scripts/assessments/screen-recover-index.js
 */
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const REPO = path.resolve(__dirname, '..', '..');
const CACHE = path.join(REPO, 'out', 'assessments', '_cut-cache');
// every language that has a committed checks file
const LOCS = fs.readdirSync(path.join(REPO, 'frontend', 'content', 'assessments')).map((f) => (/^checks\.([a-z]{2})\.json$/.exec(f) || [])[1]).filter(Boolean).sort((a, b) => ['en', 'de', 'sv'].indexOf(b) - ['en', 'de', 'sv'].indexOf(a) || a.localeCompare(b));
const sig = (type, key) => crypto.createHash('sha1').update(key.startsWith('n:') ? key : type + '|' + key).digest('hex').slice(0, 16);

// every committed fingerprint, by language, with the type of its part
const need = {};      // loc → Set(sig)
const byTitle = {};   // title → [[loc, type]]
for (const loc of LOCS) {
  need[loc] = new Set();
  const types = new Set();
  for (const kind of ['checks', 'year', 'placement']) {
    const f = path.join(REPO, 'frontend', 'content', 'assessments', kind + '.' + loc + '.json');
    if (!fs.existsSync(f)) continue;
    for (const c of JSON.parse(fs.readFileSync(f, 'utf8')).checks) {
      const parts = c.parts || c.steps || [];
      for (const k of ['A', 'B']) (c.forms[k].cards || []).forEach((list, i) => { if (parts[i]) types.add(parts[i].type); for (const s of list) need[loc].add(s); });
    }
  }
  const strings = JSON.parse(fs.readFileSync(path.join(REPO, 'scripts', 'worksheet-gen', 'i18n', 'strings.' + loc + '.json'), 'utf8'));
  for (const t of types) { const id = t.split('@')[0]; const title = strings[id] && strings[id].title; if (title) (byTitle[title] = byTitle[title] || []).push([loc, t]); }
}

const out = {};
const files = fs.readdirSync(CACHE).filter((f) => f.endsWith('.json') && !f.startsWith('_'));
let n = 0, hits = 0;
const t0 = Date.now();
for (const f of files) {
  if (++n % 10000 === 0) console.log('  ' + n + ' of ' + files.length + ' entries, ' + hits + ' cards found (' + Math.round((Date.now() - t0) / 1000) + ' s)');
  let j;
  try { j = JSON.parse(fs.readFileSync(path.join(CACHE, f), 'utf8')); } catch (e) { continue; }
  const cands = (j && byTitle[j.title]) || null;
  if (!cands || !Array.isArray(j.cards)) continue;
  const mtime = fs.statSync(path.join(CACHE, f)).mtimeMs;
  j.cards.forEach((c, i) => {
    if (!c || typeof c.key !== 'string' || c.worked) return;
    for (const [loc, type] of cands) {
      const s = sig(type, c.key);
      if (!need[loc].has(s)) continue;
      const k = loc + '|' + s;
      // the newest entry that holds the card (the cut closest to the printed form)
      if (!out[k] || out[k].t < mtime) { if (!out[k]) hits++; out[k] = { f, i, t: mtime, type }; }
    }
  });
}
fs.writeFileSync(path.join(REPO, 'out', 'assessments', '_screen-recover.json'), JSON.stringify(out));
console.log('screen-recover: ' + hits + ' committed cards found in ' + files.length + ' cache entries (' + LOCS.map((l) => l + ' ' + need[l].size + ' fingerprints').join(', ') + ') → out/assessments/_screen-recover.json');
