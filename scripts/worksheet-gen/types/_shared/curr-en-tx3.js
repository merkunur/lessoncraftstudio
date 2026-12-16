/**
 * curr-en-tx3.js — the factory of the English Texas batch TX3 (Daily Teaching System, 2026-12-15): the K-3 science and
 * math pages the Texas TEKS (19 TAC 111 Mathematics, incl. the personal financial literacy strand; 19 TAC 112 Science)
 * still needed after the coordinator's triage of every open expectation (lcs-stage-d/stage-f/curr-en/tx-c2/LINES-TX3.md,
 * 96 lines). Ids K-820 …, G1-860 …, G2-840 …, G3-905 …. American English only (another locale refuses); themeless; PDF
 * only. Every text, fact and picture stands in the banks data/curr-en/tx3-k.js, tx3-g1.js, tx3-g2.js, tx3-g3.js (merged
 * by data/curr-en/tx3.js): one entry per type, with its parts and its plan (which part each level shows).
 *
 * The parts of batch TX1/TX2 (a box to learn from, cards to sort, problems with three answers, picture choices, matches,
 * steps to number, a place to write or draw) stand here as there (curr-en-tx2.js keeps its parts private, so this
 * factory carries its own copy, with the review rulings of TX1 built in: every copy's prompt has its own key, a choose
 * part is all chips or all check boxes and its heading says which, a step heading is a question).
 *
 * New: the COMPUTED parts of math and of the science pages that read a table or a drawing. Each draws its numbers from
 * the seed, prints them, and computes the key; the row carries data-tx-calc="<json>" (the numbers and the form), and the
 * gate (qa/verify-curr-en-tx3.js) computes every key again from that json AND checks the printed text carries the
 * numbers. Never a typed answer.
 *   cmp       K: two numerals to 20, the greater (or the less) one; "is greater than / less than / equal to"
 *   story10   K: a story within 10 read aloud, an empty ten-frame to fill, the number sentence (its answer, its sign,
 *             or all of it), and the way the child solved it circled (no key)
 *   pgraph    K: a set of pictures to count, a picture graph to fill (one box each), the most, the fewest, how many more
 *   faces     K: the flat shape a solid object would stamp (and back: the object that has a given face)
 *   rocks     K: two or three drawn rocks, the one that is big / rough / round / pink … (each drawn so a child sees it)
 *   strat     G1: a fact within 20 with the picture of a strategy (make a ten, a double, hops on or back): the answer and
 *             the strategy the picture shows; level 3 adds facts the child solves their own way
 *   storyfit  G1/G2: the story that fits a number sentence (one fits; one has the other operation, one other numbers),
 *             and the child's own story for a sentence (no key for the story, a key for the answer)
 *   quick     G1: quick-look cards (ten-frames, double ten-frames, number cubes): how many, how it was seen, how many more
 *             make 10 or 20
 *   countstrip G1: number strips forward and backward from any start, 1-120
 *   glt, nline G2: a number greater or less than one up to 1,200 (to choose, or the child's own with < or >); letters on
 *             an open number line
 *   parts     G2: one whole cut into 2, 3, 4, 6, 8 equal parts: the larger part, the order, "the more parts, the smaller"
 *   wp        G2: one- and two-step story problems within 1,000 (templates of the bank, numbers from the seed)
 *   unknown   G2: story problems with the start, the change or the result unknown, a bar model, the equation that fits
 *   msr       G1/G2: a thing measured with two units (cubes, paper clips, craft sticks; inch tiles and foot rulers;
 *             centimeter cubes and 10-centimeter rods): both counts, which unit needed more (fewer), and why
 *   graph     G2: a bar graph or a pictograph: the sentence the graph shows, a prediction, how many more
 *   savings   G2: a savings table week by week, the week a goal is reached; deposits and withdrawals with the balance
 *   pv        G3: place value to 100,000 (expanded form, the number from its expanded form, ten times the place to the
 *             right, compare with >, < or =, order)
 *   mult      G3: two-digit times one-digit with an area model and partial products, then the standard algorithm
 *   times     G3: "k times as many as n" as a comparison bar model and an expression
 *   ufrac     G3: a fraction as a sum of unit fractions, and a sum of unit fractions as a fraction
 *   solids    G3: the six solids of 3.6.A by name, curved surface, faces, edges, vertices
 *   plan      G2/G3: savings plans (how many weeks to a goal, who reaches it first); credit (paying back with interest)
 *   weather   G3: a weather table of four Texas cities on one day: warmest, coldest, how much warmer, where it rained,
 *             where the wind came from
 *
 * Kindergarten: the teacher reads the box, every card and every question aloud; the child circles a face, a word the
 * teacher names or a picture, or writes a number. Grades 1-3: the child reads.
 *
 * Built by import on the T3 kit (curr-en-t3-kit.js → curr-en-t2-kit.js → lit-de-3c-kit.js, su-de-1-kit.js) and
 * dk-kinder.js; drawings in curr-en-tx3-art.js. None of these files is changed. Every page runs dk-kinder's page check
 * (the stack 620-740 px, nothing colliding or running out of its card), the DE-3c check and tx3VerifyInPage below.
 *
 * Marks (never printed): data-c3-item + data-c3-key on every closed item, data-c3-opt + data-c3-right on its options;
 * an item with no options is a box the child writes a number or a letter in (its key is the answer); data-tx-fixed on an
 * item whose options are always the same list in the same order (sorting words, signs); data-t2-record on a part with no
 * right or wrong answer; data-tx-part="<kind>:<pool>" on each part; data-tx-calc on the row of a computed question.
 */
'use strict';
const DK = require('./dk-kinder.js');
const X = require('./curr-en-t3-kit.js');
const BANK = require('../../data/curr-en/tx3.js');
const ART = require('./curr-en-tx3-art.js');
const { K, T, W, IW, esc, vNo, picture, readBox, chipItem, optItem, faceOpt, block, places, placed, patterned, teacherPage } = X;

const GRADE = (id) => (id.startsWith('K-') ? 'k' : id.startsWith('G1-') ? 'g1' : id.startsWith('G2-') ? 'g2' : 'g3');
const FS = { k: 17, g1: 17, g2: 16, g3: 16 };
const take = (rng, a, n) => rng.shuffle(a.slice()).slice(0, n);
const byCopy = (list, ctx, off = 0) => list[(vNo(ctx) - 1 + off) % list.length];
const head = (s, size = 17) => K.head(s, '', `font-size:${size}px;line-height:${size + 4}px`);
/** a sentence line (it wraps; the page check holds it to four lines) */
const ln = (text, w, size) => `<span class="t2-read" data-dk-box data-tx-line="1" style="width:${Math.round(w)}px;font-size:${size}px;line-height:${size + 6}px;display:inline-block">${esc(text)}</span>`;
/** a numbered row card that grows with the page */
const row1 = (n, inner, attrs = '') => K.card(`<div style="display:flex;align-items:center;gap:12px;width:100%">${K.num(n)}${inner}</div>`, W, 'auto', attrs, 'display:flex;align-items:center;padding:5px 14px;flex:1 1 auto;');
const list = (rows, attrs, gap = 6) => `<div ${attrs} style="display:flex;flex-direction:column;gap:${gap}px;flex:1 1 auto;width:${W}px">${rows.join('')}</div>`;
/** the heading of a part: numbered when the page has two parts or more */
const partHead = (st, s) => (st.numbered ? X.part(++st.partNo, s, 17) : X.lead(s, 17));
const CHIP = (w) => Math.round(String(w).length * 8.9 + 30);
const chipsW = (opts) => opts.reduce((a, o) => a + CHIP(o), 0) + 12 * (opts.length - 1);
const shortOpts = (opts) => opts.every((o) => String(o).length <= 24);
const ROW_IN = IW - 28 - 12;   // the inner width of a numbered row after its number
const plural = (w) => (/[^aeiou]y$/.test(w) ? w.slice(0, -1) + 'ies' : /(s|ch|sh)$/.test(w) ? w + 'es' : w + 's');
const pname = (p) => { if (ART.isArt(p)) return ART.artLabel(p); const m = /^(one|many):/.exec(p); const noun = String(p).replace(/^(one|many):/, '').split('/')[1].replace(/_\d+$/, '').replace(/_/g, ' '); return m ? (m[1] === 'many' ? 'three ' + plural(noun) : 'one ' + noun) : noun; };
const fmt = (n) => Number(n).toLocaleString('en-US');

/** a picture: a library picture, or one of the batch's own drawings ('art:<name>', curr-en-tx3-art.js) */
const pic = (p, size) => (ART.isArt(p) ? K.art(ART.drawArt(p, size), `data-tx-art="${esc(ART.artName(p))}"`) : picture(p, size));
const pickPic = (p, right, size, pad = 6) => `<span class="t2-pick" data-dk-box data-c3-opt="${esc(String(p))}" data-c3-right="${right ? 1 : 0}" style="padding:${pad}px">${pic(p, size)}</span>`;
const picItemX = (id, pics, rightIdx, size, gap = 14, extra = '') => `<div data-c3-item="${esc(id)}" data-c3-key="${esc(String(pics[rightIdx]))}" style="display:flex;align-items:center;gap:${gap}px;flex-shrink:0;${extra}">${pics.map((p, i) => pickPic(p, i === rightIdx, size)).join('')}</div>`;
/** an option that is a drawing (a rock, a flat shape, a solid): the option id names it */
const pickSvg = (oid, svgHtml, right, pad = 5) => `<span class="t2-pick" data-dk-box data-c3-opt="${esc(oid)}" data-c3-right="${right ? 1 : 0}" style="padding:${pad}px">${K.art(svgHtml)}</span>`;
const svgItem = (id, opts, rightIdx, gap = 14, extra = '') => `<div data-c3-item="${esc(id)}" data-c3-key="${esc(opts[rightIdx][0])}" style="display:flex;align-items:center;gap:${gap}px;flex-shrink:0;${extra}">${opts.map(([oid, s], i) => pickSvg(oid, s, i === rightIdx)).join('')}</div>`;

/* ---------------------------------------------------------------- small builders of the computed parts */
const word = (s, size = 22, extra = '') => `<span class="t2-word" data-dk-box style="font-size:${size}px;line-height:${size + 6}px;${extra}">${esc(s)}</span>`;
/** a box the child writes a number (or a letter) in: an item with its key and no options */
const nbox = (id, key, w = 58, h = 42) => `<span data-tx-nbox="1" data-c3-item="${esc(id)}" data-c3-key="${esc(String(key))}" style="line-height:0;display:inline-block;flex-shrink:0">${K.box(w, h)}</span>`;
/** a box for the child's own number (no key) */
const ownBox = (w = 96, h = 42) => `<span data-t2-record="1" style="line-height:0;display:inline-block;flex-shrink:0">${K.box(w, h)}</span>`;
const hrow = (inner, gap = 10, extra = '') => `<div style="display:flex;align-items:center;gap:${gap}px;${extra}">${inner}</div>`;
const vcol = (inner, gap = 5, extra = '') => `<div style="display:flex;flex-direction:column;gap:${gap}px;align-items:flex-start;${extra}">${inner}</div>`;
const calcAttr = (o) => `data-tx-calc="${esc(JSON.stringify(o))}"`;
/** fixed-order options (a sorting word, a sign): the item says so, for the gate's tells */
const fixedChips = (id, words, rightIdx, extra = '') => chipItem(id, words, rightIdx, extra).replace('<div data-c3-item=', '<div data-tx-fixed="1" data-c3-item=');
const numCard = (n, size = 32) => `<span class="t2-word" data-dk-box data-tx-num="${esc(String(n))}" style="display:inline-flex;align-items:center;justify-content:center;min-width:58px;height:54px;padding:0 8px;box-sizing:border-box;border:2.5px solid ${T.teal};border-radius:12px;background:#FFFFFF;font-family:'Baloo 2',cursive;font-size:${size}px;line-height:${size + 4}px">${esc(String(n))}</span>`;
const recChips = (words, size = 15) => `<div data-t2-record="1" style="display:flex;gap:8px;flex-wrap:wrap">${words.map((w) => X.recChip(w, `height:32px;padding:0 10px;font-size:${size}px`)).join('')}</div>`;
/** three different numbers near the right one (never 0 or below, never the right one) */
function nearNums(rng, right, spread = [1, 2, -1, -2, 10, -10], n = 2) {
  const out = [];
  for (const d of rng.shuffle(spread.slice())) { const v = right + d; if (v > 0 && v !== right && !out.includes(v)) out.push(v); if (out.length === n) break; }
  return out;
}
/** places for the right answers, then the options (numbers are written as numbers) */
function numItem(id, rng, right, wrong, at, fmtFn = String) { const o = placed(right, wrong, at).map(fmtFn); return chipItem(id, o, at); }

/* ================================================================ the bank, normalized */
const norm = {
  sort: (S) => ({ ...S, cards: S.cards.map((c) => (Array.isArray(c) ? { t: c[0], c: c[1], pic: c[2] || null } : c)) }),
  choose: (C) => ({ ...C, items: C.items.map((x) => (Array.isArray(x) ? { s: x[0], right: x[1], wrong: x.slice(2) } : x)) }),
  pick: (P) => ({ ...P, items: P.items.map((x) => (Array.isArray(x) ? { q: x[0], right: x[1], wrong: x.slice(2) } : x)) }),
  match: (M) => ({ ...M, items: M.items.map((x) => (Array.isArray(x) ? { a: x[0], b: x[1], pic: x[2] || null, also: x[3] || [] } : { also: [], ...x })) }),
};
const KIND = (name) => name.replace(/\d+$/, '');
function normBank(raw) {
  const b = { ...raw };
  for (const [k, v] of Object.entries(raw)) if (norm[KIND(k)] && v && typeof v === 'object') b[k] = norm[KIND(k)](v);
  return b;
}
function typeBank(id) {
  const raw = BANK[id];
  if (!raw) throw new Error('curr-en-tx3: no bank for ' + id);
  return normBank(raw);
}

/* ================================================================ the parts of TX1/TX2 */
function learnPart(B, pool, g) {
  const L = B[pool];
  const size = g === 'k' ? 17 : 16;
  if (!L.pic || !ART.isArt(L.pic)) return { html: readBox({ title: L.title, lines: L.lines, pic: L.pic || null, size, lh: size + 7, picSize: 96, attrs: `data-tx-part="${pool}"` }) };
  const tw = W - 32 - (96 + 14);
  const body = L.lines.map((l, i) => `<div class="t2-read" data-dk-box data-t2-line="${i + 1}" style="width:${tw}px;font-size:${size}px;line-height:${size + 7}px">${esc(l)}</div>`).join('');
  return { html: K.card(`<div style="display:flex;flex-direction:column;gap:2px"><span class="t2-title" data-dk-box data-t2-texttitle="1" style="font-size:${size + 4}px;line-height:${size + 9}px">${esc(L.title)}</span>${body}</div>${pic(L.pic, 96)}`,
    W, 'auto', `data-t2-text="1" data-tx-part="${pool}"`, 'display:flex;align-items:center;justify-content:space-between;gap:14px;padding:8px 14px;') };
}

/** cards to sort into two to five groups (K: faces for good / not good, or word chips the teacher names) */
function sortPart(B, pool, n, g, rng, st) {
  const S = B[pool], k = S.cols.length;
  let cards = null;
  for (let t = 0; t < 400 && !cards; t++) {
    let counts;
    // S.free (a German bank, 2026-12-16): two groups may also stand 3:1, else four cards only ever come as ABBA / BAAB
    if (S.free && k === 2 && n >= 4) { const a = rng.int(1, n - 1); counts = [a, n - a]; } else {
      counts = Array(k).fill(Math.floor(n / k));
      rng.shuffle([...Array(k).keys()]).slice(0, n - counts.reduce((a, b) => a + b, 0)).forEach((i) => counts[i]++);
    }
    const pick = [];
    let ok = true;
    S.cols.forEach((c, ci) => { const av = S.cards.filter((x) => x.c === ci && !st.used.has(x.t)); if (av.length < counts[ci]) ok = false; else pick.push(...take(rng, av, counts[ci])); });
    if (!ok) continue;
    const order = rng.shuffle(pick);
    if (k === 2 && n >= 4 && patterned(order.map((x) => x.c === 0))) continue;
    if (k >= 3 && order.some((x, i) => i >= 2 && x.c === order[i - 1].c && x.c === order[i - 2].c)) continue;
    cards = order;
  }
  if (!cards) throw new Error(`curr-en-tx3 ${st.id}: the ${pool} cards cannot fill ${n} rows`);
  cards.forEach((c) => st.used.add(c.t));
  const fs = FS[g];
  const faces = g === 'k' && k === 2 && !S.chips;
  const optW = faces ? 2 * 56 + 16 : chipsW(S.cols);
  const rows = cards.map((c, i) => {
    const id = `${pool}${i + 1}`;
    const ps = c.pic ? (g === 'k' ? 64 : 56) : 0;
    const opts = faces ? `<div data-tx-fixed="1" data-c3-item="${id}" data-c3-key="${c.c === 0 ? 'good' : 'not'}" style="display:flex;gap:16px;margin-left:auto;flex-shrink:0">${faceOpt('good', c.c === 0, 44)}${faceOpt('not', c.c === 1, 44)}</div>`
      : fixedChips(id, S.cols, c.c, 'margin-left:auto;flex-wrap:nowrap');
    let tw = ROW_IN - (ps ? ps + 12 : 0) - 12 - optW - 6;
    const stacked = tw < Math.min(190, (c.t || '').length * 8.8 + 12);
    if (stacked) tw = ROW_IN - (ps ? ps + 12 : 0) - 4;
    const text = c.t ? ln(c.t, tw, fs) : '';
    const inner = (ps ? pic(c.pic, ps) : '') + (stacked ? `<div style="display:flex;flex-direction:column;gap:5px;align-items:flex-start">${text}${opts.replace('margin-left:auto;', '')}</div>` : text + opts);
    st.key.push(`${st.keyNo++}. ${c.t || c.pic} → ${faces ? (c.c === 0 ? 'happy face (' + S.cols[0] + ')' : 'sad face (' + S.cols[1] + ')') : S.cols[c.c]}`);
    st.items.push(c.t || c.pic);
    return row1(i + 1, inner);
  });
  const leadText = S.lead || (faces ? `Circle the happy face for ${S.cols[0]}. Circle the sad face for ${S.cols[1]}.` : `Circle ${S.cols.map((c) => `“${c}”`).join(k === 2 ? ' or ' : ', ').replace(/, (“[^”]+”)$/, ', or $1')} for each card.`);
  return { html: partHead(st, leadText) + list(rows, `data-tx-part="sort:${pool}"`), grow: true };
}

function chooseRows(st, pool, items, n, g, rng, ask, chips) {
  const k = Math.min(3, 1 + Math.min(...items.map((x) => x.wrong.length)));
  const at = places(rng, n, k);
  const fs = FS[g];
  return items.map((x, i) => {
    const id = `${pool}${i + 1}`;
    const opts = placed(x.right, take(rng, x.wrong, k - 1), at[i]);
    let q = x.q || ask;
    let inner;
    // an item may carry a picture of the thing it is about (bank: pic), drawn left of its words
    const ps = x.pic ? 60 : 0, cw = ROW_IN - (ps ? ps + 12 : 0);
    if (chips) {
      if (q) q = q.replace(/^Check /, 'Circle ');
      inner = `<div style="display:flex;flex-direction:column;gap:5px;align-items:flex-start">${ln(x.s, cw - 4, fs)}${q ? head(q, 15) : ''}${chipItem(id, opts, at[i])}</div>`;
    } else {
      if (q) q = q.replace(/^Circle /, 'Check ');
      inner = `<div style="display:flex;flex-direction:column;gap:4px;align-items:flex-start">${ln(x.s, cw - 4, fs)}${q ? head(q, 15) : ''}${optItem(id, opts, at[i], cw - 34, fs - 1)}</div>`;
    }
    if (ps) inner = hrow(pic(x.pic, ps) + inner, 12);
    st.key.push(`${st.keyNo++}. ${x.right}`);
    st.items.push(x.s);
    return row1(i + 1, inner);
  });
}
const poolChips = (items) => items.every((x) => { const o = [x.right, ...x.wrong]; return shortOpts(o) && chipsW(o.sort((a, b) => b.length - a.length).slice(0, Math.min(3, o.length))) <= ROW_IN - 40; });
const verbLead = (lead, chips, k) => (lead || (k === 2 ? 'Read each one. Circle the better answer.' : 'Read each question. Check the best answer.')).replace(/\b(Circle|Check)\b/, chips ? 'Circle' : 'Check');

