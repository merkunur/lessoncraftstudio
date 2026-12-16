#!/usr/bin/env node
/**
 * verify-de-lit-b.js — the gate of Batch DE-LIT-B (German Deutsch Klasse 1-3: G1-903, G2-887 … G2-892, G3-970 … G3-986;
 * types/_shared/lit-de-litb.js, lit-de-litb-1.js, lit-de-litb-2.js, data/literacy/lit-de-litb.js; Daily Teaching System
 * G5b, 2026-12-16).
 *
 *   node qa/verify-de-lit-b.js [--seeds=400] [--sweep=N] [--no-render] [--no-poison] [--only=G3-970,...]
 *
 *   1  registry   every type loads, prints German only (refuses en), has its German title (≤ 70 characters, no other German
 *                 type carries it), a German instruction for each level, an exercise type with a German slug
 *   2  bank       every picture is a library picture and is named by its German word (the word the page prints); no
 *                 picture of the never-list; the Wortabstand sentences stay in the letters of stage 5; every Elfchen keeps
 *                 1-2-3-4-1 and every spoiled one breaks it in the line it names; an Abc group shares two letters and
 *                 differs in the third; the dictionary pages are in order and every word sits on one page; a joining word
 *                 is never among its own wrong ones; a fable's trait never among its wrong ones, every lesson its own
 *   3  pages      SEEDS seeds a level: every closed item has one right option and its key is that option; the key is
 *                 right against the bank (the joining word, the meaning of the saying, the lesson and the trait of the
 *                 fable, the kind of tale, the place, the dictionary page, the Abc rank, the ending, the noun, the fact of
 *                 the tale, the note's heading, the detail heard, the good Elfchen and the spoiled line); a place never
 *                 shown beside the one it could also be (Höhle and Berg); no picture twice; never black-and-white beside
 *                 colour; the three levels differ; copies 1 and 2 differ (but the two log templates)
 *   4  tells      over the seeds of a level: each place holds the right answer in its share (0.6/k … 1.4/k); no place
 *                 three times running on a page; an Abc group never printed in its own order
 *   5  render     every type × level × 2 copies rendered (lints + the type's verify: stack 620–740, nothing out of its
 *                 box, chips ≥ 30 px, write boxes ≥ 40 px, teacher text ≥ 15 px, no «undefined»), then the layout sweep:
 *                 every distinct page of seeds 1..SWEEP swapped into the page and judged by the type's verify
 *   6  poisons    every check spoiled once, each must fail with its own message, each beside a clean control
 */
'use strict';
const path = require('path');
const fs = require('fs');
const crypto = require('crypto');
const WG = path.join(__dirname, '..');
const cheerio = require(require.resolve('cheerio', { paths: [WG] }));
const { makeRng, instanceSeed } = require(path.join(WG, 'lib', 'rng.js'));
const { loadType } = require(path.join(WG, 'lib', 'load-types.js'));
const { resolveStrings, withLevelInstruction } = require(path.join(WG, 'i18n', 'strings.js'));
const { vocab } = require(path.join(WG, 'lib', 'b2-common.js'));
const B = require(path.join(WG, 'data', 'literacy', 'lit-de-litb.js'));
const V = vocab();

const args = process.argv.slice(2);
const opt = (k, d) => { const a = args.find((x) => x.startsWith('--' + k + '=')); return a ? a.slice(k.length + 3) : d; };
const SEEDS = Number(opt('seeds', 400));
const SWEEP = Number(opt('sweep', SEEDS));
const NO_RENDER = args.includes('--no-render');
const NO_POISON = args.includes('--no-poison');
const ONLY = (opt('only', '') || '').split(',').filter(Boolean);
const ALL = ['G1-903'].concat([887, 888, 889, 890, 891, 892].map((n) => 'G2-' + n), Array.from({ length: 17 }, (_, i) => 'G3-' + (970 + i)));
const IDS = ALL.filter((id) => !ONLY.length || ONLY.includes(id));
const TEMPLATES = ['buecher', 'lesetagebuch'];
const MODE = {};
let pass = 0; const fails = [];
const ok = (c, msg) => { if (c) pass++; else fails.push(msg); };
const t0 = Date.now();

function buildPage(t, lv, seed) {
  const b = t.build({ theme: null, difficulty: lv, locale: 'de', unit: null }, { rng: makeRng(instanceSeed({ typeId: t.id, theme: null, difficulty: lv, seedEpoch: 1, variant: seed })), variant: seed, seedVariant: seed });
  return { html: b.bodyHtml, meta: b.meta, extra: (b.extraPages || []).map((x) => `<div data-gate-extra="1">${x.bodyHtml}</div>`).join('') };
}

/* ---------------------------------------------------------------- the bank */
const THEMES = require(path.join(WG, 'image-cache', 'resolve.js')).manifest().themes;
const isPic = (s) => typeof s === 'string' && /^[A-Za-z][A-Za-z ]+\/[a-z_0-9]+$/.test(s);
const inLibrary = (p) => { const i = p.lastIndexOf('/'); const th = THEMES[p.slice(0, i)]; return !!(th && th.nouns && th.nouns[p.slice(i + 1)]); };
const deName = (p) => { const n = p.slice(p.lastIndexOf('/') + 1); const base = n.replace(/_\d+$/, ''); const e = V[n] || V[base]; return e && e.de ? e.de[0] : null; };
const NEVER = [/^vehicles\/fire_truck$/, /^pets\/hamster$/, /^pets\/gerbil$/, /nest/];
const noun = (np) => np.split(' ').slice(-1)[0];
const nWords = (s) => s.trim().split(/\s+/).length;
const SIGHT = ['ist', 'und', 'der', 'die', 'das', 'ich'];
const de = (a, b) => a.localeCompare(b, 'de', { sensitivity: 'base' });

