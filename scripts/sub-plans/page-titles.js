#!/usr/bin/env node
/**
 * The title printed on a page, where it is not its worksheet type's title (Part 5.2 rule 2, for the week days of Part
 * 5.4): mazes, tracing pages, find-the-differences scenes and stories print a title of their own on each page. Read
 * from the printed text of the week days' pages (out/sub-plans/thumbs/text/<slug>.txt, written by fetch-pages.js
 * --text) and written to scripts/sub-plans/page-titles.json, which lists/build-en-weeks.js reads to give such a block
 * its `title` (so the day at a glance and the guest teacher pages name the page the class holds).
 *
 * --packs (sub-directions, 2026-12-22): the pages of the language's finished packs instead of its week plan, so the days without a week
 * and the preschool days are in; run page-instructions.js first (a direction printed between the title and the name line is no title).
 *
 *   node scripts/sub-plans/page-titles.js [--loc=de]   (--loc=de|sv|fr|nl|no|fi: the pages of that language's week lessons,
 *                                                     out/sub-plans/weeks-plan-de.json; the other language's titles are kept)
 */
'use strict';
const fs = require('fs');
const path = require('path');
const REPO = path.join(__dirname, '..', '..');
const T = path.join(REPO, 'out', 'sub-plans', 'thumbs', 'text');
const LOC = ((process.argv.find((a) => a.startsWith('--loc=')) || '--loc=en').split('=')[1]);
const planOf = (l) => { const f = path.join(REPO, 'out', 'sub-plans', l === 'en' ? 'weeks-plan.json' : 'weeks-plan-' + l + '.json'); return fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, 'utf8')) : []; };
const PACKS = process.argv.includes('--packs');
const plan = PACKS ? JSON.parse(fs.readFileSync(path.join(REPO, 'frontend', 'content', 'sub-plans', 'packs.' + LOC + '.json'), 'utf8')).packs.flatMap((p) => p.blocks.filter((b) => b.core)) : planOf(LOC);
const OWN = PACKS ? (JSON.parse(fs.readFileSync(path.join(__dirname, 'page-instructions.json'), 'utf8'))[LOC] || {}) : {};
const strings = JSON.parse(fs.readFileSync(path.join(REPO, 'scripts', 'worksheet-gen', 'i18n', 'strings.' + LOC + '.json'), 'utf8'));
const OUT = path.join(__dirname, 'page-titles.json');
const have = fs.existsSync(OUT) ? JSON.parse(fs.readFileSync(OUT, 'utf8')).titles : {};
const letters = (s) => s.toLowerCase().replace(/[^a-z0-9äöüßå]/g, '');
// the titles of the other language's pages stay as they are
const mine = new Set(plan.map((b) => b.core));
const titles = Object.fromEntries(Object.entries(have).filter(([k]) => !mine.has(k)));
let n = 0;
for (const b of plan) {
  const f = path.join(T, require('./text-file.js')(LOC, b.core) + '.txt');
  if (!fs.existsSync(f)) continue;
  const s = strings[b.type];
  const own = s.printTitle || s.title;
  let printed = fs.readFileSync(f, 'utf8').split(/Name:|Namn:|Prénom:|Prénom :|Naam:|Navn:|Nimi:|Nome:|Nombre:/)[0].replace(/\s+/g, ' ').trim();
  if (LOC === 'fr') printed = printed.replace(/(\p{L})- (?=\p{Ll})/gu, '$1-');   // (fr-last, 2026-12-23) a word broken at its hyphen: "Camping- car"
  // a page that prints its directions above the name line: the title is what comes before them (and no task number)
  const dir = (OWN[b.core] || s.instruction || '').replace(/\s+/g, ' ').trim();
  if (dir && printed.includes(dir)) printed = printed.split(dir)[0].trim();
  // a task number printed right after the title is not part of it
  if (!printed || letters(printed) === letters(own) || letters(printed.replace(/(\s+\d+)+$/, '')) === letters(own)) continue;
  // (da-units-lit-2, 2026-12-28) a copy with a direction of its own and no name line in reach: the type's own title and then the whole sheet is no title
  if (letters(printed).startsWith(letters(own)) && printed.length > own.length + 30) continue;
  if (printed.length > 120) { console.error('!! no title in ' + b.core + ': ' + printed.slice(0, 80)); process.exitCode = 1; continue; }
  if (!titles[b.core]) n++;
  titles[b.core] = printed;
}
const sorted = Object.fromEntries(Object.keys(titles).sort().map((k) => [k, titles[k]]));
fs.writeFileSync(OUT, JSON.stringify({ $comment: 'The title printed on a page where it is not its worksheet type\'s title (written by scripts/sub-plans/page-titles.js from the printed text of the pages; read by lists/build-en-weeks.js).', titles: sorted }, null, 1) + '\n');
console.log(Object.keys(sorted).length + ' page titles (' + n + ' new) -> ' + path.relative(REPO, OUT));