/** the right answers of a part are spread: each right answer the pool has comes floor(n/d) to ceil(n/d) times (d = the
 * pool's different right answers), so no answer stands twice while another never comes (a child cannot pass by
 * elimination, nor learn "up" and get every item) — review TX3 2026-12-15 */
function balanced(items, pool, n) {
  const rights = [...new Set(pool.map((x) => String(x.right)))];
  const d = Math.min(rights.length, n), lo = Math.floor(n / d), hi = Math.ceil(n / d);
  const cnt = {};
  items.forEach((x) => { cnt[x.right] = (cnt[x.right] || 0) + 1; });
  const present = Object.keys(cnt);
  if (present.some((r) => cnt[r] > hi)) return false;
  return rights.length > n ? present.length === n : rights.every((r) => (cnt[r] || 0) >= lo);
}
function choosePart(B, pool, n, g, rng, st) {
  const C = B[pool];
  let items = [];
  const avail = C.items.filter((x) => !st.used.has(x.s));
  for (let t = 0; t < 400 && items.length < n; t++) { items = take(rng, avail, n); if (new Set(items.map((x) => x.s)).size < items.length || new Set(items.map((x, i) => x.g || 'q' + i)).size < items.length || (t < 300 && !balanced(items, avail, n))) items = []; }
  if (items.length < n) throw new Error(`curr-en-tx3 ${st.id}: the ${pool} problems cannot fill ${n} rows`);
  items.forEach((x) => st.used.add(x.s));
  const chips = C.boxes ? false : poolChips(C.items);
  const k = Math.min(3, 1 + Math.min(...items.map((x) => x.wrong.length)));
  const rows = chooseRows(st, pool, items, n, g, rng, C.ask, chips);
  return { html: partHead(st, verbLead(C.lead, chips, k)) + list(rows, `data-tx-part="choose:${pool}"`), grow: true };
}

function pickPart(B, pool, n, g, rng, st) {
  const P = B[pool];
  let items = [];
  const avail = P.items.filter((x) => !st.used.has(x.q));
  for (let t = 0; t < 400 && items.length < n; t++) { items = take(rng, avail, n); if (new Set(items.map((x) => x.q)).size < items.length || new Set(items.map((x, i) => x.g || 'q' + i)).size < items.length || (t < 300 && !balanced(items, avail, n))) items = []; }
  if (items.length < n) throw new Error(`curr-en-tx3 ${st.id}: the ${pool} picture choices cannot fill ${n} rows`);
  items.forEach((x) => st.used.add(x.q));
  const k = Math.min(...items.map((x) => 1 + x.wrong.length), 3);
  const at = places(rng, n, k);
  const ps = P.size || 70;
  const rows = items.map((x, i) => {
    const id = `${pool}${i + 1}`;
    const pics = placed(x.right, take(rng, x.wrong, k - 1), at[i]);
    const pw = k * (ps + 16) + 14 * (k - 1);
    st.key.push(`${st.keyNo++}. ${x.q} → ${pname(x.right)}`);
    st.items.push(x.q);
    return row1(i + 1, ln(x.q, ROW_IN - pw - 16, FS[g]) + picItemX(id, pics, at[i], ps, 14, 'margin-left:auto'));
  });
  return { html: partHead(st, P.lead || 'Listen to each question. Circle the right picture.') + list(rows, `data-tx-part="pick:${pool}"`), grow: true };
}

function matchPart(B, pool, n, g, rng, st) {
  const M = B[pool];
  let items = null;
  for (let t = 0; t < 200 && !items; t++) {
    const p = take(rng, M.items.filter((x) => !st.used.has(x.a)), n);
    if (p.length < n) break;
    if (new Set(p.map((x) => x.b)).size !== n) continue;
    items = p;
  }
  if (!items) throw new Error(`curr-en-tx3 ${st.id}: the ${pool} matches cannot fill ${n} rows`);
  items.forEach((x) => st.used.add(x.a));
  const at = places(rng, n, 3);
  const all = [...new Set(M.items.map((x) => x.b).concat(M.extra || []))];
  const fs = FS[g];
  const optsOf = items.map((x, i) => placed(x.b, take(rng, (M.wrongFrom === 'extra' ? M.extra : all).filter((b) => b !== x.b && !x.also.includes(b)), 2), at[i]));
  const chipsAll = optsOf.every((o) => shortOpts(o));
  const rows = items.map((x, i) => {
    const id = `${pool}${i + 1}`;
    const opts = optsOf[i];
    const ps = x.pic ? 56 : 0;
    const ow = chipsAll ? chipsW(opts) : 0;
    let tw = ROW_IN - (ps ? ps + 12 : 0) - 12 - ow - 6;
    const side = chipsAll && tw >= 200;
    if (!side) tw = ROW_IN - (ps ? ps + 12 : 0) - 4;
    const text = ln(x.a, tw, fs);
    const o = chipsAll ? chipItem(id, opts, at[i], side ? 'margin-left:auto;flex-wrap:nowrap' : '') : optItem(id, opts, at[i], tw - 30, fs - 1);
    st.key.push(`${st.keyNo++}. ${x.a} → ${x.b}`);
    st.items.push(x.a);
    return row1(i + 1, (ps ? pic(x.pic, ps) : '') + (side ? text + o : `<div style="display:flex;flex-direction:column;gap:5px;align-items:flex-start">${text}${o}</div>`));
  });
  return { html: partHead(st, String(M.lead).replace(/\b(Circle|Check)\b/, chipsAll ? 'Circle' : 'Check')) + list(rows, `data-tx-part="match:${pool}"`), grow: true };
}

function orderPart(B, pool, g, rng, ctx, st) {
  const O = byCopy(B[pool].lists, ctx);
  const n = O.steps.length;
  let ord;
  for (let t = 0; t < 100; t++) { ord = rng.shuffle([...Array(n).keys()]); if (ord.some((x, i) => x !== i) && !(n > 3 && ord.every((x, i) => x === n - 1 - i))) break; }
  const fs = FS[g];
  const rows = ord.map((si, r) => K.card(`<div style="display:flex;align-items:center;gap:14px;width:100%"><div data-c3-item="${pool}${r + 1}" data-c3-key="${si + 1}" style="line-height:0;flex-shrink:0">${K.box(40, 40)}</div>${O.pics ? (O.pics[si] ? pic(O.pics[si], 52) : '<span style="width:52px;flex-shrink:0"></span>') : ''}${ln(O.steps[si], ROW_IN - 40 - (O.pics ? 64 : 0), fs)}</div>`, W, 'auto', '', 'display:flex;align-items:center;padding:5px 14px;flex:1 1 auto;'));
  st.key.push(`${st.keyNo}. ${O.head} ` + ord.map((si) => si + 1).join(', ') + ' (top to bottom)');
  st.keyNo++;
  st.items.push(O.head);
  const nums = Array.from({ length: n }, (_, i) => i + 1);
  return { html: partHead(st, `${O.head} Write ${nums.slice(0, -1).join(', ')} and ${n} in the boxes to put the ${O.what || 'steps'} in order.`) + list(rows, `data-tx-part="order:${pool}"`), grow: true };
}

function writePart(B, pool, g, ctx, st) {
  const F = byCopy(B[pool].frames, ctx);
  const h = g === 'g3' ? 40 : 44;
  st.open.push(F.accept);
  return { html: block(`${head(F.prompt, 16)}${K.writeRows(F.rows || 2, IW, h, 4)}`, `data-t2-record="1" data-tx-part="write:${pool}"`, true, 'l2-card', 'justify-content:flex-start;') };
}
function drawPart(B, pool, ctx, st) {
  const D = byCopy(B[pool].frames, ctx);
  st.open.push(D.accept);
  return { html: block(`${head(D.prompt, 16)}${K.drawBox(IW, D.h || 150, '', '', `flex:1 1 auto;min-height:${D.h || 150}px;`)}`, `data-t2-record="1" data-tx-part="draw:${pool}"`, true, 'l2-card', 'justify-content:flex-start;') };
}
/** a talk card: sentence starters to say aloud with a partner, a box for one note (no right or wrong answer) */
function talkPart(B, pool, g, ctx, st) {
  const Tk = byCopy(B[pool].cards, ctx);
  st.open.push(Tk.accept);
  const size = g === 'k' ? 18 : 17;
  const lines = Tk.starters.map((s) => `<div style="display:flex;align-items:center;gap:10px"><span class="t2-word" data-dk-box style="font-size:20px;color:${T.teal}">💬</span><span class="t2-read" data-dk-box style="width:${IW - 40}px;font-size:${size}px;line-height:${size + 7}px">${esc(s)}</span></div>`).join('');
  const note = Tk.note ? `${head(Tk.note, 16)}${K.writeRows(Tk.rows || 1, IW, g === 'g3' ? 40 : 44, 4)}` : '';
  return { html: block(`${head(Tk.title, 17)}${lines}${note}`, `data-t2-record="1" data-tx-part="talk:${pool}"`, true, 'l2-card', 'justify-content:flex-start;') };
}

/* ================================================================ the computed parts */
const GEN = {};
/** a computed part whose rows are of two kinds of choice (word chips and check boxes) prints as two parts, each under its
 * own heading (a heading says Circle over chips and Check over boxes); the rows of each are numbered from 1, the item ids
 * stay as built. ents: [{ inner, attrs, grp: 'A' | 'B' }]; mid: what stands between the heading of A and its rows */
function twoParts(st, leadA, leadB, ents, attrs, mid = '') {
  const A = ents.filter((e) => e.grp === 'A'), Bs = ents.filter((e) => e.grp !== 'A');
  const rowsOf = (es) => list(es.map((e, i) => row1(i + 1, e.inner, e.attrs || '')), attrs);
  if (!A.length || !Bs.length) return partHead(st, A.length ? leadA : leadB) + mid + rowsOf(ents);
  return partHead(st, leadA) + mid + rowsOf(A) + partHead(st, leadB) + rowsOf(Bs);
}
/** the levels at which a computed part prints as two parts (the page then numbers its headings) */
function splitsAt(B, name, lv) {
  const P = B[name], L = P && P.lv && P.lv[lv], k = KIND(name);
  if (!L) return false;
  if (k === 'pv') return !!L.expand && !!(L.standard || L.relate || L.compare || L.order);
  if (k === 'msr') return !!L.why;
  if (k === 'graph') return !!L.concl && !!(L.more || L.predict);
  if (k === 'ramp') return L.asks.includes('means') && L.asks.some((a) => a !== 'means');
  return false;
}

/* ---------------------------------------------------------------- K: compare two numbers */
const REL = ['greater than', 'less than', 'equal to'];
const relOf = (a, b) => (a > b ? REL[0] : a < b ? REL[1] : REL[2]);
GEN.cmp = function (B, pool, lv, g, rng, ctx, st) {
  const P = B[pool], L = P.lv[lv];
  const rels = L.ask === 'say' ? (L.eq ? REL : REL.slice(0, 2)) : null;
  const cycle = rels ? rng.shuffle(Array.from({ length: L.n }, (_, i) => rels[i % rels.length])) : null;
  const mixes = rng.shuffle(Array.from({ length: L.n }, (_, i) => (i % 2 ? 'less' : 'greater')));
  const seen = new Set();
  const rows = [];
  for (let i = 0; i < L.n; i++) {
    let a, b;
    for (let t = 0; t < 200; t++) {
      a = rng.int(L.min || 1, L.max);
      if (cycle && cycle[i] === REL[2]) b = a;
      else {
        b = L.close ? a + rng.pick([-3, -2, -1, 1, 2, 3]) : rng.int(L.min || 1, L.max);
        if (b === a || b < (L.min || 1) || b > L.max) continue;
        if (cycle && relOf(a, b) !== cycle[i]) [a, b] = [b, a];
      }
      if (!seen.has(a + ',' + b)) break;
    }
    seen.add(a + ',' + b);
    const id = `${pool}${i + 1}`;
    const cards = L.ask === 'say' ? hrow(numCard(a) + numCard(b), 12) : '';
    let item, keyTxt;
    if (L.ask === 'say') {
      const r = relOf(a, b);
      item = vcol(ln(`${a} is ____ ${b}.`, 200, FS[g] + 2) + fixedChips(id, rels, rels.indexOf(r), 'flex-wrap:nowrap'));
      keyTxt = `${a} is ${r} ${b}`;
    } else {
      // the two number cards are the options; the row says which one to circle (greater or less, mixed)
      const want = L.ask === 'mix' ? mixes[i] : L.ask;
      const right = want === 'less' ? Math.min(a, b) : Math.max(a, b);
      const cardsOpt = `<div data-c3-item="${id}" data-c3-key="${right}" style="display:flex;gap:16px;flex-shrink:0">${[a, b].map((v) => `<span class="t2-pick" data-dk-box data-c3-opt="${v}" data-c3-right="${v === right ? 1 : 0}" style="padding:4px">${numCard(v, 34)}</span>`).join('')}</div>`;
      item = hrow(cardsOpt + ln(`Circle the ${want} number.`, 300, FS[g] + 2), 22);
      keyTxt = `${right} (${want})`;
    }
    st.key.push(`${st.keyNo++}. ${a} and ${b} → ${keyTxt}`);
    st.items.push(`${a} and ${b}`);
    rows.push(row1(i + 1, cards + item, calcAttr({ f: 'cmp', a, b, ask: L.ask === 'mix' ? mixes[i] : L.ask })));
  }
  return { html: partHead(st, L.lead || P.lead) + list(rows, `data-tx-part="cmp:${pool}"`), grow: true };
};

/* ---------------------------------------------------------------- K: a story within 10, its model and number sentence */
GEN.story = function (B, pool, lv, g, rng, ctx, st) {
  const P = B[pool], L = P.lv[lv];
  const things = take(rng, P.things, L.n);
  const ops = rng.shuffle(Array.from({ length: L.n }, (_, i) => L.ops[i % L.ops.length]));
  const rows = things.map((th, i) => {
    const op = ops[i];
    let a, b;
    if (op === '+') { a = rng.int(2, 7); b = rng.int(2, 10 - a); } else { a = rng.int(4, 10); b = rng.int(2, a - 1); }
    const ans = op === '+' ? a + b : a - b;
    const id = `${pool}${i + 1}`;
    const text = (op === '+' ? th.add : th.sub).replace('{a}', a).replace('{b}', b) + ' ' + (op === '+' ? th.qadd : th.qsub);
    const sign = op === '+' ? '+' : '−';
    let eq;
    if (L.mode === 'sentence') eq = hrow(word(`${a} ${sign} ${b} =`, 26) + nbox(id + 'r', ans), 10);
    else if (L.mode === 'sign') eq = hrow(word(String(a), 26) + fixedChips(id + 's', ['+', '−'], op === '+' ? 0 : 1, 'flex-wrap:nowrap') + word(`${b} =`, 26) + nbox(id + 'r', ans), 10);
    else eq = hrow(nbox(id + 'a', a, 50) + fixedChips(id + 's', ['+', '−'], op === '+' ? 0 : 1, 'flex-wrap:nowrap') + nbox(id + 'b', b, 50) + word('=', 26) + nbox(id + 'r', ans), 8);
    const model = K.art(ART.tenFrame(0, { cell: 26, double: false }), 'data-tx-frame="1"');
    const how = vcol(K.small('How did you solve it? Circle.', '', 'font-size:14px') + recChips(op === '+' ? P.ways.add : P.ways.sub, 15), 3);
    const inner = vcol(hrow(pic(th.pic, 54) + ln(text, ROW_IN - 70, FS[g]), 12) + hrow(model + vcol(eq + how, 6), 16), 6);
    st.key.push(`${st.keyNo++}. ${L.mode === 'boxes' ? `${a} ${sign} ${b} = ${ans}${op === '+' && a !== b ? ` (or ${b} + ${a} = ${ans})` : ''}` : L.mode === 'sign' ? `${sign}, ${ans}` : ans}`);
    st.items.push(text.slice(0, 40));
    return row1(i + 1, inner, calcAttr({ f: 'story10', a, b, op, mode: L.mode }));
  });
  return { html: partHead(st, L.lead || P.lead) + list(rows, `data-tx-part="story:${pool}"`), grow: true };
};

/* ---------------------------------------------------------------- K: count, make a picture graph, read it */
GEN.pgraph = function (B, pool, lv, g, rng, ctx, st) {
  const P = B[pool], L = P.lv[lv];
  const set = byCopy(P.sets, ctx);
  const kinds = take(rng, set.kinds, L.k);
  const counts = take(rng, Array.from({ length: L.max }, (_, i) => i + 1).filter((x) => x >= (L.min || 1)), L.k);
  const total = counts.reduce((a, b) => a + b, 0);
  const cols = 9, rowsN = Math.ceil((total + 2) / cols);
  const cells = Array(cols * rowsN).fill(null);
  const bag = rng.shuffle(kinds.flatMap((k, i) => Array(counts[i]).fill(k.pic)));
  const free = rng.shuffle([...cells.keys()]).slice(0, bag.length).sort((x, y) => x - y);
  free.forEach((c, i) => { cells[c] = bag[i]; });
  const ps = 52;
  const grid = `<div data-tx-scatter="1" style="display:grid;grid-template-columns:repeat(${cols},${ps + 12}px);gap:4px;justify-content:center">${cells.map((p) => (p ? `<div style="display:flex;justify-content:center">${picture(p, ps)}</div>` : `<div style="width:${ps}px;height:${ps}px"></div>`)).join('')}</div>`;
  const scatter = K.card(grid, W, 'auto', calcAttr({ f: 'pgraph', counts: Object.fromEntries(kinds.map((k, i) => [k.pic, counts[i]])) }), 'display:flex;justify-content:center;padding:6px 8px;');
  const bh = L.max >= 7 ? 26 : 30;
  const graphCols = kinds.map((k, i) => `<div style="display:flex;flex-direction:column;align-items:center;gap:3px"><div data-c3-item="${pool}c${i + 1}" data-c3-key="${counts[i]}" style="display:flex;flex-direction:column-reverse;gap:3px">${Array.from({ length: L.max }, () => K.box(70, bh)).join('')}</div>${picture(k.pic, 44)}</div>`).join('');
  const graph = K.card(vcol(`<span class="t2-title" data-dk-box style="font-size:19px;line-height:24px">${esc(set.title)}</span>` + `<div style="display:flex;gap:26px;align-items:flex-end;border-bottom:3px solid ${T.ink};padding:0 10px 4px">${graphCols}</div>`, 4, 'align-items:center;width:100%'), W, 'auto', '', 'display:flex;padding:6px 14px;');
  kinds.forEach((k, i) => st.key.push(`${st.keyNo++}. ${k.w}: ${counts[i]} ${counts[i] === 1 ? 'box' : 'boxes'}`));
  const qs = [];
  const maxI = counts.indexOf(Math.max(...counts)), minI = counts.indexOf(Math.min(...counts));
  const at = places(rng, L.asks.length, L.k);
  L.asks.forEach((a, j) => {
    const id = `${pool}q${j + 1}`;
    if (a === 'most' || a === 'fewest') {
      const ri = a === 'most' ? maxI : minI;
      const opts = kinds.map((k) => k.pic);
      const right = opts[ri];
      const others = opts.filter((x) => x !== right);
      const pics = placed(right, others, at[j] % L.k);
      st.key.push(`${st.keyNo++}. ${a}: ${kinds[ri].w}`);
      qs.push(row1(j + 1, ln(`Which has the ${a}?`, 200, FS[g]) + picItemX(id, pics, pics.indexOf(right), 56, 14, 'margin-left:auto'), calcAttr({ f: 'pgraph-ask', ask: a })));
    } else {
      const [x, y] = [maxI, minI];
      const d = counts[x] - counts[y];
      const wr = nearNums(rng, d, [1, -1, 2]);
      const pos = rng.int(0, 2);
      st.key.push(`${st.keyNo++}. ${d} more ${kinds[x].w} than ${kinds[y].w}`);
      qs.push(row1(j + 1, ln(`How many more ${kinds[x].w} than ${kinds[y].w}?`, 300, FS[g]) + numItem(id, rng, d, wr, pos).replace('style="', 'style="margin-left:auto;'), calcAttr({ f: 'pgraph-more', a: kinds[x].pic, b: kinds[y].pic })));
    }
  });
  st.items.push(set.title);
  const lead2 = L.asks.length > 1 ? 'Look at your graph. Circle the answer to each question.' : 'Look at your graph. Circle the answer.';
  return { html: partHead(st, P.lead) + `<div data-tx-part="pgraph:${pool}" style="display:flex;flex-direction:column;gap:6px;width:${W}px">${scatter}${graph}</div>` + partHead(st, lead2) + list(qs, `data-tx-part="pgraphq:${pool}"`), grow: true };
};

