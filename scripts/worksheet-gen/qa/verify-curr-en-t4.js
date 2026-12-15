#!/usr/bin/env node
/**
 * The gate of batch curr-en T4 (2026-12-15): the 14 English types K-768 … K-776 (preschool and Kindergarten), G1-802,
 * G2-777, G2-778, G3-841 and G3-842 (factory types/_shared/curr-en-t4.js, modes in curr-en-t4-k.js / curr-en-t4-g.js,
 * kit curr-en-t4-kit.js, drawn art curr-en-t4-art.js, bank data/curr-en/t4.js).
 *
 *   node qa/verify-curr-en-t4.js [--seeds=400] [--sweep=N] [--quick] [--no-render] [--no-poison] [--only=K-768,...]
 *   node qa/verify-curr-en-t4.js --poison      the poisons alone, each against its clean control
 *
 *   1  registry   every type loads from its own file, English only, three levels, a slug no other type uses, a title of
 *                 70 or fewer and three different level instructions, no page in another locale
 *   2  the bank   the factory's own bank check is clean, and the gate's OWN tables (written apart from the bank: who is a
 *                 trusted grown-up, which test is fair, what moves and how and why, where each fact and photo belongs, the
 *                 order of a child's life) agree with every answer the bank holds
 *   3  pages      seeds 1..SEEDS of every level: every closed item has one right option, the key is that option, the
 *                 gate's own answer (worked out from the page: the pictures counted, the drawn children's eyes, mouth and
 *                 hands, the picture gone from the row, the read-aloud directions, the class's table, the map) agrees, no
 *                 option twice, a record part has no key, every picture is in the library, colour and black-and-white
 *                 never mixed, the teacher page carries a key, an open page says "no wrong answer", no "tick"
 *   4  tells      over all seeds of a type: the right place spread over every place; the right option not mostly the
 *                 longest; no sorting column mostly right; copies 1 and 2 (and later pairs) not the same key pattern;
 *                 every level asks more than the level below
 *   5  render     every type x level x copies 1-2 rendered and measured (lints + verify), then every distinct page of
 *                 seeds 1..SWEEP swapped into the rendered page and measured (stack, nothing out of its card, sizes:
 *                 pictures, drawn children, boxes, rows, the fold, the counting boxes under their pictures)
 *   6  poisons    every check spoiled in both directions, each must fail with its own message, each against its clean
 *                 control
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
const resolve = require(path.join(WG, 'image-cache', 'resolve.js'));
const F = require(path.join(WG, 'types', '_shared', 'curr-en-t4.js'));
const B = require(path.join(WG, 'data', 'curr-en', 't4.js'));

const args = process.argv.slice(2);
const opt = (k, d) => { const a = args.find((x) => x.startsWith('--' + k + '=')); return a ? a.slice(k.length + 3) : d; };
const QUICK = args.includes('--quick');
const POISON_ONLY = args.includes('--poison');
const SEEDS = Number(opt('seeds', QUICK || POISON_ONLY ? 40 : 400));
const SWEEP = Number(opt('sweep', QUICK ? 8 : SEEDS));
const NO_RENDER = args.includes('--no-render');
const NO_POISON = args.includes('--no-poison');
const ONLY = (opt('only', '') || '').split(',').filter(Boolean);

const MODE = {
  'K-768': 'memory', 'K-769': 'plan', 'K-770': 'starter', 'K-771': 'journal', 'K-772': 'countmark', 'K-773': 'trusted', 'K-774': 'listen', 'K-775': 'listencolor', 'K-776': 'describe',
  'G1-802': 'timeline', 'G2-777': 'places', 'G2-778': 'move', 'G3-841': 'fairtest', 'G3-842': 'mapphoto',
};
const DIR = (id) => (id.startsWith('K-') ? 'k' : id.startsWith('G1-') ? 'g1' : id.startsWith('G2-') ? 'g2' : 'g3');
const IDS = Object.keys(MODE).filter((id) => !ONLY.length || ONLY.includes(id));
// pages with no closed item (the child records a plan, a drawing, a prediction, a description): the teacher page says so
const OPEN = new Set(['K-769', 'K-770', 'K-771', 'K-776']);
// a journal template: every child fills the same page (copies may be the same page)
const SAME_PAGE_OK = new Set(['K-771']);

let pass = 0; const fails = [];
const ok = (c, m) => { if (c) pass++; else fails.push(m); };
const norm = (s) => String(s).replace(/[­⁠]/g, '').replace(/\s+/g, ' ').trim();

/* ================================================================ the gate's own answers (written apart from the bank) */
// a trusted grown-up: never asks for a worried secret, never takes you away from your family, never calls names
const OWN_NOT_TRUSTED = /secret|without telling|mean names|not to tell/;
const OWN_TRUSTED_DO = [[/keep a secret, and it makes you feel worried/, /^Tell a trusted grown-up/], [/keep a surprise/, /^Yes/], [/fell off the swing/, /teacher/]];
// the order of a child's life
const OWN_LIFE = ['a baby', 'first steps', 'third birthday', 'preschool', 'first grade'];
// where each fact of a place belongs (G2-777): words only that place has
const OWN_PLACE = [['arctic', /frozen|sun stays down|sun does not come up|on posts|whale|blanket/i], ['oaxaca', /mountains (stand|all)|rain comes in summer|rainy months|bright (yellow|colors)|yellow, pink|tortillas|marigold/i], ['hilo', /volcano|rains on most days|rain falls on most days|lanai|poke|flower necklaces|leis/i]];
const ownPlace = (s) => { const hit = OWN_PLACE.filter(([, re]) => re.test(s)).map(([k]) => k); return hit.length === 1 ? hit[0] : undefined; };
const OWN_PLACE_WHY = [[/houses stand on posts/, /melt/], [/very green/, /rain/], [/marigolds/, /remember/]];
// what moves, how, and why (G2-778): from the sentence alone
const OWN_MOVE = [[/Lee family drives to a new town/, 'people', 'vehicles/car', /job/], [/^Bananas/, 'goods', 'vehicles/ship', /warm/], [/news to her grandpa in a letter/, 'ideas', 'vehicles/mail_truck', /news/],
  [/song online/, 'ideas', 'classroom/tablet', /hear/], [/Grandma flies/, 'people', 'vehicles/airplane', /see her family/], [/^Orange juice/, 'goods', 'vehicles/train', /warm/]];
const ownMove = (s) => { const hit = OWN_MOVE.filter(([re]) => re.test(s)); return hit.length === 1 ? hit[0] : undefined; };
// a fair test (G3-841): only the house changes; the fan keeps its distance, speed, and size
const OWN_FAIR = { Ana: 'not fair', Ben: 'fair', Kai: 'not fair', Lucy: 'fair', Omar: 'not fair', Zoe: 'fair', Max: 'not fair', Rosa: 'fair' };
const ownFair = (s) => { const n = /^(\w+)/.exec(s); return n ? OWN_FAIR[n[1]] : undefined; };
// why a place looks the way it does (G3-842)
const OWN_REASON = { desert: 'deep inside the land', rainforest: 'on the equator', mountain: 'high up', coast: 'by the ocean' };
const OWN_BECAUSE = { desert: /dry part of the world.*(little|no) rain/, rainforest: /equator.*(hot|rain)/, mountain: /high up.*cold/, coast: /by the ocean/ };
// the directions read aloud (K-775)
const OWN_MARKS = [['draw a line under', 'line under'], ['draw a circle around', 'circle around'], ['put an x on', 'X on']];
const OWN_COLORS = ['red', 'blue', 'yellow', 'green', 'orange', 'purple'];
function ownDirections(text) {
  const out = {};
  for (const line of text.split('\n')) {
    const body = line.replace(/^\d+\.\s*/, '').replace(/\.$/, '');
    if (!body) continue;
    for (const step of body.split(/, then |, /)) {
      const s = step.trim();
      const m = /^color the (.+) (\w+)$/i.exec(s);
      if (m && OWN_COLORS.includes(m[2])) { out[m[1]] = m[2]; continue; }
      const mk = OWN_MARKS.find(([p]) => s.toLowerCase().startsWith(p + ' the '));
      if (mk) { out[s.slice(mk[0].length + 5)] = mk[1]; continue; }
      out['?' + s] = '(a direction the gate cannot read)';
    }
  }
  return out;
}

