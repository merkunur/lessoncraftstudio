#!/usr/bin/env node
/**
 * verify-de-lit-a.js — the gate of Batch DE-LIT-A (German Vorschule Deutsch, K-903 … K-920, types/_shared/vk-de-lit.js,
 * data/literacy/vk-de-lit.js; Daily Teaching System G5b, 2026-12-16).
 *
 *   node qa/verify-de-lit-a.js [--seeds=400] [--sweep=N] [--no-render] [--no-poison] [--only=K-903,...]
 *
 *   1  registry   every type loads, prints German only (refuses en), has its German title (≤ 70 characters, no other German
 *                 type carries it) and a German instruction for each level
 *   2  bank       every picture of the bank is a library picture; the facts the pages rest on hold: a syllable count is the
 *                 count of its pieces, a rhyme family rhymes, a compound is its two parts, a sound list spells its word, a
 *                 noise group is never twice in a row, a "different" pair differs
 *   3  pages      SEEDS seeds a level of every type: each closed row has exactly the right answers it needs and they are right
 *                 (the noise heard, the longer word, the word of the robot, the rhyme, the syllables, the letter page of the
 *                 first sound, same/different, the compound or its parts, the sounds, the word among letters); no picture
 *                 twice on a child's page; the three levels differ in their build
 *   4  tells      over the seeds of a level: each place holds the right answer in its share (k places: 0.6/k … 1.4/k), no
 *                 place three times running on a page; same/different near half; the longer word names the smaller thing in
 *                 at least half of the rows (else size would answer); a Teekesselchen partner straight across ≤ 35 %
 *   5  render     every type × level × 2 copies rendered (lints + the type's verify: stack 620–740, collisions, boxes inside
 *                 their cards, pictures ≥ 50 px, the adults' page, writing inside its drawing), then the layout sweep: every
 *                 distinct page of seeds 1..SWEEP swapped into the page and judged by the type's verify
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
const B = require(path.join(WG, 'data', 'literacy', 'vk-de-lit.js'));

const args = process.argv.slice(2);
const opt = (k, d) => { const a = args.find((x) => x.startsWith('--' + k + '=')); return a ? a.slice(k.length + 3) : d; };
const SEEDS = Number(opt('seeds', 400));
const SWEEP = Number(opt('sweep', SEEDS));
const NO_RENDER = args.includes('--no-render');
const NO_POISON = args.includes('--no-poison');
const ONLY = (opt('only', '') || '').split(',').filter(Boolean);
const ALL = Array.from({ length: 18 }, (_, i) => 'K-' + (903 + i));
const IDS = ALL.filter((id) => !ONLY.length || ONLY.includes(id));
const MODE = {};
let pass = 0; const fails = [];
const ok = (c, msg) => { if (c) pass++; else fails.push(msg); };
const t0 = Date.now();

function buildPage(t, lv, seed) {
  const b = t.build({ theme: null, difficulty: lv, locale: 'de', unit: null }, { rng: makeRng(instanceSeed({ typeId: t.id, theme: null, difficulty: lv, seedEpoch: 1, variant: seed })), variant: seed, seedVariant: seed });
  return { html: b.bodyHtml, meta: b.meta, extra: (b.extraPages || []).map((x) => `<div data-gate-extra="1">${x.bodyHtml}</div>`).join('') };
}

/* ---------------------------------------------------------------- facts */
const rhymeKey = (w) => w.toLowerCase().replace(/^[^aeiouäöü]+/, '').replace(/ie/g, 'i').replace(/oo/g, 'o').replace(/aa/g, 'a').replace(/ee/g, 'e');
const sylCount = (s) => s.split('-').length;
const byW = (list) => new Map(list.map((x) => [x.w, x]));
const LEN = byW(B.LEN), ROBOT = byW(B.ROBOT), SYL = byW(B.SYL), SOUNDS = byW(B.SOUNDS), LOOK = byW(B.LOOKUP);
const NOISE = byW(B.NOISE);
const fam = (w) => B.RHYME.findIndex((f) => f.includes(w));