/* ---------------------------------------------------------------- K: the flat shape on a solid */
GEN.faces = function (B, pool, lv, g, rng, ctx, st) {
  const P = B[pool], L = P.lv[lv];
  let objs = take(rng, P.objects.filter((o) => (L.from || ['pic']).includes(o.pic ? 'pic' : 'solid')), L.n);
  // a question asks for a face shape once: the things of a reverse part have different faces
  if (L.reverse) for (let t = 0; t < 50 && new Set(objs.map((o) => ART.SOLID_FACTS[o.solid].faceShapes.join())).size < objs.length; t++) objs = take(rng, P.objects.filter((o) => o.pic), L.n);
  if (objs.length < L.n) throw new Error(`curr-en-tx3 ${st.id}: too few objects for ${L.n} rows`);
  const at = places(rng, L.n, 3);
  const usedShapes = new Set();
  const rows = objs.map((o, i) => {
    const id = `${pool}${i + 1}`;
    const faces = ART.SOLID_FACTS[o.solid].faceShapes;
    if (L.reverse) {
      // which thing has a <shape> face? one thing has it, two do not
      const shape = faces.find((x) => !usedShapes.has(x)) || rng.pick(faces);
      usedShapes.add(shape);
      const others = take(rng, P.objects.filter((x) => x !== o && !ART.SOLID_FACTS[x.solid].faceShapes.includes(shape) && x.pic), 2);
      const pics = placed(o.pic, others.map((x) => x.pic), at[i]);
      st.key.push(`${st.keyNo++}. a ${shape} face → ${o.w}`);
      st.items.push(o.w);
      return row1(i + 1, ln(`Which one has a ${shape} face?`, ROW_IN - 3 * 82 - 44, FS[g]) + picItemX(id, pics, at[i], 64, 12, 'margin-left:auto'), calcAttr({ f: 'faces-rev', shape }));
    }
    const right = rng.pick(faces);
    const wrong = take(rng, ['circle', 'square', 'rectangle', 'triangle'].filter((s) => !faces.includes(s) && !(faces.includes('square') && s === 'rectangle') && !(faces.includes('rectangle') && s === 'square')), 2);
    const opts = placed(right, wrong, at[i]).map((s) => [s, ART.flat(s, 56)]);
    const thingPic = o.pic ? pic(o.pic, 70) : K.art(ART.solid(o.solid, 70), `data-tx-solidpic="${o.solid}"`);
    st.key.push(`${st.keyNo++}. ${o.w} → ${right}`);
    st.items.push(o.w);
    return row1(i + 1, thingPic + ln(o.pic ? `Dip ${o.w} in paint and stamp it. Which shape do you see?` : `Stamp a flat face of this solid. Which shape do you see?`, ROW_IN - 70 - 3 * 72 - 50, FS[g]) + svgItem(id, opts, at[i], 10, 'margin-left:auto'), calcAttr({ f: 'faces', solid: o.solid }));
  });
  return { html: partHead(st, L.lead || P.lead) + list(rows, `data-tx-part="faces:${pool}"`), grow: true };
};

/* ---------------------------------------------------------------- K: rocks by size, shape, color, texture */
const ROCK_PROPS = { size: ['big', 'small'], shape: ['round', 'flat', 'pointy'], color: ['gray', 'brown', 'pink', 'black', 'white'], texture: ['smooth', 'rough'] };
GEN.rocks = function (B, pool, lv, g, rng, ctx, st) {
  const P = B[pool], L = P.lv[lv];
  const asks = rng.shuffle(Array.from({ length: L.n }, (_, i) => L.asks[i % L.asks.length]));
  const seenQ = new Set();
  const rows = asks.map((ask, i) => {
    const id = `${pool}${i + 1}`;
    const props = ask.split('+');
    // the right rock has the asked value(s); each other rock lacks at least one of them
    let want;
    for (let t = 0; t < 60; t++) { want = Object.fromEntries(props.map((p) => [p, rng.pick(ROCK_PROPS[p])])); if (!seenQ.has(JSON.stringify(want))) break; }
    seenQ.add(JSON.stringify(want));
    const randRock = () => Object.fromEntries(Object.keys(ROCK_PROPS).map((p) => [p, rng.pick(ROCK_PROPS[p])]));
    const right = { ...randRock(), ...want };
    const others = [];
    for (let t = 0; t < 300 && others.length < L.k - 1; t++) {
      const r = randRock();
      // one property asked: the others all differ in it; two asked: the others share exactly one (a near miss)
      if (props.length === 1 && r[props[0]] === want[props[0]]) continue;
      // two asked: each other rock fits ONE clue, and not the same clue (so the child needs both clues) — review TX3
      if (props.length === 2 && (props.filter((p) => r[p] === want[p]).length !== 1 || r[props[others.length % 2]] !== want[props[others.length % 2]])) continue;
      if (props.length === 1 && props[0] !== 'size' && r.size !== right.size && rng.int(0, 1)) r.size = right.size;
      if (others.some((o) => JSON.stringify(o) === JSON.stringify(r))) continue;
      others.push(r);
    }
    const all = placed(right, others, rng.int(0, L.k - 1));
    const ri = all.indexOf(right);
    const opts = all.map((r, j) => [`rock ${String.fromCharCode(65 + j)}`, ART.rock(r, 78, i * 7 + j + 1)]);
    const q = `Which rock is ${props.map((p) => want[p]).join(' and ')}?`;
    st.key.push(`${st.keyNo++}. ${q} → rock ${String.fromCharCode(65 + ri)} (${props.map((p) => want[p]).join(', ')})`);
    st.items.push(q);
    return row1(i + 1, ln(q, ROW_IN - L.k * 98 - 20, FS[g] + 1) + svgItem(id, opts, ri, 12, 'margin-left:auto'), calcAttr({ f: 'rocks', want }));
  });
  return { html: partHead(st, L.lead || P.lead) + list(rows, `data-tx-part="rocks:${pool}"`), grow: true };
};

/* ---------------------------------------------------------------- G1: strategies within 20 */
const STRATS = ['make a ten', 'use a double', 'count on', 'count back'];
function dotsRows(a, b) {
  // a near double: a dots on top, b dots below (the extra dot of b in coral)
  const c = 22, w = Math.max(a, b) * c + 4, h = 2 * c + 8;
  let s = '';
  for (let i = 0; i < a; i++) s += `<circle cx="${2 + c / 2 + i * c}" cy="${2 + c / 2}" r="${c * 0.38}" fill="${T.teal}" stroke="${T.ink}" stroke-width="1.4"/>`;
  for (let i = 0; i < b; i++) s += `<circle cx="${2 + c / 2 + i * c}" cy="${6 + c + c / 2}" r="${c * 0.38}" fill="${i >= a ? '#F2784B' : T.teal}" stroke="${T.ink}" stroke-width="1.4"/>`;
  return ART.svg(w, h, `0 0 ${w} ${h}`, s, 'double-dots', `data-tx-rows="${a},${b}"`);
}
function hopsLine(from, n, back) {
  const lo = back ? from - n - 1 : from - 1, hi = back ? from + 1 : from + n + 1;
  const step = 40, w = (hi - lo) * step + 30, h = 74, x = (v) => 15 + (v - lo) * step, y = 50;
  let s = `<line x1="4" y1="${y}" x2="${w - 4}" y2="${y}" stroke="${T.ink}" stroke-width="2.4"/>`;
  for (let v = lo; v <= hi; v++) s += `<line x1="${x(v)}" y1="${y - 7}" x2="${x(v)}" y2="${y + 7}" stroke="${T.ink}" stroke-width="2"/>${ART.T(x(v), y + 16, v, 14)}`;
  // each hop ends in an arrowhead (right for count on, left for count back), along the curve's end tangent — review TX3
  for (let k = 0; k < n; k++) {
    const v0 = back ? from - k : from + k, v1 = back ? v0 - 1 : v0 + 1, cx = (x(v0) + x(v1)) / 2, ex = x(v1), ey = y - 8;
    s += `<path d="M${x(v0)},${ey} Q${cx},${y - 38} ${ex},${ey}" fill="none" stroke="#F2784B" stroke-width="2.6"/>`;
    const dx = ex - cx, dy = ey - (y - 38), L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L, al = 10, aw = 5.5;
    const p = (a, b) => `${ART.f1(a)},${ART.f1(b)}`;
    s += `<polygon data-tx-arrow="${back ? 'left' : 'right'}" points="${p(ex, ey)} ${p(ex - ux * al - uy * aw, ey - uy * al + ux * aw)} ${p(ex - ux * al + uy * aw, ey - uy * al - ux * aw)}" fill="#F2784B" stroke="#F2784B" stroke-width="1" stroke-linejoin="round"/>`;
  }
  s += `<circle cx="${x(from)}" cy="${y}" r="6" fill="${T.teal}"/>`;
  return ART.svg(w, h, `0 0 ${w} ${h}`, s, 'hops', `data-tx-hops="${from},${back ? -n : n}"`);
}
function stratFact(rng, model) {
  // a make-a-ten fact is never a double nor a near double (8 + 8 or 7 + 8 would also be "use a double") — review TX3
  if (model === 'ten') { const a = rng.int(7, 9); const b = rng.int(Math.max(2, 11 - a), Math.min(a - 2, 18 - a)); return { a, b, op: '+' }; }
  if (model === 'double') { const a = rng.int(3, 9); return { a, b: a + rng.pick([0, 1, 1]), op: '+' }; }
  if (model === 'on') { const a = rng.int(6, 16); return { a, b: rng.int(1, 3), op: '+' }; }
  const a = rng.int(9, 20); return { a, b: rng.int(1, 3), op: '−' };
}
GEN.strat = function (B, pool, lv, g, rng, ctx, st) {
  const P = B[pool], L = P.lv[lv];
  const models = rng.shuffle(L.models.slice());
  const rows = models.map((m, i) => {
    const id = `${pool}${i + 1}`;
    const f = stratFact(rng, m === 'own' ? rng.pick(['ten', 'double', 'on', 'back']) : m);
    const ans = f.op === '+' ? f.a + f.b : f.a - f.b;
    const fact = word(`${f.a} ${f.op} ${f.b} =`, 26);
    if (m === 'own') {
      st.key.push(`${st.keyNo++}. ${f.a} ${f.op} ${f.b} = ${ans} (any way the child shows)`);
      // the ways that fit THIS fact (15 − 2 has no double: count back two hops, 14, 13) — review TX3
      let ways;
      if (f.op === '−') ways = `count back ${f.b} ${f.b === 1 ? 'hop' : 'hops'}, ${Array.from({ length: f.b }, (_, j) => f.a - 1 - j).join(', ')}`;
      else ways = [f.a + f.b > 10 && Math.max(f.a, f.b) >= 7 ? 'make a ten' : null, Math.abs(f.a - f.b) <= 1 ? 'use a double' : null, `count on from ${Math.max(f.a, f.b)}`].filter(Boolean).join(' or ');
      st.open.push(`${f.a} ${f.op} ${f.b}: ${ways}, drawn and named (any other correct way the child shows is right too)`);
      st.items.push(`${f.a} ${f.op} ${f.b}`);
      const own = `<div data-t2-record="1" style="display:flex;flex-direction:column;gap:4px;width:${ROW_IN - 214}px">${K.small('Circle your way. Then draw it.', '', 'font-size:14px')}${recChips(STRATS, 15)}${K.drawBox(ROW_IN - 220, 64, '', '', 'min-height:64px')}</div>`;
      return row1(i + 1, hrow(vcol(hrow(fact + nbox(id + 'r', ans), 8), 4) + own, 14, 'width:100%;align-items:stretch'), calcAttr({ f: 'strat', a: f.a, b: f.b, op: f.op, model: 'own' }));
    }
    const pictureOf = m === 'ten' ? ART.tenFrame(f.a + f.b, { double: true, cell: 24, split: [f.a, f.b] }) : m === 'double' ? dotsRows(f.a, f.b) : hopsLine(f.a, f.b, m === 'back');
    const strat = { ten: 0, double: 1, on: 2, back: 3 }[m];
    st.key.push(`${st.keyNo++}. ${f.a} ${f.op} ${f.b} = ${ans}; the picture shows: ${STRATS[strat]}`);
    st.items.push(`${f.a} ${f.op} ${f.b}`);
    const inner = vcol(hrow(fact + nbox(id + 'r', ans) + K.art(pictureOf, `data-tx-model="${m}"`), 14) + hrow(K.small('The picture shows:', '', 'font-size:14px') + fixedChips(id + 's', STRATS, strat, 'flex-wrap:nowrap'), 8), 6);
    return row1(i + 1, inner, calcAttr({ f: 'strat', a: f.a, b: f.b, op: f.op, model: m }));
  });
  return { html: partHead(st, L.lead || P.lead) + list(rows, `data-tx-part="strat:${pool}"`), grow: true };
};

/* ---------------------------------------------------------------- G1/G2: the story that fits a number sentence; the child's own */
const VAL = (op, a, b) => (op === '+' ? a + b : a - b);
function storyText(t, who, a, b, op) {
  const s = (op === '+' ? t.add : t.sub).replace(/\{N\}/g, who.n).replace(/\{P\}/g, who.p).replace(/\{p\}/g, who.p.toLowerCase()).replace(/\{a\}/g, fmt(a)).replace(/\{b\}/g, fmt(b));
  return s;
}
function sentenceNums(rng, L) {
  for (let t = 0; t < 400; t++) {
    const op = rng.pick(L.ops);
    let a, b;
    if (L.range === 20) { if (op === '+') { a = rng.int(5, 15); b = rng.int(2, Math.min(9, 20 - a)); } else { a = rng.int(10, 20); b = rng.int(2, Math.min(9, a - 2)); } }
    else { if (op === '+') { a = rng.int(12, 70) * 10 + rng.int(0, 9); b = rng.int(10, Math.floor((999 - a) / 10)) * 10 + rng.int(0, 9); if (a + b > 999) continue; } else { a = rng.int(30, 99) * 10 + rng.int(0, 9); b = rng.int(10, Math.floor(a / 10) - 5) * 10 + rng.int(0, 9); } }
    if (op === '+' && a <= b) continue;   // the larger number first (a story "has a, gets b more")
    if (b < 2 || VAL(op, a, b) < 1) continue;
    return { op, a, b };
  }
  throw new Error('no sentence');
}
GEN.storyfit = function (B, pool, lv, g, rng, ctx, st) {
  const P = B[pool], L = P.lv[lv];
  const rows = [];
  const stories = take(rng, P.stories, L.fit + L.own);
  const people = rng.shuffle(P.people.slice());
  let n = 0;
  for (let i = 0; i < L.fit; i++) {
    const t = stories[i], who = people[i % people.length];
    const s = sentenceNums(rng, L);
    const right = storyText(t, who, s.a, s.b, s.op);
    const other = s.op === '+' ? '−' : '+';
    const w1 = (s.op === '+' && s.b > s.a) ? null : storyText(t, who, s.a, s.b, other);
    let b2 = s.b + rng.pick([1, 2, -1]); if (b2 < 2 || b2 === s.b || (s.op === '−' && b2 >= s.a)) b2 = s.b + 1;
    const w2 = storyText(t, who, s.a, b2, s.op);
    const wrong = [w1, w2].filter(Boolean);
    const at = rng.int(0, wrong.length);
    const opts = placed(right, wrong, at);
    const id = `${pool}${++n}`;
    const sent = `${fmt(s.a)} ${s.op} ${fmt(s.b)} = □`;
    st.key.push(`${st.keyNo++}. ${sent}: “${right}” → ${fmt(VAL(s.op, s.a, s.b))}`);
    st.items.push(sent);
    rows.push(row1(n, vcol(hrow(K.small('Which story fits', '', 'font-size:15px') + word(sent, 22), 8) + optItem(id, opts, at, ROW_IN - 34, FS[g] - 1), 5), calcAttr({ f: 'storyfit', a: s.a, b: s.b, op: s.op, b2, opts })));
  }
  for (let i = 0; i < L.own; i++) {
    const s = sentenceNums(rng, L);
    const id = `${pool}${++n}`;
    const ans = VAL(s.op, s.a, s.b);
    const mid = L.mid && i === L.own - 1;
    const c = s.op === '+' ? s.a + s.b : s.a - s.b;
    const sent = mid ? `${fmt(s.a)} ${s.op} □ = ${fmt(c)}` : `${fmt(s.a)} ${s.op} ${fmt(s.b)} = □`;
    const key = mid ? s.b : ans;
    st.key.push(`${st.keyNo++}. ${sent}: □ = ${fmt(key)}`);
    st.open.push(mid ? `any story for ${sent} where ${s.op === '+' ? `some are added to ${fmt(s.a)} to make ${fmt(c)}` : `some are taken from ${fmt(s.a)} and ${fmt(c)} are left`} (copy ${vNo(ctx)}, row ${n})` : `any story for ${sent} that ${s.op === '+' ? `puts ${fmt(s.a)} and ${fmt(s.b)} together` : `takes ${fmt(s.b)} from ${fmt(s.a)}`} (copy ${vNo(ctx)}, row ${n})`);
    st.items.push(sent);
    const rowsN = g === 'g1' ? 2 : 2;
    rows.push(row1(n, vcol(hrow(K.small('Write a story for', '', 'font-size:15px') + word(sent, 22) + K.small('Then solve it.', '', 'font-size:15px'), 8) +
      `<div data-t2-record="1" style="display:flex;flex-direction:column;gap:3px">${K.writeRows(rowsN, ROW_IN - 4, g === 'g1' ? 42 : 40, 3)}</div>` + hrow(K.small('□ =', '', 'font-size:17px') + nbox(id + 'r', key, 84), 8), 4), calcAttr({ f: 'storyown', a: s.a, b: s.b, op: s.op, mid: !!mid })));
  }
  return { html: partHead(st, L.lead || P.lead) + list(rows, `data-tx-part="storyfit:${pool}"`), grow: true };
};