function bankFaults(b) {
  const f = [];
  for (const [s, yes] of b.TRUSTED) if (OWN_NOT_TRUSTED.test(s) === !!yes) f.push(`TRUSTED "${s}": the gate says ${yes ? 'not trusted' : 'trusted'}, the bank says ${yes ? 'trusted' : 'not trusted'}`);
  for (const [q, right, wrong] of b.TRUSTED_DO) { const o = OWN_TRUSTED_DO.find(([re]) => re.test(q)); if (!o) f.push(`TRUSTED_DO "${q.slice(0, 30)}": no answer for the gate`); else { if (!o[1].test(right)) f.push(`TRUSTED_DO "${q.slice(0, 30)}": the bank says ${right}`); if (wrong.some((w) => o[1].test(w))) f.push(`TRUSTED_DO "${q.slice(0, 30)}": a wrong option reads right`); } }
  for (const [s, fair] of b.FAIR) if (ownFair(s) !== (fair ? 'fair' : 'not fair')) f.push(`FAIR "${s.slice(0, 30)}": the gate says ${ownFair(s)}, the bank says ${fair ? 'fair' : 'not fair'}`);
  for (const m of b.MOVES) {
    const o = ownMove(m.what);
    if (!o) { f.push(`MOVES ${m.id}: no answer for the gate`); continue; }
    if (o[1] !== m.kind) f.push(`MOVES ${m.id}: the gate says ${o[1]}, the bank says ${m.kind}`);
    if (o[2] !== m.how[0]) f.push(`MOVES ${m.id}: travels by ${o[2]} for the gate, the bank says ${m.how[0]}`);
    if (m.howWrong.includes(o[2])) f.push(`MOVES ${m.id}: the right way to travel stands among the wrong`);
    if (!o[3].test(m.why)) f.push(`MOVES ${m.id}: the reason "${m.why}" is not the gate's`);
  }
  for (const [k, p] of Object.entries(b.PLACES)) for (const fct of p.facts) for (const s of [fct[1], fct[2]]) { const g = ownPlace(s); if (g !== k) f.push(`PLACES ${k} ${fct[0]}: "${s.slice(0, 40)}" is ${g || 'no place'} for the gate`); }
  for (const [k, start, end] of b.PLACES_WHY) { const o = OWN_PLACE_WHY.find(([re]) => re.test(start)); if (!o || !o[1].test(end)) f.push(`PLACES_WHY ${k}: "${end}" is not the gate's reason`); }
  for (const p of b.PHOTO_PLACES) {
    if (OWN_REASON[p.id] !== p.reason) f.push(`PHOTO_PLACES ${p.id}: the gate says ${OWN_REASON[p.id]}, the bank says ${p.reason}`);
    if (!OWN_BECAUSE[p.id] || !OWN_BECAUSE[p.id].test(p.why)) f.push(`PHOTO_PLACES ${p.id}: the because "${p.why}" is not the gate's`);
    if (p.id === 'rainforest' && Math.abs(p.lat) > 10) f.push('PHOTO_PLACES rainforest: not on the equator');
    if (p.id !== 'rainforest' && Math.abs(p.lat) < 10) f.push(`PHOTO_PLACES ${p.id}: on the equator`);
  }
  if (b.STAGES.map((s) => s[1]).join('|') !== OWN_LIFE.join('|')) f.push(`STAGES: not in the order of a child's life (${b.STAGES.map((s) => s[1]).join(', ')})`);
  if (b.COLORS.some((c) => !OWN_COLORS.includes(c))) f.push('COLORS: a crayon the gate cannot read');
  return f;
}

/* ================================================================ pages */
function buildPage(t, lv, seed) {
  const b = t.build({ theme: null, difficulty: lv, locale: 'en', unit: null }, { rng: makeRng(instanceSeed({ typeId: t.id, theme: null, difficulty: lv, seedEpoch: 1, variant: seed })), variant: seed, seedVariant: seed });
  return { html: b.bodyHtml, meta: b.meta, extra: b.extraPages || [] };
}
const PIC_OK = new Map();
function picExists(p) {
  if (!PIC_OK.has(p)) { const [th, ...n] = p.split('/'); let okp = false; try { okp = !!resolve.fileUri(th, n.join('/')); } catch (e) { okp = false; } PIC_OK.set(p, okp); }
  return PIC_OK.get(p);
}
const FIXED_LABELS = [['good', 'not'], ['fair', 'not fair'], ['A', 'B', 'C'], ['people', 'goods', 'ideas'], B.REASONS, ['Test 1', 'Test 2', 'Test 3']];
const isFixed = (opts) => FIXED_LABELS.some((l) => l.join('|') === opts.join('|')) || /^\d+$/.test(opts[0]);
const readOf = ($, el) => norm($(el).find('.t2-read').first().text());