function bankFaults(b) {
  const f = [];
  const inv = new Set(fs.readFileSync(path.join(WG, 'image-cache', 'inventory-3x.txt'), 'utf8').split(/\r?\n/).map((l) => l.trim().toLowerCase()).filter(Boolean));
  const pics = new Set();
  const walk = (o) => { if (typeof o === 'string') { if (/^[a-z][a-zA-Z ]+\/[a-z_0-9]+$/.test(o)) pics.add(o); } else if (Array.isArray(o)) o.forEach(walk); else if (o && typeof o === 'object') Object.values(o).forEach(walk); };
  walk(b);
  const has = (p) => [...inv].some((l) => l.includes(p.toLowerCase().replace(/ /g, ' ')));
  const invText = [...inv].join('\n');
  for (const p of pics) { const [dir, noun] = p.split('/'); if (!invText.includes(dir.toLowerCase() + '/' + noun.toLowerCase())) f.push('no library picture ' + p); }
  for (const x of b.SYL) if (!x.s || x.s.replace(/-/g, '').toLowerCase() !== x.w.toLowerCase()) f.push(`syllables ${x.s} do not spell ${x.w}`);
  for (const x of b.LEN) { const s = b.SYL.find((y) => y.w === x.w); if (s && sylCount(s.s) !== x.syl) f.push(`${x.w}: ${x.syl} syllables in LEN, ${sylCount(s.s)} in SYL`); }
  for (const r of b.RHYME) for (const w of r) if (rhymeKey(w) !== rhymeKey(r[0])) f.push(`${w} does not rhyme with ${r[0]}`);
  for (const w of b.NORHYME) for (const r of b.RHYME) if (rhymeKey(w) === rhymeKey(r[0])) f.push(`the non-rhyme ${w} rhymes with ${r[0]}`);
  for (const c of b.COMPOUND) { const a = c.a.toLowerCase(), z = c.b.toLowerCase(), w = c.w.toLowerCase(); if (!(w.endsWith(z) || w.endsWith(z + 'e')) || !(w.startsWith(a) || w.startsWith(a.replace(/e$/, '')))) f.push(`${c.w} is not ${c.a} and ${c.b}`); }
  for (const d of b.DROP) if (d.whole.toLowerCase() !== (d.first + d.w).toLowerCase()) f.push(`${d.whole} is not ${d.first} and ${d.w}`);
  const spoken = (w) => w.toLowerCase().replace(/([aeiouäöü])h/g, '$1').replace(/ie/g, 'i').replace(/(.)\1/g, '$1').replace(/ss/g, 's');
  for (const x of b.SOUNDS) { const sp = x.s.join('').toLowerCase(); if (sp !== spoken(x.w)) f.push(`the sounds ${x.s.join('-')} do not spell ${x.w}`); }
  for (const x of b.ROBOT) if ((x.on + x.rest).toLowerCase() !== x.w.toLowerCase()) f.push(`robot ${x.on}…${x.rest} is not ${x.w}`);
  for (const x of b.LOOKUP) { const first = x.w[0].toUpperCase(); if (first !== x.l) f.push(`${x.w} is not on the page ${x.l}`); if (!b.ABC[x.l]) f.push(`no dictionary page ${x.l}`); }
  for (const lv of [1, 2, 3]) for (const p of b.DIFF[lv]) if (p[0] === p[1]) f.push(`the "different" pair ${p[0]} – ${p[1]} is the same`);
  const g = new Map(); for (const x of b.NOISE) g.set(x.g, (g.get(x.g) || 0) + 1);
  return f;
}

