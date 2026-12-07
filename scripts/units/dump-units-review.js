#!/usr/bin/env node
/**
 * dump-units-review.js — the compact text a native + pedagogical reviewer reads for a language's units (one pass):
 * per unit (title, grade, slug, meta), per lesson: key, title, objective, the three note texts, and every worksheet it
 * hands out with the title and instruction the page prints in the language.
 *   node scripts/units/dump-units-review.js --loc=fr [--subject=math]   → out/units/review-<loc>-<subject>.md
 */
'use strict';
const fs = require('fs');
const path = require('path');
const REPO = path.join(__dirname, '..', '..');
const arg = (k, d) => { const a = process.argv.find((x) => x.startsWith('--' + k + '=')); return a ? a.split('=').slice(1).join('=') : d; };
const loc = arg('loc'), subject = arg('subject', 'math');
const U = path.join(REPO, 'frontend', 'content', 'units');
const defs = JSON.parse(fs.readFileSync(path.join(U, 'defs', loc + '.json'), 'utf8'));
const pts = JSON.parse(fs.readFileSync(path.join(U, 'points', loc + '.json'), 'utf8'));
const P = pts.points || pts;
const strings = JSON.parse(fs.readFileSync(path.join(REPO, 'scripts', 'worksheet-gen', 'i18n', 'strings.' + loc + '.json'), 'utf8'));
const order = {}; for (const p of defs.plans || []) p.units.forEach((id, i) => { order[id] = i; });
const L = ['# Units of `' + loc + '` (' + subject + ') for review', ''];
const units = defs.units.filter((u) => u.subject === subject).sort((a, b) => (a.grade + String(order[a.id] ?? 99).padStart(3, '0')).localeCompare(b.grade + String(order[b.id] ?? 99).padStart(3, '0')));
for (const u of units) {
  L.push('## ' + u.id + ' · grade ' + u.grade + ' · «' + u.title + '» · ' + u.lessons.length + ' lessons, ' + u.weeks + ' weeks', '  meta: ' + u.metaTitle + ' | ' + u.metaDescription, '');
  u.lessons.forEach((l, i) => {
    const key = l.id || l.point, n = P[key] || {};
    L.push((i + 1) + '. `' + key + '` «' + (n.title || 'NO NOTE') + '»');
    L.push('   objective: ' + (n.objective || ''));
    if (n.note) for (const k of ['mistake', 'words', 'watch']) L.push('   ' + k + ': ' + (n.note[k] || ''));
    for (const t of l.types || []) { const s = strings[t] || {}; L.push('   page ' + t + ' «' + (s.title || '?') + '»: ' + String(s.instruction || '').replace(/\s+/g, ' ').slice(0, 220)); }
    L.push('');
  });
}
const out = path.join(REPO, 'out', 'units', 'review-' + loc + '-' + subject + '.md');
fs.mkdirSync(path.dirname(out), { recursive: true });
fs.writeFileSync(out, L.join('\n') + '\n');
console.log('wrote ' + path.relative(REPO, out) + ' (' + units.length + ' units, ' + (L.join('\n').length / 1024).toFixed(0) + ' KB)');