/** the gate's own answer to one item, worked out from the page (undefined: no answer; null: nothing to judge) */
function ownAnswer(mode, $, it, opts, lv, X) {
  const id = $(it).attr('data-c3-item');
  const key = $(it).attr('data-c3-key');
  switch (mode) {
    case 'memory': {
      const before = $('[data-t4-remember] [data-c3-pic]').map((i, e) => $(e).attr('data-c3-pic')).get();
      if (id === 'gone') { const after = $('[data-t4-after] [data-c3-pic]').map((i, e) => $(e).attr('data-c3-pic')).get(); const gone = before.filter((p) => !after.includes(p)); return gone.length === 1 ? gone[0] : undefined; }
      if (id === 'swap') return opts.map((p, i) => (p !== before[i] ? 1 : 0)).join('');
      return undefined;
    }
    case 'countmark': { const g = $(it).closest('[data-t4-group]'); return g.length ? String(g.find('[data-t4-thing]').length) : undefined; }
    case 'trusted': {
      if (/^t\d/.test(id)) { const s = readOf($, $(it).parent()); return s ? (OWN_NOT_TRUSTED.test(s) ? 'not' : 'good') : undefined; }
      const q = norm($(it).parent().find('.t2-read').first().text()); const o = OWN_TRUSTED_DO.find(([re]) => re.test(q));
      if (!o) return undefined; const hit = opts.filter((x) => o[1].test(x)); return hit.length === 1 ? hit[0] : undefined;
    }
    case 'listen': return $(it).find('[data-c3-opt]').map((i, o) => { const s = $(o).find('svg[data-t4-pose]'); return s.attr('data-t4-eyes') === 'speaker' && s.attr('data-t4-mouth') === 'closed' && s.attr('data-t4-hands') === 'still' ? 1 : 0; }).get().join('');
    case 'listencolor': { const d = ownDirections(X.read); return d[id]; }
    case 'timeline': {
      if (/^o\d/.test(id)) { const st = $(it).closest('[data-t4-stage]'); const lab = norm(st.find('.t4-cap').first().text()); const shown = $('[data-t4-stage]').map((i, e) => norm($(e).find('.t4-cap').first().text())).get(); const order = OWN_LIFE.filter((x) => shown.includes(x)); const r = order.indexOf(lab); return r < 0 ? undefined : String(r + 1); }
      const rk = opts.map((o) => OWN_LIFE.indexOf(o)); if (rk.some((r) => r < 0)) return undefined; return opts[rk.indexOf(Math.min(...rk))];
    }
    case 'places': {
      if (id === 'why') { const s = norm($(it).parent().find('.t2-read').first().text()); const o = OWN_PLACE_WHY.find(([re]) => re.test(s)); return o && o[1].test(key) ? key : '(the reason is not the gate\'s)'; }
      const row = $(it).closest('[data-t4-fact]'); const k = ownPlace(readOf($, row)); if (!k) return undefined;
      const card = $(`[data-t4-placecard="${k}"]`); return card.length ? norm(card.find('.t4-letter').first().text()) : undefined;
    }
    case 'move': {
      const card = $(it).closest('[data-t4-move]'); const o = ownMove(readOf($, card)); if (!o) return undefined;
      if (/^k\d/.test(id)) return o[1];
      if (/^h\d/.test(id)) return o[2];
      if (/^w\d/.test(id)) { if (!opts.length) return o[3].test(key) ? key : '(the written reason is not the gate\'s)'; const hit = opts.filter((x) => o[3].test(x)); return hit.length === 1 ? hit[0] : undefined; }
      return undefined;
    }
    case 'fairtest': {
      if (/^fair\d/.test(id)) return ownFair(readOf($, $(it).parent()));
      const rows = $('[data-t4-test]').map((i, r) => ({ n: Number($(r).attr('data-t4-test')), d: Number($(r).attr('data-t4-d')), sp: Number($(r).attr('data-t4-sp')), fail: $(r).attr('data-t4-fail'), change: norm($(r).find('td').eq(3).text()), shown: norm($(r).text()) })).get();
      if (rows.some((r) => !r.shown.includes(r.d + ' cm') || !r.shown.includes(r.fail))) return '(the table does not show its data)';
      const first = rows[0];
      if (id === 'q1' && lv === 2) return first.fail;
      if (id === 'q2' && lv === 2) { const fix = rows.find((r) => r.n > 1 && r.fail !== first.fail); return fix ? fix.change : undefined; }
      const bad = rows.filter((r) => r.d !== first.d || r.sp !== first.sp);
      if (bad.length !== 1) return undefined;
      if (id === 'q1') return 'Test ' + bad[0].n;
      if (id === 'q2') return bad[0].d < first.d ? 'The fan moved closer.' : bad[0].sp !== first.sp ? 'The fan speed changed.' : undefined;
      if (id === 'redo') return key.includes(first.d + ' cm') && key.includes('speed ' + first.sp) ? key : '(the redo does not keep the first test\'s fan)';
      return undefined;
    }
    case 'mapphoto': {
      const cards = $('[data-t4-photo]').map((i, e) => $(e).attr('data-t4-photo')).get();
      if (/^s\d/.test(id)) { const pid = $(it).closest('[data-t4-photo]').attr('data-t4-photo'); const spot = $(`[data-t4-place="${pid}"]`); return spot.length ? spot.attr('data-t4-spot') : undefined; }
      const pid = cards[Number(id.slice(1)) - 1];
      if (/^r\d/.test(id)) return OWN_REASON[pid];
      if (/^w\d/.test(id)) return OWN_BECAUSE[pid] && OWN_BECAUSE[pid].test(key) ? key : '(the because is not the gate\'s)';
      return undefined;
    }
    default: return undefined;
  }
}