/* ---------------------------------------------------------------- G1: quick looks */
GEN.quick = function (B, pool, lv, g, rng, ctx, st) {
  const P = B[pool], L = P.lv[lv];
  const kinds = rng.shuffle(Array.from({ length: L.n }, (_, i) => L.kinds[i % L.kinds.length]));
  const seen = new Set();
  const rows = kinds.map((kind, i) => {
    const id = `${pool}${i + 1}`;
    let n, art, saw, a, b;
    for (let t = 0; t < 100; t++) {
      if (kind === 'frame') { n = rng.int(L.ask === 'more' ? 3 : 6, L.ask === 'more' ? 9 : 10); a = 5; b = n - 5; }
      else if (kind === 'double') { n = rng.int(11, L.ask === 'more' ? 19 : 20); a = 10; b = n - 10; }
      else if (kind === 'dice') { n = rng.int(4, 6); [a, b] = { 4: [2, 2], 5: [4, 1], 6: [3, 3] }[n]; }
      else { a = rng.int(3, 6); b = rng.int(2, 6); n = a + b; }
      if (!seen.has(kind + n)) break;
    }
    seen.add(kind + n);
    art = kind === 'frame' ? ART.tenFrame(n, { cell: 30, double: false }) : kind === 'double' ? ART.tenFrame(n, { cell: 26, double: true }) : kind === 'dice' ? ART.dice(n, 66) : hrow(ART.dice(a, 62) + ART.dice(b, 62), 10);
    const pictureHtml = kind === 'twodice' ? `<div data-dk-box data-tx-dicepair="${a},${b}" style="line-height:0;flex-shrink:0;display:flex;gap:10px">${ART.dice(a, 62)}${ART.dice(b, 62)}</div>` : K.art(art);
    let second, keyTxt;
    if (L.ask === 'more') {
      const to = kind === 'double' ? 20 : 10;
      const r = to - n;
      const wr = nearNums(rng, r, [1, -1, 2]);
      const pos = rng.int(0, 2);
      second = vcol(K.small(`How many more make ${to}?`, '', 'font-size:15px') + numItem(id + 'm', rng, r, wr, pos), 3);
      keyTxt = `${n}; ${r} more make ${to}`;
    } else {
      const right = `${a} and ${b}`;
      const wrong = rng.shuffle([`${a} and ${b + 1}`, `${a - 1} and ${b}`, `${a} and ${Math.max(1, b - 1)}`].filter((x) => x !== right && x !== `${a} and ${b}`)).slice(0, 2);
      if (wrong[1] && wrong[1].split(' and ').reduce((s, x) => s + Number(x), 0) === n) wrong.pop();
      const pos = rng.int(0, wrong.length);
      second = vcol(K.small('I saw:', '', 'font-size:15px') + chipItem(id + 'w', placed(right, wrong, pos), pos, 'flex-wrap:nowrap'), 3);
      keyTxt = `${n}; seen as ${right}`;
    }
    st.key.push(`${st.keyNo++}. ${keyTxt}`);
    st.items.push(`${kind} ${n}`);
    return row1(i + 1, hrow(pictureHtml + vcol(hrow(K.small('How many?', '', 'font-size:15px') + nbox(id + 'n', n), 8) + second, 6), 18), calcAttr({ f: 'quick', kind, n, a, b, ask: L.ask || 'saw' }));
  });
  return { html: partHead(st, L.lead || P.lead) + list(rows, `data-tx-part="quick:${pool}"`), grow: true };
};

/* ---------------------------------------------------------------- G1: number strips forward and backward */
GEN.countstrip = function (B, pool, lv, g, rng, ctx, st) {
  const P = B[pool], L = P.lv[lv];
  const dirs = rng.shuffle(Array.from({ length: L.n }, (_, i) => (i % 2 ? -1 : 1)));
  const len = 7;
  const usedStarts = new Set();   // never the same strip twice on one page
  // L.reach: one strip on and one strip back reach 120 (the page says "up to 120") — review TX3
  const reachAt = L.reach ? [dirs.indexOf(1), dirs.indexOf(-1)] : [];
  const rows = dirs.map((d, i) => {
    const id = `${pool}${i + 1}`;
    let s;
    for (let t = 0; t < 200; t++) {
      if (reachAt.includes(i)) s = d > 0 ? 114 : rng.int(119, 120);
      else if (L.cross === 100) s = d > 0 ? rng.int(95, 99) : rng.int(101, 106);
      else if (L.cross === 120) s = d > 0 ? rng.int(108, 114) : rng.int(115, 120);
      else s = rng.int(L.lo, L.hi);
      const end = s + d * (len - 1);
      if (end < 1 || end > 120) continue;
      // a decade is crossed where the level asks it
      if (L.decade && Math.floor(s / 10) === Math.floor(end / 10)) continue;
      if (usedStarts.has(s)) continue;
      break;
    }
    usedStarts.add(s);
    const vals = Array.from({ length: len }, (_, k) => s + d * k);
    const blanks = new Set(take(rng, Array.from({ length: len - 1 }, (_, k) => k + 1), L.blanks));
    const cells = vals.map((v, k) => (blanks.has(k) ? nbox(`${id}-${k + 1}`, v, 64, 46) : `<span class="t2-word" data-dk-box style="display:inline-flex;align-items:center;justify-content:center;width:64px;height:46px;box-sizing:border-box;border:2px solid ${T.ink};border-radius:6px;background:${T.tealSoft};font-size:22px">${v}</span>`)).join('');
    st.key.push(`${st.keyNo++}. ${vals.join(', ')}`);
    st.items.push(`${s} ${d > 0 ? 'on' : 'back'}`);
    return row1(i + 1, vcol(K.small(d > 0 ? 'Count on →' : '← Count back', '', 'font-size:15px') + hrow(cells, 7), 4), calcAttr({ f: 'countstrip', s, d }));
  });
  return { html: partHead(st, L.lead || P.lead) + list(rows, `data-tx-part="countstrip:${pool}"`), grow: true };
};

/* ---------------------------------------------------------------- G2: greater and less, the open number line */
GEN.glt = function (B, pool, lv, g, rng, ctx, st) {
  const P = B[pool], L = P.lv[lv];
  const asks = rng.shuffle(Array.from({ length: L.n }, (_, i) => (i % 2 ? 'less' : 'greater')));
  const rows = asks.map((ask, i) => {
    const id = `${pool}${i + 1}`;
    const N = rng.int(L.own ? 120 : 160, L.own ? 1150 : 1100);
    if (L.own) {
      st.key.push(`${st.keyNo++}. ${fmt(N)} ${ask === 'greater' ? '<' : '>'} the child's number (any number ${ask} than ${fmt(N)}${ask === 'greater' ? ', up to 1,200' : ''})`);
      st.open.push(`any whole number ${ask} than ${fmt(N)} (row ${i + 1})`);
      st.items.push(fmt(N));
      return row1(i + 1, vcol(ln(`Write a number ${ask} than ${fmt(N)}. Then write < or > in the small box.`, ROW_IN - 4, FS[g]) + hrow(word(fmt(N), 24) + nbox(id + 's', ask === 'greater' ? '<' : '>', 46, 42) + ownBox(110, 44), 12), 5), calcAttr({ f: 'glt-own', N, ask }));
    }
    const right = ask === 'greater' ? N + rng.pick([1, 3, 9, 10, 20, 50, 100]) : N - rng.pick([1, 3, 9, 10, 20, 50, 100]);
    const wrongPool = ask === 'greater' ? [N - 1, N - 10, N - 100, N - 9, N] : [N + 1, N + 10, N + 100, N + 9, N];
    const wrong = take(rng, wrongPool.filter((v) => v > 0 && v <= 1200 && v !== right), 2);
    const pos = rng.int(0, 2);
    st.key.push(`${st.keyNo++}. ${ask} than ${fmt(N)} → ${fmt(right)}`);
    st.items.push(fmt(N));
    return row1(i + 1, vcol(ln(`Which number is ${ask} than ${fmt(N)}?`, ROW_IN - 4, FS[g]) + numItem(id, rng, right, wrong, pos, fmt), 5), calcAttr({ f: 'glt', N, ask }));
  });
  return { html: partHead(st, L.lead || P.lead) + list(rows, `data-tx-part="glt:${pool}"`), grow: true };
};
GEN.nline = function (B, pool, lv, g, rng, ctx, st) {
  const P = B[pool], L = P.lv[lv];
  const [a, b, step] = rng.pick(L.lines);
  let vals;
  for (let t = 0; t < 500; t++) {
    vals = take(rng, Array.from({ length: (b - a) / step - 1 }, (_, i) => a + (i + 1) * step), 4).sort((x, y) => x - y);
    if (vals.every((v, i) => i === 0 || v - vals[i - 1] >= (b - a) * 0.16) && vals[0] - a >= (b - a) * 0.08 && b - vals[3] >= (b - a) * 0.08) break;
  }
  const letters = rng.shuffle(['A', 'B', 'C', 'D']);
  const marks = vals.map((v, i) => ({ L: letters[i], v }));
  const drawing = K.art(ART.openLine(a, b, marks, IW - 20), `data-tx-line="${a},${b}"`);
  const qs = take(rng, marks, L.n);
  const rows = qs.map((m, i) => {
    const id = `${pool}${i + 1}`;
    if (L.value && i === qs.length - 1) {
      const wrong = take(rng, vals.filter((v) => v !== m.v), 2);
      const pos = rng.int(0, 2);
      st.key.push(`${st.keyNo++}. letter ${m.L} → ${fmt(m.v)}`);
      st.items.push('letter ' + m.L);
      return row1(i + 1, hrow(ln(`Which number is at letter ${m.L}?`, 260, FS[g]) + numItem(id, rng, m.v, wrong, pos, fmt), 12), calcAttr({ f: 'nline-val', L: m.L }));
    }
    st.key.push(`${st.keyNo++}. ${fmt(m.v)} → letter ${m.L}`);
    st.items.push(fmt(m.v));
    return row1(i + 1, hrow(ln(`Which letter shows ${fmt(m.v)}?`, 260, FS[g]) + fixedChips(id, ['A', 'B', 'C', 'D'], ['A', 'B', 'C', 'D'].indexOf(m.L), 'flex-wrap:nowrap'), 12), calcAttr({ f: 'nline', v: m.v }));
  });
  const card = K.card(drawing, W, 'auto', `data-tx-nline="1"`, 'display:flex;justify-content:center;padding:6px 10px;');
  return { html: partHead(st, L.lead || P.lead) + card + list(rows, `data-tx-part="nline:${pool}"`), grow: true };
};

/* ---------------------------------------------------------------- G2: the more parts, the smaller each part */
const PARTNAME = { 2: 'one half', 3: 'one third', 4: 'one fourth', 6: 'one sixth', 8: 'one eighth' };
GEN.parts = function (B, pool, lv, g, rng, ctx, st) {
  const P = B[pool], L = P.lv[lv];
  const rows = [];
  let html = '';
  let k = 0;
  if (L.strips) {
    const dens = take(rng, L.dens || P.dens || [2, 4, 8], L.strips);
    const letters = ['A', 'B', 'C', 'D'].slice(0, L.strips);
    const strips = dens.map((d, i) => `<div style="display:flex;align-items:center;gap:8px">${K.art(ART.fracStrip(d, 1, 420, 40, letters[i]))}</div>`).join('');
    html += K.card(vcol(strips, 6), W, 'auto', calcAttr({ f: 'parts-strips', dens, letters }), 'display:flex;justify-content:center;padding:6px 14px;');
    const big = letters[dens.indexOf(Math.min(...dens))], small = letters[dens.indexOf(Math.max(...dens))];
    for (const ask of ['largest', 'smallest']) {
      const r = ask === 'largest' ? big : small;
      st.key.push(`${st.keyNo++}. the ${ask} shaded part: strip ${r}`);
      st.items.push(`strips ${dens.join(',')} ${ask}`);
      rows.push(row1(++k, hrow(ln(`Which strip has the ${ask} shaded part?`, 330, FS[g]) + fixedChips(`${pool}${k}`, letters, letters.indexOf(r), 'flex-wrap:nowrap'), 12), calcAttr({ f: 'parts-ask', ask })));
    }
    if (L.order) {
      const ord = letters.slice().sort((x, y) => dens[letters.indexOf(x)] - dens[letters.indexOf(y)]);
      st.key.push(`${st.keyNo++}. largest to smallest: ${ord.join(', ')}`);
      rows.push(row1(++k, vcol(ln('Write the letters in order, from the largest shaded part to the smallest.', ROW_IN - 4, FS[g]) + hrow(ord.map((x, j) => nbox(`${pool}${k}-${j + 1}`, x, 52, 44)).join(word('>', 22)), 8), 5), calcAttr({ f: 'parts-order' })));
    }
  }
  if (L.words) {
    const things = take(rng, P.wholes, L.words);
    things.forEach((th) => {
      const [d1, d2] = take(rng, P.dens || [2, 4, 8], 2);
      const ask = rng.pick(['larger', 'smaller']);
      const right = ask === 'larger' ? Math.min(d1, d2) : Math.max(d1, d2);
      const opts = [PARTNAME[d1], PARTNAME[d2]];
      const id = `${pool}${++k}`;
      st.key.push(`${st.keyNo++}. ${PARTNAME[right]}`);
      st.items.push(th);
      rows.push(row1(k, vcol(ln(`Two ${plural(th)} are the same size. One is cut into ${d1} equal parts, the other into ${d2} equal parts. Which part is ${ask}?`, ROW_IN - 4, FS[g]) + chipItem(id, opts, opts.indexOf(PARTNAME[right])), 5), calcAttr({ f: 'parts-words', d1, d2, ask })));
    });
  }
  // the rule in words (both ways, so the right word changes)
  const more = rng.int(0, 1) === 1;
  const ro = rng.int(0, 1) ? ['smaller', 'larger'] : ['larger', 'smaller'];
  const right = more ? 'smaller' : 'larger';
  st.items.push(`rule ${more ? 'more' : 'fewer'}`);
  st.key.push(`${st.keyNo++}. ${right}`);
  rows.push(row1(++k, hrow(ln(`The ${more ? 'more' : 'fewer'} equal parts a whole is cut into, the ____ each part is.`, ROW_IN - 220, FS[g]) + chipItem(`${pool}${k}`, ro, ro.indexOf(right), 'margin-left:auto;flex-wrap:nowrap'), 12), calcAttr({ f: 'parts-rule', more })));
  return { html: partHead(st, L.lead || P.lead) + html + list(rows, `data-tx-part="parts:${pool}"`), grow: true };
};

/* ---------------------------------------------------------------- G2: story problems within 1,000 */
function wpNums(rng, form) {
  for (let t = 0; t < 500; t++) {
    const r3 = () => rng.int(110, 680) + rng.int(0, 9);
    let a = r3(), b = rng.int(100, 400) + rng.int(0, 9), c = rng.int(30, 300);
    let v;
    if (form === 'add') v = a + b;
    else if (form === 'sub') { a = rng.int(400, 999); b = rng.int(100, a - 60); v = a - b; }
    else if (form === 'sub2') { a = rng.int(500, 999); b = rng.int(100, 300); c = rng.int(50, a - b - 40); v = a - b - c; }
    else if (form === 'addsub') { v = a + b - c; }
    else if (form === 'add3') { a = rng.int(100, 400); b = rng.int(100, 300); c = rng.int(50, 250); v = a + b + c; }
    else if (form === 'cmp2') { a = rng.int(150, 450); b = rng.int(150, 450); c = rng.int(100, a + b - 60); v = a + b - c; }
    if (v > 0 && v <= 999 && a <= 999 && b > 0 && c > 0 && (form !== 'add' || a + b <= 999)) return { a, b, c, v };
  }
  throw new Error('wp numbers');
}
GEN.wp = function (B, pool, lv, g, rng, ctx, st) {
  const P = B[pool], L = P.lv[lv];
  const rows = [];
  let k = 0;
  const forms = rng.shuffle(L.forms.slice());
  const used = new Set();
  for (const form of forms) {
    const t = rng.pick(P.templates.filter((x) => x.form === form && !used.has(x.t)));
    used.add(t.t);
    const n = wpNums(rng, form);
    const text = t.t.replace(/\{a\}/g, fmt(n.a)).replace(/\{b\}/g, fmt(n.b)).replace(/\{c\}/g, fmt(n.c));
    const id = `${pool}${++k}`;
    st.key.push(`${st.keyNo++}. ${fmt(n.v)} ${t.unit}`);
    // said once for the page (it was repeated per row) — review TX3
    if (k === 1) st.open.push('in “my work”, any correct strategy (an open number line, place value, a bar model, the algorithm) that reaches the right answer');
    st.items.push(text.slice(0, 40));
    rows.push(row1(k, vcol(ln(text, ROW_IN - 4, FS[g]) + hrow(`<div data-t2-record="1" style="flex:1 1 auto">${K.drawBox(ROW_IN - 230, L.workH || 90, 'my work', '', `min-height:${L.workH || 90}px`)}</div>` + hrow(K.small('Answer:', '', 'font-size:15px') + nbox(id + 'r', n.v, 76) + word(t.unit, 16), 6), 10, 'width:100%'), 5), calcAttr({ f: 'wp', form, a: n.a, b: n.b, c: n.c })));
  }
  for (let i = 0; i < (L.own || 0); i++) {
    const s = sentenceNums(rng, { ops: ['+', '−'], range: 1000 });
    const v = VAL(s.op, s.a, s.b);
    const sent = `${fmt(s.a)} ${s.op} ${fmt(s.b)} = □`;
    const id = `${pool}${++k}`;
    st.key.push(`${st.keyNo++}. ${sent}: □ = ${fmt(v)}`);
    st.open.push(`any story problem for ${sent} that ${s.op === '+' ? `puts ${fmt(s.a)} and ${fmt(s.b)} together` : `takes ${fmt(s.b)} from ${fmt(s.a)} or compares them`} (copy ${vNo(ctx)}, row ${k})`);
    st.items.push(sent);
    rows.push(row1(k, vcol(hrow(K.small('Write a story problem for', '', 'font-size:15px') + word(sent, 21) + K.small('Then solve it.', '', 'font-size:15px'), 8) +
      `<div data-t2-record="1" style="display:flex;flex-direction:column;gap:3px">${K.writeRows(2, ROW_IN - 4, 40, 3)}</div>` + hrow(K.small('□ =', '', 'font-size:17px') + nbox(id + 'r', v, 84), 8), 4), calcAttr({ f: 'storyown', a: s.a, b: s.b, op: s.op, mid: false })));
  }
  return { html: partHead(st, L.lead || P.lead) + list(rows, `data-tx-part="wp:${pool}"`), grow: true };
};

/* ---------------------------------------------------------------- G2: the unknown in any place */
const UFORMS = {
  'join-result': { eq: (x, y) => `${x} + ${y} = □`, val: (x, y) => x + y },
  'join-change': { eq: (x, y) => `${x} + □ = ${y}`, val: (x, y) => y - x },
  'join-start': { eq: (x, y) => `□ + ${x} = ${y}`, val: (x, y) => y - x },
  'sep-result': { eq: (x, y) => `${x} − ${y} = □`, val: (x, y) => x - y },
  'sep-change': { eq: (x, y) => `${x} − □ = ${y}`, val: (x, y) => x - y },
  'sep-start': { eq: (x, y) => `□ − ${x} = ${y}`, val: (x, y) => x + y },
};
GEN.unknown = function (B, pool, lv, g, rng, ctx, st) {
  const P = B[pool], L = P.lv[lv];
  const forms = rng.shuffle(L.forms.slice()).slice(0, L.n);
  const people = rng.shuffle(P.people.slice());
  const things = rng.shuffle(P.things.slice());
  const rows = forms.map((form, i) => {
    const id = `${pool}${i + 1}`;
    const who = people[i % people.length], th = things[i % things.length];
    // start a, change b, result c (join: c = a + b; separate: c = a − b)
    let a, b, c;
    for (let t = 0; t < 200; t++) { a = rng.int(12, 70); b = rng.int(8, 40); c = form.startsWith('join') ? a + b : a - b; if (c >= 6 && c <= 99 && a <= 99 && a !== b && b !== c && a !== c) break; }
    const N = who.n, Pr = who.p, pr = who.p.toLowerCase();
    const join = form.startsWith('join');
    const T1 = {
      'join-result': `${N} has ${a} ${th}. ${Pr} gets ${b} more. How many ${th} does ${N} have now?`,
      'join-change': `${N} has ${a} ${th}. ${Pr} gets some more. Now ${pr} has ${c}. How many ${th} did ${N} get?`,
      'join-start': `${N} has some ${th}. ${Pr} gets ${b} more. Now ${pr} has ${c}. How many ${th} did ${N} have at first?`,
      'sep-result': `${N} has ${a} ${th}. ${Pr} gives ${b} away. How many ${th} does ${N} have left?`,
      'sep-change': `${N} has ${a} ${th}. ${Pr} gives some away. Now ${pr} has ${c} left. How many ${th} did ${N} give away?`,
      'sep-start': `${N} has some ${th}. ${Pr} gives ${b} away. Now ${pr} has ${c} left. How many ${th} did ${N} have at first?`,
    }[form];
    // the two numbers the story gives, in the order it gives them
    const [x, y] = form.endsWith('result') ? [a, b] : form.endsWith('change') ? [a, c] : [b, c];
    const right = UFORMS[form].eq(x, y), val = UFORMS[form].val(x, y);
    const cands = Object.values(UFORMS).map((F) => ({ e: F.eq(x, y), v: F.val(x, y) })).filter((q) => q.e !== right && q.v !== val && q.v > 0);
    const wrong = take(rng, cands, 2).map((q) => q.e);
    const pos = rng.int(0, 2);
    const opts = placed(right, wrong, pos);
    const bar = join ? ART.barParts(c, a, b, { whole: form === 'join-result' ? '?' : String(c), p1: form === 'join-start' ? '?' : String(a), p2: form === 'join-change' ? '?' : String(b) }, ROW_IN - 10)
      : ART.barParts(a, b, c, { whole: form === 'sep-start' ? '?' : String(a), p1: form === 'sep-change' ? '?' : String(b), p2: form === 'sep-result' ? '?' : String(c) }, ROW_IN - 10);
    if (!L.bar) st.open.push(`a bar model that shows the story: the whole ${join ? c : a} and its two parts (row ${i + 1})`);
    const model = L.bar ? K.art(bar) : `<div data-t2-record="1">${K.drawBox(ROW_IN - 10, 74, 'draw a bar model', '', 'min-height:74px')}</div>`;
    st.key.push(`${st.keyNo++}. ${right}; □ = ${val}`);
    st.items.push(T1.slice(0, 40));
    return row1(i + 1, vcol(ln(T1, ROW_IN - 4, FS[g]) + model + hrow(K.small('The equation:', '', 'font-size:15px') + chipItem(id + 'e', opts, pos) + K.small('□ =', '', 'font-size:17px') + nbox(id + 'r', val, 60), 8), 5), calcAttr({ f: 'unknown', form, a, b, c, x, y }));
  });
  return { html: partHead(st, L.lead || P.lead) + list(rows, `data-tx-part="unknown:${pool}"`), grow: true };
};