/* ---------------------------------------------------------------- one page */
function pageFaults(id, lv, html, meta) {
  const f = []; const $ = cheerio.load(html);
  const mode = MODE[id];
  const opts = (r) => $(r).find('[data-vk-opt]').toArray();
  const W = (e) => $(e).attr('data-vk-w');
  const right = (r) => $(r).find('[data-vk-right]').toArray();
  $('[data-vk-row][data-vk-need]').each((i, r) => { const n = right(r).length; if (n !== Number($(r).attr('data-vk-need'))) f.push(`row ${i + 1}: ${n} right answers for ${$(r).attr('data-vk-need')}`); });
  const pics = $('[data-vk-opt] img, [data-vk-target] img, [data-vk-left] img, [data-vk-right-col] img, [data-vk-poempic] img, [data-vk-look] img').toArray().filter((e) => !$(e).closest('[data-vk-letter]').length).map((e) => $(e).attr('data-vk-pic'));
  const dup = pics.find((p, i) => pics.indexOf(p) !== i); if (dup) f.push('a picture twice: ' + dup);
  $('[data-vk-row]').each((i, r) => {
    const os = opts(r); const R = right(r); const rw = R.map(W);
    const others = os.filter((e) => !R.includes(e)).map(W);
    if (mode === 'geraeusche') {
      const gs = os.map((e) => (NOISE.get(W(e)) || {}).g); if (gs.some((x) => !x)) f.push(`row ${i + 1}: a picture that makes no noise of the bank`);
      if (new Set(gs).size !== gs.length) f.push(`row ${i + 1}: two pictures make the same noise`);
      if (lv === 3) { const ord = R.map((e) => $(e).attr('data-vk-order')).sort().join(''); if (ord !== '12') f.push(`row ${i + 1}: the order ${ord}`); }
    } else if (mode === 'wortlaenge') {
      if (lv < 3) { const L = LEN.get(rw[0]); for (const o of others) if (!L || LEN.get(o).syl >= L.syl) f.push(`row ${i + 1}: ${rw[0]} is not longer than ${o}`); }
      else { const ord = R.map((e) => [Number($(e).attr('data-vk-order')), LEN.get(W(e)).syl]).sort((a, b) => a[0] - b[0]); if (!(ord[0][1] < ord[1][1] && ord[1][1] < ord[2][1])) f.push(`row ${i + 1}: the order 1-2-3 is not short to long`); }
    } else if (mode === 'roboter') {
      for (const o of others) if (o === rw[0]) f.push(`row ${i + 1}: the robot word twice`);
      const a = ROBOT.get(rw[0]); if (!a) f.push(`row ${i + 1}: ${rw[0]} is no robot word`);
      if (lv === 2) for (const o of others) if (ROBOT.get(o).on !== a.on) f.push(`row ${i + 1}: ${o} does not start like ${rw[0]}`);
    } else if (mode === 'reime') {
      const tgt = $(r).find('[data-vk-target]').attr('data-vk-target');
      if (rhymeKey(rw[0]) !== rhymeKey(tgt)) f.push(`row ${i + 1}: ${rw[0]} does not rhyme with ${tgt}`);
      for (const o of others) if (rhymeKey(o) === rhymeKey(tgt)) f.push(`row ${i + 1}: ${o} rhymes with ${tgt} too`);
    } else if (mode === 'silben' && lv === 1) {
      const a = SYL.get(rw[0]); if (!a) f.push(`row ${i + 1}: ${rw[0]} has no syllables`);
      for (const o of others) { const x = SYL.get(o); if (x && a && x.s.split('-')[0] === a.s.split('-')[0]) f.push(`row ${i + 1}: ${o} starts like ${rw[0]}`); }
    } else if (mode === 'abc') {
      const look = $(r).find('[data-vk-look]').attr('data-vk-look');
      const L = LOOK.get(look); const rl = R.map((e) => $(e).attr('data-vk-letter'));
      if (!L || rl[0] !== L.l) f.push(`row ${i + 1}: ${look} is not on the page ${rl[0]}`);
      for (const e of os) if (e !== R[0] && $(e).attr('data-vk-letter') === L.l) f.push(`row ${i + 1}: the page ${L.l} twice`);
    } else if (mode === 'gleich') {
      const same = $(r).attr('data-vk-same') === '1'; const pair = $(r).attr('data-vk-pair').split('|');
      if ((pair[0] === pair[1]) !== same) f.push(`row ${i + 1}: the pair ${pair.join(' – ')} is stamped ${same ? 'same' : 'different'}`);
      if (Number($(R[0]).attr('data-vk-opt')) !== (same ? 0 : 1)) f.push(`row ${i + 1}: the right symbol is not the one for ${same ? 'same' : 'different'}`);
    } else if (mode === 'komposita') {
      if (lv < 3) { const c = B.COMPOUND.find((x) => x.w === rw[0]); if (!c) f.push(`row ${i + 1}: ${rw[0]} is not a compound of the bank`); }
      else { const whole = $(r).find('[data-vk-whole]').attr('data-vk-whole'); const c = B.COMPOUND.find((x) => x.w === whole); if (!c || rw.slice().sort().join() !== [c.a, c.b].sort().join()) f.push(`row ${i + 1}: ${rw.join(' + ')} do not build ${whole}`); for (const o of others) if (c && (o === c.a || o === c.b)) f.push(`row ${i + 1}: a part twice`); }
    } else if (mode === 'laute') {
      if (!SOUNDS.get(rw[0])) f.push(`row ${i + 1}: ${rw[0]} has no sounds`);
      for (const o of others) if (o === rw[0]) f.push(`row ${i + 1}: the word twice`);
    } else if (mode === 'wortpunkte') {
      if (!(rw[0] && rw[0].length > 1)) f.push(`row ${i + 1}: the right one is no word`);
      for (const o of others) if (o.length !== 1) f.push(`row ${i + 1}: ${o} is not a single letter`);
    }
  });
  if (mode === 'woerter') $('[data-vk-row][data-vk-count]').each((i, r) => { const n = Number($(r).attr('data-vk-count')); if (n < 2 || n > $(r).find('[data-vk-wordbox]').length) f.push(`sentence ${i + 1}: ${n} words for ${$(r).find('[data-vk-wordbox]').length} boxes`); });
  if (mode === 'laute') $('[data-vk-seg]').each((i, r) => { const n = Number($(r).attr('data-vk-count')); if (n > $(r).find('[data-vk-soundbox]').length) f.push(`a word of ${n} sounds for ${$(r).find('[data-vk-soundbox]').length} boxes`); });
  if (mode === 'teekessel') { $('[data-vk-left]').each((i, e) => { const w = $(e).attr('data-vk-word'); if ($(`[data-vk-right-col][data-vk-word="${w}"]`).length !== 1) f.push(`Teekesselchen ${w}: ${$(`[data-vk-right-col][data-vk-word="${w}"]`).length} partners`); }); if (lv >= 2 && $('[data-vk-odd]').length !== 1) f.push('no picture without a partner'); }
  if (mode === 'schrift' && lv === 1) { const n = $('[data-vk-hasprint]').length; if (n !== Number($('[data-vk-row]').attr('data-vk-need'))) f.push('the writing count is not what the row needs'); if ($('[data-vk-tile]').not('[data-vk-hasprint]').find('[data-vk-writing]').length) f.push('writing on a tile without writing'); }
  if (mode === 'schrift' && lv === 2) $('[data-vk-sign]').each((i, e) => { if ($(`[data-vk-target][data-vk-is="${$(e).attr('data-vk-says')}"]`).length !== 1) f.push(`the sign ${i + 1} has no picture to join`); });
  return f;
}
/** the build signature of a level: zones, rows, choices a row */
const sig = (html) => { const $ = cheerio.load(html); return [$('[data-vk-zone]').toArray().map((e) => $(e).attr('data-vk-zone')).join(','), $('[data-vk-row]').length, $('[data-vk-row]').first().find('[data-vk-opt]').length, $('[data-vk-numbox],[data-vk-wordbox],[data-vk-soundbox],[data-vk-worddot],[data-vk-draw],[data-vk-flag],[data-vk-odd],[data-vk-favdraw],[data-vk-owndraw],[data-vk-start],[data-vk-sweep],[data-vk-arrowtrace],[data-vk-dictline],[data-vk-tkdraw],[data-vk-whole],[data-vk-listdraw]').toArray().map((e) => Object.keys(e.attribs).filter((k) => k.startsWith('data-vk-')).sort()[0]).filter((v, i, a) => a.indexOf(v) === i).sort().join(',')].join('|'); };

