#!/usr/bin/env node
/**
 * dump-adapt.js — the dump a native teacher needs to ADAPT the English year of a subject to her country's curriculum
 * (operator 2026-12-07: every new language starts from the complete English year, adapted, never designed from
 * scratch). For each English grade (K = the year before the first school year of the country's primary school):
 *   - every live English unit of the subject in plan order, every lesson with its days, teaching point, the worksheet
 *     types it hands out and whether each has published pages in the language, and the lines of the country's
 *     curriculum the point maps to (crosswalk of the language);
 *   - the curriculum lines of the subject that no English lesson's point teaches (what the country asks beyond the US);
 *   - the teaching points with published pages in the language that stand in no English unit (ready material).
 *
 *   node scripts/units/year/dump-adapt.js --loc=fr --subject=math   → out/year/<loc>.<subject>.adapt-dump.md
 */
'use strict';
const fs = require('fs');
const path = require('path');
const REPO = path.join(__dirname, '..', '..', '..');
const arg = (k, d) => { const a = process.argv.find((x) => x.startsWith('--' + k + '=')); return a ? a.split('=').slice(1).join('=') : d; };
const loc = arg('loc'), subject = arg('subject', 'math');
if (!loc || loc === 'en') throw new Error('--loc=<a language other than en>');
const C = path.join(REPO, 'frontend', 'content');
const readJson = (f) => JSON.parse(fs.readFileSync(f, 'utf8'));
// --from=de / --from=sv: the sibling's year instead of the English one (nl <- de, no <- sv)
const FROM = arg('from', 'en');
const en = readJson(path.join(C, 'units', 'units.' + FROM + '.json'));
const assets = readJson(path.join(C, 'teaching-graph', 'assets', loc + '.json'));
const pts = readJson(path.join(C, 'teaching-graph', 'points.json'));
const pointList = Array.isArray(pts) ? pts : (pts.points || Object.values(pts));
const pointById = new Map(pointList.map((p) => [p.id, p]));
const fw = readJson(path.join(C, 'curricula', loc, 'framework.json'));
const cw = readJson(path.join(C, 'curricula', loc, 'crosswalk.json')).points;
const strings = readJson(path.join(REPO, 'scripts', 'worksheet-gen', 'i18n', 'strings.' + loc + '.json'));
const nodeById = new Map(fw.nodes.map((n) => [n.id, n]));
const isSubject = (p) => (subject === 'math' ? p.subject === 'math' : p.subject === subject);
const pub = (t) => { const a = assets.types && assets.types[t]; return a && a.p.some(Boolean) ? ['easy', 'core', 'hard'].filter((x, i) => a.p[i] > 0).join('/') + (a.s && a.s.some(Boolean) ? ', screen' : '') : 'NOT published in ' + loc; };
const rowsOf = (pid) => ((cw[pid] && cw[pid].rows) || []).map((r) => { const n = nodeById.get(r.id); return r.id + ' ' + r.rel + (n ? ' [' + n.grade + '] «' + String(n.text).slice(0, 110) + '»' : ''); });
const taughtLines = new Set();
const L = ['# Adapting the ' + (FROM === 'en' ? 'English ' : FROM + ' ') + subject + ' year to ' + loc, '',
  'Every English unit and lesson below is LIVE. Each worksheet type is shown with its title in ' + loc + ' and whether it has published pages in ' + loc + '. "maps to" = the lines of the ' + loc + ' curriculum the lesson\'s teaching point is tied to (crosswalk).', ''];
const enLive = en.units.filter((u) => u.status === 'live' && u.subject === subject);
for (const g of ['P', 'K', '1', '2', '3']) {
  const plan = en.plans.find((p) => p.status === 'live' && String(p.grade) === g && p.subject === subject);
  const order = plan ? plan.units.map((r) => r.id) : [];
  const mine = enLive.filter((u) => String(u.grade) === g).sort((a, b) => (order.indexOf(a.id) < 0 ? 99 : order.indexOf(a.id)) - (order.indexOf(b.id) < 0 ? 99 : order.indexOf(b.id)));
  if (!mine.length) continue;
  L.push('# ' + (FROM === 'en' ? 'English' : FROM) + ' grade ' + g + ': ' + mine.length + ' units, ' + mine.reduce((n, u) => n + u.lessons.length, 0) + ' lessons, ' + mine.reduce((n, u) => n + u.days, 0) + ' class days', '');
  for (const u of mine) {
    L.push('## ' + u.id + ' · "' + u.title + '" · ' + u.lessons.length + ' lessons, ' + u.days + ' days');
    for (const l of u.lessons) {
      const rows = rowsOf(l.point);
      for (const r of (cw[l.point] && cw[l.point].rows) || []) if (r.rel === 'teaches') taughtLines.add(r.id);
      const types = (l.paper || []).map((x) => x.type + ' «' + ((strings[x.type] || {}).title || '?') + '» (' + pub(x.type) + ')');
      L.push('  ' + l.n + '. ' + l.title + ' (' + l.days + ' days; point ' + l.point + (l.tool ? '; tool ' + l.tool.name : '') + ')');
      L.push('     pages: ' + (types.join('; ') || 'none'));
      L.push('     maps to: ' + (rows.join(' | ') || 'NO line of the ' + loc + ' curriculum'));
    }
    L.push('');
  }
}
// the curriculum lines of the subject no English lesson teaches
const fwKeys = fw.frameworks.map((f) => f.key).filter((k) => (subject === 'math' ? /math/.test(k) : true));
const leaves = fw.nodes.filter((n) => fwKeys.includes(n.f) && (n.kind === 'standard' || n.kind === 'content'));
const open = leaves.filter((n) => !taughtLines.has(n.id));
L.push('# Lines of the ' + loc + ' ' + subject + ' curriculum that no English lesson teaches (' + open.length + ' of ' + leaves.length + ')', '');
const pointsFor = new Map();
for (const [pid, v] of Object.entries(cw)) for (const r of (v.rows || [])) { if (!pointsFor.has(r.id)) pointsFor.set(r.id, []); pointsFor.get(r.id).push(pid + ' ' + r.rel); }
let last = '';
for (const n of open) {
  const head = n.f + ' [' + n.grade + '] ' + (n.domain || '');
  if (head !== last) { L.push('', '## ' + head, ''); last = head; }
  L.push('- ' + n.id + ': ' + n.text + ' → points: ' + ((pointsFor.get(n.id) || []).join(', ') || 'none'));
}
// ready material: points with published pages in the language that no English unit uses
const used = new Set(enLive.flatMap((u) => u.lessons.map((l) => l.point)));
L.push('', '# Teaching points with published ' + loc + ' pages that stand in no English unit (ready material for a lesson)', '');
for (const p of pointList.filter((p) => isSubject(p) && !used.has(p.id))) {
  const ts = (p.types || []).filter((t) => assets.types && assets.types[t] && assets.types[t].p.some(Boolean));
  if (!ts.length) continue;
  L.push('- ' + p.id + ' [grade ' + p.grade + '] ' + p.skill + ': ' + ts.map((t) => t + ' «' + ((strings[t] || {}).title || '?') + '» (' + pub(t) + ')').join('; '));
}
const out = path.join(REPO, 'out', 'year', loc + '.' + subject + (FROM === 'en' ? '' : '.from-' + FROM) + '.adapt-dump.md');
fs.mkdirSync(path.dirname(out), { recursive: true });
fs.writeFileSync(out, L.join('\n') + '\n');
console.log('wrote ' + path.relative(REPO, out) + ' (' + L.length + ' lines; ' + enLive.length + ' English units; ' + open.length + ' curriculum lines no English lesson teaches)');
