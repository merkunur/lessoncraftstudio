#!/usr/bin/env node
/**
 * verify-de-lit-a2.js — the gate of Batch DE-LIT-A2 (German Vorschule Deutsch, K-921 … K-951, types/_shared/vk-de-lit2.js,
 * types/_shared/vk-de-lit2-art.js, data/literacy/vk-de-lit2.js; Daily Teaching System G5b, 2026-12-16).
 *
 *   node qa/verify-de-lit-a2.js [--seeds=400] [--sweep=N] [--no-render] [--no-poison] [--only=K-921,...]
 *
 *   1  registry   every type loads, prints German only (refuses en), has its German title (≤ 70 characters, no other German
 *                 type carries it) and a German instruction for each level
 *   2  bank       every picture of the bank is a library picture; the facts the pages rest on hold: a right answer is never
 *                 among its own wrong ones (greeting, prediction, solution, fact, riddle), the animal of a movement word does
 *                 not also count as one that moves so, the feeling of a "weil" is not among the ones that do not fit, every
 *                 thing of the comparison sits in one tale, every how-to step has its own picture
 *   3  pages      SEEDS seeds a level of every type: each row has exactly the right answers it needs and they are right
 *                 against the bank (the column of a table, the riddle and its near things, the movement and its animal,
 *                 the clue and its prediction, the problem and its solution, the fact, the new word of its own kind, the
 *                 order of a how-to, of a story, of the steps, the rule a scene keeps); no picture twice on a child's page;
 *                 never black-and-white beside colour; the three levels differ in their build
 *   4  tells      over the seeds of a level: each place holds the right answer in its share (k places: 0.6/k … 1.4/k), no
 *                 place three times running on a page; a sequence to number is never printed in its own order
 *   5  render     every type × level × 2 copies rendered (lints + the type's verify: stack 620–740, collisions, pictures ≥ 50
 *                 px, dots under their columns, the adults' page), then the layout sweep: every distinct page of seeds
 *                 1..SWEEP swapped into the page and judged by the type's verify
 *   6  poisons    every check spoiled once, each must fail with its own message, each beside a clean control
 *
 * Added with the German review (vorschule-de/lit2/REVIEW-LITA2.tsv, 2026-12-16): no page (child's page or adults' pages)
 * prints a bank id (a noun in lower case, ä/ö/ü written ae/oe/ue: «kriechen: schnecke»); every animal has its German noun;
 * the Erzieherin never stands beside the doctor, the fire brigade or the police; no talk scene twice on a page; the answers
 * of an explaining picture never count up or down; four rows of two kinds never run two-then-two; copies 1 and 2 never
 * share their answer pattern and the seeds give at least three; the fable sign is no fable's animal; every drawing a bank
 * entry names exists; the Mal-Diktat's adults' page names only the Lagewörter its tasks use and every level-2 task has two
 * things. Each with its poison.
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
const B = require(path.join(WG, 'data', 'literacy', 'vk-de-lit2.js'));

const args = process.argv.slice(2);
const opt = (k, d) => { const a = args.find((x) => x.startsWith('--' + k + '=')); return a ? a.slice(k.length + 3) : d; };
const SEEDS = Number(opt('seeds', 400));
const SWEEP = Number(opt('sweep', SEEDS));
const NO_RENDER = args.includes('--no-render');
const NO_POISON = args.includes('--no-poison');
const ONLY = (opt('only', '') || '').split(',').filter(Boolean);
const ALL = Array.from({ length: 31 }, (_, i) => 'K-' + (921 + i));
const IDS = ALL.filter((id) => !ONLY.length || ONLY.includes(id));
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
const words = (pairs) => pairs.map((x) => x[0]);

function bankFaults(b) {
  const f = [];
  const pics = new Set();
  const walk = (o) => { if (isPic(o)) pics.add(o); else if (Array.isArray(o)) o.forEach(walk); else if (o && typeof o === 'object') Object.values(o).forEach(walk); };
  walk(b);
  for (const p of pics) if (!inLibrary(p)) f.push('no library picture ' + p);
  for (const g of b.GREET) if (g.wrong.includes(g.right)) f.push(`greeting ${g.id}: the right sentence is among the wrong ones`);
  for (const v of b.VERBS) if (v.also.includes(v.who)) f.push(`movement ${v.v}: ${v.who} is its own "also"`);
  for (const p of b.PREDICT) if (words(p.wrong).includes(p.right[0])) f.push(`prediction ${p.id}: ${p.right[0]} is among the wrong ones`);
  for (const p of b.PROBLEM) if (words(p.other).includes(p.solve[0])) f.push(`problem ${p.id}: ${p.solve[0]} is among the others`);
  for (const x of b.FACTS) for (const q of x.qs) if (words(q.wrong).includes(q.right[0])) f.push(`fact ${x.id}: ${q.right[0]} is among the wrong ones`);
  for (const r of b.RIDDLE) if (words(r.near).includes(r.w)) f.push(`riddle ${r.w} is near itself`);
  for (const w of b.WEIL) { if (w.non.includes(w.f)) f.push(`weil ${w.id}: its feeling ${w.f} is among the ones that do not fit`); if (!b.FEEL[w.f]) f.push(`weil ${w.id}: no feeling ${w.f}`); }
  for (const c of b.COMPARE) if (!['R', 'G', 'B'].includes(c.in)) f.push(`compare ${c.w}: in ${c.in} is no tale`);
  for (const h of b.HOWTO) { const ps = h.steps.map((s) => s[1]); if (new Set(ps).size !== ps.length) f.push(`how-to ${h.id}: a picture for two steps`); }
  for (const s of b.MEDIA_SAYS) if (!b.MEDIA.some((m) => m.id === s.m)) f.push(`media sentence for no medium ${s.m}`);
  for (const v of b.VOICE) if (![1, 2, 3].includes(v.v)) f.push(`voice ${v.sit}: no voice ${v.v}`);
  // the German review (2026-12-16): every animal has its German noun; the Erzieherin never stands beside the doctor, the fire
  // brigade or the police; every scene where a rule is broken names its second rule; the fable sign is no fable's animal;
  // every drawing a bank entry names exists; every Lagewort of a colouring task is one the adults' page can name
  for (const k of Object.keys(b.MOVERS)) if (!b.MOVER_W || !/^[A-ZÄÖÜ]/.test(b.MOVER_W[k] || '')) f.push(`movement animal ${k}: no German noun`);
  for (const h of b.HELP) if (['arzt', 'feuerwehr', 'polizei'].includes(h.h) && !h.not.includes('erzieherin')) f.push(`help ${h.sit}: the Erzieherin could stand beside ${h.h}`);
  for (const x of b.SCENES) if (!x.keep && !b.RULES.some((r) => r.id === x.also)) f.push(`scene ${x.id}: breaks a rule but names no second rule (also)`);
  for (const g of b.GENRES) if (g.symW) for (const [t] of b.GENRE_PIECES[g.id]) if (new RegExp(g.symW).test(t)) f.push(`the ${g.w} sign (${g.symW}) is the animal of a ${g.w}: ${t.slice(0, 30)}`);
  { const AR = require(path.join(WG, 'types', '_shared', 'vk-de-lit2-art.js')); const arts = new Set(); const w2 = (o) => { if (typeof o === 'string' && /^art:/.test(o)) arts.add(o.slice(4)); else if (Array.isArray(o)) o.forEach(w2); else if (o && typeof o === 'object') Object.values(o).forEach(w2); }; w2(b); for (const a of arts) { try { AR.drawn(a, 60); } catch (e) { f.push('no drawing ' + a); } } }
  for (const x of b.SCENE_TASKS) if (x.lw && (!b.LAGEWORT_ORDER.includes(x.lw) || !new RegExp('(^| )' + x.lw + ' ', 'i').test(x.t))) f.push(`colour task «${x.t}»: its Lagewort ${x.lw} is not in it`);
  return f;
}

/* ---------------------------------------------------------------- a bank key never printed (K-935 printed «kriechen: schnecke») */
/** the ids of the bank that are German words written as ids (a noun in lower case, ä/ö/ü written ae/oe/ue); a lower-case
 * word that the bank itself uses in a sentence is a real word and never counts */
