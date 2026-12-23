#!/usr/bin/env node
/**
 * vf-pattern.js: the rows of vrai / faux in the evaluations (batch fr-units-world-1, 2026-12-23, REVIEW.tsv ruling 2). A child must not find
 * the answers by a rhythm: in every form of a check the sentences to judge
 *   - are not all vrai or all faux, and neither answer is rare (at least a third of the row, rounded down);
 *   - never alternate, not even for four sentences (vfvf), and never repeat a pattern of three (vvfvvf), never stand in two blocks (vvvfff), never four the same in a row;
 *   - and form B is neither form A over again nor its exact opposite, in the unit checks and in the checks of the year.
 * The right places of the questions follow the same idea: no row in one place, none that turns 1 2 3 1 2 3.
 *
 *   node scripts/assessments/vf-pattern.js [--dir=out/assessments/fr] [--ids='^fr[123]-(sci|soc)-|^year-[123]-(science|social)-']      reads the dump.json of the built checks
 *   node scripts/assessments/vf-pattern.js --poison      plants each fault in the built rows and expects it to be found
 */
'use strict';
const fs = require('fs'), path = require('path');
const same = (a, b) => a.length === b.length && a.every((x, i) => x === b[i]);
const repeats = (r, max) => { for (let p = 1; p <= max; p++) if (r.length >= 2 * p && r.every((x, i) => i < p || x === r[i - p])) return p; return 0; };
const longest = (r) => { let m = 0, n = 0; r.forEach((x, i) => { n = i && x === r[i - 1] ? n + 1 : 1; m = Math.max(m, n); }); return m; };
/** a row of true / false → '' or what is wrong with it */
function vfBad(r) {
  const n = r.length, v = r.filter(Boolean).length; if (n < 3) return '';
  if (v === 0 || v === n) return 'every answer is the same';
  if (r.every((x, i) => !i || x !== r[i - 1])) return 'the answers alternate';
  if (longest(r.map((x, i) => (i % 2 ? !x : x))) > (n > 6 ? 4 : n > 3 ? 3 : 2)) return 'too many answers in turn, one vrai, one faux';
  if (Math.min(v, n - v) < Math.floor(n / 3)) return 'one answer is rare';
  if (repeats(r, 3)) return 'the answers repeat a pattern of ' + repeats(r, 3);
  if (longest(r) > 3) return 'more than three of the same in a row';
  if (n >= 4 && r.filter((x, i) => i && x !== r[i - 1]).length === 1 && Math.min(v, n - v) > 1) return 'the answers stand in two blocks';
  return '';
}
/** two forms of one check */
function pairBad(a, b) {
  if (a.length !== b.length || a.length < 3) return '';
  if (same(a, b)) return 'form B has the answers of form A in the same order';
  if (same(a, b.map((x) => !x))) return 'form B is the exact opposite of form A';
  const k = a.filter((x, i) => x === b[i]).length, n = a.length; if (n >= 5 && (k < Math.floor(n / 4) || n - k < Math.floor(n / 4))) return 'form B is nearly form A or its opposite';
  return '';
}
/** a row of places (0, 1, 2) */
function rowBad(r) {
  const n = r.length; if (n < 3) return '';
  const most = Math.max(...[0, 1, 2].map((k) => r.filter((x) => x === k).length));
  if (most > Math.ceil(n / 2)) return 'most right answers in one place';
  if (repeats(r, 3)) return 'the places repeat a pattern of ' + repeats(r, 3);
  if (longest(r) > 2) return 'three right answers in the same place in a row';
  return '';
}
module.exports = { vfBad, pairBad, rowBad };
if (require.main === module) {
  const arg = (k, d) => { const a = process.argv.find((x) => x.startsWith('--' + k + '=')); return a ? a.slice(k.length + 3) : d; };
  const dir = path.resolve(arg('dir', path.join(__dirname, '..', '..', 'out', 'assessments', 'fr'))), ids = new RegExp(arg('ids', '^fr[123]-(sci|soc)-|^year-[123]-(science|social)-'));
  const rows = [], list = (d) => (fs.existsSync(d) ? fs.readdirSync(d) : []);
  for (const [d, sub] of [[dir, ''], [path.join(dir, 'year'), 'year/']]) for (const u of list(d).filter((x) => ids.test(x)).sort()) {
    const f = path.join(d, u, 'dump.json'); if (!fs.existsSync(f)) continue;
    const j = JSON.parse(fs.readFileSync(f, 'utf8')), row = (form) => j.parts.flatMap((p) => (p[form] || []).map((c) => c.answer).filter((a) => /^(vrai|faux)$/.test(a)).map((a) => a === 'vrai'));
    rows.push({ id: sub + u, A: row('formA'), B: row('formB') });
  }
  const run = (l) => l.flatMap((c) => [['A', vfBad(c.A)], ['B', vfBad(c.B)], ['A and B', pairBad(c.A, c.B)]].filter((x) => x[1]).map(([f, m]) => c.id + ' ' + f + ' ' + [c.A, c.B].map((r) => r.map((x) => (x ? 'v' : 'f')).join('')).join(' | ') + ': ' + m));
  if (process.argv.includes('--poison')) {
    const plant = [['the answers alternate', (c) => { c.A = c.A.map((_, i) => i % 2 === 0); }], ['a pattern of', (c) => { c.B = c.B.map((_, i) => i % 3 !== 2); if (c.B.length < 6) c.B = [true, true, false, true, true, false]; }], ['exact opposite', (c) => { c.B = c.A.map((x) => !x); }], ['same order', (c) => { c.B = c.A.slice(); }], ['every answer is the same', (c) => { c.B = c.B.map(() => false); }], ['two blocks', (c) => { c.A = [true, true, true, false, false, false]; }]];
    let missed = 0;
    for (const [says, spoil] of plant) for (const at of [rows.findIndex((c) => !c.id.startsWith('year/') && c.A.length >= 5), rows.findIndex((c) => c.id.startsWith('year/') && c.A.length >= 5)]) {
      if (at < 0) { console.log('MISSED ' + says + ': no check to plant it in'); missed++; continue; }
      const l = rows.map((c) => ({ ...c, A: c.A.slice(), B: c.B.slice() })), base = run(l).length; spoil(l[at]); const hit = run(l).some((m) => m.startsWith(l[at].id + ' ') && m.includes(says));
      console.log((hit ? 'caught ' : 'MISSED ') + says + ' in ' + l[at].id); if (!hit) missed++;
    }
    process.exit(missed ? 1 : 0);
  }
  const bad = run(rows); bad.forEach((m) => console.log('FAIL ' + m)); console.log(rows.length + ' checks, ' + rows.reduce((n, c) => n + c.A.length + c.B.length, 0) + ' sentences, ' + bad.length + ' faults');
  process.exit(bad.length || !rows.length ? 1 : 0);
}