/** the structure of a page: how many of each kind of part it has */
const shape = (html) => { const $ = cheerio.load(html); const c = {}; $('*').each((i, e) => { for (const k of Object.keys(e.attribs || {})) if (k.startsWith('data-vk-') && !['data-vk-pic', 'data-vk-w', 'data-vk-level'].includes(k)) c[k] = (c[k] || 0) + 1; }); return Object.keys(c).sort().map((k) => k + ':' + c[k]).join(','); };
const lev = (a, b) => { const d = Array.from({ length: a.length + 1 }, (_, i) => [i]); for (let j = 1; j <= b.length; j++) d[0][j] = j; for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); return d[a.length][b.length]; };
/** where two levels share a structure, the measure of their content that makes the higher one harder */
function measure(mode, html, extra) {
  const $ = cheerio.load(html); const R = $('[data-vk-right]').toArray().map((e) => $(e).attr('data-vk-w'));
  const mean = (a) => (a.length ? a.reduce((x, y) => x + y, 0) / a.length : 0);
  if (mode === 'wortlaenge') return mean(R.map((w) => LEN.get(w).syl));
  if (mode === 'roboter') return mean($('[data-vk-row]').toArray().map((r) => { const a = ROBOT.get($(r).find('[data-vk-right]').attr('data-vk-w')); return $(r).find('[data-vk-opt]:not([data-vk-right])').toArray().filter((e) => ROBOT.get($(e).attr('data-vk-w')).on === a.on).length + 2 * $(r).find('[data-vk-opt]:not([data-vk-right])').toArray().filter((e) => ROBOT.get($(e).attr('data-vk-w')).rest === a.rest).length; }));
  if (mode === 'woerter' || mode === 'wortpunkte') return mean($('[data-vk-longw]').toArray().map((e) => Number($(e).attr('data-vk-count')) + 2 * Number($(e).attr('data-vk-longw'))));
  if (mode === 'gleich') return mean($('[data-vk-same="0"]').toArray().map((e) => { const p = $(e).attr('data-vk-pair').split('|'); const x = p[0].toLowerCase(), y = p[1].toLowerCase(); let k = 0; while (k < x.length && x[k] === y[k]) k++; return lev(x, y) + 2 * Math.min(k, 2); }));   // L2 rhyme pairs differ at the start, L3 minimal pairs inside the word
  if (mode === 'laute') return mean($('[data-vk-seg]').toArray().map((e) => Number($(e).attr('data-vk-count')) + Number($(e).attr('data-vk-multi'))).concat(R.map((w) => SOUNDS.get(w).s.length + SOUNDS.get(w).s.filter((t) => t.length > 1).length)));   // a sound of two or three letters (Sch, au, ei) is a step up
  if (mode === 'silben') return /ohne/.test(extra) ? 2 : /Tausche/.test(extra) ? 3 : 1;
  return null;
}