function pageFaults(id, lv, built, items) {
  const f = [];
  const P = `${id} L${lv}`;
  const mode = MODE[id];
  const $ = cheerio.load(built.html, null, false);
  const root = $('[data-dk^="c3-t4-"]');
  if (root.length !== 1) return [`${P}: no page root`];
  if (Number(root.attr('data-c3-level')) !== lv) f.push(`${P}: the root says level ${root.attr('data-c3-level')}`);
  const pics = $('[data-c3-pic]').map((i, e) => $(e).attr('data-c3-pic')).get();
  for (const p of new Set(pics)) if (!picExists(p)) f.push(`${P}: the picture ${p} is not in the library`);
  const bw = new Set(pics.map((p) => / bw/.test(p.split('/')[0])));
  if (bw.size > 1) f.push(`${P}: colour and black-and-white pictures mixed`);
  if (/undefined|NaN|\[object/.test($.root().text() + built.html.replace(/<style>[\s\S]*?<\/style>/g, '').replace(/[^>]*>/, ''))) f.push(`${P}: a missing value printed on the page`);
  const Xp = cheerio.load(built.extra.map((p) => p.bodyHtml).join(''), null, false);
  const X = { read: Xp('[data-c3-read]').map((i, e) => Xp(e).text()).get().join('\n') };
  let keyed = 0;
  $('[data-c3-item]').each((i, it) => {
    const iid = $(it).attr('data-c3-item');
    const key = $(it).attr('data-c3-key');
    const multi = $(it).attr('data-c3-multi') === '1';
    const optEls = $(it).find('[data-c3-opt]').toArray();
    const opts = optEls.map((o) => $(o).attr('data-c3-opt'));
    const rights = optEls.map((o) => ($(o).attr('data-c3-right') === '1' ? 1 : 0));
    if ($(it).closest('[data-t2-record]').length) { f.push(`${P} ${iid}: an item inside a record part`); return; }
    if (key === undefined || key === '') { f.push(`${P} ${iid}: no key`); return; }
    keyed++;
    if (new Set(opts).size !== opts.length) f.push(`${P} ${iid}: an option twice`);
    if (opts.length) {
      if (opts.length < 2) f.push(`${P} ${iid}: one option only`);
      const r = rights.reduce((a, b) => a + b, 0);
      if (multi) { if (rights.join('') !== key) f.push(`${P} ${iid}: the key "${key}" is not the right options "${rights.join('')}"`); if (!r || r === opts.length) f.push(`${P} ${iid}: every option or none is right`); }
      else if (r !== 1) f.push(`${P} ${iid}: not one right option (${r})`);
      else if (opts[rights.indexOf(1)] !== key) f.push(`${P} ${iid}: the key "${key}" is not the right option "${opts[rights.indexOf(1)]}"`);
    }
    const own = ownAnswer(mode, $, it, opts, lv, X);
    if (own === undefined) f.push(`${P} ${iid}: the gate holds no answer for this item`);
    else if (own !== null && String(own) !== key) f.push(`${P} ${iid}: the key "${key}" is not the gate's answer "${own}"`);
    if (items && opts.length && !multi) items.push({ opts, right: rights.indexOf(1), fixed: isFixed(opts), pics: opts.some((o) => o.includes('/')) });
  });
  $('[data-t2-record] [data-c3-right], [data-t2-record][data-c3-right]').each(() => { f.push(`${P}: a record part carries a right answer`); });
  // the counting groups: as many boxes as pictures, and the bank's count is the count drawn
  $('[data-t4-group]').each((i, g) => { const n = $(g).find('[data-t4-thing]').length; if (n !== $(g).find('[data-t4-tag]').length) f.push(`${P}: group ${i + 1} has ${n} pictures and ${$(g).find('[data-t4-tag]').length} boxes`); if (String(n) !== $(g).attr('data-t4-count')) f.push(`${P}: group ${i + 1} draws ${n}, says ${$(g).attr('data-t4-count')}`); });
  // G2-777: every fact asked is on its place's card (the child can find it)
  if (mode === 'places') $('[data-t4-fact]').each((i, r) => { const [k, kind] = $(r).attr('data-t4-fact').split(':'); const fct = B.PLACES[k] && B.PLACES[k].facts.find((x) => x[0] === kind); if (!fct || !norm($(`[data-t4-placecard="${k}"]`).text()).includes(fct[1])) f.push(`${P}: the fact ${k}:${kind} is asked but not on the card`); });
  // K-775: every direction read aloud names a picture on the page, and every picture named is keyed
  if (mode === 'listencolor') { const d = ownDirections(X.read); const ids = $('[data-c3-item]').map((i, e) => $(e).attr('data-c3-item')).get(); for (const t of Object.keys(d)) if (!ids.includes(t)) f.push(`${P}: the direction names "${t}", not a picture on the page`); }
  // K-774: a listening child looks at the teacher with a quiet mouth and still hands; the others show one clear miss
  if (mode === 'listen') $('svg[data-t4-pose]').each((i, s) => { const a = $(s).attr('data-t4-pose'), e = $(s).attr('data-t4-eyes'), m = $(s).attr('data-t4-mouth'), h = $(s).attr('data-t4-hands'); if ((a === 'listen') !== (e === 'speaker' && m === 'closed' && h === 'still')) f.push(`${P}: a drawn child posed ${a} shows eyes ${e}, mouth ${m}, hands ${h}`); });
  const open = OPEN.has(id);
  if (open && keyed) f.push(`${P}: an open page carries ${keyed} keyed items`);
  if (!open && !keyed) f.push(`${P}: no keyed item on a closed page`);
  if (!Xp('[data-c3-teacherpage]').length) f.push(`${P}: no teacher page`);
  else if (keyed && !Xp('[data-c3-teacherlabel]').filter((i, e) => /^Key/.test(norm(Xp(e).text()))).length) f.push(`${P}: the teacher page has no key`);
  if (open && !/no wrong answer/i.test(Xp.root().text())) f.push(`${P}: the teacher page of an open page does not say there is no wrong answer`);
  if (/\btick(s|ed)?\b/i.test($.root().text() + Xp.root().text())) f.push(`${P}: British "tick" on the page`);
  return f;
}
const keyVector = (html) => { const $ = cheerio.load(html, null, false); return $('[data-c3-item]').map((i, e) => $(e).attr('data-c3-key') + '@' + $(e).find('[data-c3-opt]').map((j, o) => $(o).attr('data-c3-right') || '0').get().join('')).get().join('|'); };
const LATER_SAME_MAX = 0.35;

/* ================================================================ 4. the tells over many pages */
function tellFaults(id, items, pairs) {
  const f = [];
  const byK = {};
  for (const it of items.filter((x) => !x.fixed)) { const k = it.opts.length; (byK[k] = byK[k] || Array(k).fill(0))[it.right]++; }
  for (const [k, c] of Object.entries(byK)) {
    const n = c.reduce((a, b) => a + b, 0);
    if (n < 60) continue;
    c.forEach((x, i) => { const share = x / n; if (share < 0.5 / k || share > 1.6 / k) f.push(`${id}: the right option sits at place ${i + 1} of ${k} in ${Math.round(share * 100)} % of ${n} items`); });
  }
  for (const two of [false, true]) {
    const its = items.filter((x) => !x.fixed && !x.pics && (two ? x.opts.length === 2 : x.opts.length >= 3) && x.opts.every((o) => o.length > 3));
    if (its.length < 60) continue;
    const longest = its.filter((x) => x.opts[x.right].length > Math.max(...x.opts.filter((o, i) => i !== x.right).map((o) => o.length))).length;
    const lim = two ? 0.7 : 0.55;
    if (longest / its.length > lim) f.push(`${id}: the right option is the longest in ${Math.round((100 * longest) / its.length)} % of ${its.length} items (${two ? 'two' : 'three or more'} options)`);
  }
  const fixed = items.filter((x) => x.fixed && !/^\d+$/.test(x.opts[0]));
  if (fixed.length >= 60) {
    const cnt = {}; for (const x of fixed) { const lab = x.opts[x.right]; cnt[lab] = (cnt[lab] || 0) + 1; }
    for (const [lab, c] of Object.entries(cnt)) if (c / fixed.length > 0.8) f.push(`${id}: "${lab}" is right in ${Math.round((100 * c) / fixed.length)} % of ${fixed.length} sorting rows`);
  }
  for (const [lv, list] of Object.entries(pairs)) {
    if (!list.length) continue;
    const [first, ...rest] = list;
    if (first.same) f.push(`${id} L${lv}: copies 1 and 2 carry the same ${first.keyed ? 'key pattern' : 'page'}`);
    const same = rest.filter((x) => x.same).length;
    if (rest.length && same / rest.length > LATER_SAME_MAX) f.push(`${id} L${lv}: ${same} of ${rest.length} later pairs of copies carry the same ${first.keyed ? 'key pattern' : 'page'}`);
  }
  return f;
}
const has = (L, re) => L.length && L.every((h) => re.test(h));
const hasNot = (L, re) => L.every((h) => !re.test(h));
const meanCount = (L, re) => L.reduce((a, h) => a + (h.match(re) || []).length, 0) / Math.max(1, L.length);
// levels that rise by their content (a new kind of task, a harder set), not by their amount
const CONTENT_RISE = {
  'K-768': { 3: ['level 3 adds the two pictures that changed places', (A, Z) => has(Z, /data-c3-item="swap"/) && hasNot(A, /data-c3-item="swap"/)] },
  'K-770': { 3: ['level 3 gives the same shape twice, to be made into two different things', (A, Z) => Z.length && Z.every((h) => { const k = (h.match(/data-t4-art="starter-[a-z]+"/g) || []); return new Set(k).size < k.length; }) && A.every((h) => { const k = (h.match(/data-t4-art="starter-[a-z]+"/g) || []); return new Set(k).size === k.length; })] },
  'K-775': { 3: ['level 3 says three steps at a time and adds a second big-and-small pair', (A, Z) => meanCount(Z, /data-c3-item="big /g) > meanCount(A, /data-c3-item="big /g)] },
  'K-774': { 3: ['level 3 adds the toy (eyes and hands busy) among the ways not to listen', (A, Z) => has(Z, /data-t4-pose="toy"/) && hasNot(A, /data-t4-pose="toy"/)] },
  'K-776': { 2: ['level 2 shows six animals with a look-alike pair and four describing helps', (A, Z) => meanCount(Z, /data-c3-pic=/g) > meanCount(A, /data-c3-pic=/g)], 3: ['level 3 shows eight animals with look-alikes', (A, Z) => meanCount(Z, /data-c3-pic=/g) > meanCount(A, /data-c3-pic=/g)] },
  'K-772': { 2: ['level 2 counts 5 to 8 in two rows', (A, Z) => meanCount(Z, /data-t4-thing=/g) > meanCount(A, /data-t4-thing=/g)], 3: ['level 3 counts 6 to 10 scattered (the child must keep track)', (A, Z) => has(Z, /position:relative;width:460px/) && hasNot(A, /position:relative;width:460px/)] },
  'G3-841': { 3: ['level 3 finds the unfair class test, says why, and writes the redo', (A, Z) => has(Z, /data-c3-item="redo"/) && hasNot(A, /data-c3-item="redo"/)] },
  'G3-842': { 3: ['level 3 explains two photos in writing', (A, Z) => has(Z, /data-c3-item="w\d"/) && hasNot(A, /data-c3-item="w\d"/)] },
  'G2-778': { 3: ['level 3 writes the reasons in the child’s own words', (A, Z) => has(Z, /data-dk-writerow/) && hasNot(A, /data-c3-item="w\d"[^>]*>\s*<div[^>]*data-dk-writerow/)] },
  'G2-777': { 3: ['level 3 finishes a because sentence from the cards', (A, Z) => has(Z, /data-c3-item="why"/) && hasNot(A, /data-c3-item="why"/)] },
};
function riseFaults(id, sig) {
  const f = [];
  const M = ['choose', 'produce', 'words', 'own', 'open', 'pics', 'draw'];
  for (const lv of [1, 2]) {
    const a = sig[lv], z = sig[lv + 1];
    const d = (CONTENT_RISE[id] || {})[lv + 1];
    if (d && d[1](a.pages || [], z.pages || [])) continue;
    if (d) { f.push(`${id}: level ${lv + 1} should rise by its content (${d[0]}) but the pages do not show it`); continue; }
    if (!M.some((m) => z[m] / z.n > 1.1 * (a[m] / a.n) + 0.01)) f.push(`${id}: level ${lv + 1} asks no more than level ${lv} (${M.map((m) => `${m} ${(a[m] / a.n).toFixed(1)}→${(z[m] / z.n).toFixed(1)}`).join(', ')})`);
  }
  return f;
}

/* ================================================================ run */
(async () => {
  const t0 = Date.now();
  // 1. registry
  const STR = JSON.parse(fs.readFileSync(path.join(WG, 'i18n', 'strings.en.json'), 'utf8'));
  const LVL = JSON.parse(fs.readFileSync(path.join(WG, 'i18n', 'level-instructions.json'), 'utf8'));
  const slugsElsewhere = new Map();
  for (const dir of ['k', 'g1', 'g2', 'g3', 'pre-k', 'prek', 'p']) {
    const d = path.join(WG, 'types', dir);
    if (!fs.existsSync(d)) continue;
    for (const fn of fs.readdirSync(d).filter((x) => x.endsWith('.js'))) {
      const m = /slug:\s*["']([^"']+)["']/.exec(fs.readFileSync(path.join(d, fn), 'utf8'));
      if (m) { if (!slugsElsewhere.has(m[1])) slugsElsewhere.set(m[1], []); slugsElsewhere.get(m[1]).push(fn); }
    }
  }
  const types = {};
  for (const id of IDS) {
    let t;
    try { t = loadType(id); } catch (e) { ok(false, `${id}: does not load (${e.message})`); continue; }
    types[id] = t;
    ok(fs.readdirSync(path.join(WG, 'types', DIR(id))).some((x) => x.startsWith(id + '-')), `${id}: no file in types/${DIR(id)}`);
    ok(t.id === id, `${id}: the module says ${t.id}`);
    ok(t.c3Mode === MODE[id], `${id}: mode ${t.c3Mode}, the gate expects ${MODE[id]}`);
    ok(JSON.stringify(t.onlyLocales) === '["en"]', `${id}: not English only`);
    ok([1, 2, 3].every((l) => t.difficulty && t.difficulty[l] !== undefined), `${id}: not three levels`);
    ok((slugsElsewhere.get(t.slug) || []).length === 1, `${id}: the slug ${t.slug} is used by ${(slugsElsewhere.get(t.slug) || []).join(', ')}`);
    ok(STR[id] && STR[id].title && STR[id].instruction, `${id}: no title or instruction in strings.en.json`);
    ok(STR[id] && STR[id].title && STR[id].title.length <= 70, `${id}: the title is longer than 70 characters`);
    const L = LVL[id] && (LVL[id].en || LVL[id]);
    const lvTexts = [1, 2, 3].map((l) => { try { return withLevelInstruction(resolveStrings(id, 'en', t), id, l, 'en').instruction; } catch (e) { return ''; } });
    ok(L && [1, 2, 3].every((l) => L[l] && L[l].en) && lvTexts.filter(Boolean).length === 3, `${id}: not three level instructions`);
    ok(new Set(lvTexts).size === 3, `${id}: two levels print the same instruction`);
    ok(!lvTexts.some((x) => /\btick/i.test(x)), `${id}: an instruction says "tick"`);
    let threw = false; try { t.build({ theme: null, difficulty: 1, locale: 'de', unit: null }, { rng: makeRng(1), variant: 1 }); } catch (e) { threw = true; }
    ok(threw, `${id}: builds a page in another locale`);
  }
  console.log(`registry: ${Object.keys(types).length} types`);

  // 2. the bank
  const bf = F.bankFaults();
  ok(!bf.length, `the factory's bank check: ${bf.slice(0, 4).join(' | ')}`);
  const ob = bankFaults(B);
  ok(!ob.length, `the bank against the gate's own answers: ${ob.slice(0, 8).join(' | ')} [${ob.length}]`);
  console.log(`bank: ${bf.length + ob.length} faults`);

  // 3 + 4. pages and tells
  let pages = 0;
  const TELL = {};
  for (const id of POISON_ONLY ? [] : Object.keys(types)) {
    const t = types[id];
    const items = []; const pairs = {}; const sig = {};
    for (const lv of [1, 2, 3]) {
      const faults = []; let prev = null; pairs[lv] = [];
      sig[lv] = { choose: 0, produce: 0, words: 0, own: 0, open: 0, pics: 0, draw: 0, n: 0, pages: [] };
      for (let s = 1; s <= SEEDS; s++) {
        let b; try { b = buildPage(t, lv, s); } catch (e) { faults.push(`seed ${s}: ${e.message}`); continue; }
        pages++;
        { const $ = cheerio.load(b.html, null, false); const g = sig[lv]; g.n++;
          $('[data-c3-item]').each((i, e) => { const o = $(e).find('[data-c3-opt]'); if (!o.length) g.produce += 1; else g.choose += o.length; });
          g.words += norm($('.t2-read, .t2-word, .t2-title').map((i, e) => $(e).text()).get().join(' ')).split(' ').filter(Boolean).length;
          g.own += $('[data-dk-writerow]').length; g.open += $('[data-t2-record]').length; g.pics += $('[data-c3-pic]').length; g.draw += $('[data-c3-draw]').length;
          if (g.pages.length < 20) g.pages.push(b.html); }
        for (const x of pageFaults(id, lv, b, items)) faults.push(`seed ${s}: ${x}`);
        let words = []; try { words = t.levelSetWords(b.meta) || []; } catch (e) { faults.push(`seed ${s}: levelSetWords throws`); }
        if (!words.length) faults.push(`seed ${s}: no level-set words`);
        const kv = keyVector(b.html);
        if (s % 2 === 0 && prev) pairs[lv].push({ same: kv ? kv === prev.kv : b.html === prev.html, keyed: !!kv });
        prev = { kv, html: b.html };
      }
      ok(!faults.length, `${id} L${lv} pages (${SEEDS} seeds): ${[...new Set(faults.map((x) => x.replace(/^seed \d+: /, '')))].slice(0, 4).join(' | ')} [${faults.length}]`);
    }
    const rf = riseFaults(id, sig);
    ok(!rf.length, rf.join(' | '));
    TELL[id] = { items, pairs, sig };
    const tf = tellFaults(id, items, SAME_PAGE_OK.has(id) ? {} : pairs);
    ok(!tf.length, tf.join(' | '));
  }
  console.log(`pages: ${pages} built and checked`);

  // 6a. poisons that need no browser, each against its clean control
  let poisons = 0, killed = 0;
  const judge = (name, faults, re) => { poisons++; const hit = faults.some((x) => re.test(x)); if (hit) killed++; ok(hit, `POISON ${name} survived (${faults.slice(0, 2).join(' | ') || 'no fault'})`); };
  const clean = (name, faults) => ok(!faults.length, `CONTROL ${name} is not clean: ${faults.slice(0, 2).join(' | ')}`);
  const page = (id, lv, s = 1) => buildPage(types[id] || loadType(id), lv, s);
  if (!NO_POISON) {
    const C = () => JSON.parse(JSON.stringify(B));
    clean('C0 the bank', bankFaults(C()));
    let b = C(); b.TRUSTED.find((x) => /secret that makes/.test(x[0]))[1] = true; judge('B1 a worried secret called trusted', bankFaults(b), /TRUSTED .*the bank says trusted/);
    b = C(); b.TRUSTED[0][1] = false; judge('B2 listening called not trusted', bankFaults(b), /TRUSTED .*the bank says not trusted/);
    b = C(); b.TRUSTED_DO[0][1] = b.TRUSTED_DO[0][2][0]; judge('B3 keeping a worried secret made the answer', bankFaults(b), /TRUSTED_DO .*the bank says Keep/);
    b = C(); b.FAIR[0][1] = true; judge('B4 a closer fan called fair', bankFaults(b), /FAIR "Ana.*the bank says fair/);
    b = C(); b.FAIR[1][1] = false; judge('B5 a fair test called unfair', bankFaults(b), /FAIR "Ben.*the bank says not fair/);
    b = C(); b.MOVES[0].kind = 'goods'; judge('B6 a family called goods', bankFaults(b), /MOVES family: the gate says people/);
    b = C(); b.MOVES[1].how = ['vehicles/airplane', 'an airplane']; judge('B7 bananas by the wrong way', bankFaults(b), /MOVES bananas: travels by/);
    b = C(); b.MOVES[2].why = b.MOVES[0].why; judge('B8 a reason of another thing', bankFaults(b), /MOVES letter: the reason/);
    b = C(); b.PLACES.hilo.facts[4][2] = 'Families use orange marigolds to remember people they loved.'; judge('B9 a fact of Oaxaca given to Hilo', bankFaults(b), /PLACES hilo celebration: .* is oaxaca/);
    b = C(); b.PHOTO_PLACES[1].reason = 'high up'; judge('B10 the rain forest high up', bankFaults(b), /PHOTO_PLACES rainforest: the gate says on the equator/);
    b = C(); b.PHOTO_PLACES[1].lat = 30; judge('B11 the rain forest off the equator', bankFaults(b), /rainforest: not on the equator/);
    b = C(); [b.STAGES[1], b.STAGES[3]] = [b.STAGES[3], b.STAGES[1]]; judge('B12 the life stages out of order', bankFaults(b), /STAGES: not in the order/);
    b = C(); b.PLACES_WHY[0][2] = 'people like tall houses'; judge('B13 a because that is not the card\'s reason', bankFaults(b), /PLACES_WHY arctic/);
    // the page checks
    const spoil = (built, fn) => { const $ = cheerio.load(built.html, null, false); fn($); return { ...built, html: $.html() }; };
    const PF = (id, lv, built) => pageFaults(id, lv, built, null);
    const swapRight = ($, it) => { const w = it.find('[data-c3-right="0"]').first(); it.find('[data-c3-right="1"]').attr('data-c3-right', '0'); w.attr('data-c3-right', '1'); it.attr('data-c3-key', w.attr('data-c3-opt')); };
    const cl = page('K-773', 3); clean('C1 K-773 L3', PF('K-773', 3, cl));
    judge('P1 a wrong option made right (two right options)', PF('K-773', 3, spoil(cl, ($) => { $('[data-c3-item="do"]').find('[data-c3-right="0"]').first().attr('data-c3-right', '1'); })), /not one right option \(2\)/);
    judge('P2 the right option made wrong (no right option)', PF('K-773', 3, spoil(cl, ($) => { $('[data-c3-item="do"]').find('[data-c3-right="1"]').attr('data-c3-right', '0'); })), /not one right option \(0\)/);
    judge('P3 a key that is not the right option', PF('K-773', 3, spoil(cl, ($) => { $('[data-c3-item="do"]').attr('data-c3-key', 'Try to forget about it.'); })), /is not the right option/);
    judge('P4 a worried secret marked trusted, key and all', PF('K-773', 3, spoil(cl, ($) => { const it = $('[data-c3-item^="t"][data-c3-key="not"]').first(); swapRight($, it); })), /is not the gate's answer "not"/);
    judge('P5 an item without its key', PF('K-773', 3, spoil(cl, ($) => { $('[data-c3-item]').first().attr('data-c3-key', ''); })), /no key/);
    judge('P6 an option twice', PF('K-773', 3, spoil(cl, ($) => { const o = $('[data-c3-item="do"]').find('[data-c3-opt]'); $(o[1]).attr('data-c3-opt', $(o[2]).attr('data-c3-opt')); })), /an option twice/);
    judge('P7 British "tick" on the page', PF('K-773', 3, spoil(cl, ($) => { $('.t2-read').first().append(' Tick the box.'); })), /British "tick"/);
    const cc = page('K-772', 1); clean('C2 K-772 L1', PF('K-772', 1, cc));
    judge('P8 a picture not in the library', PF('K-772', 1, spoil(cc, ($) => { $('[data-c3-pic]').first().attr('data-c3-pic', 'fruits/unicornfruit'); })), /not in the library/);
    judge('P9 a black-and-white picture among colour', PF('K-772', 1, spoil(cc, ($) => { $('[data-c3-pic]').first().attr('data-c3-pic', 'apparel bw/cap'); })), /colour and black-and-white/);
    judge('P10 a missing value printed', PF('K-772', 1, spoil(cc, ($) => { $('.t4-cap').first().append(' NaN'); })), /missing value/);
    judge('P11 a picture taken from a group (the count no longer the key)', PF('K-772', 1, spoil(cc, ($) => { $('[data-t4-group="1"] [data-t4-thing]').last().parent().remove(); })), /is not the gate's answer|draws \d+, says/);
    judge('P12 a counting box missing under its picture', PF('K-772', 1, spoil(cc, ($) => { $('[data-t4-group="1"] [data-t4-tag]').last().remove(); })), /pictures and \d+ boxes/);
    const cm = page('K-768', 3); clean('C3 K-768 L3', PF('K-768', 3, cm));
    judge('P13 the gone picture keyed as one still in the row', PF('K-768', 3, spoil(cm, ($) => { swapRight($, $('[data-c3-item="gone"]')); })), /gone: the key .* is not the gate's answer/);
    judge('P14 the swapped pair keyed wrong', PF('K-768', 3, spoil(cm, ($) => { const it = $('[data-c3-item="swap"]'); const o = it.find('[data-c3-opt]'); const flip = (e) => $(e).attr('data-c3-right', $(e).attr('data-c3-right') === '1' ? '0' : '1'); o.each((i, e) => flip(e)); it.attr('data-c3-key', o.map((i, e) => $(e).attr('data-c3-right')).get().join('')); })), /swap: the key .* is not the gate's answer/);
    const cn = page('K-774', 2); clean('C4 K-774 L2', PF('K-774', 2, cn));
    judge('P15 a talking child keyed as listening', PF('K-774', 2, spoil(cn, ($) => { const it = $('[data-c3-item="listening"]'); const w = it.find('[data-c3-right="0"]').first(); w.attr('data-c3-right', '1'); it.attr('data-c3-key', it.find('[data-c3-opt]').map((i, e) => $(e).attr('data-c3-right')).get().join('')); })), /listening: the key .* is not the gate's answer/);
    judge('P16 a listening child drawn with an open mouth', PF('K-774', 2, spoil(cn, ($) => { $('[data-c3-right="1"] svg[data-t4-pose]').first().attr('data-t4-mouth', 'open'); })), /posed listen shows eyes speaker, mouth open/);
    const cl5 = page('K-775', 3); clean('C5 K-775 L3', PF('K-775', 3, cl5));
    judge('P17 a picture keyed with a color the teacher never says', PF('K-775', 3, spoil(cl5, ($) => { const it = $('[data-c3-item]').first(); it.attr('data-c3-key', it.attr('data-c3-key') === 'purple' ? 'red' : 'purple'); })), /is not the gate's answer/);
    judge('P18 a direction that names a picture not on the page', PF('K-775', 3, { ...cl5, extra: cl5.extra.map((p) => ({ ...p, bodyHtml: p.bodyHtml.replace(/(data-c3-read="1"[^>]*>)/, '$1Color the scarf red.\n') })) }), /names "scarf", not a picture/);
    const ct = page('G1-802', 2); clean('C6 G1-802 L2', PF('G1-802', 2, ct));
    judge('P19 the timeline numbers out of order', PF('G1-802', 2, spoil(ct, ($) => { const a = $('[data-c3-item="o1"]'), z = $('[data-c3-item="o2"]'); const k = a.attr('data-c3-key'); a.attr('data-c3-key', z.attr('data-c3-key')); z.attr('data-c3-key', k); })), /o\d: the key .* is not the gate's answer/);
    judge('P20 the later time keyed as first', PF('G1-802', 2, spoil(ct, ($) => { swapRight($, $('[data-c3-item="f1"]')); })), /f1: the key .* is not the gate's answer/);
    const cp = page('G2-777', 2); clean('C7 G2-777 L2', PF('G2-777', 2, cp));
    judge('P21 a fact sent to the wrong place', PF('G2-777', 2, spoil(cp, ($) => { const it = $('[data-c3-item="p1"]'); it.attr('data-c3-key', it.attr('data-c3-key') === 'A' ? 'B' : 'A'); })), /p1: the key .* is not the gate's answer/);
    judge('P22 a fact asked that is not on its card', PF('G2-777', 2, spoil(cp, ($) => { const r = $('[data-t4-fact]').first(); const [k] = r.attr('data-t4-fact').split(':'); $(`[data-t4-placecard="${k}"] .t2-read`).text('Nothing here.'); })), /is asked but not on the card/);
    const cv = page('G2-778', 2); clean('C8 G2-778 L2', PF('G2-778', 2, cv));
    judge('P23 the wrong way to travel keyed', PF('G2-778', 2, spoil(cv, ($) => { swapRight($, $('[data-c3-item="h1"]')); })), /h1: the key .* is not the gate's answer/);
    judge('P24 the reason of another thing keyed', PF('G2-778', 2, spoil(cv, ($) => { swapRight($, $('[data-c3-item="w1"]')); })), /w1: the key .* is not the gate's answer/);
    judge('P25 ideas called people', PF('G2-778', 2, spoil(cv, ($) => { swapRight($, $('[data-c3-item="k1"]')); })), /k1: the key .* is not the gate's answer/);
    const cf = page('G3-841', 3); clean('C9 G3-841 L3', PF('G3-841', 3, cf));
    judge('P26 an unfair test keyed fair', PF('G3-841', 3, spoil(cf, ($) => { swapRight($, $('[data-c3-item^="fair"]').first()); })), /fair1: the key .* is not the gate's answer/);
    judge('P27 the fair class test keyed as the unfair one', PF('G3-841', 3, spoil(cf, ($) => { const it = $('[data-c3-item="q1"]'); const r = it.find('[data-c3-right="1"]'); const w = it.find('[data-c3-right="0"]').first(); r.attr('data-c3-right', '0'); w.attr('data-c3-right', '1'); it.attr('data-c3-key', w.attr('data-c3-opt')); })), /q1: the key .* is not the gate's answer/);
    judge('P28 a redo with another fan distance', PF('G3-841', 3, spoil(cf, ($) => { const it = $('[data-c3-item="redo"]'); it.attr('data-c3-key', it.attr('data-c3-key').replace(/\d+ cm/, '5 cm')); })), /redo: the key .* is not the gate's answer/);
    const cg = page('G3-842', 2); clean('C10 G3-842 L2', PF('G3-842', 2, cg));
    judge('P29 a photo given the wrong spot', PF('G3-842', 2, spoil(cg, ($) => { const it = $('[data-c3-item="s1"]'); it.attr('data-c3-key', it.attr('data-c3-key') === 'A' ? 'B' : 'A'); })), /s1: the key .* is not the gate's answer/);
    judge('P30 the wrong reason keyed for a photo', PF('G3-842', 2, spoil(cg, ($) => { swapRight($, $('[data-c3-item="r1"]')); })), /r1: the key .* is not the gate's answer/);
    const co = page('K-769', 2); clean('C11 K-769 L2 (open)', PF('K-769', 2, co));
    judge('P31 a record part with a right answer', PF('K-769', 2, spoil(co, ($) => { $('[data-t2-record]').first().append('<span data-c3-opt="x" data-c3-right="1"></span>'); })), /record part carries a right answer/);
    judge('P32 an open page whose teacher page does not say "no wrong answer"', PF('K-769', 2, { ...co, extra: co.extra.map((p) => ({ ...p, bodyHtml: p.bodyHtml.replace(/no wrong answer/gi, 'one answer') })) }), /does not say there is no wrong answer/);
    // the tells
    const tc = TELL[Object.keys(TELL).find((x) => TELL[x].items.filter((i) => !i.fixed).length >= 200)] || { items: [], pairs: {} };
    if (tc.items.length) clean('C12 the tells of a clean type', tellFaults('T', tc.items, tc.pairs));
    const many = Array.from({ length: 120 }, (_, i) => ({ opts: ['one answer', 'two answer', 'six answer'], right: i % 3, fixed: false }));
    clean('C13 an even spread', tellFaults('T', many, {}));
    judge('T1 the right option always first', tellFaults('T', many.map((x) => ({ ...x, right: 0 })), {}), /sits at place 1 of/);
    judge('T2 the right option never first', tellFaults('T', many.map((x) => ({ ...x, right: 1 + (x.right % 2) })), {}), /sits at place 1 of .* in 0 %/);
    judge('T3 the right option always the longest', tellFaults('T', Array.from({ length: 120 }, () => ({ opts: ['a short one', 'a much longer right answer here', 'tiny one'], right: 1, fixed: false })), {}), /is the longest in 100 %/);
    judge('T4 one sorting column nearly always right', tellFaults('T', Array.from({ length: 100 }, () => ({ opts: ['fair', 'not fair'], right: 0, fixed: true })), {}), /"fair" is right in 100 %/);
    judge('T5 copies 1 and 2 alike', tellFaults('T', [], { 1: [{ same: true, keyed: true }, { same: false, keyed: true }] }), /copies 1 and 2 carry the same key pattern/);
    judge('T6 later copies alike', tellFaults('T', [], { 2: [{ same: false, keyed: true }].concat(Array.from({ length: 20 }, (_, i) => ({ same: i < 10, keyed: true }))) }), /later pairs of copies/);
    const sg = TELL['G2-778'] && TELL['G2-778'].sig;
    if (sg) {
      clean('C14 the levels of a clean type', riseFaults('T', { 1: sg[1], 2: sg[2], 3: { ...sg[2], choose: sg[2].choose * 2 } }));
      judge('T7 level 2 the same page as level 1', riseFaults('T', { ...sg, 2: sg[1] }), /level 2 asks no more than level 1/);
      judge('T8 level 3 asks less than level 2', riseFaults('T', { ...sg, 3: { choose: 0, produce: 0, words: 0, own: 0, open: 0, pics: 0, draw: 0, n: 1 } }), /level 3 asks no more than level 2/);
    }
    const sm = TELL['K-768'] && TELL['K-768'].sig;
    if (sm) { clean('C15 the content rise of K-768', riseFaults('K-768', sm)); judge('T9 a content level whose pages are the level below', riseFaults('K-768', { ...sm, 3: sm[2] }), /should rise by its content/); }
  }

  // 5. render
  let swept = 0;
  if (!NO_RENDER) {
    const puppeteer = require(require.resolve('puppeteer', { paths: [WG] }));
    const { renderInstance } = require(path.join(WG, 'render', 'render-instance.js'));
    const OUTD = path.join(require('os').tmpdir(), 'verify-curr-en-t4');
    fs.mkdirSync(OUTD, { recursive: true });
    const browser = await puppeteer.launch({ headless: 'new' });
    const pg = await browser.newPage();
    const swap = async (html, extra) => {
      await pg.evaluate((h, xs) => { document.querySelector('main.ws-body').innerHTML = h; const ex = [...document.querySelectorAll('[data-lcs-extra-page]')]; ex.forEach((e, i) => { const body = e.querySelector('main') || e; if (xs[i] != null && body) body.innerHTML = xs[i]; }); }, html, extra || []);
      await pg.evaluate(() => Promise.all([...document.images].map((im) => (im.complete ? 1 : new Promise((r) => { im.onload = im.onerror = r; })))));
      await pg.evaluate(() => document.fonts.ready.then(() => 1));
    };
    const strsOf = (id, t, lv) => withLevelInstruction(resolveStrings(id, 'en', t), id, lv, 'en');
    try {
      for (const id of POISON_ONLY ? [] : Object.keys(types)) {
        const t = types[id];
        for (const lv of [1, 2, 3]) {
          for (let v = 1; v <= 2; v++) {
            const base = `${id}-L${lv}-v${v}`;
            let r; try { r = await renderInstance({ type: t, theme: null, difficulty: lv, locale: 'en', strings: strsOf(id, t, lv), variant: v, page: pg, outDir: OUTD, baseName: base }); } catch (e) { ok(false, `${base}: ${e.message}`); continue; }
            const bad = [].concat(r.qa.lints || [], r.qa.verify || []);
            ok(!bad.length, `${base}: ${bad.slice(0, 3).join(' | ')}`);
            for (const x of fs.readdirSync(OUTD).filter((n) => n.startsWith(base))) try { fs.unlinkSync(path.join(OUTD, x)); } catch (e) {}
          }
          const seen = new Set(); const faults = [];
          for (let s = 1; s <= SWEEP; s++) {
            const b = buildPage(t, lv, s);
            const h = crypto.createHash('sha1').update(b.html + JSON.stringify(b.extra.map((x) => x.bodyHtml))).digest('hex');
            if (seen.has(h)) continue; seen.add(h);
            await swap(b.html, b.extra.map((x) => x.bodyHtml));
            for (const x of await t.verify(pg)) faults.push(`seed ${s}: ${x}`);
          }
          swept += seen.size;
          ok(!faults.length, `${id} L${lv} layout sweep (${seen.size} distinct): ${faults.slice(0, 4).join(' | ')}`);
        }
        process.stdout.write(id + ' ');
      }
      // 6b. render poisons: a page spoiled in the browser must fail its verify, each against the clean page
      if (!NO_POISON) {
        let t, base, baseX;
        const set = async (id, lv) => { t = types[id] || loadType(id); await renderInstance({ type: t, theme: null, difficulty: lv, locale: 'en', strings: strsOf(id, t, lv), variant: 1, page: pg, outDir: OUTD, baseName: 'poison-' + id }); base = await pg.evaluate(() => document.querySelector('main.ws-body').innerHTML); baseX = await pg.evaluate(() => [...document.querySelectorAll('[data-lcs-extra-page]')].map((e) => (e.querySelector('main') || e).innerHTML)); clean(`R0 the clean ${id} L${lv} page`, await t.verify(pg)); };
        const RP = async (name, fn, re) => { await swap(base, baseX); await pg.evaluate(fn); judge(name, await t.verify(pg), re); };
        await set('K-772', 1);
        await RP('R1 a picture shrunk to 20 px', () => { const im = document.querySelector('[data-dk^="c3-t4-"] img'); im.style.width = '20px'; im.style.height = '20px'; im.style.minWidth = '0'; }, /a picture 20 px wide/);
        await RP('R2 the page too tall (a part grown by 300 px)', () => { const c = document.querySelector('[data-t4-group]').closest('[data-dk-box], .l2-card') || document.querySelector('[data-t4-group]'); c.style.marginTop = '300px'; }, /stack is \d+ px|exceeds|footer|overflow|beyond|starts \d+ px below/);
        await RP('R3 a counting box pushed away from its picture', () => { const tg = document.querySelector('[data-t4-tag]'); tg.style.marginLeft = '60px'; }, /not right under its picture/);
        await RP('R4 a number box below 34 px', () => { const b = document.querySelector('[data-t4-tag]'); b.style.width = '20px'; b.style.height = '20px'; }, /a number box \d+ px/);
        await set('K-772', 3);
        await RP('R5 two counted pictures on top of each other', () => { const th = [...document.querySelectorAll('[data-t4-group="1"] [data-t4-thing]')]; const a = th[0].closest('[style*="position:absolute"]'), b = th[1].closest('[style*="position:absolute"]'); b.style.left = a.style.left; b.style.top = a.style.top; }, /two pictures overlap/);
        await set('K-774', 1);
        await RP('R6 a drawn child below 80 px', () => { const s = document.querySelector('svg[data-t4-pose]'); s.setAttribute('width', '60'); s.style.width = '60px'; }, /a drawn child \d+ px wide/);
        await set('K-768', 1);
        await RP('R7 a preschool picture option below 80 px', () => { const s = document.querySelector('.t2-pick'); s.style.width = '50px'; s.style.height = '50px'; s.style.overflow = 'hidden'; s.style.flexShrink = '0'; s.querySelectorAll('img').forEach((i) => { i.style.width = '64px'; i.style.height = '64px'; }); }, /a picture option \d+ px \(preschool/);
        await RP('R8 an item moved above the fold', () => { const it = document.querySelector('[data-c3-item="gone"]'); document.querySelector('[data-t4-remember]').prepend(it); }, /gone: above the fold/);
        await set('K-769', 1);
        await RP('R9 a drawing box too low for a crayon', () => { const d = document.querySelector('[data-c3-draw]'); d.style.height = '50px'; d.style.minHeight = '0'; d.style.flex = 'none'; }, /a drawing box \d+ px tall/);
        await set('G2-777', 3);
        await RP('R10 a writing row too low for a child', () => { const r = document.querySelector('[data-dk-writerow]'); r.style.height = '20px'; r.style.overflow = 'hidden'; }, /a writing row \d+ px tall/);
        await RP('R11 a reading line below its size', () => { document.querySelector('.t2-read').style.fontSize = '11px'; }, /a reading line below 16/);
        await set('G2-778', 1);
        await RP('R12 a check box below 22 px', () => { document.querySelector('.c3-opt svg').style.width = '12px'; }, /check box below 22/);
        await RP('R13 an option twice in one item', () => { const o = document.querySelectorAll('[data-c3-item]')[0].querySelectorAll('[data-c3-opt]'); o[1].dataset.c3Opt = o[0].dataset.c3Opt; }, /an option twice/);
      }
    } finally { await browser.close(); try { fs.rmSync(OUTD, { recursive: true, force: true }); } catch (e) {} }
    console.log(`\nrender + layout sweep: ${swept} distinct pages (seeds 1..${SWEEP})`);
  }
  if (!NO_POISON) console.log(`poisons: ${killed} of ${poisons} killed`);
  console.log(`\n${fails.length ? 'FAIL' : 'PASS'} — ${pass} assertions passed, ${fails.length} failed (${((Date.now() - t0) / 1000).toFixed(0)} s)`);
  for (const x of fails.slice(0, Number(process.env.GATE_SHOW || 40))) console.log('  x ' + String(x).slice(0, 400));
  process.exit(fails.length ? 1 : 0);
})();