function bankFaults(b) {
  const f = [];
  const pics = new Set();
  const walk = (o) => { if (isPic(o)) pics.add(o); else if (Array.isArray(o)) o.forEach(walk); else if (o && typeof o === 'object') Object.values(o).forEach(walk); };
  walk(b);
  for (const p of pics) { if (!inLibrary(p)) f.push('no library picture ' + p); if (NEVER.some((r) => r.test(p))) f.push('a picture of the never-list: ' + p); }
  // the picture is named by the German word the page prints
  for (const [w, p] of b.ENDUNG) if (deName(p) !== w.replace(/-/g, '')) f.push(`ending word ${w}: the picture ${p} is «${deName(p)}»`);
  for (const t of b.TREPPE) if (deName(t.pic) !== noun(t.n)) f.push(`staircase ${t.n}: the picture ${t.pic} is «${deName(t.pic)}»`);
  for (const x of b.WORTVERGLEICH) if (deName(x.pic) !== x.de) f.push(`language word ${x.de}: the picture ${x.pic} is «${deName(x.pic)}»`);
  for (const x of b.ELF_PROMPT) if (deName(x.pic) !== noun(x.z2[0])) f.push(`Elfchen ${x.farbe}: the picture ${x.pic} is «${deName(x.pic)}», not ${noun(x.z2[0])}`);
  // Wortabstand sentences: the letters of stage 5 and the sight words
  for (const s of Object.values(b.SATZ).flat()) for (const w of s.replace(/[.,]/g, '').split(' ')) if (!SIGHT.includes(w.toLowerCase()) && !/^[maliosernu]+$/i.test(w)) f.push(`sentence «${s}»: «${w}» is beyond stage 5`);
  // Elfchen
  const plan = [1, 2, 3, 4, 1];
  for (const e of b.ELFCHEN) if (e.some((l, i) => nWords(l) !== plan[i])) f.push(`Elfchen ${e[0]}: not 1-2-3-4-1`);
  for (const [c, [i, line]] of Object.entries(b.ELFCHEN_BAD)) if (nWords(line) === plan[i]) f.push(`spoiled Elfchen ${c}: line ${i + 1} keeps its ${plan[i]} words`);
  for (const x of b.ELF_PROMPT) for (const [k, n] of [['z2', 2], ['z3', 3], ['z4', 4], ['z5', 1]]) for (const s of x[k]) if (nWords(s) !== n) f.push(`Elfchen words ${x.farbe} ${k}: «${s}» is not ${n} words`);
  // Abc groups
  for (const [p, ws] of Object.entries(b.ABC3)) { if (ws.some((w) => w.slice(0, 2) !== p)) f.push(`Abc group ${p}: a word without ${p}`); const t3 = ws.map((w) => w[2].toLowerCase()); if (new Set(t3).size !== t3.length) f.push(`Abc group ${p}: two words share the third letter`); }
  // dictionary pages
  for (const wb of [].concat(b.WB1, b.WB2)) {
    wb.pages.forEach(([l, r], i) => { if (de(l, r) > 0) f.push(`dictionary page ${l}–${r}: out of order`); if (i && de(wb.pages[i - 1][1], l) >= 0) f.push(`dictionary pages ${wb.pages[i - 1][1]} / ${l}: overlap`); });
    for (const w of wb.words) { const n = wb.pages.filter(([l, r]) => de(l, w) <= 0 && de(w, r) <= 0).length; if (n !== 1) f.push(`dictionary word ${w}: on ${n} pages`); }
  }
  // joining words
  for (const [lv, m] of Object.entries(b.BINDE_WRONG)) for (const [k, ws] of Object.entries(m)) if (ws.includes(k)) f.push(`joining word ${k} (level ${lv}) is among its own wrong ones`);
  for (const x of b.BINDE) if (!['und', 'aber', 'weil', 'denn'].includes(x.k)) f.push(`joining sentence with no joining word ${x.k}`);
  // fables
  for (const F of b.FABELN) for (const [n, r, w] of F.fig) if (w.includes(r)) f.push(`fable ${F.id}: ${n} is ${r} and also wrong ${r}`);
  { const ls = b.FABELN.map((F) => F.lehre); if (new Set(ls).size !== ls.length) f.push('two fables with one lesson'); }
  // weil/denn: the clause's verb order tells them apart (denn: the verb is not the last word; weil: it is the last and not the second)
  for (const x of b.BINDE.filter((y) => y.k === 'weil' || y.k === 'denn')) {
    const w = x.b.replace(/[.,]/g, '').split(' '); const vi = w.indexOf(x.v);
    if (vi < 0) f.push(`joining clause «${x.b}»: no verb ${x.v}`);
    else if (x.k === 'denn' && vi === w.length - 1) f.push(`joining clause «${x.b}»: the verb stands last, weil fits too`);
    else if (x.k === 'weil' && (vi !== w.length - 1 || vi === 1)) f.push(`joining clause «${x.b}»: the verb order fits denn too`);
  }
  // a story's beginning names where and when (the level-3 page asks Wer? Wo? Wann?)
  const last = (p) => p.toLowerCase().split(' ').slice(-1)[0];
  for (const st of b.ANFANG_ENDE) for (const k of ['wo', 'wann']) if (!st.a.toLowerCase().includes(last(st[k]))) f.push(`beginning of ${st.id}: does not say ${k} (${st[k]})`);
  // every note of a fact file stands in its text
  for (const x of b.STICH) for (const ns of Object.values(x.notes)) for (const note of ns) for (const w of note.split(/[ ,]+/).filter((y) => y.length >= 4 && !/^(kein|unter|und)$/i.test(y))) if (!x.text.toLowerCase().includes(w.toLowerCase().slice(0, Math.max(5, w.length - 2)))) f.push(`fact file ${x.tier}: the note «${note}» is not in the text`);
  for (const r of b.REDENSART) if (r.m === r.lit || r.m === r.o) f.push(`saying ${r.r}: its meaning is among the wrong ones`);
  for (const x of b.KLAEREN) if (x.m === x.lit || (x.o || []).includes(x.m)) f.push(`unknown word ${x.w}: its meaning is among the wrong ones`);
  for (const [s, o] of b.ORT_SATZ) if (!b.ORTE.includes(o)) f.push(`place sentence with no place ${o}`);
  for (const g of b.NOMENGRUPPE) if (!(g.n >= 0 && g.n < g.w.length)) f.push(`noun group ${g.w.join(' ')}: no noun ${g.n}`);
  for (const x of b.ABSTRAKT) for (const n of x.n) if (!x.s.replace(/\.$/, '').split(' ').includes(n)) f.push(`sentence «${x.s}»: its noun ${n} is not in it`);
  return f;
}