/* ---------------------------------------------------------------- tells */
function tellFaults(acc, k) {
  const f = [];
  for (const [key, v] of Object.entries(acc)) {
    if (key.startsWith('pos:')) { const kk = Number(key.split(':')[2]); const n = v.length; const cnt = Array(kk).fill(0); v.forEach((x) => cnt[x]++); cnt.forEach((c, p) => { const s = c / n; if (s < 0.6 / kk || s > 1.4 / kk) f.push(`${key} place ${p} holds ${(100 * s).toFixed(1)} % of ${n}`); }); }
    else if (key === 'runs') { const r = v.filter(Boolean).length; if (r) f.push(`runs: a place three times running on ${r} pages`); }
    else if (key === 'same') { const s = v.filter(Boolean).length / v.length; if (s < 0.35 || s > 0.65) f.push(`same ${(100 * s).toFixed(1)} %`); }
    else if (key === 'bigRight') { const s = v.filter(Boolean).length / v.length; if (s > 0.5) f.push(`bigRight ${(100 * s).toFixed(1)} %: the bigger thing is the longer word too often`); }
    else if (key === 'straight') { const s = v.filter(Boolean).length / v.length; if (s > 0.35) f.push(`straight ${(100 * s).toFixed(1)} %: a Teekesselchen partner straight across`); }
  }
  return f;
}
function addTells(acc, id, lv, html) {
  const $ = cheerio.load(html); const mode = MODE[id];
  const rows = $('[data-vk-row][data-vk-need]').toArray();
  const seq = [];
  for (const r of rows) {
    const os = $(r).find('[data-vk-opt]').toArray(); const k = os.length; if (k < 2) continue;
    const need = Number($(r).attr('data-vk-need'));
    let p;
    if (need === 1) p = os.findIndex((e) => $(e).attr('data-vk-right') === '1');
    else if (need === k - 1) p = os.findIndex((e) => $(e).attr('data-vk-right') !== '1');   // the one left out
    else continue;
    if (mode === 'gleich') { (acc.same = acc.same || []).push($(r).attr('data-vk-same') === '1'); continue; }
    (acc[`pos:${lv}:${k}`] = acc[`pos:${lv}:${k}`] || []).push(p); seq.push(p);
    if (mode === 'wortlaenge' && lv < 3) { const R = $(os[p]).attr('data-vk-w'); const o = os.filter((e, j) => j !== p).map((e) => $(e).attr('data-vk-w'))[0]; (acc.bigRight = acc.bigRight || []).push(LEN.get(R).size > LEN.get(o).size); }
  }
  let run = false; for (let i = 2; i < seq.length; i++) if (seq[i] === seq[i - 1] && seq[i] === seq[i - 2]) run = true;
  if (seq.length) (acc.runs = acc.runs || []).push(run);
  if (mode === 'teekessel') { $('[data-vk-left]').each((i, e) => { const j = $(`[data-vk-right-col][data-vk-word="${$(e).attr('data-vk-word')}"]`).attr('data-vk-right-col'); (acc.straight = acc.straight || []).push(Number(j) === i); }); }
}