/* ---------------------------------------------------------------- G1/G2: measuring with two units */
const UNAME = { cube: ['cube', 'cubes'], clip: ['paper clip', 'paper clips'], stick: ['craft stick', 'craft sticks'], inch: ['inch', 'inches'], cm: ['centimeter', 'centimeters'], rod: ['10-centimeter rod', '10-centimeter rods'], foot: ['foot', 'feet'] };
// how long each thing really is, in inches and in centimeters
const REAL_LEN = {
  inch: { pencil: [5, 8], crayon: [3, 4], straw: [7, 9], ribbon: [3, 72], rope: [3, 72] },
  cm: { pencil: [12, 19], crayon: [8, 10], straw: [18, 24], ribbon: [3, 90], rope: [3, 90] },
  // in cubes (a connecting cube is about 2 cm): a crayon 16 cubes long is not a crayon — review TX3
  cube: { pencil: [4, 10], crayon: [3, 6], straw: [5, 12], ribbon: [3, 99], rope: [3, 99] },
};
GEN.msr = function (B, pool, lv, g, rng, ctx, st) {
  const P = B[pool], L = P.lv[lv];
  const things = rng.shuffle(['ribbon', 'pencil', 'crayon', 'straw', 'rope']);
  const usedThings = new Set();
  const pairs = rng.shuffle(Array.from({ length: L.n }, (_, i) => L.pairs[i % L.pairs.length]));
  const rows = pairs.map((pair, i) => {
    const id = `${pool}${i + 1}`;
    const units = pair.split('/');
    const lens = units.map((u) => ART.UNITS[u].len);
    const big = Math.max(...lens);
    const unitPx = typeof L.px === 'object' ? L.px[pair] : (L.px || 20);
    const maxK = Math.floor((L.maxW || 560) / (big * unitPx));
    const kBig = rng.int(units.length === 1 ? 3 : 2, Math.max(units.length === 1 ? 3 : 2, Math.min(maxK, L.maxK || 6)));
    const len = kBig * big;
    const counts = units.map((u) => len / ART.UNITS[u].len);
    // standard units: only a thing that is really that long (a 3-foot crayon is not a crayon)
    const sys = units.some((u) => u === 'inch' || u === 'foot') ? 'inch' : units.some((u) => u === 'cm' || u === 'rod') ? 'cm' : 'cube';
    const fits = (t) => REAL_LEN[sys][t][0] <= len && len <= REAL_LEN[sys][t][1];
    const thingKind = things.find((t) => fits(t) && !usedThings.has(t)) || things.find(fits);
    usedThings.add(thingKind);
    // a started row: the smaller unit is laid along one bigger unit only; the child counts on by that many
    const rowsSpec = units.map((u, j) => ({ kind: u, count: counts[j], upTo: L.start && units.length === 2 && ART.UNITS[u].len < big ? big / ART.UNITS[u].len : null }));
    const drawing = K.art(ART.measureRow(thingKind, len, rowsSpec, unitPx), `data-tx-measure="${thingKind}"`);
    const lines = units.map((u, j) => hrow(K.small(`The ${thingKind} is`, '', 'font-size:16px') + nbox(`${id}-${u}`, counts[j], 56, 38) + K.small(`${UNAME[u][1]} long.`, '', 'font-size:16px'), 6)).join('');
    let extra = '';
    if (units.length === 2) {
      const want = L.ask === 'fewer' ? 'fewer' : 'more';
      const smallU = lens[0] < lens[1] ? units[0] : units[1], bigU = smallU === units[0] ? units[1] : units[0];
      const right = want === 'more' ? smallU : bigU;
      const names = units.map((u) => UNAME[u][1]);
      extra = hrow(K.small(`Which unit did it take ${want} of?`, '', 'font-size:15px') + chipItem(id + 'w', names, units.indexOf(right)), 8);
      st.key.push(`${st.keyNo++}. ${thingKind}: ${counts.map((c, j) => `${c} ${UNAME[units[j]][1]}`).join(', ')}; ${want}: ${UNAME[right][1]}`);
    } else st.key.push(`${st.keyNo++}. ${thingKind}: ${counts[0]} ${UNAME[units[0]][1]}`);
    st.items.push(`${thingKind} ${pair}`);
    return row1(i + 1, vcol(drawing + lines + extra, 4), calcAttr({ f: 'msr', units, len, start: !!L.start }));
  });
  // why: the reason, asked so that the right sentence changes
  let why = '';
  if (L.why) {
    const asks = P.why;
    const W1 = rng.pick(asks);
    const at = rng.int(0, W1.wrong.length);
    const opts = placed(W1.right, take(rng, W1.wrong, W1.wrong.length), at);
    st.key.push(`${st.keyNo++}. ${W1.right}`);
    st.items.push('why');
    why = row1(1, vcol(ln(W1.s, ROW_IN - 4, FS[g]) + optItem(`${pool}why`, opts, at, ROW_IN - 34, FS[g] - 1), 5), calcAttr({ f: 'msr-why', s: W1.s }));
  }
  const head = partHead(st, L.lead || P.lead);
  const whyPart = why ? partHead(st, L.leadWhy || 'Read the question. Check the best answer.') + list([why], `data-tx-part="msr:${pool}"`) : '';
  return { html: head + list(rows, `data-tx-part="msr:${pool}"`) + whyPart, grow: true };
};

/* ---------------------------------------------------------------- G2: conclusions and predictions from a graph */
function graphFacts(cats, counts) {
  const max = Math.max(...counts), min = Math.min(...counts);
  return { max, min, maxCat: cats[counts.indexOf(max)], minCat: cats[counts.indexOf(min)] };
}
/** a sentence about a graph and whether it is true (the gate reads the same forms) */
function graphSentence(form, cats, counts, u, rng, truth) {
  for (let t = 0; t < 200; t++) {
    const i = rng.int(0, cats.length - 1), j = rng.int(0, cats.length - 1);
    if (i === j) continue;
    const A = cats[i], Bc = cats[j], cA = counts[i], cB = counts[j];
    let s, ok;
    if (form === 'more') { s = `More ${u} chose ${A} than ${Bc}.`; ok = cA > cB; }
    else if (form === 'most') { s = `${cap(A)} got the most votes.`; ok = cA === Math.max(...counts); }
    else if (form === 'fewest') { s = `${cap(A)} got the fewest votes.`; ok = cA === Math.min(...counts); }
    else if (form === 'diff') { const d = cA - cB; if (d <= 0) continue; const n = truth ? d : d + rng.pick([1, 2, -1]); if (n <= 0) continue; s = `${n} more ${u} chose ${A} than ${Bc}.`; ok = n === d; }
    else { const n = truth ? cA + cB : cA + cB + rng.pick([1, 2, -1, -2]); s = `${cap(A)} and ${Bc} got ${n} votes in all.`; ok = n === cA + cB; }
    if (ok === truth) return s;
  }
  return null;
}
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
GEN.graph = function (B, pool, lv, g, rng, ctx, st) {
  const P = B[pool], L = P.lv[lv];
  const D = byCopy(P.sets, ctx, lv);
  const cats = take(rng, D.cats, 4).map((x) => x.w);
  let counts;
  for (let t = 0; t < 500; t++) {
    counts = take(rng, Array.from({ length: 11 }, (_, i) => (L.picto ? 2 * (i + 1) : i + 2)), 4);
    const s = counts.slice().sort((x, y) => y - x);
    if (s[0] - s[1] >= (L.predict ? 4 : 1)) break;
  }
  const u = D.unit;
  let chart;
  if (L.picto) {
    const p = D.cats.find((x) => x.pic) ? null : null;
    const icon = D.icon;
    const rowsH = cats.map((c, i) => `<div style="display:flex;align-items:center;gap:8px"><span class="t2-word" data-dk-box style="width:96px;font-size:16px">${esc(c)}</span><div style="display:flex;gap:4px" data-tx-picto="${counts[i]}">${Array.from({ length: counts[i] / 2 }, () => picture(icon, 34)).join('')}</div></div>`).join('');
    chart = K.card(vcol(`<span class="t2-title" data-dk-box style="font-size:19px;line-height:24px">${esc(D.title)}</span>${rowsH}<span class="t2-word" data-dk-box style="font-size:15px">Each picture stands for 2 ${esc(u)}.</span>`, 4), W, 'auto', calcAttr({ f: 'graph-data', cats, counts }), 'display:flex;padding:8px 14px;');
    void p;
  } else {
    chart = X.barChart(D.title, cats.map((c, i) => [c, counts[i]]), u).replace('data-t3-chart="1"', `data-t3-chart="1" ${calcAttr({ f: 'graph-data', cats, counts })}`);
  }
  const rows = [];
  let k = 0;
  for (let q = 0; q < L.concl; q++) {
    const forms = rng.shuffle(['more', 'most', 'fewest', 'diff', 'sum']);
    const tf = forms[0];
    const right = graphSentence(tf, cats, counts, u, rng, true);
    const wrong = [];
    for (const f of rng.shuffle(['more', 'most', 'fewest', 'diff', 'sum'])) { const s = graphSentence(f, cats, counts, u, rng, false); if (s && s !== right && !wrong.includes(s)) wrong.push(s); if (wrong.length === 2) break; }
    const at = rng.int(0, 2);
    const id = `${pool}${++k}`;
    st.key.push(`${st.keyNo++}. ${right}`);
    rows.push({ inner: vcol(ln('Which sentence does the graph show?', ROW_IN - 4, FS[g]) + optItem(id, placed(right, wrong, at), at, ROW_IN - 34, FS[g] - 1), 4), attrs: calcAttr({ f: 'graph-concl' }), grp: 'A' });
  }
  if (L.more) {
    const i = rng.int(0, 3); let j = rng.int(0, 3); if (j === i) j = (i + 1) % 4;
    const [hi, lo] = counts[i] >= counts[j] ? [i, j] : [j, i];
    const d = counts[hi] - counts[lo];
    const id = `${pool}${++k}`;
    st.key.push(`${st.keyNo++}. ${d}`);
    rows.push({ inner: hrow(ln(`How many more ${u} chose ${cats[hi]} than ${cats[lo]}?`, ROW_IN - 220, FS[g]) + numItem(id, rng, d, nearNums(rng, d, [1, -1, 2, 2]), rng.int(0, 2)), 12), attrs: calcAttr({ f: 'graph-more', A: cats[hi], B: cats[lo] }), grp: 'B' });
  }
  if (L.predict) {
    const F = graphFacts(cats, counts);
    const id = `${pool}${++k}`;
    const opts = cats.slice();
    st.key.push(`${st.keyNo++}. ${F.maxCat} (it is ahead by ${counts.slice().sort((x, y) => y - x)[0] - counts.slice().sort((x, y) => y - x)[1]})`);
    rows.push({ inner: vcol(ln(`${D.again} Which will most likely get the most votes again?`, ROW_IN - 4, FS[g]) + fixedChips(id, opts, opts.indexOf(F.maxCat), 'flex-wrap:nowrap'), 4), attrs: calcAttr({ f: 'graph-predict' }), grp: 'B' });
  }
  st.items.push(D.title);
  return { html: twoParts(st, rows.some((r) => r.grp === 'B') ? (L.leadA || 'Read the graph. Check the sentence it shows.') : (L.lead || P.lead), L.leadB || (rows.filter((r) => r.grp === 'B').length > 1 ? 'Look at the graph again. Circle the answers.' : 'Look at the graph again. Circle the answer.'), rows, `data-tx-part="graph:${pool}"`, chart), grow: true };
};

/* ---------------------------------------------------------------- G2/G3: savings tables, deposits and withdrawals, plans, credit */
GEN.savings = function (B, pool, lv, g, rng, ctx, st) {
  const P = B[pool], L = P.lv[lv];
  const nT = L.tables || 1;
  const people = take(rng, P.people, nT);
  const pers = take(rng, L.per, nT);
  const who = people[0], per = pers[0];
  const weeks = L.weeks;
  const given = L.given;
  const tcell = (h, bg) => `<td style="border:1.5px solid ${T.ink};padding:3px 6px;text-align:center${bg ? ';background:' + T.tealSoft : ''}">${h}</td>`;
  const rows = [];
  let k = 0;
  people.forEach((pp, t) => {
    const pr = pers[t];
    const cells = Array.from({ length: weeks }, (_, w) => (w < given ? `<span class="t2-word" data-dk-box style="display:inline-flex;align-items:center;justify-content:center;width:64px;height:42px;font-size:19px">$${pr * (w + 1)}</span>` : nbox(`${pool}t${t + 1}w${w + 1}`, `$${pr * (w + 1)}`, 64, 42)));
    const table = `<table data-dk-box style="border-collapse:collapse;background:#FFFFFF"><tr>${tcell(word('Week', 16), 1)}${Array.from({ length: weeks }, (_, w) => tcell(word(String(w + 1), 17), 1)).join('')}</tr><tr>${tcell(word('Saved in all', 15), 1)}${cells.map((c) => tcell(c)).join('')}</tr></table>`;
    const intro = `${pp.n} saves $${pr} every week. ${pp.p} starts with $0.`;
    st.key.push(`${st.keyNo++}. ${pp.n}: ${Array.from({ length: weeks }, (_, w) => '$' + pr * (w + 1)).join(', ')}`);
    st.items.push(intro);
    rows.push(row1(++k, vcol(ln(intro + ' Fill in the table.', ROW_IN - 4, FS[g]) + table, 5), calcAttr({ f: 'savings-table', per: pr, weeks, given })));
  });
  if (L.goal) {
    const wk = rng.int(3, weeks + 2);
    const G = per * wk;
    const wr = nearNums(rng, wk, [1, -1, 2]);
    const pos = rng.int(0, 2);
    const thing = rng.pick(P.goals);
    st.key.push(`${st.keyNo++}. week ${wk}`);
    rows.push(row1(++k, hrow(ln(`${who.n} wants ${thing} that costs $${G}. In which week will ${who.p.toLowerCase()} have saved $${G}?`, ROW_IN - 250, FS[g]) + numItem(`${pool}${k}`, rng, wk, wr, pos, (v) => 'week ' + v), 10), calcAttr({ f: 'savings-goal', per, G })));
  }
  if (L.acts) {
    let bal = rng.pick([10, 15, 20, 25]);
    const start = bal;
    const acts = [];
    for (let t = 0; acts.length < L.acts && t < 200; t++) {
      const dep = acts.length === 0 ? rng.int(0, 1) === 1 : rng.int(0, 1) === 1;
      const amt = rng.int(2, 12);
      if (!dep && amt > bal - 1) continue;
      if (acts.some((x) => x.amt === amt)) continue; // every amount once: no two rows alike
      if (acts.length >= 2 && acts.slice(-2).every((x) => x.dep === dep)) continue;
      bal += dep ? amt : -amt;
      acts.push({ dep, amt, bal, text: rng.pick(dep ? P.deposits : P.withdrawals).replace('{x}', `$${amt}`) });
    }
    if (!acts.some((x) => x.dep) || acts.every((x) => x.dep)) { acts[0].dep = !acts[0].dep; }
    // recompute after the fix
    bal = start; acts.forEach((x) => { if (!x.dep && x.amt > bal) x.dep = true; bal += x.dep ? x.amt : -x.amt; x.bal = bal; x.text = x.text; });
    const usedText = new Set();
    const rowsA = acts.map((x, j) => {
      const pool2 = (x.dep ? P.deposits : P.withdrawals).filter((s) => !usedText.has(s));
      const raw = rng.pick(pool2.length ? pool2 : (x.dep ? P.deposits : P.withdrawals));
      usedText.add(raw);
      const text = raw.replace('{x}', `$${x.amt}`);
      const id = `${pool}a${j + 1}`;
      st.key.push(`${st.keyNo++}. ${text} → ${x.dep ? 'deposit' : 'withdrawal'}${L.balance ? `; balance $${x.bal}` : ''}`);
      return `<div style="display:flex;align-items:center;gap:10px" ${calcAttr({ f: 'savings-act', dep: x.dep, amt: x.amt, bal: x.bal })}>${ln(text, L.balance ? 250 : 330, FS[g] - 1)}${fixedChips(id + 'k', ['deposit', 'withdrawal'], x.dep ? 0 : 1, 'flex-wrap:nowrap')}${L.balance ? hrow(K.small('Balance:', '', 'font-size:14px') + nbox(id + 'b', `$${x.bal}`, 70, 40), 6) : ''}</div>`;
    }).join('');
    rows.push(row1(++k, vcol(ln(`${who.n}’s savings account has $${start} in it. Circle deposit or withdrawal for each one.${L.balance ? ' Then write the new balance.' : ''}`, ROW_IN - 4, FS[g]) + rowsA, 6), calcAttr({ f: 'savings-start', start })));
  }
  return { html: partHead(st, L.lead || P.lead) + list(rows, `data-tx-part="savings:${pool}"`), grow: true };
};
/** savings plans and credit (Grade 3): forms of the bank, numbers from the seed */
GEN.plan = function (B, pool, lv, g, rng, ctx, st) {
  const P = B[pool], L = P.lv[lv];
  const people = rng.shuffle(P.people.slice());
  const rows = L.forms.map((form, i) => {
    const id = `${pool}${i + 1}`;
    const who = people[i % people.length], o = people[(i + 1) % people.length];
    let s, right, unit = '$', calc;
    if (form === 'weeks') { const per = rng.pick([3, 4, 5, 6, 8, 10]); const wk = rng.int(4, 9); const thing = rng.pick(P.goals); s = `${who.n} saves $${per} every week for ${thing}. It costs $${per * wk}. How many weeks must ${who.p.toLowerCase()} save?`; right = wk; unit = 'weeks'; calc = { per, G: per * wk }; }
    else if (form === 'total') { const per = rng.pick([5, 6, 8, 10, 12, 15]); const wk = rng.int(4, 10); s = `${who.n} puts $${per} into a savings account every week for ${wk} weeks. How much has ${who.p.toLowerCase()} saved?`; right = per * wk; calc = { per, wk }; }
    else if (form === 'first') {
      let pa, pb, G, wa, wb;
      for (let t = 0; t < 200; t++) { pa = rng.pick([4, 5, 6, 8]); pb = rng.pick([3, 5, 7, 10]); G = rng.pick([40, 48, 56, 60, 70, 80]); wa = Math.ceil(G / pa); wb = Math.ceil(G / pb); if (pa !== pb && wa !== wb) break; }
      s = `${who.n} saves $${pa} a week. ${o.n} saves $${pb} a week. Both start at $0 and want $${G} for a school trip. Who reaches $${G} first?`; right = wa < wb ? who.n : o.n; unit = ''; calc = { pa, pb, G, A: who.n, B: o.n };
    }
    // a child borrows from a family member, never from a bank or on a credit card (review TX3: banks do not lend $30 to
    // children); the things cost what such things cost (a used bike, a tent, a scooter, a skateboard)
    else if (form === 'payback') { const b0 = rng.pick([20, 30, 40, 50, 60, 80, 100]); const int = rng.pick([1, 2, 3, 4, 5, 6]); const pos = who.p === 'She' ? 'her' : 'his'; s = `${who.n} borrows $${b0} from ${pos} ${rng.pick(P.lenders || ['aunt'])} to buy ${rng.pick(P.buys)}. ${who.p} agrees to pay $${int} in interest. How much must ${who.n} pay back in all?`; right = b0 + int; calc = { b0, int }; }
    else if (form === 'interest') { const b0 = rng.pick([20, 30, 40, 50, 60, 80, 100]); const int = rng.pick([1, 2, 3, 4, 5, 6]); const pos = who.p === 'She' ? 'her' : 'his'; s = `${who.n} borrows $${b0} from ${pos} ${rng.pick(P.lenders || ['aunt'])} to buy ${rng.pick(P.buys)}. A month later ${who.p.toLowerCase()} pays back $${b0 + int}. How much of that is interest?`; right = int; calc = { b0, pay: b0 + int }; }
    else if (form === 'left') { const inc = rng.pick([20, 25, 30, 40, 50]); const sp = rng.int(5, Math.floor(inc / 2)); const gv = rng.int(1, 5); s = `${who.n} earns $${inc} walking dogs. ${who.p} spends $${sp} and gives $${gv} to ${rng.pick(P.causes)}. ${who.p} saves the rest. How much does ${who.p.toLowerCase()} save?`; right = inc - sp - gv; calc = { inc, sp, gv }; }
    let opts, at;
    if (form === 'first') { opts = [who.n, o.n]; at = opts.indexOf(right); }
    else { const wr = nearNums(rng, right, form === 'weeks' ? [1, -1, 2] : [1, -1, 2, 5, -5, 10]); at = rng.int(0, 2); opts = placed(right, wr, at).map((v) => (unit === '$' ? '$' + v : `${v} ${unit}`)); }
    st.key.push(`${st.keyNo++}. ${opts[at]}`);
    st.items.push(s.slice(0, 40));
    return row1(i + 1, vcol(ln(s, ROW_IN - 4, FS[g]) + chipItem(id, opts, at), 5), calcAttr({ f: 'plan', form, ...calc }));
  });
  return { html: partHead(st, L.lead || P.lead) + list(rows, `data-tx-part="plan:${pool}"`), grow: true };
};