function bankKeys(b) {
  const keys = new Set(), sentences = [];
  const walk = (o, field) => { if (typeof o === 'string') { if (/\s/.test(o) || /[A-ZÄÖÜ]/.test(o)) sentences.push(o); else if (/^[a-z_]{3,}$/.test(o) && !/\//.test(o) && field !== 'pic') keys.add(o); } else if (Array.isArray(o)) o.forEach((x) => walk(x, field)); else if (o && typeof o === 'object') for (const [k, v] of Object.entries(o)) { if (/^[a-z_]{3,}$/.test(k)) keys.add(k); walk(v, k); } };
  walk(b);
  const display = new Set(sentences.join(' ').match(/[A-ZÄÖÜ][A-Za-zÄÖÜäöüß]+/g));
  const real = new Set(sentences.join(' ').match(/[a-zäöüß]+/g));
  ['wer', 'wo', 'wann', 'was', 'wie', 'womit'].forEach((w) => real.add(w));   // the question words, printed in lower case mid-sentence
  const cap = (k) => k.charAt(0).toUpperCase() + k.slice(1);
  const uml = (k) => k.replace(/ae/g, 'ä').replace(/oe/g, 'ö').replace(/ue/g, 'ü');
  return new Set([...keys].filter((k) => !real.has(k) && (/ae|oe|ue/.test(k) || display.has(cap(k)) || display.has(cap(uml(k))))));
}
const KEYS = bankKeys(B);
/** every word a page prints (the child's page and the adults' pages), tested against the bank's ids */
function keyFaults(html, keys = KEYS) {
  const $ = cheerio.load(String(html).replace(/>/g, '> '), null, false);
  $('style, script').remove();
  const words = $.root().text().match(/[A-Za-zÄÖÜäöüß_]+/g) || [];
  const hit = [...new Set(words.filter((w) => keys.has(w)))];
  return hit.length ? ['prints the bank key «' + hit.slice(0, 4).join('», «') + '»'] : [];
}

/* ---------------------------------------------------------------- one page */
const SORTW = (c, w) => (B.SORT[c] || []).some((x) => x[0] === w);
/** the columns a table row must have coloured, from the bank */
function expected(mode, w, cols) {
  if (mode === 'stimme') { const v = B.VOICE.find((x) => x.pic === w); return v ? [String(v.v)] : null; }
  if (mode === 'gefuehl') { const x = B.WEIL.find((y) => y.id === w); return x ? [x.f] : null; }
  if (mode === 'lautleise') return cols.filter((c) => SORTW(c, w));
  if (mode === 'vergleich') { const x = B.COMPARE.find((y) => y.w === w); return x ? (x.in === 'B' ? ['B'] : [x.in]) : null; }
  if (mode === 'medien' && cols.includes('bilder')) { const h = B.MEDIA_HAS[w]; return h ? Object.keys(h).filter((k) => h[k]).map((k) => ({ bilder: 'bilder', ton: 'ton', bewegt: 'bewegt' }[k])) : null; }
  return [w];   // koerper, hilfe, textsorten, maerchen, puppenspiel, medien: the row names its own column
}
function pageFaults(id, lv, html) {
  const f = []; const $ = cheerio.load(html);
  const mode = MODE[id];
  const W = (e) => $(e).attr('data-vk-w');
  const opts = (r) => $(r).find('[data-vk-opt]').toArray();
  const rights = (r) => opts(r).filter((e) => $(e).attr('data-vk-right') === '1');
  // every row: as many right answers as it needs
  $('[data-vk-row][data-vk-need]').each((i, r) => { const n = rights(r).length, need = Number($(r).attr('data-vk-need')); if (n !== need) f.push(`row ${i + 1}: ${n} right answers for ${need}`); });
  // no picture twice; never black-and-white beside colour
  const pics = $('[data-vk-opt] img, [data-vk-look] img').toArray().filter((e) => !$(e).closest('[data-vk2-panel]').length).map((e) => $(e).attr('data-vk-pic'));
  const dup = pics.find((p, i) => pics.indexOf(p) !== i); if (dup) f.push('a picture twice: ' + dup);
  const head = new Set($('[data-vk2-col] img').toArray().map((e) => $(e).attr('data-vk-pic'))); const both = pics.find((p) => head.has(p)); if (both) f.push('a picture twice (in a column head too): ' + both);
  const all = $('img[data-vk-pic]').toArray().filter((e) => !$(e).closest('[data-vk2-panel]').length).map((e) => $(e).attr('data-vk-pic'));
  const bw = all.filter((p) => / bw\//.test(p)).length; if (bw && bw !== all.length) f.push(`black-and-white beside colour (${bw} of ${all.length})`);
  for (const p of all) if (!inLibrary(p)) f.push('no library picture ' + p);
  // tables: the right column is the one the bank names
  $('[data-vk2-table]').each((ti, t) => {
    const cols = $(t).find('[data-vk2-col]').toArray().map((e) => $(e).attr('data-vk2-col'));
    $(t).find('[data-vk-row]').each((i, r) => {
      const w = W(r); const got = rights(r).map((e) => cols[opts(r).indexOf(e)]).sort();
      const exp = expected(mode, w, cols);
      if (!exp) { f.push(`table row ${w}: not in the bank`); return; }
      if (JSON.stringify(got) !== JSON.stringify(exp.slice().sort())) f.push(`table row ${w}: coloured ${got.join('+') || 'nothing'}, the bank says ${exp.join('+') || 'nothing'}`);
      if (mode === 'gefuehl') { const x = B.WEIL.find((y) => y.id === w); for (const c of cols) if (c !== x.f && !x.non.includes(c)) f.push(`table row ${w}: the feeling ${c} could fit too`); }
      if (mode === 'hilfe' && !B.HELP.some((h) => h.h === w && !(h.not || []).some((n) => cols.includes(n)))) f.push(`table row ${w}: a helper on the page could help too`);
      if (mode === 'lautleise' && exp.length !== 1) f.push(`table row ${w}: in ${exp.length} of the columns`);
    });
  });
  // rows of pictures: the right one and the others, against the bank
  const rowRight = (r) => W(rights(r)[0]);
  const rowOthers = (r) => opts(r).filter((e) => $(e).attr('data-vk-right') !== '1').map(W);
  $('[data-vk-row]').each((i, r) => {
    if ($(r).closest('[data-vk2-table]').length) return;
    const R = rowRight(r), O = rowOthers(r);
    if (mode === 'raetsel') { const x = B.RIDDLE.find((y) => y.w === R); if (!x) f.push(`riddle row ${i + 1}: ${R} is no riddle`); else for (const o of O) if (!words(x.near).includes(o)) f.push(`riddle ${R}: ${o} is not one of its near things`); }
    if (mode === 'neuwort') { const g = [R].concat(O).map((w) => (B.NEWWORD.find((y) => y.w === w) || {}).g); if (g.includes(undefined)) f.push(`new-word row ${i + 1}: a word not in the bank`); if (new Set(g).size !== g.length) f.push(`new-word row ${i + 1}: two words of one kind (${g.join(',')})`); }
    if (mode === 'bewegung') { const vs = B.VERBS.filter((v) => v.lv === lv && v.who === R); if (!vs.length) f.push(`movement row ${i + 1}: ${R} is no animal of a level-${lv} word`); else if (!vs.some((v) => O.every((o) => o !== v.who && !v.also.includes(o)))) f.push(`movement ${vs[0].v}: ${O.filter((o) => vs[0].also.includes(o)).join(',')} moves so too`); }
    if (mode === 'vermuten') { if (!B.PREDICT.some((p) => p.right[0] === R && O.every((o) => words(p.wrong).includes(o)))) f.push(`prediction row ${i + 1}: ${R} with ${O.join(',')} is no prediction of the bank`); }
    if (mode === 'problem') { if (!B.PROBLEM.some((p) => p.solve[0] === R && O.every((o) => words(p.other).includes(o)))) f.push(`problem row ${i + 1}: ${R} with ${O.join(',')} is no solution of the bank`); }
    if (mode === 'sachtext') { if (!B.FACTS.some((x) => x.qs.some((q) => q.right[0] === R && O.every((o) => words(q.wrong).includes(o))))) f.push(`fact row ${i + 1}: ${R} with ${O.join(',')} is no answer of the bank`); }
    if (mode === 'regeln') { const kind = $(r).find('[data-vk2-scenelead]').attr('data-vk2-scenelead'); const s = B.SCENES.find((x) => x.id === kind); if (!s) f.push(`rule row ${i + 1}: no scene`); else if ((R === 'hoch') !== s.keep) f.push(`rule row ${i + 1}: the scene ${kind} ${s.keep ? 'keeps' : 'breaks'} the rules, the thumb says ${R}`); }
    // orders: 1..n once each, and in the order of the bank
    const ord = opts(r).filter((e) => $(e).attr('data-vk-order')).map((e) => ({ n: Number($(e).attr('data-vk-order')), w: W(e) })).sort((a, b) => a.n - b.n);
    if (ord.length) {
      if (ord.some((o, j) => o.n !== j + 1)) f.push(`row ${i + 1}: the numbers ${ord.map((o) => o.n).join(',')} are not 1..${ord.length}`);
      if (mode === 'nacherzaehlen') { const ix = ord.map((o) => B.ROT.findIndex((x) => x.id === o.w)); if (ix.some((x, j) => j && x <= ix[j - 1])) f.push(`the story order ${ord.map((o) => o.w).join(',')} is not the tale's`); }
      if (mode === 'anleitung') { const ps = ord.map((o) => o.w); if (!B.HOWTO.some((h) => h.steps.length === ps.length && h.steps.every((s, j) => s[1] === ps[j]))) f.push(`how-to row ${i + 1}: ${ps.join(' > ')} is no how-to of the bank`); }
      if (opts(r).every((e, j) => Number($(e).attr('data-vk-order')) === j + 1)) f.push(`row ${i + 1}: printed in its own order`);
    }
    if (mode === 'hilfe' && B.HELPER[R]) { const h = B.HELP.filter((x) => x.h === R); if (!h.length) f.push(`help row ${i + 1}: ${R} helps in no row of the bank`); else if (!h.some((x) => O.every((o) => !x.not.includes(o)))) f.push(`help row ${i + 1}: ${O.join(',')} beside ${R} could help too`); }
  });
  // the German review: no talk scene twice on a page; the answers of an explaining picture never count up or down; four
  // rows of two kinds never two-then-two
  if (mode === 'regeln') { const sc = $('[data-vk2-scenelead]').toArray().map((e) => $(e).attr('data-vk2-scenelead')); const d = sc.find((x, i) => sc.indexOf(x) !== i); if (d) f.push(`the scene ${d} twice on a page`); }
  if (mode === 'erklaerbild') { const a = $('[data-vk-row]').toArray().map((r) => Number($(r).find('[data-vk-right]').attr('data-vk-w'))).filter((x) => x > 0); if (a.some((x, i) => i >= 2 && x - a[i - 1] === a[i - 1] - a[i - 2] && Math.abs(x - a[i - 1]) === 1)) f.push(`a counting run in the answers ${a.join(',')}`); }
  if (mode === 'medien' && lv === 1) { const a = $('[data-vk2-table] [data-vk-row]').toArray().map((r) => $(r).find('[data-vk-opt]').toArray().findIndex((e) => $(e).attr('data-vk-right') === '1')); if (a.length === 4 && a[0] === a[1] && a[2] === a[3] && a[1] !== a[2]) f.push(`the answers run two then two (${a.join(',')})`); }
  return f;
}
/** the adults' page against the child's page: K-933 names only the Lagewörter its tasks use, and every task of level 2 has two things */
function extraFaults(id, lv, extra) {
  const f = []; if (MODE[id] !== 'maldiktat' || lv === 1) return f;
  const $ = cheerio.load(extra, null, false); const texts = $('[data-vk-adult]').toArray().map((e) => $(e).text());
  const dict = texts.find((t) => /^1\. Male/.test(t)) || ''; const tasks = dict.split('\n').map((x) => x.replace(/^\d+\. /, ''));
  if (lv === 2) tasks.forEach((t, i) => { if (!/ und /.test(t)) f.push(`dictation task ${i + 1} has one thing only: ${t}`); });
  if (lv === 3) { const m = /Lagewörter: ([^.]*)\./.exec(texts.join(' ')); const named = m ? m[1].split(', ') : []; for (const w of named) if (!tasks.some((t) => new RegExp('(^| )' + w + ' ', 'i').test(t))) f.push(`the adults' page names «${w}», no task uses it`); for (const x of B.SCENE_TASKS) if (x.lw && tasks.includes(x.t) && !named.includes(x.lw)) f.push(`a task uses «${x.lw}», the adults' page does not name it`); }
  return f;
}

/* ---------------------------------------------------------------- levels and tells */
const shape = (html) => { const $ = cheerio.load(html); const c = {}; $('*').each((i, e) => { for (const k of Object.keys(e.attribs || {})) if (k.startsWith('data-vk') && !['data-vk-pic', 'data-vk-w', 'data-vk-level', 'data-vk-right', 'data-vk-order', 'data-vk2-scenelead'].includes(k)) c[k] = (c[k] || 0) + 1; }); let need = 0; $('[data-vk-need]').each((i, e) => { need += Number($(e).attr('data-vk-need')); }); return Object.keys(c).sort().map((k) => k + ':' + c[k]).join(',') + '|need:' + need; };
/** where two levels share a build, the measure of their content that makes the higher one harder */
function measure(mode, b) {
  const $ = cheerio.load(b.html); const mean = (a) => (a.length ? a.reduce((x, y) => x + y, 0) / a.length : 0);
  if (mode === 'maldiktat') return mean([].concat(b.meta.key || []).map((s) => s.split(/\s+/).length));   // one thing to colour, then two in one sentence
  if (mode === 'bewegung') return mean($('[data-vk-right]').toArray().map((e) => (B.VERBS.find((v) => v.who === $(e).attr('data-vk-w')) || { lv: 0 }).lv));   // the words of the higher level
  return null;
}
/** the pages whose two printed copies must differ in their answer pattern (the review found them equal: K-946 L2 4,3,2,1
 * twice, K-948 L1 two-then-two twice); elsewhere two copies may share a pattern by chance, the seeds must still vary */
const PAIRS = ['K-946 L2', 'K-946 L3', 'K-948 L1'];
/** the answer pattern of a page (the right place of every row, in order) */
const patternOf = (html) => { const $ = cheerio.load(html); return $('[data-vk-row][data-vk-need="1"]').toArray().map((r) => $(r).find('[data-vk-opt]').toArray().findIndex((e) => $(e).attr('data-vk-right') === '1')).join(''); };
/** copies 1 and 2 never share their answer pattern, and the seeds give at least three patterns */
function patternFaults(list, pair = true) { const f = []; if (pair && list.length >= 2 && list[0] === list[1]) f.push(`copies 1 and 2 have the same answer pattern ${list[0]}`); if (new Set(list).size < Math.min(3, list.length)) f.push(`only ${new Set(list).size} answer patterns over ${list.length} seeds`); return f; }
function tellFaults(acc) {
  const f = [];
  for (const [key, v] of Object.entries(acc)) {
    if (key.startsWith('pos:')) { const kk = Number(key.split(':')[2]); const n = v.length; const cnt = Array(kk).fill(0); v.forEach((x) => cnt[x]++); cnt.forEach((c, p) => { const s = c / n; if (s < 0.6 / kk || s > 1.4 / kk) f.push(`${key} place ${p} holds ${(100 * s).toFixed(1)} % of ${n}`); }); }
    else if (key === 'runs') { const r = v.filter(Boolean).length; if (r) f.push(`runs: a place three times running on ${r} pages`); }
    else if (key === 'inOrder') { const r = v.filter(Boolean).length; if (r) f.push(`inOrder: printed in its own order on ${r} pages`); }
  }
  return f;
}
function addTells(acc, lv, html) {
  const $ = cheerio.load(html);
  const seqs = new Map();
  $('[data-vk-row][data-vk-need]').each((i, r) => {
    const tb = $(r).closest('[data-vk2-table]'); const gk = tb.length ? $('[data-vk2-table]').index(tb) : -1; if (!seqs.has(gk)) seqs.set(gk, []); const seq = seqs.get(gk);
    const os = $(r).find('[data-vk-opt]').toArray(); const k = os.length; if (k < 2) return;
    const need = Number($(r).attr('data-vk-need'));
    let p;
    if (need === 1) p = os.findIndex((e) => $(e).attr('data-vk-right') === '1');
    else if (need === k - 1) p = os.findIndex((e) => $(e).attr('data-vk-right') !== '1');
    else { if (os.some((e) => $(e).attr('data-vk-order'))) (acc.inOrder = acc.inOrder || []).push(os.every((e, j) => Number($(e).attr('data-vk-order')) === j + 1)); return; }
    (acc[`pos:${lv}:${k}`] = acc[`pos:${lv}:${k}`] || []).push(p); seq.push(p);
  });
  let run = false, any = false; for (const seq of seqs.values()) { if (seq.length) any = true; for (let i = 2; i < seq.length; i++) if (seq[i] === seq[i - 1] && seq[i] === seq[i - 2]) run = true; }
  if (any) (acc.runs = acc.runs || []).push(run);
}

(async () => {
  // 1 registry
  const de = JSON.parse(fs.readFileSync(path.join(WG, 'i18n', 'strings.de.json'), 'utf8'));
  const LI = JSON.parse(fs.readFileSync(path.join(WG, 'i18n', 'level-instructions.json'), 'utf8'));
  const otherTitles = new Map(Object.entries(de).filter(([k]) => !ALL.includes(k)).map(([k, v]) => [String(v.title || '').toLowerCase(), k]));
  const ownTitles = new Map();
  const types = {};
  for (const id of IDS) {
    let t; try { t = loadType(id); } catch (e) { ok(false, `${id} does not load: ${e.message}`); continue; }
    types[id] = t; MODE[id] = t.vkMode;
    ok(JSON.stringify(t.onlyLocales) === '["de"]', `${id}: onlyLocales ${JSON.stringify(t.onlyLocales)}`);
    let refused = false; try { t.build({ theme: null, difficulty: 1, locale: 'en', unit: null }, { rng: makeRng('x') }); } catch (e) { refused = /German only/.test(e.message); }
    ok(refused, `${id}: builds an English page`);
    const s = de[id]; ok(s && s.title && s.title.length <= 70, `${id}: German title missing or over 70 characters`);
    if (s) { ok(!otherTitles.has(s.title.toLowerCase()), `${id}: the title «${s.title}» is the title of ${otherTitles.get(s.title.toLowerCase())}`); ok(!ownTitles.has(s.title.toLowerCase()), `${id}: the title «${s.title}» is the title of ${ownTitles.get(s.title.toLowerCase())}`); ownTitles.set(s.title.toLowerCase(), id); }
    for (const lv of ['1', '2', '3']) ok(LI[id] && LI[id][lv] && LI[id][lv].de, `${id}: no German instruction for level ${lv}`);
  }
  // 2 bank
  const bf = bankFaults(B); ok(!bf.length, 'bank: ' + bf.slice(0, 5).join(' | '));
  // 3 + 4 pages and tells
  const pools = {}; let pages = 0;
  for (const id of IDS) {
    const t = types[id]; if (!t) continue;
    const sigs = {}, meas = {};
    for (const lv of [1, 2, 3]) {
      const acc = {}; const faults = []; const pats = []; sigs[lv] = new Set(); meas[lv] = [];
      for (let s = 1; s <= SEEDS; s++) {
        let b; try { b = buildPage(t, lv, s); } catch (e) { faults.push(`seed ${s}: ${e.message}`); continue; }
        pages++; if (s === 1) pools[id + lv] = b;
        for (const x of pageFaults(id, lv, b.html).concat(extraFaults(id, lv, b.extra), keyFaults(b.html + b.extra))) faults.push(`seed ${s}: ${x}`);
        if (!/data-vk-adultpage/.test(b.extra)) faults.push(`seed ${s}: no page for the adults`);
        pats.push(patternOf(b.html)); sigs[lv].add(shape(b.html)); { const m = measure(MODE[id], b); if (m !== null) meas[lv].push(m); } addTells(acc, lv, b.html);
      }
      ok(!faults.length, `${id} L${lv} pages (${faults.length} faults): ${faults.slice(0, 3).join(' | ')}`);
      const tf = tellFaults(acc).concat(pats[0] ? patternFaults(pats, PAIRS.includes(id + ' L' + lv)) : []); ok(!tf.length, `${id} L${lv} tells: ${tf.slice(0, 3).join(' | ')}`);
    }
    const inter = (a, b) => [...sigs[a]].some((x) => sigs[b].has(x));
    const mm = (lv) => meas[lv].reduce((x, y) => x + y, 0) / (meas[lv].length || 1);
    const differ = (a, b) => !inter(a, b) || (meas[a].length && meas[b].length && Math.abs(mm(a) - mm(b)) >= 0.15 * Math.max(1, mm(a), mm(b)));
    ok(differ(1, 2) && differ(2, 3) && differ(1, 3), `${id}: two levels build the same page (measure ${[1, 2, 3].map((l) => mm(l).toFixed(2)).join(' / ')})`);
  }
  // 6 poisons (build side)
  let poisons = 0, killed = 0;
  const judge = (name, faults, re) => { poisons++; const hit = faults.some((x) => re.test(x)); if (hit) killed++; ok(hit, `POISON ${name} survived (${faults.slice(0, 2).join(' | ') || 'no fault'})`); };
  const clean = (name, faults) => { poisons++; if (!faults.length) killed++; ok(!faults.length, `CONTROL ${name} is not clean: ${faults.slice(0, 3).join(' | ')}`); };
  const $do = (html, fn) => { const $ = cheerio.load(html, null, false); fn($); return $.html(); };
  if (!NO_POISON) {
    const clone = (x) => JSON.parse(JSON.stringify(x));
    const PB = (name, spoil, re) => { const b = clone(B); spoil(b); judge(name, bankFaults(b), re); };
    clean('PB0 the bank as it is', bankFaults(B));
    PB('PB1 a picture not in the library', (b) => { b.RIDDLE[0].pic = 'vehicles/teleporter'; }, /no library picture vehicles\/teleporter/);
    PB('PB2 a greeting right among its wrong ones', (b) => { b.GREET[0].wrong.push(b.GREET[0].right); }, /right sentence is among the wrong/);
    PB('PB3 an animal that is its own "also"', (b) => { b.VERBS[0].also.push(b.VERBS[0].who); }, /is its own "also"/);
    PB('PB4 a prediction right among the wrong', (b) => { b.PREDICT[0].wrong.push(b.PREDICT[0].right); }, /prediction .* among the wrong/);
    PB('PB5 a solution among the others', (b) => { b.PROBLEM[0].other.push(b.PROBLEM[0].solve); }, /problem .* among the others/);
    PB('PB6 a feeling that fits and does not', (b) => { b.WEIL[0].non.push(b.WEIL[0].f); }, /among the ones that do not fit/);
    PB('PB7 a thing of no tale', (b) => { b.COMPARE[0].in = 'X'; }, /is no tale/);
    PB('PB8 one picture for two how-to steps', (b) => { b.HOWTO[0].steps[1][1] = b.HOWTO[0].steps[0][1]; }, /a picture for two steps/);
    const PA = (name, id, lv, fn, re) => { if (!pools[id + lv]) return; const h = $do(pools[id + lv].html, fn); judge(name, h === pools[id + lv].html ? ['the spoil changed nothing'] : pageFaults(id, lv, h), re); };
    for (const id of IDS) for (const lv of [1, 2, 3]) if (pools[id + lv]) clean(`PC ${id} L${lv} seed 1`, pageFaults(id, lv, pools[id + lv].html));
    const swapRight = ($, row) => { const R = row.find('[data-vk-right]').first(); const o = row.find('[data-vk-opt]:not([data-vk-right])').first(); R.removeAttr('data-vk-right'); o.attr('data-vk-right', '1'); };
    PA('PA1 a row without its right answer', 'K-928', 1, ($) => { $('[data-vk-right]').first().removeAttr('data-vk-right'); }, /0 right answers/);
    PA('PA2 a row with two right answers', 'K-926', 2, ($) => { $('[data-vk-row]').first().find('[data-vk-opt]:not([data-vk-right])').first().attr('data-vk-right', '1'); }, /2 right answers/);
    PA('PA3 the same picture twice', 'K-935', 2, ($) => { const a = $('[data-vk-opt] img'); $(a[1]).attr('data-vk-pic', $(a[0]).attr('data-vk-pic')); }, /a picture twice/);
    PA('PA4 black-and-white beside colour', 'K-933', 1, ($) => { $('img[data-vk-pic]').first().attr('data-vk-pic', 'pets/dog'); }, /black-and-white beside colour/);
    PA('PA5 the wrong feeling coloured', 'K-931', 2, ($) => swapRight($, $('[data-vk2-table] [data-vk-row]').first()), /the bank says/);
    PA('PA6 a riddle with a stranger', 'K-928', 2, ($) => { $('[data-vk-row]').first().find('[data-vk-opt]:not([data-vk-right])').first().attr('data-vk-w', 'Schneemann'); }, /is not one of its near things/);
    PA('PA7 an animal that moves so too', 'K-935', 1, ($) => { $('[data-vk-row]').toArray().forEach((r) => { const R = $(r).find('[data-vk-right]').attr('data-vk-w'); const v = B.VERBS.find((x) => x.lv === 1 && x.who === R); $(r).find('[data-vk-opt]:not([data-vk-right])').first().attr('data-vk-w', v.also[0]); }); }, /moves so too/);
    PA('PA8 a prediction stamped on a wrong thing', 'K-940', 2, ($) => swapRight($, $('[data-vk-row]').first()), /is no prediction of the bank/);
    PA('PA9 a solution stamped on a wrong thing', 'K-942', 2, ($) => swapRight($, $('[data-vk-row]').first()), /is no solution of the bank/);
    PA('PA10 a fact answer stamped wrong', 'K-945', 2, ($) => swapRight($, $('[data-vk-row]').first()), /is no answer of the bank/);
    PA('PA11 the story told out of order', 'K-941', 3, ($) => { const os = $('[data-vk-order]'); const a = $(os[0]).attr('data-vk-order'), b = $(os[1]).attr('data-vk-order'); $(os[0]).attr('data-vk-order', b); $(os[1]).attr('data-vk-order', a); }, /is not the tale's/);
    PA('PA12 a how-to out of order', 'K-947', 2, ($) => { const os = $('[data-vk-row]').first().find('[data-vk-order]'); const a = $(os[0]).attr('data-vk-order'), b = $(os[1]).attr('data-vk-order'); $(os[0]).attr('data-vk-order', b); $(os[1]).attr('data-vk-order', a); }, /is no how-to of the bank/);
    PA('PA13 a step number twice', 'K-934', 2, ($) => { const os = $('[data-vk-row]').first().find('[data-vk-order]'); $(os[1]).attr('data-vk-order', $(os[0]).attr('data-vk-order')); }, /are not 1\.\./);
    PA('PA14 a rule-breaking scene with thumb up', 'K-923', 2, ($) => { $('[data-vk-row]').toArray().forEach((r) => swapRight($, $(r))); }, /breaks the rules, the thumb says hoch|keeps the rules, the thumb says runter/);
    PA('PA15 a loud thing put under soft', 'K-936', 3, ($) => { $('[data-vk2-table] [data-vk-row]').first().attr('data-vk-w', 'Kissen'); }, /the bank says|in 0 of the columns/);
    PA('PA16 a new word beside one of its kind', 'K-926', 2, ($) => { const r = $('[data-vk-row]').first(); const g = B.NEWWORD.find((x) => x.w === r.find('[data-vk-right]').attr('data-vk-w')).g; const twin = B.NEWWORD.find((x) => x.g === g && x.w !== r.find('[data-vk-right]').attr('data-vk-w')); r.find('[data-vk-opt]:not([data-vk-right])').first().attr('data-vk-w', twin.w); }, /two words of one kind/);
    PA('PA17 a helper on the page who could help too', 'K-932', 2, ($) => { const h = B.HELP.find((x) => x.not && x.not.length); const r = $('[data-vk2-table] [data-vk-row]').first(); r.attr('data-vk-w', h.h); $('[data-vk2-col]').toArray().forEach((c, j) => { if (j === 0) $(c).attr('data-vk2-col', h.not[0]); }); r.find('[data-vk-opt]').removeAttr('data-vk-right'); r.find('[data-vk-opt]').eq(1).attr('data-vk-right', '1'); $('[data-vk2-col]').eq(1).attr('data-vk2-col', h.h); }, /could help too/);
    // the German review (2026-12-16)
    PB('PB9 an animal without its German noun', (b) => { delete b.MOVER_W.kaenguru; }, /kaenguru: no German noun/);
    PB('PB10 the Erzieherin beside the doctor', (b) => { const h = b.HELP.find((x) => x.h === 'arzt'); h.not = h.not.filter((x) => x !== 'erzieherin'); }, /the Erzieherin could stand beside arzt/);
    PB('PB11 the fable sign in a fable', (b) => { b.GENRE_PIECES.fabel[0][0] += ' Da kam die Eule.'; }, /sign \(Eule\) is the animal/);
    PB('PB12 a broken rule without its second rule', (b) => { delete b.SCENES.find((x) => x.id === 'toy').also; }, /toy: breaks a rule but names no second rule/);
    PB('PB13 a drawing that does not exist', (b) => { b.SHOW[1][1] = 'art:einhorn'; }, /no drawing einhorn/);
    PB('PB14 a Lagewort not in its task', (b) => { b.SCENE_TASKS.find((x) => x.lw === 'unter').lw = 'neben'; }, /its Lagewort neben is not in it/);
    const PX = (name, id, lv, fn, re) => { if (!pools[id + lv]) return; const all = pools[id + lv].html + pools[id + lv].extra; const h = fn(all); judge(name, h === all ? ['the spoil changed nothing'] : keyFaults(h), re); };
    for (const id of IDS) for (const lv of [1, 2, 3]) if (pools[id + lv]) clean(`PK0 ${id} L${lv} prints no bank key`, keyFaults(pools[id + lv].html + pools[id + lv].extra));
    PX('PK1 the movement key printed as before (kriechen: schnecke)', 'K-935', 1, (h) => h.replace(new RegExp('(\\d\\. [a-zäöü ]+: )(' + Object.values(B.MOVER_W).join('|') + ')(?=[\\s<])'), (m, a, w) => a + Object.keys(B.MOVER_W).find((k) => B.MOVER_W[k] === w)), /prints the bank key/);
    PX('PK2 an id with ae/oe on the child page', 'K-935', 2, (h) => h.replace('</div>', 'eichhoernchen</div>'), /prints the bank key «eichhoernchen»/);
    PX('PK3 a feeling id on the adults page', 'K-931', 2, (h) => h.replace('fröhlich', 'froehlich'), /prints the bank key «froehlich»/);
    PA('PA18 a talk scene twice', 'K-923', 2, ($) => { const sc = $('[data-vk2-scenelead]'); $(sc[1]).attr('data-vk2-scenelead', $(sc[0]).attr('data-vk2-scenelead')); }, /twice on a page/);
    PA('PA19 the answers counting down', 'K-946', 2, ($) => { $('[data-vk-row]').toArray().forEach((r, i) => $(r).find('[data-vk-right]').attr('data-vk-w', String(4 - i))); }, /a counting run/);
    PA('PA20 two then two', 'K-948', 1, ($) => { $('[data-vk2-table] [data-vk-row]').toArray().forEach((r, i) => { const os = $(r).find('[data-vk-opt]'); os.removeAttr('data-vk-right'); $(os[i < 2 ? 0 : 1]).attr('data-vk-right', '1'); }); }, /two then two/);
    PA('PA21 the Erzieherin beside the doctor', 'K-932', 1, ($) => { const r = $('[data-vk-row]').first(); r.find('[data-vk-right]').attr('data-vk-w', 'arzt'); r.find('[data-vk-opt]:not([data-vk-right])').attr('data-vk-w', 'erzieherin'); }, /beside arzt could help too/);
    const PE = (name, id, lv, fn, re) => { if (!pools[id + lv]) return; const e = fn(pools[id + lv].extra); judge(name, e === pools[id + lv].extra ? ['the spoil changed nothing'] : extraFaults(id, lv, e), re); };
    for (const lv of [2, 3]) if (pools['K-933' + lv]) clean(`PE0 K-933 L${lv} adults page`, extraFaults('K-933', lv, pools['K-933' + lv].extra));
    PE('PE1 a Lagewort without a task', 'K-933', 3, (e) => e.replace(/Lagewörter: ([^.]*)\./, 'Lagewörter: $1, hinter.'), /names «hinter», no task uses it/);
    PE('PE2 a dictation task with one thing', 'K-933', 2, (e) => e.replace(/(4\. Male [^\n<]*?) und [^\n<]*/, '$1.'), /has one thing only/);
    judge('PT4 copies 1 and 2 with one pattern', patternFaults(['0011', '0011', '0101', '1010']), /copies 1 and 2 have the same/);
    judge('PT5 one pattern on every seed', patternFaults(['0101', '1010', '0101', '1010', '0101']), /only 2 answer patterns/);
    clean('PT6 patterns that vary', patternFaults(['0101', '1010', '0110', '1001']));
    // tells
    judge('PT1 the right answer always first', tellFaults({ 'pos:1:3': Array(300).fill(0) }), /place 0 holds 100/);
    judge('PT2 a place three times running', tellFaults({ runs: [false, true] }), /three times running/);
    judge('PT3 a sequence printed in its order', tellFaults({ inOrder: [false, true] }), /printed in its own order/);
    clean('PT0 balanced places', tellFaults({ 'pos:1:3': Array(100).fill(0).concat(Array(100).fill(1), Array(100).fill(2)), runs: [false], inOrder: [false] }));
  }
  // 5 render
  let swept = 0;
  if (!NO_RENDER) {
    const puppeteer = require(require.resolve('puppeteer', { paths: [WG] }));
    const { renderInstance } = require(path.join(WG, 'render', 'render-instance.js'));
    const OUTD = path.join(require('os').tmpdir(), 'verify-de-lit-a2');
    fs.mkdirSync(OUTD, { recursive: true });
    const browser = await puppeteer.launch({ headless: 'new' });
    const page = await browser.newPage();
    try {
      for (const id of IDS) {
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
        if (types['K-935']) {
          const P = await RPset('K-935', 2);
          await page.evaluate((h) => { document.querySelector('main.ws-body').innerHTML = h; }, P.base); clean('PR0 the clean movement page', await P.t.verify(page));
          await RP(P, 'PR1 a picture shrunk to 30 px', () => { const im = document.querySelector('[data-vk-opt] img'); im.style.width = '30px'; im.style.height = '30px'; }, /a picture 30 px/);
          await RP(P, 'PR2 a card pushed off the page', () => { const c = document.querySelector('[data-vk-opt]'); c.style.position = 'relative'; c.style.left = '500px'; }, /off the page|collide|outside|overflow|leaves|runs/);
          await RP(P, 'PR3 an empty band', () => { const z = document.querySelector('[data-vk-zone="rows"]'); z.style.marginTop = '220px'; z.style.flex = '0 0 auto'; z.style.minHeight = '0'; }, /empty band|stack|below|footer/);
          await RP(P, 'PR4 a row with no right answer', () => { document.querySelector('[data-vk-right]').removeAttribute('data-vk-right'); }, /0 right answers/);
          await RP(P, 'PR5 the same picture twice', () => { const a = document.querySelectorAll('[data-vk-opt] img'); a[1].setAttribute('data-vk-pic', a[0].getAttribute('data-vk-pic')); }, /a picture twice/);
          await RP(P, 'PR6 the adults\' text below 11 pt', () => { document.querySelector('[data-lcs-extra-page] [data-vk-adult]').style.fontSize = '11px'; }, /11 pt/);
          await RP(P, 'PR7 no page for the adults', () => { document.querySelectorAll('[data-vk-adultpage]').forEach((e) => e.remove()); }, /no page for the adults/);
          await RP(P, 'PR8 an adult text on the child\'s page', () => { const d = document.createElement('div'); d.setAttribute('data-vk-adult', '1'); d.textContent = 'Lösung'; document.querySelector('[data-dk^="vk2-"]').appendChild(d); }, /adult text on the child/);
        }
        if (types['K-924']) {
          const P = await RPset('K-924', 2);
          await page.evaluate((h) => { document.querySelector('main.ws-body').innerHTML = h; }, P.base); clean('PR9 the clean table page', await P.t.verify(page));
          await RP(P, 'PR10 a dot not under its column', () => { const o = document.querySelector('[data-vk2-table] [data-vk-row] [data-vk-opt]'); o.style.flex = '0 0 60px'; }, /not under its column/);
          await RP(P, 'PR11 a word leaving its box', () => { const l = document.querySelector('[data-vk2-col] .vk-label'); l.textContent = 'Ohrenschmalzentfernungsgerät und noch viel mehr'; }, /a word leaves its box/);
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
