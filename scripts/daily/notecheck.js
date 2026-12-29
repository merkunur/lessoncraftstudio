#!/usr/bin/env node
// Each teacher's note beside the MAIN sheet of its lesson, and the note's words that are answers on a copy the class gets.
// (Two faults every Danish review of 28-29 December 2026 found again: the note describes the easy or the hard sheet; the
// words on the board are the answers.) Built pages, no browser; about a second per page type.
//   node scripts/daily/notecheck.js <loc> <list.json> <notes file or folder> … [--view[=<unit key or number>]]
//   without --view: per lesson the words, sums and times of routine, words and mistake that are an ANSWER (level 1-3, copies 1-5)
//   --view: also what the main and the exit sheet print, then the sentences of the note that speak of a sheet: read them against each other
//   --pages=<folder>: the saved text of live pages, for the types with a picture theme (they are not built here)
//   --prove: the program finds planted answers and leaves other words alone
// A hit is read, not obeyed: an everyday word may stand. An example that is an item of a copy goes out of the note.
'use strict';
const fs = require('fs'), path = require('path');
const REPO = path.join(__dirname, '..', '..'), WG = path.join(REPO, 'scripts', 'worksheet-gen');
const cheerio = require(require.resolve('cheerio', { paths: [WG] }));
const { makeRng, instanceSeed } = require(path.join(WG, 'lib', 'rng.js'));
const words = (s) => String(s).toLowerCase().match(/\p{L}+(?:['’]\p{L}+)?/gu) || [];
const calc = (s) => (String(s).replace(/[−–]/g, '-').replace(/[×·]/g, '*').match(/\d+(?:[.,]\d+)?(?: ?[-+*:] ?\d+(?:[.,]\d+)?)+|\b\d{1,2}[:.]\d\d\b/g) || []).map((x) => x.replace(/ /g, ''));
const clean = (s) => String(s).replace(/[\u00ad\u2060]/g, '').replace(/\s+/g, ' ').trim();
function read(html) {
  const $ = cheerio.load(html, null, false); $('style,script').remove(); const ans = new Set(), sums = new Set();
  const add = (t) => { if (words(t).length <= 4) words(t).forEach((x) => ans.add(x)); };
  $('[data-c3-right="1"]').each((i, o) => add($(o).attr('data-c3-opt') || $(o).text()));
  $('[data-c3-key]').each((i, o) => String($(o).attr('data-c3-key')).split(/[|;/]/).forEach(add));
  $('[data-c3-box],[data-no-box]').each((i, b) => { $(b).replaceWith(' [ ] '); });
  $('img').each((i, p) => { const m = /([^/]+?)(?:@\dx)?\.(?:webp|png|svg|jpg)/i.exec(decodeURIComponent($(p).attr('src') || '').split('/').pop()); $(p).replaceWith(m ? ' ‹' + m[1] + '› ' : ' ‹picture› '); });
  $('div,span,li,p,td,th,br').each((i, e) => { $(e).append(' '); });
  const text = clean($.root().text()); calc(text).forEach((x) => sums.add(x)); return { text, ans, sums };
}
/** answers and text of one page type: { main, exit, ans: word -> copies, sums: sum -> copies } */
function pages(t, loc) {
  const R = { main: '', exit: '', ans: {}, sums: {}, all: new Set(), n: 0 };
  for (const lv of [1, 2, 3]) for (const v of [1, 2, 3, 4, 5]) {
    let b; try { b = t.build({ theme: null, difficulty: lv, locale: loc, unit: null }, { rng: makeRng(instanceSeed({ typeId: t.id, theme: null, difficulty: lv, seedEpoch: 1, variant: v })), variant: v, seedVariant: v }); } catch (e) { R.err = e.message; continue; }
    const p = read(b.bodyHtml), at = 'L' + lv + ' copy ' + v; R.n++;
    if (lv === 2 && v === 1) R.main = p.text; if (lv === 2 && v === 2) R.exit = p.text;
    for (const x of p.ans) (R.ans[x] = R.ans[x] || []).push(at); for (const x of p.sums) (R.sums[x] = R.sums[x] || []).push(at); words(p.text).forEach((x) => R.all.add(x));
  }
  return R;
}
/** words of the note that are answers: { handed: on a copy the class gets (main, exit, easy, hard), other: on a further copy }; everyday words are no example */
const HANDED = /L2 copy [12]$|L[13] copy 1$/;
function hits(note, P, common) {
  const s = [note.routine, note.note && note.note.words, note.note && note.note.mistake].filter(Boolean).join(' ¦ '), handed = [], other = [];
  const put = (name, k, x) => { const at = P.flatMap((p) => (p[k][x] || []).map((c) => p.id + ' ' + c)), own = at.filter((y) => HANDED.test(y)); if (!at.length) return; if (own.length) handed.push(name + ' ' + own[0]); else other.push(name + ' ' + at[0]); };
  for (const x of new Set(words(s))) if (x.length > 1 && !common(x)) put('»' + x + '«', 'ans', x);
  for (const x of new Set(calc(s))) put(x, 'sums', x);
  return { handed, other };
}
module.exports = { read, pages, hits };
if (require.main !== module) return;
if (process.argv.includes('--prove')) {
  const t = { id: 'X', build: (a, c) => ({ bodyHtml: '<div><span data-c3-opt="tørstig" data-c3-right="1">tørstig</span><span data-c3-opt="glad">glad</span><p>Mål 7 + 5 = <i data-c3-box></i> kl. 9.30</p><b data-c3-key="gatto|cane"></b></div>' }) };
  const P = Object.assign(pages(t, 'da'), { id: 'X' }), h = (s) => hits({ routine: s }, [P], () => false).handed.length;
  const T = [[h('Ud kommer »tørstig«.'), 1], [h('Hun er glad.'), 0], [h('Skriv 7+5 på tavlen.'), 1], [h('Skriv 7 + 6.'), 0], [h('Klokken er 9.30.'), 1], [h('Il gatto dorme.'), 1], [h('Il lupo dorme.'), 0], [hits({ routine: 'tørstig' }, [P], () => true).handed.length, 0], [hits({ routine: 'spand' }, [{ id: 'Y', ans: { spand: ['L1 copy 4'] }, sums: {} }], () => false).other.length, 1], [P.n, 15]];
  const bad = T.filter(([a, b]) => a !== b); console.log(T.length + ' proofs, ' + bad.length + ' problem(s)'); process.exit(bad.length ? 1 : 0);
}
const A = process.argv.slice(2).filter((a) => !a.startsWith('--')), [loc, list, ...src] = A, view = process.argv.find((a) => a.startsWith('--view'));
if (!src.length) { console.log('node scripts/daily/notecheck.js <loc> <list.json> <notes> … [--view[=unit]] | --prove'); process.exit(1); }
const N = {}; for (const f of src.flatMap((s) => fs.statSync(s).isDirectory() ? fs.readdirSync(s).filter((x) => x.endsWith('.js')).map((x) => path.join(s, x)) : [s])) Object.assign(N, require(path.resolve(f)).points || {});
const L = JSON.parse(fs.readFileSync(list, 'utf8')).units, T = new Map(require(path.join(WG, 'lib', 'load-types.js')).loadAllTypes().map((t) => [t.id, t])), C = {};
// a page with a picture theme is not built here: its text comes from the writer's saved live pages (--pages=<folder>, files <slug>.txt): words and sums that stand on it, no keys
const dir = (process.argv.find((x) => x.startsWith('--pages=')) || '').slice(8), files = dir ? fs.readdirSync(dir).filter((f) => f.endsWith('.txt')) : [];
const saved = (id) => { const c = id.toLowerCase().replace('-', ''), f = files.filter((x) => new RegExp('(?<![a-z0-9])' + c + '(?![0-9])').test(x)).sort((a, b) => a.length - b.length || (a < b ? -1 : 1)); if (!f.length) return null; const R = { id, main: '', exit: '', ans: {}, sums: {}, all: new Set(), n: f.length };
  f.forEach((x, i) => { const t = clean(fs.readFileSync(path.join(dir, x), 'utf8').split('\f')[0]); if (!i) R.main = '(' + x + ') ' + t; if (i === 1) R.exit = '(' + x + ') ' + t; calc(t).forEach((q) => (R.sums[q] = R.sums[q] || []).push('L2 copy ' + (i + 1))); words(t).forEach((w) => R.all.add(w)); }); return R; };
const get0 = (id) => C[id] || (C[id] = T.has(id) ? Object.assign(pages(T.get(id), loc), { id }) : { id, err: 'no such type', ans: {}, sums: {}, all: new Set(), n: 0 });
const get = (id) => { const x = get0(id); if (x.err && !x.n) { const y = saved(id); if (y) C[id] = y; } return C[id]; };
const ids = [...new Set(L.flatMap((u) => u.points.flatMap((p) => p.types || [])))]; ids.forEach(get);
const df = {}; for (const id of ids) for (const x of C[id].all) df[x] = (df[x] || 0) + 1; const lim = Math.max(3, ids.length / 8), nd = {}, noteWords = (m) => words([m.title, m.routine, ...Object.values(m.note || {})].join(' '));
for (const m of Object.values(N)) for (const x of new Set(noteWords(m))) nd[x] = (nd[x] || 0) + 1; const nlim = Math.max(3, Object.keys(N).length / 14), common = (x) => (df[x] || 0) > lim || nd[x] > nlim;
const only = view && view.includes('=') ? view.split('=')[1] : null; let n = 0, k = 0, none = 0;
L.forEach((u, i) => { if (only && only !== u.key && only !== u.id && +only !== i + 1) return; u.points.forEach((p, j) => {
  const key = p.point + (p.id ? '#' + String(p.id).replace(/^.*#/, '') : ''), note = N[key]; if (!note) { none++; return; } n++;
  const P = (p.types || []).map(get), h = hits(note, P, common), er = P.filter((x) => x.err).map((x) => x.id + ': ' + x.err.slice(0, 60)); const any = h.handed.length + h.other.length; if (h.handed.length) k++;
  if (!view && !any && !er.length) return; console.log('\n## ' + (i + 1) + '.' + (j + 1) + ' ' + key + ' (' + (p.types || []).join(', ') + ')'); if (er.length) console.log('  !! ' + er.join('; ')); if (h.handed.length) console.log('  ANSWER ON THE CLASS\'S OWN COPY: ' + h.handed.join(' · ')); if (h.other.length) console.log('  answer on a further copy: ' + h.other.join(' · '));
  if (view) { for (const x of P) console.log('  MAIN ' + x.id + ': ' + x.main.slice(0, 1100) + '\n  EXIT ' + x.id + ': ' + x.exit.slice(0, 400)); console.log('  NOTE: ' + note.routine + ' ¦ ' + Object.values(note.note || {}).join(' ¦ ')); }
}); });
console.log('\n' + n + ' notes read, ' + k + ' with a word that is an answer on a copy the class gets' + (none ? ', ' + none + ' lessons without a note in these files' : ''));