/* ---------------------------------------------------------------- G3: place value to 100,000 */
const PLACES = ['ones', 'tens', 'hundreds', 'thousands', 'ten thousands', 'hundred thousands'];
const expanded = (n) => String(n).split('').map((d, i, a) => Number(d) * 10 ** (a.length - 1 - i)).filter((v) => v > 0).map(fmt).join(' + ');
function pvNumber(rng, digits, zeros) {
  for (let t = 0; t < 200; t++) {
    const ds = Array.from({ length: digits }, (_, i) => (i === 0 ? rng.int(1, 9) : rng.int(zeros ? 0 : 1, 9)));
    if (zeros && !ds.slice(1).includes(0)) ds[rng.int(1, digits - 2)] = 0;
    const n = Number(ds.join(''));
    if (new Set(ds).size >= Math.min(digits, 4)) return n;
  }
  return 45302;
}
GEN.pv = function (B, pool, lv, g, rng, ctx, st) {
  const P = B[pool], L = P.lv[lv];
  const rows = [];
  let k = 0;
  const ents = [];
  const add = (inner, calc) => { ++k; ents.push({ inner, attrs: calcAttr(calc), grp: calc.f === 'pv-expand' ? 'A' : 'B' }); st.items.push(calc.f + ' ' + (calc.n || calc.parts || calc.s || calc.x || (calc.shown || []).join(','))); };
  for (let i = 0; i < (L.expand || 0); i++) {
    const n = pvNumber(rng, 5, L.zeros);
    const right = expanded(n);
    const ds = String(n).split('');
    // a mistake of place: two digits swapped; a mistake of value: one part written one place too small
    const sw = ds.slice(); const p1 = rng.int(1, 3); [sw[p1], sw[p1 + 1]] = [sw[p1 + 1], sw[p1]];
    const w1 = Number(sw.join('')) !== n ? expanded(Number(sw.join(''))) : null;
    const parts = right.split(' + '); const j = rng.int(0, parts.length - 1); const pv = Number(parts[j].replace(/,/g, '')); const w2p = parts.slice(); w2p[j] = fmt(pv / 10 >= 1 ? pv / 10 : pv * 10); const w2 = w2p.join(' + ');
    const w3p = parts.slice(); const j3 = (j + 1) % parts.length; const pv3 = Number(parts[j3].replace(/,/g, '')); w3p[j3] = fmt(pv3 * 10 < 100000 ? pv3 * 10 : pv3 / 10); const w3 = w3p.join(' + ');
    const wrong = [...new Set([w1, w2, w3].filter((x) => x && x !== right))].slice(0, 2);
    const at = rng.int(0, wrong.length);
    st.key.push(`${st.keyNo++}. ${fmt(n)} = ${right}`);
    st.items.push(fmt(n));
    const chart = `<table data-dk-box style="border-collapse:collapse;background:#FFFFFF">${'<tr>' + PLACES.slice(0, 5).reverse().map((p) => `<td style="border:1.5px solid ${T.ink};padding:2px 6px;background:${T.tealSoft};text-align:center"><span class="t2-word" style="font-size:13px">${p}</span></td>`).join('') + '</tr><tr>' + String(n).split('').map((d) => `<td style="border:1.5px solid ${T.ink};padding:2px 6px;text-align:center"><span class="t2-word" style="font-size:20px">${d}</span></td>`).join('') + '</tr>'}</table>`;
    add(vcol(hrow(ln(`Which is ${fmt(n)} in expanded form?`, 220, FS[g]) + (L.chart ? chart : ''), 12) + optItem(`${pool}${k + 1}`, placed(right, wrong, at), at, ROW_IN - 34, FS[g] - 1), 4), { f: 'pv-expand', n });
  }
  for (let i = 0; i < (L.standard || 0); i++) {
    const n = pvNumber(rng, L.big ? 6 : 5, true);
    st.key.push(`${st.keyNo++}. ${expanded(n)} = ${fmt(n)}`);
    st.items.push(fmt(n));
    add(hrow(ln(`${expanded(n)} =`, ROW_IN - 150, FS[g] + 1) + nbox(`${pool}${k + 1}`, fmt(n), 120), 10), { f: 'pv-standard', parts: expanded(n) });
  }
  const relStart = rng.int(0, 9);
  for (let i = 0; i < (L.relate || 0); i++) {
    const forms = [
      ['10 ones = 1 ____', 'ten', ['hundred', 'thousand']], ['10 tens = 1 ____', 'hundred', ['ten', 'thousand']], ['10 hundreds = 1 ____', 'thousand', ['hundred', 'ten thousand']],
      ['10 thousands = 1 ____', 'ten thousand', ['thousand', 'hundred thousand']], ['10 ten thousands = 1 ____', 'hundred thousand', ['ten thousand', 'thousand']],
      ['1 thousand = ____ hundreds', '10', ['100', '1,000']], ['1 ten thousand = ____ thousands', '10', ['100', '1,000']], ['1 hundred thousand = ____ ten thousands', '10', ['100', '1,000']],
      ['1 hundred thousand = ____ thousands', '100', ['10', '1,000']], ['1 ten thousand = ____ hundreds', '100', ['10', '1,000']],
    ];
    const F = forms[(relStart + i * 3) % forms.length];
    const at = rng.int(0, 2);
    st.key.push(`${st.keyNo++}. ${F[0].replace('____', F[1])}`);
    st.items.push(F[0]);
    const ro = placed(F[1], F[2], at);
    const rw = Math.round(F[0].length * (FS[g] + 2) * 0.52) + 12;
    add(rw + chipsW(ro) + 24 <= ROW_IN ? hrow(ln(F[0], rw, FS[g] + 2) + chipItem(`${pool}${k + 1}`, ro, at, 'margin-left:auto;flex-wrap:nowrap'), 10)
      : vcol(ln(F[0], ROW_IN - 4, FS[g] + 2) + chipItem(`${pool}${k + 1}`, ro, at, 'flex-wrap:nowrap'), 5), { f: 'pv-relate', s: F[0] });
  }
  const rels = rng.shuffle(['>', '<', '=', '>', '<'].slice(0, Math.max(L.compare || 0, 1)));
  for (let i = 0; i < (L.compare || 0); i++) {
    const a = pvNumber(rng, 5, L.zeros);
    let b = a;
    if (rels[i] !== '=') { const ds = String(a).split(''); const p = rng.int(1, 4); const d = Number(ds[p]); let nd = d; while (nd === d) nd = rng.int(0, 9); ds[p] = String(nd); b = Number(ds.join('')); }
    const [x, y] = rels[i] === '=' ? [a, b] : ((a > b) === (rels[i] === '>') ? [a, b] : [b, a]);
    const r = x > y ? '>' : x < y ? '<' : '=';
    st.key.push(`${st.keyNo++}. ${fmt(x)} ${r} ${fmt(y)}`);
    st.items.push(fmt(x));
    add(hrow(word(fmt(x), 22) + fixedChips(`${pool}${k + 1}`, ['>', '<', '='], ['>', '<', '='].indexOf(r), 'flex-wrap:nowrap') + word(fmt(y), 22), 12), { f: 'pv-compare', x, y });
  }
  for (let i = 0; i < (L.order || 0); i++) {
    const base = pvNumber(rng, 5, true);
    const ns = new Set([base]);
    while (ns.size < 3) { const ds = String(base).split(''); const p = rng.int(1, 3); ds[p] = String(rng.int(0, 9)); const v = Number(ds.join('')); if (v >= 10000) ns.add(v); }
    const shown = rng.shuffle([...ns]);
    const ord = [...ns].sort((p, q) => p - q);
    st.key.push(`${st.keyNo++}. ${ord.map(fmt).join(' < ')}`);
    st.items.push(shown.map(fmt).join(' '));
    add(vcol(ln(`Write ${shown.map(fmt).join(', ')} from least to greatest.`, ROW_IN - 4, FS[g]) + hrow(ord.map((v, j) => nbox(`${pool}${k + 1}-${j + 1}`, fmt(v), 110)).join(word('<', 22)), 8), 5), { f: 'pv-order', shown });
  }
  void rows;
  return { html: twoParts(st, L.leadA || 'Check the expanded form of each number.', L.lead || P.lead, ents, `data-tx-part="pv:${pool}"`), grow: true };
};

/* ---------------------------------------------------------------- G3: two-digit times one-digit */
GEN.mult = function (B, pool, lv, g, rng, ctx, st) {
  const P = B[pool], L = P.lv[lv];
  const seen = new Set();
  const rows = Array.from({ length: L.n }, (_, i) => {
    let t, o, m;
    for (let q = 0; q < 100; q++) { t = rng.int(1, 9); o = rng.int(1, 9); m = rng.int(L.mmin || 2, 9); if (!seen.has(`${t}${o}${m}`) && t * 10 + o > 11) break; }
    seen.add(`${t}${o}${m}`);
    const n = t * 10 + o, id = `${pool}${i + 1}`;
    const pa = t * 10 * m, pb = o * m, tot = n * m;
    st.key.push(`${st.keyNo++}. ${n} × ${m}: ${t * 10} × ${m} = ${pa}, ${o} × ${m} = ${pb}, ${pa} + ${pb} = ${tot}`);
    st.items.push(`${n} × ${m}`);
    if (L.algo) {
      st.open.push(`in the check box, the partial products ${t * 10} × ${m} = ${pa} and ${o} × ${m} = ${pb} (row ${i + 1})`);
      const col = `<div data-dk-box style="display:flex;flex-direction:column;align-items:flex-end;font-family:'Baloo 2',cursive;font-size:26px;line-height:30px;color:${T.ink};padding:0 6px"><span>${n}</span><span style="border-bottom:3px solid ${T.ink}">× ${m}</span></div>`;
      return row1(i + 1, hrow(col + nbox(id + 't', tot, 90, 46) + `<div data-t2-record="1" style="flex:1 1 auto">${K.drawBox(ROW_IN - 260, 120, 'check with partial products', '', 'min-height:120px')}</div>`, 14, 'width:100%'), calcAttr({ f: 'mult', n, m }));
    }
    const model = L.model ? K.art(ART.areaModel(m, t * 10, o, 300)) : '';
    const pp = vcol(hrow(word(`A: ${t * 10} × ${m} =`, 19) + nbox(id + 'a', pa, 70, 40), 6) + hrow(word(`B: ${o} × ${m} =`, 19) + nbox(id + 'b', pb, 70, 40), 6) + hrow(word(`${n} × ${m} = A + B =`, 19) + nbox(id + 't', tot, 80, 40), 6), 4);
    return row1(i + 1, hrow(model + pp, 16), calcAttr({ f: 'mult', n, m }));
  });
  return { html: partHead(st, L.lead || P.lead) + list(rows, `data-tx-part="mult:${pool}"`), grow: true };
};

/* ---------------------------------------------------------------- G3: times as many */
GEN.times = function (B, pool, lv, g, rng, ctx, st) {
  const P = B[pool], L = P.lv[lv];
  const people = rng.shuffle(P.people.slice());
  const rows = Array.from({ length: L.n }, (_, i) => {
    const id = `${pool}${i + 1}`;
    const k = rng.int(2, 5), n = rng.int(L.nmin || 6, L.nmax || 30);
    const A = people[(2 * i) % people.length], Bn = people[(2 * i + 1) % people.length];
    const th = rng.pick(P.things);
    const s = `${A.n} has ${n} ${th}. ${Bn.n} has ${k} times as many ${th} as ${A.n}.`;
    const right = `${k} × ${n}`;
    const wrong = [`${k} + ${n}`, `${n} − ${k}`, `${n} ÷ ${k}`].filter((x) => x !== right);
    const at = rng.int(0, 2);
    const opts = placed(right, take(rng, wrong, 2), at);
    let inner = ln(s, ROW_IN - 4, FS[g]);
    if (L.bar) inner += K.art(ART.barTimes(n, k, [A.n, Bn.n], ROW_IN - 10));
    else st.open.push(`bars that show ${A.n}’s ${n} and ${k} bars of ${n} for ${Bn.n} (row ${i + 1})`);
    if (!L.bar) inner += `<div data-t2-record="1">${K.drawBox(ROW_IN - 10, 96, `draw the bars for ${A.n} and ${Bn.n}`, '', 'min-height:96px')}</div>`;
    inner += hrow(K.small(`Which expression shows how many ${Bn.n} has?`, '', 'font-size:15px') + chipItem(id + 'e', opts, at), 8);
    if (L.words) {
      const wr = [`${k} more than ${n}`, `${k} fewer than ${n}`];
      const at2 = rng.int(0, 2);
      inner += hrow(K.small(`${k} × ${n} means:`, '', 'font-size:15px') + chipItem(id + 'w', placed(`${k} times as many as ${n}`, wr, at2), at2), 8);
    }
    if (L.value) inner += hrow(K.small(`How many ${th} does ${Bn.n} have?`, '', 'font-size:15px') + nbox(id + 'v', k * n, 76), 8);
    st.key.push(`${st.keyNo++}. ${right}${L.value ? ` = ${k * n}` : ''}`);
    st.items.push(s.slice(0, 40));
    return row1(i + 1, vcol(inner, 5), calcAttr({ f: 'times', k, n }));
  });
  return { html: partHead(st, L.lead || P.lead) + list(rows, `data-tx-part="times:${pool}"`), grow: true };
};

/* ---------------------------------------------------------------- G3: unit fractions */
const unitSum = (a, b) => Array(a).fill(`1/${b}`).join(' + ');
GEN.ufrac = function (B, pool, lv, g, rng, ctx, st) {
  const P = B[pool], L = P.lv[lv];
  const seen = new Set();
  const draw = () => { for (let t = 0; t < 100; t++) { const b = rng.pick([2, 3, 4, 6, 8].filter((x) => x <= (L.maxDen || 8))); const a = rng.int(2, Math.min(b, L.maxNum || 5)); if (!seen.has(a + '/' + b)) { seen.add(a + '/' + b); return [a, b]; } } return [3, 4]; };
  const rows = [];
  let k = 0;
  for (let i = 0; i < (L.decomp || 0); i++) {
    const [a, b] = draw();
    const right = unitSum(a, b);
    const b2 = [2, 3, 4, 6, 8].filter((x) => x !== b && x >= 2)[rng.int(0, 3)];
    const wrong = [unitSum(a, b2), a > 2 ? unitSum(a - 1, b) : unitSum(a + 1, b)];
    const at = rng.int(0, 2);
    st.key.push(`${st.keyNo++}. ${a}/${b} = ${right}`);
    st.items.push(`${a}/${b}`);
    const opts = placed(right, wrong, at);
    const chips = false;   // one part, one kind of choice: boxes throughout (the lead says Check)
    rows.push(row1(++k, vcol(hrow(word(`${a}/${b} =`, 24) + (L.strip ? K.art(ART.fracStrip(b, a, 300, 36)) : ''), 14) + (chips ? chipItem(`${pool}${k}`, opts, at) : optItem(`${pool}${k}`, opts, at, ROW_IN - 34, FS[g])), 5), calcAttr({ f: 'ufrac-dec', a, b })));
  }
  for (let i = 0; i < (L.comp || 0); i++) {
    const [a, b] = draw();
    const right = `${a}/${b}`;
    const wrong = [`${a}/${a * b}`, `1/${a * b}`, `${a + 1}/${b}`].filter((x) => x !== right);
    const at = rng.int(0, 2);
    st.key.push(`${st.keyNo++}. ${unitSum(a, b)} = ${right}`);
    st.items.push(unitSum(a, b));
    rows.push(row1(++k, hrow(ln(`${unitSum(a, b)} =`, ROW_IN - 260, FS[g] + 2) + chipItem(`${pool}${k}`, placed(right, take(rng, wrong, 2), at), at, 'margin-left:auto;flex-wrap:nowrap'), 10), calcAttr({ f: 'ufrac-comp', a, b })));
  }
  for (let i = 0; i < (L.write || 0); i++) {
    const [a, b] = draw();
    st.key.push(`${st.keyNo++}. ${a}/${b} = ${unitSum(a, b)}`);
    st.items.push(`${a}/${b}`);
    rows.push(row1(++k, vcol(hrow(K.art(ART.fracStrip(b, a, 300, 36)) + ln(`Write the shaded part as a fraction. Then write it as a sum of unit fractions.`, ROW_IN - 320, FS[g]), 12) + hrow(K.small('shaded:', '', 'font-size:15px') + nbox(`${pool}${k}n`, `${a}/${b}`, 70) + K.small('=', '', 'font-size:18px') + `<div data-t2-record="1" style="flex:1 1 auto">${K.writeRow(ROW_IN - 200, 42)}</div>`, 8, 'width:100%'), 5), calcAttr({ f: 'ufrac-write', a, b })));
    st.open.push(`${a}/${b} = ${unitSum(a, b)} (row ${k})`);
  }
  return { html: partHead(st, L.lead || P.lead) + list(rows, `data-tx-part="ufrac:${pool}"`), grow: true };
};