(async () => {
  // 1 registry
  const de = JSON.parse(fs.readFileSync(path.join(WG, 'i18n', 'strings.de.json'), 'utf8'));
  const LI = JSON.parse(fs.readFileSync(path.join(WG, 'i18n', 'level-instructions.json'), 'utf8'));
  const otherTitles = new Map(Object.entries(de).filter(([k]) => !ALL.includes(k)).map(([k, v]) => [String(v.title || '').toLowerCase(), k]));
  const types = {};
  for (const id of IDS) {
    let t; try { t = loadType(id); } catch (e) { ok(false, `${id} does not load: ${e.message}`); continue; }
    types[id] = t; MODE[id] = t.vkMode;
    ok(JSON.stringify(t.onlyLocales) === '["de"]', `${id}: onlyLocales ${JSON.stringify(t.onlyLocales)}`);
    let refused = false; try { t.build({ theme: null, difficulty: 1, locale: 'en', unit: null }, { rng: makeRng('x') }); } catch (e) { refused = /German only/.test(e.message); }
    ok(refused, `${id}: builds an English page`);
    const s = de[id]; ok(s && s.title && s.title.length <= 70, `${id}: German title missing or over 70 characters`);
    if (s) ok(!otherTitles.has(s.title.toLowerCase()), `${id}: the title «${s.title}» is the title of ${otherTitles.get(s.title.toLowerCase())}`);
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
      const acc = {}; const faults = []; sigs[lv] = new Set(); meas[lv] = [];
      for (let s = 1; s <= SEEDS; s++) {
        let b; try { b = buildPage(t, lv, s); } catch (e) { faults.push(`seed ${s}: ${e.message}`); continue; }
        pages++; if (s === 1) pools[id + lv] = b;
        for (const x of pageFaults(id, lv, b.html, b.meta)) faults.push(`seed ${s}: ${x}`);
        if (!/data-vk-adultpage/.test(b.extra)) faults.push(`seed ${s}: no page for the adults`);
        sigs[lv].add(shape(b.html)); { const m = measure(MODE[id], b.html, b.extra); if (m !== null) meas[lv].push(m); } addTells(acc, id, lv, b.html);
      }
      ok(!faults.length, `${id} L${lv} pages (${faults.length} faults): ${faults.slice(0, 3).join(' | ')}`);
      const tf = tellFaults(acc); ok(!tf.length, `${id} L${lv} tells: ${tf.slice(0, 3).join(' | ')}`);
    }
    const inter = (a, b) => [...sigs[a]].some((x) => sigs[b].has(x));
    const mm = (lv) => meas[lv].reduce((x, y) => x + y, 0) / (meas[lv].length || 1);
    const differ = (a, b) => !inter(a, b) || (meas[a].length && meas[b].length && Math.abs(mm(a) - mm(b)) >= 0.15 * Math.max(1, mm(a), mm(b)));
    ok(differ(1, 2) && differ(2, 3) && differ(1, 3), `${id}: two levels build the same page (shape shared, measure ${[1, 2, 3].map((l) => mm(l).toFixed(2)).join(' / ')})`);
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
    PB('PB1 a picture not in the library', (b) => { b.LEN[0].pic = 'vehicles/teleporter'; }, /no library picture vehicles\/teleporter/);
    PB('PB2 a syllable split that misspells', (b) => { b.SYL[0].s = 'Xa-ver'; }, /do not spell/);
    PB('PB3 a rhyme family that does not rhyme', (b) => { b.RHYME[0] = b.RHYME[0].concat(['Tisch']); }, /does not rhyme/);
    PB('PB4 a compound that is not its parts', (b) => { b.COMPOUND[0].b = 'Baum'; }, /is not .* and Baum/);
    PB('PB5 a sound list that misspells', (b) => { b.SOUNDS[0].s = ['x', 'y']; }, /do not spell/);
    PB('PB6 a robot word split wrongly', (b) => { b.ROBOT[0].rest = 'zzz'; }, /robot/);
    PB('PB7 a "different" pair that is the same', (b) => { b.DIFF[1][0] = ['Hund', 'Hund']; }, /is the same/);
    PB('PB8 a look-up word on a wrong page', (b) => { b.LOOKUP[0].l = 'Z'; }, /is not on the page Z/);
    PB('PB9 a syllable count LEN and SYL disagree on', (b) => { const s = b.SYL.find((y) => b.LEN.some((x) => x.w === y.w)); b.LEN.find((x) => x.w === s.w).syl = 9; }, /9 syllables in LEN/);
    const PA = (name, id, lv, fn, re) => { if (!pools[id + lv]) return; const h = $do(pools[id + lv].html, fn); judge(name, h === pools[id + lv].html ? ['the spoil changed nothing'] : pageFaults(id, lv, h), re); };
    for (const id of IDS) for (const lv of [1, 2, 3]) if (pools[id + lv]) clean(`PC ${id} L${lv} seed 1`, pageFaults(id, lv, pools[id + lv].html));
    PA('PA1 a row without its right answer', 'K-908', 1, ($) => { $('[data-vk-right]').first().removeAttr('data-vk-right'); }, /0 right answers/);
    PA('PA2 a row with two right answers', 'K-912', 1, ($) => { $('[data-vk-row]').first().find('[data-vk-opt]:not([data-vk-right])').first().attr('data-vk-right', '1'); }, /2 right answers/);
    PA('PA3 the same picture twice', 'K-903', 2, ($) => { const a = $('[data-vk-opt] img'); $(a[1]).attr('data-vk-pic', $(a[0]).attr('data-vk-pic')); }, /a picture twice/);
    PA('PA4 a shorter word stamped right', 'K-904', 1, ($) => { const r = $('[data-vk-row]').first(); const R = r.find('[data-vk-right]'); const o = r.find('[data-vk-opt]:not([data-vk-right])'); R.removeAttr('data-vk-right'); o.attr('data-vk-right', '1'); }, /is not longer than/);
    PA('PA5 a distractor that rhymes', 'K-910', 2, ($) => { const r = $('[data-vk-row]').first(); const tgt = r.find('[data-vk-target]').attr('data-vk-target'); r.find('[data-vk-opt]:not([data-vk-right])').first().attr('data-vk-w', B.RHYME[fam(tgt)].find((w) => w !== tgt)); }, /rhymes with/);
    PA('PA6 a wrong dictionary page stamped right', 'K-913', 2, ($) => { const r = $('[data-vk-row]').first(); const R = r.find('[data-vk-right]'); const o = r.find('[data-vk-opt]:not([data-vk-right])').first(); R.removeAttr('data-vk-right'); o.attr('data-vk-right', '1'); }, /is not on the page/);
    PA('PA7 a different pair stamped same', 'K-914', 2, ($) => { const r = $('[data-vk-row][data-vk-same="0"]').first(); r.attr('data-vk-same', '1'); }, /is stamped same/);
    PA('PA8 the wrong parts of a compound', 'K-915', 3, ($) => { const r = $('[data-vk-row]').first(); r.find('[data-vk-right]').first().attr('data-vk-w', 'Apfel'); }, /do not build/);
    PA('PA9 a letter that is a word', 'K-918', 1, ($) => { $('[data-vk-row]').first().find('[data-vk-opt]:not([data-vk-right])').first().attr('data-vk-w', 'Ball'); }, /is not a single letter/);
    PA('PA10 two pictures of one noise', 'K-903', 2, ($) => { const r = $('[data-vk-row]').first(); const os = r.find('[data-vk-opt]'); $(os[1]).attr('data-vk-w', $(os[0]).attr('data-vk-w')); }, /same noise/);
    PA('PA11 a Teekesselchen without its partner', 'K-909', 1, ($) => { $('[data-vk-right-col]').first().attr('data-vk-word', 'Nichts'); }, /0 partners/);
    PA('PA12 a sentence with more words than boxes', 'K-911', 1, ($) => { $('[data-vk-row]').first().attr('data-vk-count', '9'); }, /9 words for 6 boxes/);
    PA('PA13 a robot row with another first sound', 'K-908', 2, ($) => { const r = $('[data-vk-row]').first(); const ws = new Set(r.find('[data-vk-opt]').toArray().map((e) => $(e).attr('data-vk-w'))); const R = ROBOT.get(r.find('[data-vk-right]').attr('data-vk-w')); r.find('[data-vk-opt]:not([data-vk-right])').first().attr('data-vk-w', B.ROBOT.find((x) => x.on !== R.on && !ws.has(x.w)).w); }, /does not start like/);
    PA('PA14 the order 1-2-3 not short to long', 'K-904', 3, ($) => { const R = $('[data-vk-row]').first().find('[data-vk-right]'); const a = $(R[0]).attr('data-vk-order'), b = $(R[1]).attr('data-vk-order'); $(R[0]).attr('data-vk-order', b); $(R[1]).attr('data-vk-order', a); }, /not short to long/);
    // tells
    judge('PT1 the right answer always first', tellFaults({ 'pos:1:3': Array(300).fill(0) }), /place 0 holds 100/);
    judge('PT2 a place three times running', tellFaults({ runs: [false, true] }), /three times running/);
    judge('PT3 "same" nearly always', tellFaults({ same: Array(90).fill(true).concat(Array(10).fill(false)) }), /same 90/);
    judge('PT4 the bigger thing always the longer word', tellFaults({ bigRight: Array(100).fill(true) }), /bigRight 100/);
    judge('PT5 every Teekesselchen straight across', tellFaults({ straight: Array(100).fill(true) }), /straight 100/);
    clean('PT0 balanced places', tellFaults({ 'pos:1:3': Array(100).fill(0).concat(Array(100).fill(1), Array(100).fill(2)), runs: [false], same: [true, false], bigRight: [false, true], straight: [false, false, false, true] }));
  }
  // 5 render
  let swept = 0;
  if (!NO_RENDER) {
    const puppeteer = require(require.resolve('puppeteer', { paths: [WG] }));
    const { renderInstance } = require(path.join(WG, 'render', 'render-instance.js'));
    const OUTD = path.join(require('os').tmpdir(), 'verify-de-lit-a');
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
        const RPset = async (id, lv) => { const t = types[id]; const strings = withLevelInstruction(resolveStrings(id, 'de', t), id, lv, 'de'); await renderInstance({ type: t, theme: null, difficulty: lv, locale: 'de', strings, variant: 1, page, outDir: OUTD, baseName: 'poison' }); return { t, base: await page.evaluate(() => document.querySelector('main.ws-body').innerHTML) }; };
        const RP = async (P, name, fn, re) => { await page.evaluate((h) => { document.querySelector('main.ws-body').innerHTML = h; }, P.base); await page.evaluate(fn); judge(name, await P.t.verify(page), re); };
        if (types['K-908']) {
          const P = await RPset('K-908', 2);
          await page.evaluate((h) => { document.querySelector('main.ws-body').innerHTML = h; }, P.base); clean('PR0 the clean robot page', await P.t.verify(page));
          await RP(P, 'PR1 a picture shrunk to 30 px', () => { const im = document.querySelector('[data-vk-opt] img'); im.style.width = '30px'; im.style.height = '30px'; }, /a picture 30 px/);
          await RP(P, 'PR2 a card pushed off the page', () => { const c = document.querySelector('[data-vk-opt]'); c.style.position = 'relative'; c.style.left = '500px'; }, /off the page|collide|outside|overflow|leaves|runs/);
          await RP(P, 'PR3 an empty band', () => { const z = document.querySelector('[data-vk-zone="rows"]'); z.style.marginTop = '220px'; z.style.flex = '0 0 auto'; z.style.minHeight = '0'; }, /empty band|stack|below|footer/);
          await RP(P, 'PR4 a row with no right answer', () => { document.querySelector('[data-vk-right]').removeAttribute('data-vk-right'); }, /0 right answers/);
          await RP(P, 'PR5 the same picture twice', () => { const a = document.querySelectorAll('[data-vk-opt] img'); a[1].setAttribute('data-vk-pic', a[0].getAttribute('data-vk-pic')); }, /a picture twice/);
          await RP(P, 'PR6 the adults\' text below 11 pt', () => { document.querySelector('[data-lcs-extra-page] [data-vk-adult]').style.fontSize = '11px'; }, /11 pt/);
          await RP(P, 'PR7 no page for the adults', () => { document.querySelectorAll('[data-vk-adultpage]').forEach((e) => e.remove()); }, /no page for the adults/);
        }
        if (types['K-905']) {
          const P = await RPset('K-905', 1);
          await page.evaluate((h) => { document.querySelector('main.ws-body').innerHTML = h; }, P.base); clean('PR8 the clean writing page', await P.t.verify(page));
          await RP(P, 'PR9 a writing out of its drawing', () => { const t = document.querySelector('[data-vk-writing]'); t.setAttribute('x', '600'); }, /a writing leaves its drawing/);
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
