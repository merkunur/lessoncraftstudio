#!/usr/bin/env node
/**
 * vf-pattern.js: the rows of vrai / faux in the evaluations (batch fr-units-world-1, 2026-12-23, REVIEW.tsv ruling 2). A child must not find
 * the answers by a rhythm: in every form of a check the sentences to judge
 *   - are not all vrai or all faux, and neither answer is rare (at least a third of the row, rounded down);
 *   - never alternate, not even for four sentences (vfvf), and never repeat a pattern of three (vvfvvf), never stand in two blocks (vvvfff), never four the same in a row;
 *   - and form B is neither form A over again nor its exact opposite, in the unit checks and in the checks of the year.
 * The right places of the questions follow the same idea: no row in one place, none that turns 1 2 3 1 2 3.
 * And the words must not give the answer away (batch no-units-world-1, 2026-12-23): « alle, alltid, aldri, bare, må, helt » and their like
 * (SIGNAL below, per language) may not stand far more often in the false sentences than in the true ones: a child who answers « false » at every
 * such word would be right without knowing the subject. Fault: the share among the false sentences is more than 2.5 times the share among the
 * true ones, and there are at least 8 such false sentences. Measured over all checks of the run together, not check by check.
 * For a language in PER (French, batch fr-last; Dutch, batch nl-units-world-2; 2026-12-23) also in every group of checks (fr1-sci, year-2-social …) and in every single check, in both
 * directions: a word that stands almost only in TRUE sentences gives the answer away just as well.
 *
 *   node scripts/assessments/vf-pattern.js [--dir=out/assessments/fr] [--ids='^fr[123]-(sci|soc)-|^year-[123]-(science|social)-']      reads the dump.json of the built checks
 *   node scripts/assessments/vf-pattern.js --dir=out/assessments/no --ids='^no1-(nat|sam|krle)-'      any language whose sentences are answered vrai / faux, sant / usant, stämmer / stämmer inte, waar / niet waar
 *   node scripts/assessments/vf-pattern.js --signals[=no,sv,nl,fr] [--md=<file>]      only the signal words, over every built check of these languages; --list also prints the sentences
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
const YES = /^(vrai|sant|stämmer|waar|totta|oikein|sandt|rigtigt|vero|verdadero|verdadeiro)$/, NO = /^(faux|usant|stämmer inte|niet waar|tarua|väärin|falsk|forkert|falso)$/;
/** words that sound like « false » to a child: everything, never, only, must, wholly */
const SIGNAL = {
  no: ['alle', 'all', 'alt', 'alltid', 'aldri', 'bare', 'kun', 'må', 'helt', 'ingen'],
  sv: ['alla', 'all', 'allt', 'alltid', 'aldrig', 'bara', 'endast', 'måste', 'helt', 'ingen', 'inga'],
  nl: ['alle', 'alles', 'iedereen', 'altijd', 'nooit', 'alleen', 'enkel', 'moet', 'moeten', 'helemaal', 'niemand'],
  fr: ['tous', 'toutes', 'tout', 'toute', 'toujours', 'jamais', 'seulement', 'uniquement', 'doit', 'doivent', 'aucun', 'aucune', 'complètement', 'entièrement', 'faut', 'seul', 'seule', 'seuls', 'seules', 'rien', 'partout', 'forcément'],
  fi: ['kaikki', 'kaikilla', 'aina', 'koskaan', 'vain', 'ainoastaan', 'ikinä', 'täytyy', 'kokonaan', 'mikään', 'kukaan', 'yksikään', 'jokainen', 'kaikkialla', 'ainoa'],
  // (2026-12-28)
  da: ['alle', 'al', 'alt', 'altid', 'aldrig', 'bare', 'kun', 'skal', 'må', 'helt', 'ingen', 'intet', 'overalt'],
  it: ['tutti', 'tutte', 'tutto', 'tutta', 'sempre', 'mai', 'solo', 'soltanto', 'solamente', 'deve', 'devono', 'nessuno', 'nessuna', 'nessun', 'niente', 'completamente', 'ovunque'],
  es: ['todos', 'todas', 'todo', 'toda', 'siempre', 'nunca', 'jamás', 'solo', 'sólo', 'solamente', 'únicamente', 'debe', 'deben', 'ningún', 'ninguno', 'ninguna', 'nadie', 'nada', 'completamente'],
  pt: ['todos', 'todas', 'todo', 'toda', 'tudo', 'sempre', 'nunca', 'jamais', 'só', 'somente', 'apenas', 'deve', 'devem', 'nenhum', 'nenhuma', 'ninguém', 'nada', 'completamente'],
};
const SHARE = 2.5, CASES = 8;
/** the rule inside the language: a group fails from `cases` sentences on one side at more than `share` times the other; one check fails when one side has `one` more than the other */
const PER = { fr: { share: 2.5, cases: 4, one: 3 }, nl: { share: 2.5, cases: 4, one: 3 } };
const groupOf = (id) => id.replace(/^(year\/year-[^-]+-[^-]+).*$/, '$1').replace(/^([a-z]+\d?|[a-z]+-\d)-([a-z]+)-.*$/, '$1-$2');
const signalOf = (text, loc) => (String(text).toLowerCase().replace(/[\u2060\u00ad]/g, '').match(/[\p{L}]+/gu) || []).filter((w) => (SIGNAL[loc] || []).includes(w));
/** sentences [{ text, yes }] of one language → { yes: [with a signal word, all], no: […], bad: '' or what is wrong } */
function signalCount(list, loc) {
  const n = { yes: [0, 0], no: [0, 0], words: {} };
  for (const x of list) { const c = n[x.yes ? 'yes' : 'no'], w = signalOf(x.text, loc); c[1]++; if (w.length) c[0]++; for (const k of new Set(w)) (n.words[k] = n.words[k] || [0, 0])[x.yes ? 0 : 1]++; }
  const s = (c) => (c[1] ? c[0] / c[1] : 0); n.shareYes = s(n.yes); n.shareNo = s(n.no);
  n.bad = n.no[0] >= CASES && n.shareNo > SHARE * n.shareYes ? 'signal words (' + SIGNAL[loc].slice(0, 6).join(', ') + ' …) stand in ' + n.no[0] + ' of ' + n.no[1] + ' false sentences but only in ' + n.yes[0] + ' of ' + n.yes[1] + ' true ones' : '';
  return n;
}
/** PER: what is wrong in one group or one check → ['fr1-sci: …'] */
function signalGroups(list, loc) {
  const rule = PER[loc], out = []; if (!rule) return out;
  const by = (key) => { const m = new Map(); for (const x of list) { const k = key(x); if (!m.has(k)) m.set(k, []); m.get(k).push(x); } return m; };
  const say = (n) => n.no[0] + ' of ' + n.no[1] + ' false and ' + n.yes[0] + ' of ' + n.yes[1] + ' true sentences have a signal word';
  for (const [k, l] of by((x) => groupOf(x.id))) { const n = signalCount(l, loc); if ((n.no[0] >= rule.cases && n.shareNo > rule.share * n.shareYes) || (n.yes[0] >= rule.cases && n.shareYes > rule.share * n.shareNo)) out.push(k + ' (group): ' + say(n)); }
  for (const [k, l] of by((x) => x.id)) { const n = signalCount(l, loc); if (Math.abs(n.no[0] - n.yes[0]) >= rule.one) out.push(k + ': ' + say(n)); }
  return out;
}
/** the sentences to judge of every built check under dir (and dir/year) whose id fits */
function sentences(dir, ids) {
  const out = [], list = (d) => (fs.existsSync(d) ? fs.readdirSync(d) : []);
  for (const [d, sub] of [[dir, ''], [path.join(dir, 'year'), 'year/']]) for (const u of list(d).filter((x) => ids.test(x)).sort()) {
    const f = path.join(d, u, 'dump.json'); if (!fs.existsSync(f)) continue;
    for (const p of JSON.parse(fs.readFileSync(f, 'utf8')).parts) for (const form of ['formA', 'formB']) for (const c of p[form] || []) if (YES.test(c.answer) || NO.test(c.answer)) out.push({ id: sub + u, form: form.slice(-1), text: String(c.text || '').replace(/ (sant usant|usant sant|vrai faux|waar niet waar|stämmer stämmer inte)$/, ''), yes: YES.test(c.answer) });
  }
  return out;
}
module.exports = { vfBad, pairBad, rowBad, SIGNAL, signalOf, signalCount, signalGroups, sentences };
if (require.main === module) {
  const arg = (k, d) => { const a = process.argv.find((x) => x.startsWith('--' + k + '=')); return a ? a.slice(k.length + 3) : d; };
  const dir = path.resolve(arg('dir', path.join(__dirname, '..', '..', 'out', 'assessments', 'fr'))), ids = new RegExp(arg('ids', '^fr[123]-(sci|soc)-|^year-[123]-(science|social)-'));
  const loc = (/(?:^|[\\/])(no|sv|nl|fr|fi|da|it|es|pt)$/.exec(dir) || [])[1];
  const sig = process.argv.find((x) => /^--signals(=|$)/.test(x));
  if (sig) {
    const root = path.join(__dirname, '..', '..', 'out', 'assessments'), langs = (sig.split('=')[1] || 'no,sv,nl,fr').split(','), pc = (x) => (100 * x).toFixed(1) + ' %', md = [];
    let faults = 0;
    for (const l of langs) {
      const all = sentences(path.join(root, l), /./), n = signalCount(all, l), per = signalGroups(all, l); if (n.bad || per.length) faults++;
      console.log(l + ': true ' + n.yes.join(' of ') + ' (' + pc(n.shareYes) + '), false ' + n.no.join(' of ') + ' (' + pc(n.shareNo) + ')' + (n.bad || per.length ? '  FAIL' : '  ok')); per.forEach((m) => console.log('  FAIL ' + m));
      const g = {}; for (const x of all) { const k = groupOf(x.id); (g[k] = g[k] || []).push(x); }
      md.push({ l, n, checks: new Set(all.map((x) => x.id)).size, groups: Object.entries(g).map(([k, v]) => [k, signalCount(v, l)]), hits: all.filter((x) => !x.yes && signalOf(x.text, l).length) });
      if (process.argv.includes('--list')) md[md.length - 1].hits.forEach((x) => console.log('  ' + x.id + ' ' + x.form + ' ' + x.text));
    }
    const file = arg('md', ''); if (file) fs.writeFileSync(file, ['# Signal words in the sentences to judge (true or false)', '', 'Written by `node scripts/assessments/vf-pattern.js --signals --md=<file>` over the built checks in `out/assessments/<language>`. Fault: the share among the false sentences is more than ' + SHARE + ' times the share among the true ones, with at least ' + CASES + ' cases.', '', '| language | checks with such sentences | true with a signal word | false with a signal word | ratio | rule |', '|---|---|---|---|---|---|',
      ...md.map((m) => `| ${m.l} | ${m.checks} | ${m.n.yes[0]} of ${m.n.yes[1]} (${pc(m.n.shareYes)}) | ${m.n.no[0]} of ${m.n.no[1]} (${pc(m.n.shareNo)}) | ${m.n.shareYes ? (m.n.shareNo / m.n.shareYes).toFixed(1) : '-'} | ${m.n.bad ? 'FAULT' : 'ok'} |`),
      ...md.flatMap((m) => ['', '## ' + m.l, '', 'Words, true / false: ' + (Object.entries(m.n.words).sort((a, b) => b[1][1] - a[1][1]).map(([w, c]) => w + ' ' + c.join('/')).join(', ') || 'none'), '', '| checks | true | false | rule |', '|---|---|---|---|', ...m.groups.map(([k, n]) => `| ${k} | ${n.yes.join(' of ')} | ${n.no.join(' of ')} | ${n.bad ? 'FAULT' : 'ok'} |`), '', ...(m.n.bad || m.groups.some((x) => x[1].bad) ? ['False sentences with a signal word:', '', ...m.hits.map((x) => `- ${x.id} ${x.form}: ${x.text}`)] : [])]), ''].join('\n'));
    process.exit(faults ? 1 : 0);
  }
  const rows = [], list = (d) => (fs.existsSync(d) ? fs.readdirSync(d) : []);
  for (const [d, sub] of [[dir, ''], [path.join(dir, 'year'), 'year/']]) for (const u of list(d).filter((x) => ids.test(x)).sort()) {
    const f = path.join(d, u, 'dump.json'); if (!fs.existsSync(f)) continue;
    const j = JSON.parse(fs.readFileSync(f, 'utf8')), row = (form) => j.parts.flatMap((p) => (p[form] || []).map((c) => c.answer).filter((a) => YES.test(a) || NO.test(a)).map((a) => YES.test(a)));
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
    if (loc) {
      // every false sentence without a signal word gets one: the rule must see it; true and false alike: it must stay quiet
      const all = sentences(dir, ids), w = SIGNAL[loc][3], odd = signalCount(all.map((x) => (x.yes ? { ...x, text: x.text.replace(/[\p{L}]+/gu, (y) => (SIGNAL[loc].includes(y.toLowerCase()) ? 'x' : y)) } : { ...x, text: x.text + ' ' + w })), loc), even = signalCount(all.map((x) => ({ ...x, text: x.text + ' ' + w })), loc);
      console.log((odd.bad ? 'caught ' : 'MISSED ') + 'a signal word in every false sentence (' + loc + ')'); if (!odd.bad) missed++;
      console.log((even.bad ? 'WRONGLY FOUND ' : 'quiet at ') + 'a signal word in every sentence, true and false (' + loc + ')'); if (even.bad) missed++;
      if (PER[loc]) {
        // the same faults in one group and in one check only, and the other way round (only the true sentences): each must be found under its own name
        const bare = all.map((x) => ({ ...x, text: x.text.replace(/[\p{L}]+/gu, (y) => (SIGNAL[loc].includes(y.toLowerCase()) ? 'x' : y)) })), plus = (l, hit) => l.map((x) => (hit(x) ? { ...x, text: x.text + ' ' + w } : x));
        const many = (yes) => { const c = {}; bare.forEach((x) => { if (x.yes === yes) c[x.id] = (c[x.id] || 0) + 1; }); return Object.keys(c).sort((a, b) => c[b] - c[a])[0]; };
        const try1 = (name, hit, id) => { const f = signalGroups(plus(bare, hit), loc).some((m) => m.startsWith(id)); console.log((f ? 'caught ' : 'MISSED ') + name + ' (' + id.trim() + ')'); if (!f) missed++; };
        const g = groupOf(bare[0].id), f = many(false), t = many(true);
        try1('a signal word in the false sentences of one group', (x) => groupOf(x.id) === g && !x.yes, g + ' (group)'); try1('a signal word in the true sentences of one group', (x) => groupOf(x.id) === g && x.yes, g + ' (group)');
        try1('a signal word in the false sentences of one check', (x) => x.id === f && !x.yes, f + ':'); try1('a signal word in the true sentences of one check', (x) => x.id === t && x.yes, t + ':');
        const q = signalGroups(plus(bare, () => true), loc).filter((m) => m.includes('(group)')).length; console.log((q ? 'WRONGLY FOUND ' : 'quiet at ') + 'a signal word in every sentence of every group'); if (q) missed++;
      }
    }
    process.exit(missed ? 1 : 0);
  }
  const bad = run(rows); if (loc) { const all = sentences(dir, ids), n = signalCount(all, loc); if (n.bad) bad.push(loc + ': ' + n.bad); signalGroups(all, loc).forEach((m) => bad.push(loc + ': ' + m)); }
  bad.forEach((m) => console.log('FAIL ' + m)); console.log(rows.length + ' checks, ' + rows.reduce((n, c) => n + c.A.length + c.B.length, 0) + ' sentences, ' + bad.length + ' faults');
  process.exit(bad.length || !rows.length ? 1 : 0);
}
