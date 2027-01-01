#!/usr/bin/env node
/**
 * The complete variety on the topic pages (operator, 2027-01-01): every topic of content/topic-kinds.json and every family
 * and worksheet type it names exists, and no page of 24 worksheets is filled with one template (lib/topic-kinds.ts).
 *   node scripts/seo/check-topic-kinds.js [--rows=<tsv: slug, family, mode, indexable>] [--poison]
 */
const fs = require('fs'); const path = require('path');
const ROOT = path.join(__dirname, '..', '..'); const F = path.join(ROOT, 'frontend');
const read = (p) => JSON.parse(fs.readFileSync(path.join(F, p), 'utf8'));
const ts = require(path.join(F, 'node_modules', 'typescript'));
const js = ts.transpileModule(fs.readFileSync(path.join(F, 'lib/topic-kinds.ts'), 'utf8').replace("'@/content/topic-kinds.json'", JSON.stringify(path.join(F, 'content/topic-kinds.json'))), { compilerOptions: { module: 'commonjs', target: 'es2020', esModuleInterop: true } }).outputText;
const m = { exports: {} }; new Function('require', 'module', 'exports', js)(require, m, m.exports);
const { kindCode, familiesOfTopic, belongsToTopic, kindOf, timesPerKind, varietyPicks } = m.exports;

function judge(topics, tax, families) {
  const bad = [];
  for (const [t, r] of Object.entries(topics)) {
    if (!tax[t]) bad.push(`${t}: no such topic`);
    for (const f of r.families || []) if (!tax[f] || f === t) bad.push(`${t}: family ${f}`);
    for (const [f, codes] of Object.entries(r.codes || {})) for (const c of codes) if (families[c] !== f) bad.push(`${t}: ${c} is not in ${f}`);
  }
  return bad;
}
/** every kind stands in the list, none more often than allowed, and no page of 24 holds many of one kind */
const topOf = (picks) => { let top = 0; for (let p = 0; p < picks.length; p += 24) { const n = {}; for (const r of picks.slice(p, p + 24)) n[kindOf(r)] = (n[kindOf(r)] || 0) + 1; top = Math.max(top, ...Object.values(n)); } return top; };
function pickFaults(rows, own, picksOf = varietyPicks) {
  const bad = []; const all = new Set(rows.map(kindOf)); const { picks, sizes } = picksOf(rows, own); const top = topOf(picks);
  if (new Set(picks.map((r) => r.id)).size !== picks.length) bad.push('a worksheet stands twice');
  if (new Set(picks.map(kindOf)).size !== all.size || sizes.size !== all.size) bad.push('a kind is missing');
  if (top > timesPerKind(all.size)) bad.push(`${top} worksheets of one kind on a page`);
  return bad;
}
const topics = read('content/topic-kinds.json').topics; const tax = read('config/topics-taxonomy.json').axes['exercise-type']; const families = read('content/teaching-graph/type-families.json').families;
const sample = []; for (const [f, slug, n, mode] of [['addition', 'addition-mixed-', 30, 'mixed'], ['addition', 'addition-find-', 30, 'find'], ['number-bonds', 'number-bonds-k457-', 9, null], ['number-bonds', 'number-bonds-k243-', 9, null], ['mental-math', 'mental-math-g1208-', 9, null], ['mental-math', 'mental-math-g1217-', 9, null]]) for (let i = 1; i <= n; i++) sample.push({ id: slug + i, slug: slug + i, exerciseType: f, exerciseMode: mode, indexable: i === 1 });
const inAddition = sample.filter((r) => belongsToTopic('addition', r));
let bad = [...judge(topics, tax, families), ...pickFaults(inAddition, 'addition')];
if (inAddition.some((r) => r.slug.includes('g1217'))) bad.push('subtraction practice stands on the addition page');
if (!familiesOfTopic('addition').includes('number-bonds') || kindCode('addition-easy-g1238-3') !== 'G1-238' || kindCode('sight-words-k238-28-a') !== 'K-238' || kindCode('addition-mixed-animals') !== null) bad.push('kindCode / familiesOfTopic');
// a kind is shown by the worksheet whose page is for search, and the lists ask landing-content for that (the database mark is wider:
// on 2027-01-01 cards led to single sheets that had left the search list the day before)
const searchFaults = (src) => { const n = (src.match(/await prisma\.deck\.findMany\(\{\s*where[^;]*exerciseMode: true, indexable: true/g) || []).length; const u = (src.match(/indexable: leadsToSearchPage\(locale, r\.slug\)/g) || []).length; return n && n === u ? [] : [`${u} of ${n} worksheet lists ask whether a page is for search`]; };
const listSource = fs.readFileSync(path.join(F, 'lib/topic-decks.ts'), 'utf8'); bad.push(...searchFaults(listSource));
const shownFirst = (r) => varietyPicks([...inAddition.map((x) => ({ ...x, indexable: false })), r], 'addition').picks.some((x) => x.id === r.id);
if (!shownFirst({ id: 'zz', slug: 'number-bonds-zz-k457-99', exerciseType: 'number-bonds', exerciseMode: null, indexable: true })) bad.push('the worksheet with the page for search is not the one shown');
const rowsArg = process.argv.find((a) => a.startsWith('--rows='));
if (rowsArg) {
  const rows = fs.readFileSync(rowsArg.slice(7), 'utf8').trim().split('\n').map((l) => { const [slug, exerciseType, mode, ix] = l.split('\t'); return { id: slug, slug, exerciseType, exerciseMode: mode === '\\N' ? null : mode, indexable: ix === 't' }; });
  for (const t of Object.keys(tax)) { const own = rows.filter((r) => r.exerciseType === t); const all = rows.filter((r) => belongsToTopic(t, r)); if (!all.length) continue;
    const { picks } = varietyPicks(all, t); const n = (x) => new Set(x.map(kindOf)).size;
    bad.push(...pickFaults(all, t).map((b) => `${t}: ${b}`)); console.log(`${t}\t${own.length} -> ${all.length} worksheets\t${n(own)} -> ${n(all)} kinds\t${picks.length} cards\tat most ${topOf(picks)} of a kind on a page`); }
}
if (process.argv.includes('--poison')) {
  const p = [judge({ nothing: {} }, tax, families).length, judge({ addition: { families: ['no-such'] } }, tax, families).length, judge({ addition: { codes: { 'mental-math': ['K-002'] } } }, tax, families).length,
    pickFaults(inAddition, 'addition', (rows) => ({ picks: rows, sizes: new Map(rows.map((r) => [kindOf(r), 1])) })).length, searchFaults(listSource.replace('leadsToSearchPage(locale', 'x(')).length];
  const ok = p.every(Boolean); console.log(`poison: ${p.filter(Boolean).length}/5 caught`); if (!ok) process.exit(1);
}
bad.forEach((b) => console.log('!!', b)); console.log(`TOPIC KINDS ${bad.length ? 'FAIL' : 'PASS'} (${Object.keys(topics).length} topics)`); process.exit(bad.length ? 1 : 0);