/* ---------------------------------------------------------------- G3: the solids by their attributes */
const SOLID_NAME = { cube: 'cube', rectangular_prism: 'rectangular prism', triangular_prism: 'triangular prism', cylinder: 'cylinder', cone: 'cone', sphere: 'sphere' };
GEN.solids = function (B, pool, lv, g, rng, ctx, st) {
  const P = B[pool], L = P.lv[lv];
  const rows = [];
  let k = 0;
  if (L.name) {
    const kinds = take(rng, Object.keys(SOLID_NAME), L.name);
    kinds.forEach((s) => {
      const id = `${pool}${++k}`;
      const wrong = take(rng, Object.keys(SOLID_NAME).filter((x) => x !== s && !(s === 'cube' && x === 'rectangular_prism')), 2).map((x) => SOLID_NAME[x]);
      const at = rng.int(0, 2);
      const curved = ART.SOLID_FACTS[s].curved;
      st.key.push(`${st.keyNo++}. ${SOLID_NAME[s]}; curved surface: ${curved ? 'yes' : 'no'}`);
      st.items.push(SOLID_NAME[s]);
      rows.push(row1(k, hrow(K.art(ART.solid(s, 84)) + vcol(hrow(K.small('Name:', '', 'font-size:15px') + chipItem(id + 'n', placed(SOLID_NAME[s], wrong, at), at), 8) + hrow(K.small('A curved surface?', '', 'font-size:15px') + fixedChips(id + 'c', ['yes', 'no'], curved ? 0 : 1, 'flex-wrap:nowrap'), 8), 6), 14), calcAttr({ f: 'solids-name', s })));
    });
  }
  if (L.table) {
    const kinds = take(rng, ['cube', 'rectangular_prism', 'triangular_prism'], L.table);
    const tc = (h, bg) => `<td style="border:1.5px solid ${T.ink};padding:3px 8px;text-align:center${bg ? ';background:' + T.tealSoft : ''}">${h}</td>`;
    const tr = kinds.map((s) => `<tr ${calcAttr({ f: 'solids-count', s })}>${tc(K.art(ART.solid(s, 62)))}${tc(word(SOLID_NAME[s], 15))}${['faces', 'edges', 'vertices'].map((q) => tc(nbox(`${pool}t-${s}-${q}`, ART.SOLID_FACTS[s][q], 54, 40))).join('')}</tr>`).join('');
    const table = `<table data-dk-box data-tx-solidtable="1" style="border-collapse:collapse;background:#FFFFFF"><tr>${tc(word('solid', 15), 1)}${tc(word('name', 15), 1)}${tc(word('faces', 15), 1)}${tc(word('edges', 15), 1)}${tc(word('vertices', 15), 1)}</tr>${tr}</table>`;
    kinds.forEach((s) => st.key.push(`${st.keyNo++}. ${SOLID_NAME[s]}: ${ART.SOLID_FACTS[s].faces} faces, ${ART.SOLID_FACTS[s].edges} edges, ${ART.SOLID_FACTS[s].vertices} vertices`));
    st.items.push('table');
    rows.push(row1(++k, vcol(ln('Count the faces, edges and vertices of each solid. Dashed lines are edges at the back.', ROW_IN - 4, FS[g]) + table, 5)));
  }
  for (let i = 0; i < (L.flat || 0); i++) {
    const s = ['cylinder', 'cone', 'sphere'][(rng.int(0, 2) + i) % 3];
    const r = ART.SOLID_FACTS[s].flatFaces;
    const id = `${pool}${++k}`;
    st.key.push(`${st.keyNo++}. ${SOLID_NAME[s]}: ${r} flat faces`);
    st.items.push(SOLID_NAME[s]);
    rows.push(row1(k, hrow(K.art(ART.solid(s, 70)) + ln(`How many flat faces does a ${SOLID_NAME[s]} have?`, 260, FS[g]) + fixedChips(id, ['0', '1', '2'], r, 'margin-left:auto;flex-wrap:nowrap'), 12), calcAttr({ f: 'solids-flat', s })));
  }
  const whichStart = rng.int(0, 6);
  for (let i = 0; i < (L.which || 0); i++) {
    const qs = [
      ['Which solid has 5 faces, 9 edges and 6 vertices?', 'triangular_prism', ['cube', 'rectangular_prism']],
      ['Which solid has 6 faces that are all squares?', 'cube', ['rectangular_prism', 'triangular_prism']],
      ['Which solid has two triangle faces?', 'triangular_prism', ['rectangular_prism', 'cube']],
      ['Which solid has one flat face and one curved surface?', 'cone', ['cylinder', 'sphere']],
      ['Which solid has two flat faces and one curved surface?', 'cylinder', ['cone', 'sphere']],
      ['Which solid has a curved surface and no flat face?', 'sphere', ['cone', 'cylinder']],
      ['Which solid has 6 faces, and not all of them are squares?', 'rectangular_prism', ['cube', 'triangular_prism']],
    ];
    const Q = qs[(whichStart + i * 2) % qs.length];
    const at = rng.int(0, 2);
    const opts = placed(Q[1], Q[2], at);
    const id = `${pool}${++k}`;
    st.key.push(`${st.keyNo++}. ${SOLID_NAME[Q[1]]}`);
    st.items.push(Q[0]);
    rows.push(row1(k, vcol(ln(Q[0], ROW_IN - 4, FS[g]) + hrow(svgItem(id, opts.map((s) => [s, ART.solid(s, 72)]), at, 18) + vcol(opts.map((s, j) => K.small(`${String.fromCharCode(65 + j)}: ${SOLID_NAME[s]}`, '', 'font-size:14px')).join(''), 2), 18), 5), calcAttr({ f: 'solids-which', q: Q[0] })));
  }
  return { html: partHead(st, L.lead || P.lead) + list(rows, `data-tx-part="solids:${pool}"`), grow: true };
};

/* ---------------------------------------------------------------- G3: a weather table of four Texas cities */
const DIRS = ['north', 'south', 'east', 'west', 'northwest', 'southeast'];
// a weather symbol beside each precipitation word (library pictures): sun = none, rain cloud = rain, cloud with
// lightning = thunderstorms — review TX3 (the family is weather-symbols)
const WSYM = { none: 'weather/sun', rain: 'weather/rainy', 'rain showers': 'weather/rainy', thunderstorms: 'weather/lightning' };
GEN.weather = function (B, pool, lv, g, rng, ctx, st) {
  const P = B[pool], L = P.lv[lv];
  const day = byCopy(P.days, ctx, lv);
  const cities = take(rng, day.cities, 4);
  let temps;
  for (let t = 0; t < 300; t++) { temps = cities.map((c) => rng.int(c.t[0], c.t[1])); if (new Set(temps).size === 4) break; }
  const precips = cities.map(() => 'none');
  const wet = rng.int(0, 3); precips[wet] = day.wet;
  const winds = cities.map(() => rng.pick(DIRS));
  // exactly one city with the wind the question names: the others differ
  const windI = rng.int(0, 3);
  cities.forEach((c, i) => { if (i !== windI && winds[i] === winds[windI]) winds[i] = DIRS.find((d) => d !== winds[windI] && !winds.includes(d)) || DIRS[(DIRS.indexOf(winds[windI]) + 1) % DIRS.length]; });
  const tc = (h, bg) => `<td style="border:1.5px solid ${T.ink};padding:3px 10px;text-align:center${bg ? ';background:' + T.tealSoft : ''}">${h}</td>`;
  const table = `<table data-dk-box style="border-collapse:collapse;background:#FFFFFF" ${calcAttr({ f: 'weather-data', cities: cities.map((c) => c.n), temps, precips, winds })}><tr>${tc(word('City', 15), 1)}${tc(word('Temperature', 15), 1)}${tc(word('Wind from the', 15), 1)}${tc(word('Precipitation', 15), 1)}</tr>` +
    cities.map((c, i) => `<tr>${tc(word(c.n, 16))}${tc(word(`${temps[i]}°F`, 16))}${tc(word(winds[i], 16))}${tc(hrow(`<span data-tx-sym="${esc(precips[i])}" style="line-height:0;flex-shrink:0">${pic(WSYM[precips[i]], 34)}</span>` + word(precips[i], 16), 6, 'justify-content:flex-start'))}</tr>`).join('') + '</table>';
  const card = K.card(vcol(`<span class="t2-title" data-dk-box style="font-size:19px;line-height:24px">${esc(day.title)}</span>` + table, 4), W, 'auto', '', 'display:flex;padding:8px 14px;');
  const rows = [];
  let k = 0;
  const names = cities.map((c) => c.n);
  for (const ask of L.asks) {
    const id = `${pool}${++k}`;
    let q, right, opts, at;
    if (ask === 'warmest' || ask === 'coldest') { const v = ask === 'warmest' ? Math.max(...temps) : Math.min(...temps); right = names[temps.indexOf(v)]; q = `Which city was the ${ask}?`; }
    else if (ask === 'wet') { right = names[wet]; q = `Which city had ${day.wet}?`; }
    else if (ask === 'wind') { right = names[windI]; q = `In which city did the wind come from the ${winds[windI]}?`; }
    else if (ask === 'sym') { right = names[wet]; q = 'Which city had the weather this symbol shows?'; }
    if (right) {
      opts = names.slice(); at = opts.indexOf(right);
      st.key.push(`${st.keyNo++}. ${right}${ask === 'sym' ? ` (the ${day.wet} symbol)` : ''}`);
      const qh = ask === 'sym' ? hrow(ln(q, ROW_IN - 70, FS[g]) + `<span data-tx-sym="${esc(day.wet)}" style="line-height:0;flex-shrink:0">${pic(WSYM[day.wet], 44)}</span>`, 10) : ln(q, ROW_IN - 4, FS[g]);
      rows.push(row1(k, vcol(qh + fixedChips(id, opts, at, 'flex-wrap:nowrap'), 4), calcAttr({ f: 'weather', ask }))); right = null; continue;
    }
    if (ask === 'diff') {
      const i = temps.indexOf(Math.max(...temps)), j = temps.indexOf(Math.min(...temps));
      const d = temps[i] - temps[j];
      st.key.push(`${st.keyNo++}. ${d} degrees`);
      rows.push(row1(k, hrow(ln(`How many degrees warmer was ${names[i]} than ${names[j]}?`, ROW_IN - 230, FS[g]) + numItem(id, rng, d, nearNums(rng, d, [1, -1, 2, 10, -10]), rng.int(0, 2), (v) => `${v} degrees`), 10), calcAttr({ f: 'weather-diff', A: names[i], B: names[j] })));
    }
  }
  if (L.write) {
    const [i, j] = take(rng, [0, 1, 2, 3], 2);
    st.open.push(`two true sentences comparing ${names[i]} and ${names[j]} from the table (temperature, wind, precipitation)`);
    rows.push(row1(++k, `<div data-t2-record="1" style="display:flex;flex-direction:column;gap:4px;flex:1 1 auto">${head(`Compare the weather in ${names[i]} and ${names[j]}. Write two sentences.`, 16)}${K.writeRows(2, ROW_IN - 4, 40, 3)}</div>`));
  }
  st.items.push(day.title);
  return { html: partHead(st, L.lead || P.lead) + card + list(rows, `data-tx-part="weather:${pool}"`), grow: true };
};

/* ---------------------------------------------------------------- G3: a ramp test table (height -> speed -> distance) */
const books = (h) => `${h} ${h === 1 ? 'book' : 'books'}`;
GEN.ramp = function (B, pool, lv, g, rng, ctx, st) {
  const P = B[pool], L = P.lv[lv];
  const set = byCopy(P.sets, ctx, lv);
  const n = L.rows || 4;
  const heights = Array.from({ length: n }, (_, i) => i + 1);
  // the higher the start, the faster at the bottom, the farther it rolls: strictly increasing, steps that differ
  let dists;
  for (let t = 0; t < 200; t++) {
    let d = rng.int(set.lo[0], set.lo[1]) * 5; dists = [];
    for (let i = 0; i < n; i++) { dists.push(d); d += rng.int(set.step[0], set.step[1]) * 5; }
    const steps = dists.slice(1).map((v, i) => v - dists[i]);
    if (new Set(steps).size >= Math.min(steps.length, 3)) break;
  }
  const rowsShown = L.shuffle ? rng.shuffle(heights.map((h, i) => i)) : heights.map((h, i) => i);
  const tc = (h, bg) => `<td style="border:1.5px solid ${T.ink};padding:3px 12px;text-align:center${bg ? ';background:' + T.tealSoft : ''}">${h}</td>`;
  const table = `<table data-dk-box style="border-collapse:collapse;background:#FFFFFF" ${calcAttr({ f: 'ramp-data', heights, dists })}><tr>${tc(word('Ramp height', 15), 1)}${tc(word(`How far the ${set.thing} rolled`, 15), 1)}</tr>` +
    rowsShown.map((i) => `<tr>${tc(word(books(heights[i]), 16))}${tc(word(`${dists[i]} cm`, 16))}</tr>`).join('') + '</table>';
  const card = K.card(vcol(`<span class="t2-title" data-dk-box style="font-size:19px;line-height:24px">${esc(set.title)}</span>` + ln(set.intro, W - 40, FS[g]) + table, 5), W, 'auto', '', 'display:flex;padding:8px 14px;');
  const rows = [];
  let k = 0;
  const labels = heights.map(books);
  for (const ask of L.asks) {
    const id = `${pool}${++k}`;
    if (ask === 'farthest' || ask === 'least' || ask === 'fastest') {
      const i = ask === 'least' ? 0 : n - 1;
      const q = ask === 'farthest' ? `From which ramp height did the ${set.thing} roll the farthest?` : ask === 'least' ? `From which ramp height did the ${set.thing} roll the shortest distance?` : `From which ramp height was the ${set.thing} moving the fastest at the bottom?`;
      st.key.push(`${st.keyNo++}. ${labels[i]}`);
      st.items.push(q);
      rows.push({ inner: vcol(ln(q, ROW_IN - 4, FS[g]) + fixedChips(id, labels, i, 'flex-wrap:nowrap'), 4), attrs: calcAttr({ f: 'ramp', ask }), grp: 'A' });
    } else if (ask === 'diff') {
      const [i, j] = L.shuffle ? [rng.int(0, n - 3), n - 1 - rng.int(0, 1)] : [0, n - 1];
      const dd = dists[j] - dists[i];
      const q = `How much farther did the ${set.thing} roll from ${labels[j]} than from ${labels[i]}?`;
      st.key.push(`${st.keyNo++}. ${dists[j]} − ${dists[i]} = ${dd} cm`);
      st.items.push(q);
      rows.push({ inner: hrow(ln(q, ROW_IN - 250, FS[g]) + numItem(id, rng, dd, nearNums(rng, dd, [5, -5, 10, -10]), rng.int(0, 2), (v) => `${v} cm`), 10), attrs: calcAttr({ f: 'ramp-diff', i: heights[i], j: heights[j] }), grp: 'A' });
    } else if (ask === 'predict') {
      const q = `Now the ramp is ${books(n + 1)} high. How far will the ${set.thing} most likely roll?`;
      const right = `more than ${dists[n - 1]} cm`;
      const wrong = [`less than ${dists[0]} cm`, `exactly ${dists[0]} cm`];
      const at = rng.int(0, 2);
      st.key.push(`${st.keyNo++}. ${right}`);
      st.items.push(q);
      rows.push({ inner: vcol(ln(q, ROW_IN - 4, FS[g]) + chipItem(id, placed(right, wrong, at), at), 4), attrs: calcAttr({ f: 'ramp-predict', max: dists[n - 1], min: dists[0] }), grp: 'A' });
    } else if (ask === 'means') {
      const M = set.means;
      const at = rng.int(0, M.wrong.length);
      const opts = placed(M.right, M.wrong, at);
      st.key.push(`${st.keyNo++}. ${M.right}`);
      st.items.push(M.q);
      rows.push({ inner: vcol(ln(M.q, ROW_IN - 4, FS[g]) + optItem(id, opts, at, ROW_IN - 34, FS[g] - 1), 4), attrs: '', grp: 'B' });
    }
  }
  st.items.push(set.title);
  return { html: twoParts(st, L.lead || P.lead, L.leadB || 'Read the question. Check the best answer.', rows, `data-tx-part="ramp:${pool}"`, card), grow: true };
};

/* ---------------------------------------------------------------- G1/G2: flat shapes from clues, on dot paper, put together and cut apart */
const COMPOSE_FACTS = {
  'two-squares': ['rectangle', '2 squares'], 'six-triangles': ['hexagon', '6 triangles'], 'two-trapezoids': ['hexagon', '2 trapezoids'],
  'three-rhombuses': ['hexagon', '3 rhombuses'], 'two-triangles-square': ['square', '2 triangles'], 'rect-diagonal': ['rectangle', '2 triangles'],
  'rect-half': ['rectangle', '2 rectangles'], 'rect-square-out': ['rectangle', '1 square and 1 rectangle'], 'square-half': ['square', '2 rectangles'],
  'square-four': ['square', '4 squares'], 'rect-four-triangles': ['rectangle', '4 triangles'], 'hexagon-half': ['hexagon', '2 trapezoids'],
};
const WHOLE_KINDS = ['two-squares', 'six-triangles', 'two-trapezoids', 'three-rhombuses', 'two-triangles-square'];
const CUT_KINDS = ['rect-diagonal', 'rect-half', 'rect-square-out', 'square-half', 'square-four', 'rect-four-triangles', 'hexagon-half'];
const PART_WORDS = ['2 squares', '6 triangles', '2 trapezoids', '3 rhombuses', '2 triangles', '2 rectangles', '1 square and 1 rectangle', '4 squares', '4 triangles'];
GEN.shapes = function (B, pool, lv, g, rng, ctx, st) {
  const P = B[pool], L = P.lv[lv];
  const rows = [];
  let k = 0;
  const shapeSet = L.set || ['triangle', 'square', 'rectangle', 'hexagon', 'pentagon', 'octagon'];
  const sides = (s) => ART.FLAT_FACTS[s][0];
  const targets = take(rng, shapeSet.filter((s) => s !== 'circle'), Math.min(L.clue || 0, 4));
  targets.forEach((s) => {
    const id = `${pool}${++k}`;
    const n = sides(s);
    const wrong = take(rng, Object.keys(ART.FLAT).filter((x) => x !== s && sides(x) !== n), 2);
    const at = rng.int(0, 2);
    const opts = placed(s, wrong, at).map((x) => [x, ART.flat(x, 62)]);
    const q = `Which shape has ${n} sides and ${n} vertices?`;
    st.key.push(`${st.keyNo++}. ${q} → ${s}`);
    st.items.push(q);
    rows.push(row1(k, ln(q, ROW_IN - 3 * 76 - 40, FS[g]) + svgItem(id, opts, at, 12, 'margin-left:auto'), calcAttr({ f: 'shapes-clue', n })));
  });
  const kinds = take(rng, WHOLE_KINDS, L.whole || 0).concat(take(rng, CUT_KINDS, L.cut || 0));
  const seenAns = new Set();
  kinds.forEach((c, j) => {
    const id = `${pool}${++k}`;
    const [whole, parts] = COMPOSE_FACTS[c];
    const askWhole = j < (L.whole || 0);
    let right, wrong, q;
    if (askWhole) { right = whole; wrong = take(rng, ['rectangle', 'square', 'hexagon', 'triangle', 'pentagon'].filter((x) => x !== whole && !(whole === 'square' && x === 'rectangle')), 2); q = 'The small shapes are put together. What big shape do they make?'; }
    else { right = parts; wrong = take(rng, PART_WORDS.filter((x) => x !== parts && x.split(' ')[0] !== parts.split(' ')[0]), 2); q = 'The dashed lines cut the shape. Which shapes does it make?'; }
    seenAns.add(right);
    const at = rng.int(0, 2);
    const opts = placed(right, wrong, at);
    st.key.push(`${st.keyNo++}. ${right}`);
    st.items.push(c);
    rows.push(row1(k, hrow(K.art(ART.compose(c, 86)) + vcol(ln(q, ROW_IN - 120, FS[g]) + chipItem(id, opts, at), 5), 14), calcAttr({ f: askWhole ? 'shapes-whole' : 'shapes-cut', c })));
  });
  const draws = L.draw ? byCopy(P.draws, ctx, lv).slice(0, L.draw) : [];
  if (draws.length) {
    const cells = draws.map((d) => `<div data-tx-drawprompt="1" style="display:flex;flex-direction:column;gap:4px;align-items:flex-start">${K.small(d.prompt, '', `font-size:15px;width:${Math.floor((ROW_IN - 12 * (draws.length - 1)) / draws.length)}px;white-space:normal`)}${K.art(ART.dotGrid(draws.length === 1 ? 14 : 7, 5, Math.floor((ROW_IN - 12 * (draws.length - 1)) / draws.length) - 4, L.dotH || 150))}</div>`).join('');
    draws.forEach((d) => st.open.push(d.accept));
    rows.push(row1(++k, `<div data-t2-record="1" style="display:flex;gap:12px;align-items:flex-start;flex:1 1 auto">${cells}</div>`));
  }
  return { html: partHead(st, L.lead || P.lead) + list(rows, `data-tx-part="shapes:${pool}"`), grow: true };
};