/* ---------------------------------------------------------------- one page */
const SORTE = B.SORTE;
const KAT = Object.fromEntries(B.STICH_KAT);
const FACT = { G: 'Grimm', P: 'Perrault', B: 'beide' };
const ORT_CLASH = { Höhle: ['Berg'], Berg: ['Höhle'] };
const plain = (s) => String(s).replace(/\s+/g, ' ').trim();
function pageFaults(id, lv, html) {
  const f = []; const $ = cheerio.load(html);
  const mode = MODE[id];
  const opts = (it) => $(it).find('[data-c3-opt]').toArray();
  const key = (it) => $(it).attr('data-c3-key');
  const at = (e, k) => { const r = $(e).closest(`[data-lb-${k}]`); return r.length ? r.attr(`data-lb-${k}`) : null; };
  const rightText = (it) => { const r = opts(it).filter((o) => $(o).attr('data-c3-right') === '1'); return r.length === 1 ? $(r[0]).attr('data-c3-opt') : null; };
  $('[data-c3-item]').each((i, it) => {
    const name = $(it).attr('data-c3-item'); const os = opts(it); const k = key(it);
    if (k === undefined || k === '') { f.push(`${name}: no key`); return; }
    if (os.length) {
      if ($(it).attr('data-c3-multi')) { if (os.map((o) => ($(o).attr('data-c3-right') === '1' ? 1 : 0)).join('') !== k) f.push(`${name}: the key does not match the options`); }
      else { const r = os.filter((o) => $(o).attr('data-c3-right') === '1').length; if (r !== 1) f.push(`${name}: ${r} right options`); else if (rightText(it) !== k) f.push(`${name}: the key «${k}» is not the right option`); }
    }
    const want = (w, what) => { if (w !== null && w !== undefined && k !== w) f.push(`${name}: key «${k}», the bank says «${w}» (${what})`); };
    if (mode === 'bindewoerter') { const c = at(it, 'binde'); want(c, 'joining word'); const wr = B.BINDE_WRONG[lv === 1 ? 1 : 2][c] || []; for (const o of os) { const w = $(o).attr('data-c3-opt'); if (w !== c && !wr.includes(w)) f.push(`${name}: «${w}» could join «${c}» sentence too`); } const row = plain($(it).closest('[data-lb-binde]').text()); if (!B.BINDE.some((x) => x.k === c && row.includes(x.a.replace(/,$/, '')) && row.includes(x.b))) f.push(`${name}: the sentence is no ${c} sentence of the bank`); }
    if (mode === 'redensarten') { const r = B.REDENSART.find((x) => x.r === at(it, 'redensart')); want(r ? r.m : '?', 'meaning'); }
    if (mode === 'fabeln') { const F = B.FABELN.find((x) => x.id === $('[data-lb-fabel]').attr('data-lb-fabel')); if (!F) f.push('no fable'); else if (name === 'l') { want(F.lehre, 'lesson'); for (const o of os) { const w = $(o).attr('data-c3-opt'); const G = B.FABELN.find((x) => x.lehre === w); if (!G) f.push(`${name}: «${w}» is no lesson`); else if ((B.FABEL_CLASH[F.id] || []).includes(G.id)) f.push(`${name}: the lesson of ${G.id} fits ${F.id} too`); } } else { const n = at(it, 'figur'); const g = F.fig.find((x) => x[0] === n); want(g ? g[1] : '?', 'trait of ' + n); } }
    if (mode === 'sagen') { const s = at(it, 'sorte'); const m = at(it, 'merkmal'); if (s) { const [tid, kk] = s.split(':'); const T = B.TEXTSORTEN.find((x) => x.id === tid); if (!T || T.k !== kk) f.push(`${name}: ${tid} is no ${kk}`); want(SORTE[kk], 'kind of tale'); } if (m) want(SORTE[m], 'feature'); }
    if (mode === 'orte') { const o = at(it, 'ort'); const g = at(it, 'geschichte'); if (o) { want(o, 'place'); const row = plain($(it).closest('[data-lb-ort]').text()); if (!B.ORT_SATZ.some(([s, x]) => x === o && row.includes(s))) f.push(`${name}: the sentence is no ${o} sentence`); } if (name === 'w') { const G = B.ORT_GESCHICHTE.find((x) => x.o === $('[data-lb-geschichte]').attr('data-lb-geschichte')); want(G ? G.o : '?', 'story place'); } const r = o || (name === 'w' ? $('[data-lb-geschichte]').attr('data-lb-geschichte') : null); if (r) for (const x of os) if ((ORT_CLASH[r] || []).includes($(x).attr('data-c3-opt'))) f.push(`${name}: ${$(x).attr('data-c3-opt')} beside ${r}`); }
    if (mode === 'woerterbuch' && at(it, 'look')) { const w = at(it, 'look'); const pages = $('[data-lb-page]').toArray().map((e) => $(e).attr('data-lb-page').split(':')); const on = pages.filter(([, l, r]) => de(l, w) <= 0 && de(w, r) <= 0); if (on.length !== 1) f.push(`${name}: ${w} on ${on.length} pages`); else want(on[0][0], 'dictionary page'); }
    if (mode === 'woerterbuch' && at(it, 'grund')) { const g = B.GRUNDFORM.find((x) => x[0] === at(it, 'grund')); want(g ? g[1] : '?', 'base form'); }
    if (mode === 'endungen') { const w = at(it, 'end'); const end = w.slice(-2); want(lv === 1 ? '-' + end : lv === 2 ? end : w.replace(/-/g, ''), 'ending'); if (!B.ENDUNG.some((x) => x[0] === w)) f.push(`${name}: ${w} is no ending word`); }
    if (mode === 'iglich') { const s = at(it, 'iglich'); if (s) want('-' + s, 'suffix'); const a = at(it, 'satz'); if (a) want(a, 'adjective'); const v = at(it, 'verl'); if (v) want(v.endsWith('ch') ? 'ch' : 'g', 'g or ch'); for (const m of ['sonnig', 'freundlich']) if ((a || '') === m || (v || '') === m) f.push(`${name}: ${m} stands in the rule box`); if (lv === 3 && v === 'hungrig') f.push(`${name}: hungrig stands in the tip`); }
    if (mode === 'nomentreppe') { const g = at(it, 'gruppe'); if (g) { const G = B.NOMENGRUPPE.find((x) => x.w.join(' ') === g); want(G ? G.w[G.n] : '?', 'noun'); } const s = at(it, 'abstrakt'); if (s) { const A = B.ABSTRAKT.find((x) => x.s === s); if (A) want(A.s.replace(/\.$/, '').split(' ').map((w) => (A.n.includes(w) ? 1 : 0)).join(''), 'nouns'); } }
    if (mode === 'zuhoeren' && name.startsWith('d')) { const t = at(it, 'detail'); want(t === '1' ? 'richtig' : 'falsch', 'detail'); }
    if (mode === 'zuhoeren' && name === 'h') { const ttl = $('[data-lb-title]').text(); const H = B.HOEREN.find((x) => x.title === plain(ttl)); want(H ? H.main[0] : '?', 'main idea'); }
    if (mode === 'stichwoerter' && at(it, 'note')) want(KAT[at(it, 'note')], 'heading');
    if (mode === 'fassungen' && at(it, 'fact')) want(FACT[at(it, 'fact')], 'version');
    if (mode === 'sachtext' && at(it, 'text')) want(at(it, 'text').split(':')[1] === 'g' ? 'Geschichte' : 'Sachtext', 'kind of text');
    if (mode === 'sachtext' && at(it, 'feat')) want(at(it, 'feat') === 'g' ? 'Geschichte' : 'Sachtext', 'feature');
    if (mode === 'klaeren') { const x = B.KLAEREN.find((y) => y.w === at(it, 'klaeren')); want(x ? x.m : '?', 'meaning'); }
    if (mode === 'abc3' && at(it, 'group')) { /* checked per group below */ }
    if (mode === 'elfchen' && name === 'p') { const poems = $('[data-lb-poem]').toArray(); const good = poems.map((p) => $(p).find('[data-c3-verse], .lb-line, div').toArray()); const okIx = poems.findIndex((p) => $(p).attr('data-lb-poem') === '1'); if (okIx < 0) f.push('no good Elfchen'); else want('Gedicht ' + 'AB'[okIx], 'the good Elfchen'); }
    if (mode === 'elfchen' && name === 'z') { const first = plain($('[data-lb-bad]').find('[data-lb-line="1"]').text() || ''); const c = Object.keys(B.ELFCHEN_BAD).find((x) => plain($('[data-lb-bad]').text()).includes(x)); if (c) want(String(B.ELFCHEN_BAD[c][0] + 1), 'the spoiled line'); }
  });
  if (mode === 'abc3') $('[data-lb-group]').each((i, g) => {
    const ws = $(g).find('[data-lb-word]').toArray().map((e) => $(e).attr('data-lb-word'));
    const ks = $(g).find('[data-c3-item]').toArray().map((e) => Number($(e).attr('data-c3-key')));
    const sorted = ws.slice().sort((a, b) => a.localeCompare(b, 'de'));
    ws.forEach((w, j) => { if (ks[j] !== sorted.indexOf(w) + 1) f.push(`Abc group ${i + 1}: ${w} has ${ks[j]}, its rank is ${sorted.indexOf(w) + 1}`); });
    if (new Set(ws.map((w) => w[2])).size !== ws.length) f.push(`Abc group ${i + 1}: two words share the third letter`);
    if (ws.every((w, j) => w === sorted[j])) f.push(`Abc group ${i + 1}: printed in its own order`);
  });
  if (mode === 'satzanfaenge') { const st = B.SATZANFANG.find((x) => x.id === $('[data-lb-story]').attr('data-lb-story')); if (st) $('[data-c3-item]').each((i, it) => { if (st.s[i] && $(it).attr('data-c3-key') !== st.s[i][1]) f.push(`gap ${i + 1}: key ${$(it).attr('data-c3-key')}, the story says ${st.s[i][1]}`); }); }
  $('img').each((i, e) => { const a = $(e).attr('alt') || ''; const p = $(e).attr('data-c3-pic') || ''; const want = p === 'summer/ice_cream' ? 'Eis' : deName(p); if (!a || /[\/@%]/.test(a) || (want && a !== want)) f.push(`a picture's alt text is «${a}», not its German word «${want}»`); });
  const pics = $('img').toArray().map((e) => $(e).attr('data-vk-pic') || $(e).attr('data-pic') || $(e).attr('src')).filter(Boolean);
  const dup = pics.find((p, i) => pics.indexOf(p) !== i && !/^data:/.test(p)); if (dup) f.push('a picture twice: ' + String(dup).slice(-40));
  const bw = pics.filter((p) => /[ _]bw\b|_bw\//.test(p)).length; if (bw && bw !== pics.length) f.push(`black-and-white beside colour (${bw} of ${pics.length})`);
  if (/undefined|NaN|\[object /.test($.root().text())) f.push('prints undefined/NaN');
  return f;
}

/* ---------------------------------------------------------------- tells */
function tellFaults(acc) {
  const f = [];
  for (const [key, v] of Object.entries(acc)) {
    if (key.startsWith('pos:')) { const k = Number(key.split(':')[2]); const n = v.length; if (n < 30) continue; const cnt = Array(k).fill(0); v.forEach((x) => cnt[x]++); cnt.forEach((c, p) => { const s = c / n; if (s < 0.6 / k || s > 1.4 / k) f.push(`${key}: place ${p} holds ${(100 * s).toFixed(0)} % of ${n}`); }); }
    else if (key.startsWith('pat:')) {
      const long = v.filter((p) => p.length >= 2); if (long.length < 30) continue;
      const d = new Set(long).size; if (d < 3) f.push(`${key}: only ${d} key pattern(s) over ${long.length} pages`);
      if (v[0].length >= 4 && v[0] === v[1]) f.push(`${key}: copies 1 and 2 share the key pattern ${v[0]}`);
    }
    else if (key === 'runs') { const r = v.filter(Boolean).length; if (r) f.push(`runs: a place three times running on ${r} pages`); }
  }
  return f;
}
function addTells(acc, tag, html) {
  const $ = cheerio.load(html);
  const byK = {};
  $('[data-c3-item]').each((i, it) => {
    if ($(it).attr('data-c3-multi')) return;
    const os = $(it).find('[data-c3-opt]').toArray(); const k = os.length; if (k < 2) return;
    const p = os.findIndex((o) => $(o).attr('data-c3-right') === '1'); if (p < 0) return;
    (acc[`pos:${tag}:${k}`] = acc[`pos:${tag}:${k}`] || []).push(p); (byK[k] = byK[k] || []).push(p);
  });
  const pat = []; $('[data-c3-item]').each((i, it) => { if ($(it).attr('data-c3-multi')) return; const os = $(it).find('[data-c3-opt]').toArray(); if (os.length < 2) return; pat.push(os.findIndex((o) => $(o).attr('data-c3-right') === '1')); });
  (acc['pat:' + tag] = acc['pat:' + tag] || []).push(pat.join(''));
  let run = false; for (const seq of Object.values(byK)) for (let i = 2; i < seq.length; i++) if (seq[i] === seq[i - 1] && seq[i] === seq[i - 2]) run = true;
  (acc.runs = acc.runs || []).push(run);
}

/* ---------------------------------------------------------------- main */
(async () => {
  const strings = JSON.parse(fs.readFileSync(path.join(WG, 'i18n', 'strings.de.json'), 'utf8'));
  const allTitles = new Map(); for (const [k, v] of Object.entries(strings)) if (v && v.title) allTitles.set(v.title, (allTitles.get(v.title) || []).concat(k));
  const TAX = JSON.parse(fs.readFileSync(path.join(WG, '..', '..', 'frontend', 'config', 'topics-taxonomy.json'), 'utf8')).axes['exercise-type'];
  const types = {};
  // 1 registry
  for (const id of IDS) {
    let t; try { t = loadType(id); } catch (e) { ok(false, `${id}: does not load (${e.message})`); continue; }
    types[id] = t; MODE[id] = t.lbMode;
    let en = false; try { buildPage(Object.assign({}, t, { build: (o, c) => t.build(Object.assign({}, o, { locale: 'en' }), c) }), 1, 1); } catch (e) { en = /German only/.test(e.message); }
    ok(en, `${id}: builds an English page`);
    const s = resolveStrings(id, 'de', t);
    ok(s.title && s.title.length <= 70, `${id}: title missing or over 70 characters`);
    ok((allTitles.get(s.title) || []).length === 1, `${id}: title «${s.title}» shared with ${(allTitles.get(s.title) || []).join(',')}`);
    const ins = [1, 2, 3].map((lv) => withLevelInstruction(s, id, lv, 'de').instruction);
    ok(ins.every(Boolean) && new Set(ins).size === 3, `${id}: no German instruction for each level`);
    ok(!!(TAX[t.exerciseType] && TAX[t.exerciseType].slug && TAX[t.exerciseType].slug.de), `${id}: exercise type ${t.exerciseType} has no German slug`);
  }
  // 2 bank
  const bf = bankFaults(B); ok(!bf.length, 'bank: ' + bf.slice(0, 6).join(' | '));
  // 3 + 4 pages and tells
  let pages = 0;
  for (const id of IDS) {
    const t = types[id]; if (!t) continue;
    const acc = {}; const auf = [];
    for (const lv of [1, 2, 3]) {
      const faults = []; const html1 = [];
      for (let s = 1; s <= SEEDS; s++) {
        let b; try { b = buildPage(t, lv, s); } catch (e) { faults.push(`seed ${s}: ${e.message}`); continue; }
        pages++;
        for (const x of pageFaults(id, lv, b.html)) faults.push(`seed ${s}: ${x}`);
        addTells(acc, lv, b.html);
        if (s <= 2) html1.push(b.html);
        if (s === 1) auf.push(JSON.stringify(b.meta && b.meta.aufgabe));
      }
      ok(!faults.length, `${id} L${lv}: ${faults.slice(0, 4).join(' | ')}`);
      if (!TEMPLATES.includes(MODE[id])) ok(html1[0] !== html1[1], `${id} L${lv}: copies 1 and 2 are the same page`);
    }
    ok(new Set(auf).size === 3, `${id}: the three levels do not differ (${auf.join(' / ')})`);
    const tf = tellFaults(acc); ok(!tf.length, `${id} tells: ${tf.slice(0, 4).join(' | ')}`);
  }
  // 6a poisons without a browser
  let poisons = 0, killed = 0;
  const judge = (name, faults, re) => { poisons++; const hit = faults.some((x) => re.test(x)); if (hit) killed++; ok(hit, `poison ${name} not caught (${faults.slice(0, 2).join(' | ') || 'no fault'})`); };
  const clean = (name, faults) => ok(!faults.length, `clean control ${name} fails: ${faults.slice(0, 2).join(' | ')}`);
  if (!NO_POISON) {
    const C = () => JSON.parse(JSON.stringify(B));
    clean('PB0 the bank', bankFaults(C()));
    { const b = C(); b.ENDUNG[0][1] = 'pets/cat'; judge('PB1 a wrong picture for a word', bankFaults(b), /the picture pets\/cat is/); }
    { const b = C(); b.ENDUNG[0][1] = 'vehicles/fire_truck'; judge('PB2 a never-list picture', bankFaults(b), /never-list/); }
    { const b = C(); b.SATZ[3][0] = 'Ich backe Kuchen.'; judge('PB3 a sentence beyond stage 5', bankFaults(b), /beyond stage 5/); }
    { const b = C(); b.ELFCHEN[0][2] = 'hoch oben am Himmel'; judge('PB4 an Elfchen off its plan', bankFaults(b), /not 1-2-3-4-1/); }
    { const b = C(); b.ELFCHEN_BAD.Gelb = [2, 'hoch am Himmel']; judge('PB5 a spoiled Elfchen that is not spoiled', bankFaults(b), /keeps its 3 words/); }
    { const b = C(); b.ABC3.Ba.push('Ballon'); judge('PB6 two words sharing the third letter', bankFaults(b), /share the third letter/); }
    { const b = C(); b.WB1[0].words.push('Zebra'); judge('PB7 a word on no dictionary page', bankFaults(b), /on 0 pages/); }
    { const b = C(); b.BINDE_WRONG[1].und.push('und'); judge('PB8 a joining word among its wrong ones', bankFaults(b), /among its own wrong ones/); }
    { const b = C(); b.FABELN[0].fig[0][2].push(b.FABELN[0].fig[0][1]); judge('PB9 a trait among its wrong ones', bankFaults(b), /and also wrong/); }
    { const b = C(); const x = b.BINDE.find((y) => y.k === 'denn' && /Baby/.test(y.b)); x.b = 'das Baby schläft.'; judge('PB11 a denn clause that takes weil too', bankFaults(b), /the verb stands last, weil fits too/); }
    { const b = C(); const x = b.ANFANG_ENDE.find((y) => y.id === 'zahn'); x.a = 'Finn hatte einen Wackelzahn. Beim Abendessen biss er in einen knackigen Apfel.'; judge('PB12 a beginning that does not say where', bankFaults(b), /does not say wo/); }
    { const b = C(); const x = b.STICH.find((y) => y.tier === 'Fuchs'); x.text = x.text.replace(' Einen Winterschlaf hält er nicht.', ''); judge('PB13 a note not in the text', bankFaults(b), /the note «kein Winterschlaf» is not in the text/); }
    { const b = C(); b.ELF_PROMPT[0].z4.push('ich beiße hinein'); judge('PB10 an Elfchen word of the wrong length', bankFaults(b), /is not 4 words/); }
    // pages
    const P = (id, lv) => buildPage(types[id], lv, 3).html;
    const mut = (html, fn) => { const $ = cheerio.load(html); fn($); return $.html(); };
    if (types['G3-971']) {
      const h = P('G3-971', 2); clean('PA0 a joining page', pageFaults('G3-971', 2, h));
      judge('PA1 an item with two right options', pageFaults('G3-971', 2, mut(h, ($) => $('[data-c3-item] [data-c3-opt]').first().parent().find('[data-c3-opt]').attr('data-c3-right', '1'))), /[2-9] right options/);
      judge('PA2 a key that is not the right option', pageFaults('G3-971', 2, mut(h, ($) => $('[data-c3-item]').first().attr('data-c3-key', 'oder'))), /is not the right option/);
      judge('PA3 a wrong option that could join too', pageFaults('G3-971', 2, mut(h, ($) => { const it = $('[data-lb-binde="weil"] [data-c3-item]').first(); it.find('[data-c3-opt][data-c3-right="0"]').first().attr('data-c3-opt', 'da'); })), /could join/);
    }
    if (types['G3-972']) { const h = P('G3-972', 1); clean('PA4 an Abc page', pageFaults('G3-972', 1, h)); judge('PA5 an Abc rank wrong', pageFaults('G3-972', 1, mut(h, ($) => $('[data-lb-group] [data-c3-item]').first().attr('data-c3-key', '9'))), /its rank is/); }
    if (types['G2-890']) { const h = P('G2-890', 1); clean('PA6 a dictionary page', pageFaults('G2-890', 1, h)); judge('PA7 a word on the wrong page', pageFaults('G2-890', 1, mut(h, ($) => { const it = $('[data-lb-look] [data-c3-item]').first(); it.attr('data-c3-key', String(Number(it.attr('data-c3-key')) + 1)); })), /the bank says/); }
    if (types['G3-978']) { const h = P('G3-978', 2); clean('PA8 a fable page', pageFaults('G3-978', 2, h)); judge('PA9 the wrong lesson right', pageFaults('G3-978', 2, mut(h, ($) => { const it = $('[data-c3-item="l"]'); it.find('[data-c3-opt]').each((i, o) => $(o).attr('data-c3-right', $(o).attr('data-c3-right') === '1' ? '0' : '1')); const w = it.find('[data-c3-right="1"]').first(); it.find('[data-c3-opt]').attr('data-c3-right', '0'); w.attr('data-c3-right', '1'); it.attr('data-c3-key', w.attr('data-c3-opt')); })), /\(lesson\)/); }
    if (types['G3-980']) { const h = P('G3-980', 2); clean('PA10 a place page', pageFaults('G3-980', 2, h)); judge('PA11 Höhle beside Berg', pageFaults('G3-980', 2, mut(h, ($) => { const it = $('[data-lb-ort="Berg"] [data-c3-item]').first(); it.find('[data-c3-right="0"]').first().attr('data-c3-opt', 'Höhle'); })), /Höhle beside Berg/); }
    if (types['G3-984']) { const h = P('G3-984', 2); clean('PA12 an -ig/-lich page', pageFaults('G3-984', 2, h)); judge('PA13 a model word asked', pageFaults('G3-984', 2, mut(h, ($) => { const r = $('[data-lb-satz]').first(); r.attr('data-lb-satz', 'sonnig'); r.find('[data-c3-item]').attr('data-c3-key', 'sonnig'); })), /stands in the rule box/); }
    if (types['G3-985']) { const h = P('G3-985', 1); clean('PA14 a noun page', pageFaults('G3-985', 1, h)); judge('PA15 a verb as the noun', pageFaults('G3-985', 1, mut(h, ($) => { const it = $('[data-lb-gruppe] [data-c3-item]').first(); const o = it.find('[data-c3-right="0"]').first(); it.find('[data-c3-opt]').attr('data-c3-right', '0'); o.attr('data-c3-right', '1'); it.attr('data-c3-key', o.attr('data-c3-opt')); })), /\(noun\)/); }
    if (types['G3-983']) { const h = P('G3-983', 3); clean('PA16 an Elfchen page', pageFaults('G3-983', 3, h)); judge('PA17 the wrong spoiled line', pageFaults('G3-983', 3, mut(h, ($) => { const it = $('[data-c3-item="z"]'); it.attr('data-c3-key', String((Number(it.attr('data-c3-key')) % 5) + 1)); })), /spoiled line/); }
    if (types['G2-891']) judge('PA18 a picture twice', pageFaults('G2-891', 1, mut(P('G2-891', 1), ($) => { const im = $('img'); $(im[1]).attr('src', $(im[0]).attr('src')); })), /a picture twice/);
    if (types['G2-891']) judge('PA19 undefined printed', pageFaults('G2-891', 1, mut(P('G2-891', 1), ($) => { $('[data-lb-end]').first().append('<span>undefined</span>'); })), /undefined/);
    if (types['G2-891']) judge('PA20 an English path as alt text', pageFaults('G2-891', 1, mut(P('G2-891', 1), ($) => { $('img').first().attr('alt', 'fruits/apple@3x.webp'); })), /alt text is «fruits\/apple/);
    judge('PT4 one key pattern on every page', tellFaults({ 'pat:1': Array(100).fill('0110') }), /only 1 key pattern/);
    judge('PT5 copies 1 and 2 share a key pattern', tellFaults({ 'pat:1': ['0110', '0110'].concat(Array(40).fill(0).map((x, i) => ['1011', '0100', '1001'][i % 3])) }), /copies 1 and 2 share/);
    clean('PT6 varied key patterns', tellFaults({ 'pat:1': ['0110', '1011'].concat(Array(40).fill(0).map((x, i) => ['1011', '0100', '1001'][i % 3])) }));
    judge('PT1 the right answer always first', tellFaults({ 'pos:1:3': Array(300).fill(0) }), /place 0 holds 100/);
    judge('PT2 a place three times running', tellFaults({ runs: [false, true] }), /three times running/);
    clean('PT0 balanced places', tellFaults({ 'pos:1:3': Array(100).fill(0).concat(Array(100).fill(1), Array(100).fill(2)), runs: [false] }));
    { const acc = {}; addTells(acc, 1, '<div data-c3-item="a"><i data-c3-opt="x" data-c3-right="1"></i><i data-c3-opt="y" data-c3-right="0"></i></div>'.repeat(3)); judge('PT3 the tell counter sees a run', tellFaults(acc), /three times running/); }
  }
  // 5 render
  let swept = 0;
  if (!NO_RENDER) {
    const puppeteer = require(require.resolve('puppeteer', { paths: [WG] }));
    const { renderInstance } = require(path.join(WG, 'render', 'render-instance.js'));
    const OUTD = path.join(require('os').tmpdir(), 'verify-de-lit-b');
    fs.mkdirSync(OUTD, { recursive: true });
    const browser = await puppeteer.launch({ headless: 'new' });
    const page = await browser.newPage();
    try {
      for (const id of (args.includes('--poisons-only') ? [] : IDS)) {
        const t = types[id]; if (!t) continue;
        for (const lv of [1, 2, 3]) {
          for (let v = 1; v <= 2; v++) {
            const strings = withLevelInstruction(resolveStrings(id, 'de', t), id, lv, 'de');
            const base = `${id}-L${lv}-v${v}`;
            let r; try { r = await renderInstance({ type: t, theme: null, difficulty: lv, locale: 'de', strings, variant: v, page, outDir: OUTD, baseName: base }); } catch (e) { ok(false, `${base}: ${e.message}`); continue; }
            const bad = [].concat(r.qa.lints || [], r.qa.verify || []);
            ok(!bad.length, `${base}: ${bad.slice(0, 3).join(' | ')}`);
            for (const x of ['.pdf', '.png', '.html']) try { fs.unlinkSync(path.join(OUTD, base + x)); } catch (e) {}
          }
          const seen = new Set(); const faults = [];
          for (let s = 1; s <= SWEEP; s++) {
            let b; try { b = buildPage(t, lv, s); } catch (e) { continue; }
            const h = crypto.createHash('sha1').update(b.html).digest('hex'); if (seen.has(h)) continue; seen.add(h);
            await page.evaluate((html) => { document.querySelector('main.ws-body').innerHTML = html; }, b.html);
            await page.evaluate(() => Promise.all([...document.images].map((im) => (im.complete ? 1 : new Promise((r) => { im.onload = im.onerror = r; })))));
            for (const x of await t.verify(page)) faults.push(`seed ${s}: ${x}`);
          }
          swept += seen.size;
          ok(!faults.length, `${id} L${lv} layout sweep (${seen.size} distinct): ${faults.slice(0, 4).join(' | ')}`);
        }
        process.stdout.write(id + ' ');
      }
      if (!NO_POISON) {
        const RPset = async (id, lv) => { const t = types[id]; const strings = withLevelInstruction(resolveStrings(id, 'de', t), id, lv, 'de'); await renderInstance({ type: t, theme: null, difficulty: lv, locale: 'de', strings, variant: 1, page, outDir: OUTD, baseName: 'poison' }); for (const x of ['.pdf', '.png', '.html']) try { fs.unlinkSync(path.join(OUTD, 'poison' + x)); } catch (e) {} return { t, base: await page.evaluate(() => document.querySelector('main.ws-body').innerHTML) }; };
        const RP = async (P, name, fn, re) => { await page.evaluate((h) => { document.querySelector('main.ws-body').innerHTML = h; }, P.base); await page.evaluate(fn); judge(name, await P.t.verify(page), re); };
        if (types['G2-891']) {
          const P = await RPset('G2-891', 3);
          await page.evaluate((h) => { document.querySelector('main.ws-body').innerHTML = h; }, P.base); clean('PR0 the clean ending page', await P.t.verify(page));
          await RP(P, 'PR1 a picture shrunk to 20 px', () => { const im = document.querySelector('main.ws-body img'); im.style.width = '20px'; im.style.height = '20px'; }, /a picture 20 px/);
          await RP(P, 'PR2 the stack overfull', () => { const d = document.createElement('div'); d.setAttribute('data-dk-box', ''); d.style.cssText = 'height:300px;flex:0 0 300px;background:#eee'; document.querySelector('.dk-root').appendChild(d); }, /the stack is|below the body|under the footer/);
          await RP(P, 'PR3 a write box below 40 px', () => { const w = document.querySelector('[data-lb-write]'); w.style.width = '30px'; w.style.overflow = 'hidden'; w.firstElementChild && (w.firstElementChild.style.width = '30px'); }, /write box below 40 px/);
          await RP(P, 'PR4 undefined printed', () => { const d = document.createElement('span'); d.textContent = 'undefined'; document.querySelector('[data-lb-end]').appendChild(d); }, /prints «undefined»/);
        }
        if (types['G3-971']) {
          const P = await RPset('G3-971', 2);
          await page.evaluate((h) => { document.querySelector('main.ws-body').innerHTML = h; }, P.base); clean('PR5 the clean joining page', await P.t.verify(page));
          await RP(P, 'PR6 a word running out of its option', () => { const w = document.querySelector('.c3-optw'); w.style.cssText += ';white-space:nowrap;display:inline-block;width:14px;overflow:hidden'; w.textContent = 'Ohrenschmalzentfernungsgerät'; }, /runs out of its box|collide/);
          await RP(P, 'PR7 an item with two right options', () => { document.querySelectorAll('[data-c3-item] [data-c3-opt]').forEach((o, i) => { if (i < 2) o.dataset.c3Right = '1'; }); }, /not one right option/);
          await RP(P, 'PR8 two boxes collide', () => { const o = document.querySelectorAll('.c3-opt')[1]; o.style.position = 'relative'; o.style.left = '-70px'; }, /collide/);
        }
      }
    } finally { await browser.close(); }
    console.log(`\nrender + layout sweep: ${swept} distinct pages (seeds 1..${SWEEP})`);
  }
  console.log(`\npages built: ${pages}; poisons ${killed}/${poisons}`);
  console.log(`${fails.length ? 'FAIL' : 'PASS'} — ${pass} assertions passed, ${fails.length} failed (${((Date.now() - t0) / 1000).toFixed(0)} s)`);
  for (const x of fails.slice(0, Number(process.env.GATE_SHOW || 40))) console.log('  ✗ ' + x);
  process.exit(fails.length ? 1 : 0);
})();
