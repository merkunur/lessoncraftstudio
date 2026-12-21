/**
 * Writes frontend/content/curriculum-pages/defs/<loc>.json from the PAGES list of build-<loc>-defs.js (French, Dutch and
 * Norwegian, 2026-12-21; the same rules as build-sv-defs.js). A page that is live keeps its status; the reviewer's texts
 * (reviews/<loc>.review.json → pages) win over the list. --out=<file> writes somewhere else (a trial).
 *
 * A page: { id, registry, framework, subject, grades: ['1'], gradeLabel, slug, title, metaTitle (≤ 60), metaDescription
 *   (120-160) } and, where the framework needs it (scripts/curriculum-pages/assemble.js): partBy 'domain' | 'label',
 *   names { K10: 'our short name' }, areas ['JK.K.REK'], partsTitle (the heading over parts that stand under no group).
 */
'use strict';
const fs = require('fs');
const path = require('path');
const REPO = path.join(__dirname, '..', '..', '..');
module.exports = function writeDefs(loc, PAGES) {
  const own = process.argv.find((a) => a.startsWith('--out='));
  const OUT = own ? own.slice(6) : path.join(REPO, 'frontend', 'content', 'curriculum-pages', 'defs', loc + '.json');
  const before = fs.existsSync(OUT) ? JSON.parse(fs.readFileSync(OUT, 'utf8')).pages : [];
  const REVIEW = path.join(__dirname, '..', 'reviews', loc + '.review.json');
  const reviewed = fs.existsSync(REVIEW) ? JSON.parse(fs.readFileSync(REVIEW, 'utf8')).pages || {} : {};
  const pages = PAGES.map((p) => Object.assign({ id: p.id, status: (before.find((x) => x.id === p.id) || {}).status || 'pilot' }, p, reviewed[p.id] || {}));
  const bad = [];
  for (const p of pages) {
    if (p.metaTitle.length > 60) bad.push(p.id + ': metaTitle has ' + p.metaTitle.length + ' characters');
    if (p.metaDescription.length < 120 || p.metaDescription.length > 160) bad.push(p.id + ': the meta description has ' + p.metaDescription.length + ' characters');
  }
  if (bad.length) { for (const b of bad) console.log('FAIL  ' + b); process.exit(1); }
  const comment = 'The curriculum pages of this language. WRITTEN by scripts/curriculum-pages/lists/build-' + loc + '-defs.js (edit the list there). Everything on a page is filled by scripts/curriculum-pages/assemble.js from the curriculum registry, the units and the content graph.';
  fs.writeFileSync(OUT, JSON.stringify({ $comment: comment, pages }, null, 1) + '\n');
  console.log(loc + ': ' + pages.length + ' page(s) → ' + path.relative(REPO, OUT));
};
