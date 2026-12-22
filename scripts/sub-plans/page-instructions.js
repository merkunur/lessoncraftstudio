#!/usr/bin/env node
/**
 * The direction printed on a page, where it is not its worksheet type's (nl-math-checks review, 2026-12-22): every maze has its own
 * animal and its own goal, "omcirkel het LICHTSTE" is a page of the type "omcirkel het ZWAARSTE". The guest teacher reads the direction in
 * the lesson plan and the class sees the sheet: they have to be the same sentence. Read from the printed text of the pages of the
 * language's lessons (fetch-pages.js --text) and written to scripts/sub-plans/page-instructions.json, which assemble.js reads;
 * the pages of another language stay as they are.
 *
 *   node scripts/sub-plans/page-instructions.js --loc=nl
 */
'use strict';
const fs = require('fs');
const path = require('path');
const REPO = path.join(__dirname, '..', '..');
const loc = (process.argv.find((a) => a.startsWith('--loc=')) || '').split('=')[1];
if (!loc) { console.log('--loc=<language>'); process.exit(1); }
const plan = JSON.parse(fs.readFileSync(path.join(REPO, 'out', 'sub-plans', 'weeks-plan-' + loc + '.json'), 'utf8'));
const strings = JSON.parse(fs.readFileSync(path.join(REPO, 'scripts', 'worksheet-gen', 'i18n', 'strings.' + loc + '.json'), 'utf8'));
const textName = require('./text-file.js');
const OUT = path.join(__dirname, 'page-instructions.json');
const all = fs.existsSync(OUT) ? JSON.parse(fs.readFileSync(OUT, 'utf8')) : {};
const flat = (s) => s.replace(/\s+/g, ' ').trim();
// (fr-units-p, 2026-12-22) French pages print "Date :" with a space, word joiners inside "t-il" and, on the grammar and reading pages, a
// reminder or the text itself right after the direction: the joiners go, the hyphen a line break hid does not count, and of the types
// named here only the first sentence is the direction (every one read on its page).
const FIRST = { fr: 'G2-052 G2-054 G2-056 G2-058 G2-060 G2-639 G2-643 G2-714 G2-734 G2-740 G2-887 G2-983 G3-442 G3-465 G3-661 G3-772'.split(' ') }[loc] || [];
// the same task in the type's older wording (the copies wait for the defect batch): the type's own sentence stays
const OLD = { fr: 'K-042 K-068 K-078 G1-116 G1-282 G2-210 G2-211 G2-212 G2-236 G2-239 G2-241 G2-244 G3-309 G3-314 G3-318 G3-320'.split(' ') }[loc] || [];
const clean = (s) => (loc !== 'fr' ? s : flat(s.replace(/[\u2060\u200b\u00ad]/g, '').replace(/^Date ?: ?/, '').replace(/(\p{L}) ?- ?(?=\p{L})/gu, '$1-').replace(/ — /g, ', ')));
const bare = (s) => s.toLowerCase().replace(/[^\p{L}\p{N}{}]/gu, '');
const out = {}, bad = [];
for (const b of plan) {
  const f = path.join(REPO, 'out', 'sub-plans', 'thumbs', 'text', textName(loc, b.core) + '.txt');
  if (OLD.includes(b.type)) continue;
  if (out[b.core] || !fs.existsSync(f)) continue;
  const own = flat(strings[b.type].instruction), text = flat(fs.readFileSync(f, 'utf8')).replace(/ (?:Made with|Créé avec) .*$/, '');
  if (text.includes(own)) continue;
  // the sentences after the name and date lines, or after the title: from a capital to the last full stop before the first exercise
  let best = null;
  for (const part of [text.split(/(?:Datum|Dato|Date|Fecha|Data): ?/)[1], text.split(/(?:Naam|Navn|Namn|Name|Prénom|Nombre|Nome|Nimi) ?: ?/)[1], text.split(/(?:Naam|Navn|Namn|Name|Prénom|Nombre|Nome|Nimi) ?: ?/)[0]]) {
    if (!part) continue;
    const m = part.match(/(?:\p{Lu}[^.!?]*[.!?]\s*)+/u);
    if (m && flat(m[0]).split(' ').length >= 4) { best = flat(m[0]); break; }
  }
  if (best) best = clean(best);
  if (best && FIRST.includes(b.type)) { out[b.core] = b.type === 'G3-465' ? 'Vrai, faux ou « ? » : trouve la ligne qui prouve.' : best.match(/^[^.!?]*[.!?]/)[0]; if (bare(out[b.core]) === bare(own)) delete out[b.core]; continue; }
  if (best && loc === 'fr' && bare(best) === bare(own)) continue;
  // the same number of sentences and most of the words of the type's own direction, or it is no direction
  const w = new Set(own.toLowerCase().split(/\P{L}+/u)), n = best ? best.toLowerCase().split(/\P{L}+/u).filter((x) => x && w.has(x)).length : 0;
  if (!best || n < 4) bad.push(b.type + ' ' + b.core + ': ' + (best || text.slice(0, 120)));
  else out[b.core] = best;
}
all.$comment = 'The direction printed on a page where it is not its worksheet type\'s (written by scripts/sub-plans/page-instructions.js from the printed text of the pages; read by assemble.js).';
all[loc] = Object.fromEntries(Object.keys(out).sort().map((k) => [k, out[k]]));
fs.writeFileSync(OUT, JSON.stringify(all, null, 1) + '\n');
for (const x of bad) console.log('not found  ' + x);
console.log(Object.keys(out).length + ' pages with a direction of their own → ' + path.relative(REPO, OUT));