/* ================================================================ the page */
function buildPage(id, lv, rng, ctx, B = typeBank(id)) {
  const g = GRADE(id);
  const plan = B.plan[lv];
  const listParts = plan.filter((p) => !/^(learn)/.test(p));
  const st = { id, used: new Set(), key: [], keyNo: 1, items: [], open: [], partNo: 0, numbered: listParts.length >= 2 || plan.some((p) => splitsAt(B, p.split(':')[0], lv)) };
  const parts = [];
  for (const p of plan) {
    const [name, nn] = p.split(':');
    const n = Number(nn) || 0;
    const kind = KIND(name);
    if (kind === 'learn') parts.push(learnPart(B, name, g));
    else if (kind === 'sort') parts.push(sortPart(B, name, n, g, rng, st));
    else if (kind === 'choose') parts.push(choosePart(B, name, n, g, rng, st));
    else if (kind === 'pick') parts.push(pickPart(B, name, n, g, rng, st));
    else if (kind === 'match') parts.push(matchPart(B, name, n, g, rng, st));
    else if (kind === 'order') parts.push(orderPart(B, name, g, rng, ctx, st));
    else if (kind === 'write') parts.push(writePart(B, name, g, ctx, st));
    else if (kind === 'draw') parts.push(drawPart(B, name, ctx, st));
    else if (kind === 'talk') parts.push(talkPart(B, name, g, ctx, st));
    else if (GEN[kind]) parts.push(GEN[kind](B, name, lv, g, rng, ctx, st));
    else throw new Error(`curr-en-tx3 ${id}: unknown part ${p}`);
  }
  const html = `<div style="display:flex;flex-direction:column;gap:8px;flex:1 1 auto;width:${W}px">${parts.map((x) => x.html).join('')}</div>`;
  const teacher = [{ label: 'How to use the page', text: (g === 'k' ? 'Read the box, every card and every question aloud; the child circles a face, a word you name or a picture, or writes a number. ' : '') + B.teach }];
  if (B.lines) teacher.push({ label: 'Texas TEKS', text: B.lines, small: true });
  if (st.key.length) teacher.push({ label: 'Key', text: st.key.join('\n') });
  // "Accept …", never "there is no wrong answer": most own parts have a right answer (a sum, a reason) — review TX3
  if (st.open.length) teacher.push({ label: 'The child’s own part', text: `Accept: ${st.open.join('; ')}.`, small: true });
  if (B.note) teacher.push({ label: 'A note for the teacher', text: B.note, small: true });
  return { html, teacher, meta: { items: st.items.map((x) => String(x).slice(0, 48)) } };
}

/* ================================================================ the bank's own faults, at load */
let HAVE_PICTURES = true;
try { require('../../image-cache/resolve.js').manifest(); } catch (e) { HAVE_PICTURES = false; }
const NEEDS = (plan) => { const need = {}; for (const lv of [1, 2, 3]) for (const p of plan[lv] || []) { const [name, n] = p.split(':'); need[name] = Math.max(need[name] || 0, Number(n) || 1); } return need; };
function bankFaults(bank = BANK) {
  const f = [];
  const distinct = (where, xs) => { if (new Set(xs).size !== xs.length) f.push(`${where}: an option twice (${xs.join(' / ')})`); };
  const picsSeen = new Set();
  const pic1 = (where, p) => { if (!p) return; if (ART.isArt(p)) { if (!ART.ART[ART.artName(p)]) f.push(`${where}: no drawing ${p}`); return; } const bare = String(p).replace(/^(one|many):/, ''); if (/ bw\//.test(bare) || / bw \d\//.test(bare)) f.push(`${where}: a black-and-white picture ${bare}`); picsSeen.add(bare + '|' + where); };
  const qHead = (where, s) => { if (/\.$/.test(s) && /^(If|When|After|Before)\b|^[A-Z][a-z]+ing\b/.test(s)) f.push(`${where}: the heading “${s}” is a fragment`); };
  for (const [id, raw] of Object.entries(bank)) {
    let B;
    try { B = normBank(raw); } catch (e) { f.push(`${id}: ${e.message}`); continue; }
    if (!B.plan || ![1, 2, 3].every((l) => Array.isArray(B.plan[l]))) { f.push(`${id}: no plan for three levels`); continue; }
    if (!B.teach) f.push(`${id}: no teacher text`);
    if (!B.lines) f.push(`${id}: no TEKS lines`);
    for (const [name, n] of Object.entries(NEEDS(B.plan))) {
      const kind = KIND(name);
      const P = B[name];
      if (!P) { f.push(`${id}: the plan names ${name}, the bank has none`); continue; }
      if (kind === 'learn') { if (!P.title || !P.lines) f.push(`${id}: no learn box`); pic1(id, P.pic); continue; }
      if (GEN[kind]) {
        if (!P.lv && !['learn'].includes(kind)) f.push(`${id} ${name}: no level settings`);
        else for (const lv of [1, 2, 3]) if (B.plan[lv].some((x) => x.split(':')[0] === name) && !P.lv[lv]) f.push(`${id} ${name}: no settings for level ${lv}`);
        (P.things || []).forEach((t) => pic1(id, t.pic));
        (P.objects || []).forEach((o) => { pic1(id, o.pic); if (!ART.SOLID_FACTS[o.solid]) f.push(`${id} ${name}: no solid ${o.solid}`); });
        (P.sets || []).forEach((s) => { (s.kinds || []).forEach((k) => pic1(id, k.pic)); if (s.icon) pic1(id, s.icon); });
        (P.draws || []).forEach((dl, i) => dl.forEach((d) => { if (!d.accept) f.push(`${id} ${name}: a dot-paper prompt of copy ${i + 1} has no key`); }));
        continue;
      }
      if (kind === 'sort') {
        P.cols.forEach((c, ci) => { const m = P.cards.filter((x) => x.c === ci).length; if (m < Math.ceil(n / P.cols.length) + 1) f.push(`${id} ${name}: ${m} cards for “${c}” (a page of ${n} needs more)`); });
        distinct(`${id} ${name} cards`, P.cards.map((x) => x.t || x.pic));
        P.cards.forEach((x) => { if (!(x.c >= 0 && x.c < P.cols.length)) f.push(`${id} ${name}: “${x.t}” has no group`); pic1(id, x.pic); });
        if (GRADE(id) === 'k' && P.cols.length !== 2) f.push(`${id} ${name}: a Kindergarten sort has two groups`);
      } else if (kind === 'choose') {
        if (P.items.length < n + 2) f.push(`${id} ${name}: ${P.items.length} problems for ${n} rows (copies would repeat)`);
        P.items.forEach((x) => { pic1(id, x.pic); distinct(`${id} ${name} “${x.s}”`, [x.right, ...x.wrong]); if (!x.wrong.length) f.push(`${id} ${name} “${x.s}”: no wrong answer`); if (!(x.q || P.ask) && !/[?…:]$/.test(x.s)) f.push(`${id} ${name} “${x.s}”: no question`); });
      } else if (kind === 'pick') {
        if (P.items.length < n + 1) f.push(`${id} ${name}: ${P.items.length} picture choices for ${n} rows`);
        const groups = new Set(P.items.map((x, i) => x.g || 'q' + i)).size;
        if (groups < n + 1) f.push(`${id} ${name}: ${groups} groups of picture choices for ${n} rows`);
        P.items.forEach((x) => { distinct(`${id} ${name} “${x.q}”`, [x.right, ...x.wrong]); [x.right, ...x.wrong].forEach((p) => pic1(id, p)); });
      } else if (kind === 'match') {
        if (P.items.length < n) f.push(`${id} ${name}: ${P.items.length} matches for ${n} rows`);
        const bs = [...new Set(P.items.map((x) => x.b).concat(P.extra || []))];
        P.items.forEach((x) => { pic1(id, x.pic); if ((P.wrongFrom === 'extra' ? P.extra : bs).filter((b) => b !== x.b && !x.also.includes(b)).length < 2) f.push(`${id} ${name} “${x.a}”: fewer than two answers to offer beside it`); });
        if (!P.lead) f.push(`${id} ${name}: no heading`);
      } else if (kind === 'order') {
        P.lists.forEach((l) => { if (l.steps.length < 3) f.push(`${id} ${name}: a list of ${l.steps.length} steps`); distinct(`${id} ${name} steps`, l.steps); if (!/[.:?!]$/.test(l.head)) f.push(`${id} ${name}: the heading “${l.head}” does not end a sentence`); qHead(`${id} ${name}`, l.head); (l.pics || []).forEach((p) => pic1(id, p)); });
      } else if (kind === 'write' || kind === 'draw') {
        if (!P.frames || !P.frames.length) f.push(`${id} ${name}: no prompt`);
        else P.frames.forEach((F, i) => { if (!F.accept) f.push(`${id} ${name}: the prompt of copy ${i + 1} has no key of its own`); });
      } else if (kind === 'talk') {
        if (!P.cards || !P.cards.length) f.push(`${id} ${name}: no talk card`);
        else P.cards.forEach((F, i) => { if (!F.accept) f.push(`${id} ${name}: the talk card of copy ${i + 1} has no key of its own`); });
      }
    }
  }
  if (HAVE_PICTURES) {
    const { fileUri } = require('../../image-cache/resolve.js');
    for (const k of picsSeen) { const p = k.split('|')[0]; const i = p.indexOf('/'); try { fileUri(p.slice(0, i), p.slice(i + 1)); } catch (e) { f.push('no library picture ' + p + ' (' + k.split('|')[1] + ')'); } }
  }
  return f;
}
const FAULTS = bankFaults();
if (FAULTS.length) throw new Error('curr-en-tx3 bank: ' + FAULTS.slice(0, 6).join('; '));

/* ================================================================ the in-page check */
function tx3VerifyInPage() {
  const f = [];
  const R = document.querySelector('[data-dk^="c3-tx3-"]');
  if (!R) return ['no curr-en-tx3 root'];
  const grade = R.dataset.tx3Grade;
  const rect = (e) => e.getBoundingClientRect();
  R.querySelectorAll('img').forEach((im) => { const w = rect(im).width; if (w < 32) f.push(`a picture ${Math.round(w)} px wide (32 or more)`); });
  R.querySelectorAll('.t2-word, .c3-optw, .c3-chip, .c3-wrap').forEach((e) => { if (parseFloat(getComputedStyle(e).fontSize) < 13) f.push(`a word below 13 px: "${e.textContent.slice(0, 30)}"`); });
  const minRead = grade === 'k' ? 15 : 15;
  R.querySelectorAll('.t2-read').forEach((e) => { if (parseFloat(getComputedStyle(e).fontSize) < minRead) f.push(`a reading line below ${minRead} px: "${e.textContent.slice(0, 30)}"`); });
  R.querySelectorAll('.c3-opt svg').forEach((s) => { if (rect(s).width < 22) f.push('a check box below 22 px'); });
  R.querySelectorAll('[data-dk-writerow]').forEach((s) => { if (rect(s).height < 34) f.push(`a writing row ${Math.round(rect(s).height)} px tall (34 or more)`); });
  // a box a child writes a number in: 40 px wide and 34 px tall or more
  R.querySelectorAll('[data-tx-nbox] > .c3-box').forEach((s) => { if (rect(s).width < 40 || rect(s).height < 34) f.push('a number box below 40 × 34 px'); });
  R.querySelectorAll('.t2-pick').forEach((s) => { if (rect(s).width < 52 || rect(s).height < 52) f.push('a picture option below 52 px'); });
  R.querySelectorAll('[data-tx-line]').forEach((e) => { const lh = parseFloat(getComputedStyle(e).lineHeight) || 24; if (rect(e).height > lh * 4.2) f.push(`a sentence runs over four lines: "${e.textContent.slice(0, 30)}"`); });
  R.querySelectorAll('[data-c3-item]').forEach((it) => { const o = [...it.querySelectorAll('[data-c3-opt]')].map((x) => x.dataset.c3Opt); if (o.length && o.length < 2) f.push(`${it.dataset.c3Item}: one option only`); if (new Set(o).size !== o.length) f.push(`${it.dataset.c3Item}: an option twice`); });
  R.querySelectorAll('[data-t2-record] [data-c3-right], [data-t2-record][data-c3-right], [data-t2-record] [data-c3-item], [data-t2-record][data-c3-item]').forEach(() => f.push('a record part carries a right answer'));
  R.querySelectorAll('[data-tx-part]').forEach((p) => { const k = p.dataset.txPart.split(':')[0]; if (!['learn', 'write', 'draw', 'talk'].includes(k) && !/^learn/.test(k) && !p.querySelector('[data-c3-item]')) f.push(`the ${k} part has no item`); });
  R.querySelectorAll('[data-tx-part^="sort:"] [data-c3-item], [data-tx-part^="match:"] [data-c3-item]').forEach((it) => { const r = it.closest('.l2-card'); const t = r && r.querySelector('[data-tx-line]'); if (!t) return; const a = rect(t), b = rect(it); if (Math.min(a.right, b.right) - Math.max(a.left, b.left) > 1 && Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > 1) f.push(`a row's words run under its options: "${t.textContent.slice(0, 30)}"`); });
  // a drawing a question is made from stays whole: its letters, units and dots inside it
  R.querySelectorAll('[data-tx-art="open-line"] [data-tx-letter]').forEach((m) => { const s = m.closest('svg'); const a = rect(m), b = rect(s); if (a.left < b.left - 1 || a.right > b.right + 1) f.push('a number-line letter runs out of the drawing'); });
  R.querySelectorAll('[data-tx-art="open-line"]').forEach((s) => { const ls = [...s.querySelectorAll('[data-tx-letter]')].map((m) => rect(m)); ls.forEach((a, i) => ls.slice(i + 1).forEach((b) => { if (Math.min(a.right, b.right) - Math.max(a.left, b.left) > 1) f.push('two number-line letters overlap'); })); });
  // the units of a measuring row lie end to end, from the start of the thing to its end (or the row is only started)
  R.querySelectorAll('[data-tx-art="measure"] [data-tx-row]').forEach((r) => { const us = [...r.querySelectorAll('[data-tx-unit]')].map((u) => rect(u)); for (let i = 1; i < us.length; i++) if (Math.abs(us[i].left - us[i - 1].right) > 6) f.push('a measuring unit with a gap or an overlap'); });
  // a picture graph: as many boxes as the tallest count, one column per kind
  R.querySelectorAll('[data-tx-scatter] img').forEach((im) => { if (rect(im).width < 40) f.push('a picture to count below 40 px'); });
  return f;
}

/** the type */
// each type's exercise family: an existing key of frontend/config/topics-taxonomy.json axes['exercise-type']
const EXERCISE_TYPE = {
  'K-820': 'comparing-numbers', 'K-821': 'word-problems', 'K-822': 'geometry', 'K-823': 'graphing-data', 'K-824': 'money',
  'K-825': 'science-sort', 'K-826': 'science-match', 'K-827': 'science-sort', 'K-828': 'science-match', 'K-829': 'science-sort',
  'G1-860': 'mental-math', 'G1-861': 'word-problems', 'G1-862': 'measurement', 'G1-863': '2d-shapes', 'G1-864': 'money',
  'G1-865': 'counting-frames', 'G1-866': 'number-charts', 'G1-867': 'science-sort', 'G1-868': 'earth-and-space', 'G1-869': 'science-match',
  'G1-870': 'science-match', 'G1-871': 'science-match', 'G1-872': 'science-sequence', 'G1-873': 'science-sort', 'G1-874': 'science-sort',
  'G1-875': 'science-match', 'G1-876': 'habitats', 'G1-877': 'habitats',
  'G2-840': 'number-lines', 'G2-841': 'fractions', 'G2-842': 'word-problems', 'G2-843': 'word-problems', 'G2-844': '2d-shapes',
  'G2-845': 'geometry', 'G2-846': 'measurement', 'G2-847': 'graphing-data', 'G2-848': 'money', 'G2-849': 'money',
  'G2-850': 'science-sort', 'G2-851': 'science-match', 'G2-852': 'science-sort', 'G2-853': 'earth-and-space', 'G2-854': 'science-match',
  'G2-855': 'science-match', 'G2-856': 'habitats', 'G2-857': 'habitats', 'G2-858': 'science-sequence', 'G2-859': 'science-sort',
  'G2-860': 'earth-and-space',
  'G3-905': 'base-ten', 'G3-906': 'money', 'G3-907': 'money', 'G3-908': 'money', 'G3-909': 'multiplication-tables',
  'G3-910': 'multiplication-tables', 'G3-911': 'geometry', 'G3-912': 'fractions', 'G3-913': 'science-match', 'G3-914': 'science-sequence',
  'G3-915': 'science-sequence', 'G3-916': 'earth-and-space', 'G3-917': 'science-match', 'G3-918': 'science-match', 'G3-919': 'science-sort',
  'G3-920': 'science-sort', 'G3-921': 'science-match', 'G3-922': 'earth-and-space', 'G3-923': 'recycling', 'G3-924': 'habitats',
  'G3-925': 'habitats', 'G3-926': 'weather-symbols',
};
function makeTx3Type({ id, slug, i18n, printTitle }) {
  const g = GRADE(id);
  if (!BANK[id]) throw new Error('curr-en-tx3: no bank for ' + id);
  const subject = BANK[id].subject || 'science';
  return {
    id, slug, gradeBand: { k: 'K', g1: 'G1', g2: 'G2', g3: 'G3' }[g], assetClass: 'icon-placement', exerciseType: EXERCISE_TYPE[id],
    themeAxis: { applicable: false },
    onlyLocales: ['en'],
    difficulty: { 1: {}, 2: {}, 3: {} },
    i18n,
    ...(printTitle ? { printTitle } : {}),
    tx3: true,
    build({ difficulty: lv, locale }, ctx) {
      const L = String(locale || 'en').slice(0, 2);
      if (L !== 'en') throw new Error(`${id}: printed in American English only (no ${locale} page; the type teaches a Texas TEKS line)`);
      const level = Number(lv) || 2;
      const out = buildPage(id, level, ctx.rng, ctx);
      const title = (i18n.en && i18n.en.title) || id;
      return {
        bodyHtml: `<style>${DK.CSS}${X.CSS}</style><div class="dk-root" data-ws-content data-dk="c3-tx3-${id.toLowerCase()}" data-c3-level="${level}" data-tx3-grade="${g}"${g === 'k' ? ' data-t2-grade="k"' : ''} style="justify-content:space-between;gap:9px">${out.html}</div>`,
        meta: { level, ...out.meta },
        extraPages: [teacherPage(title, out.teacher)],
      };
    },
    levelSetWords(meta) { return (meta.items || []).map((x) => 'item:' + x); },
    async verify(page) {
      return [].concat(await page.evaluate(DK.dkVerifyInPage), await page.evaluate(X.K.c3VerifyInPage), await page.evaluate(tx3VerifyInPage));
    },
  };
}

module.exports = { EXERCISE_TYPE, makeTx3Type, bankFaults, buildPage, typeBank, normBank, tx3VerifyInPage, GRADE, GEN, UFORMS, COMPOSE_FACTS, SOLID_NAME, PARTNAME, STRATS, REL, expanded, unitSum, graphSentence };
