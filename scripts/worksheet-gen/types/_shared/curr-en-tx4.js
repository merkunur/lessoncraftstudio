/**
 * curr-en-tx4.js — the factory of the English Texas batch TX4 (Daily Teaching System, 2026-12-15): the K-3 reading,
 * writing, speaking and listening pages the Texas TEKS (19 TAC 110, English Language Arts and Reading) still needed after
 * the coordinator's triage of every open expectation (lcs-stage-d/stage-f/curr-en/tx-c2/LINES-TX4.md, 103 lines). Ids
 * K-830 …, G1-880 …, G2-865 …, G3-930 …. American English only (another locale refuses); themeless; PDF only. Every text,
 * question and picture stands in the banks data/curr-en/tx4-k.js, tx4-g1.js, tx4-g2.js, tx4-g3.js (merged by
 * data/curr-en/tx4.js): one entry per type, with its parts and its plan (which part each level shows). Every passage is
 * original and written for the grade (Kindergarten texts are read aloud by the teacher; the page says so).
 *
 * The parts of batches TX1-TX3 (a box to learn from, cards to sort, problems with three answers, picture choices,
 * matches, steps to number, a place to write or draw, a talk card) stand here as in curr-en-tx3.js, which keeps its parts
 * private: this factory carries its own copy with the review rulings built in (every copy's prompt has its own key, a
 * choose part is all chips or all check boxes and its heading says which, a step heading is a question, the right
 * answers of a part are spread, "Accept: …" on the teacher page).
 *
 * New: the literacy parts.
 *   text   a text chosen by the copy (a story, a fact text, a poem, a play, a poster, a letter): its title, its
 *          paragraphs, verses (an acrostic, a poem centred into a shape) or speakers' lines, a picture; then questions
 *          about it whose answer stands IN the text (each question names its evidence, a phrase of the text, and the
 *          gate finds that phrase in the printed text)
 *   tw     the child's own writing about that same text (its prompt and its key belong to the text)
 *   count  Kindergarten: a sentence the teacher reads, a box to color for each word, the number of words (computed)
 *   dir    directions the teacher reads aloud (two or three steps: circle, a line under, an X on, color or dot the box
 *          under, write a number under, a line from one picture to another) done on a row of pictures; the script
 *          stands on the teacher page, the key is computed from the steps
 *   map    Grade 3: a town map of 20 places on a grid of blocks with a compass rose; the teacher reads a series of
 *          directions (blocks north, east, south, west); the child names where the walk ends or what it passes; the
 *          key is computed by walking the grid; level 3 adds the child's own directions (the key: the shortest route)
 *   abc    Grade 3: words that share their first two letters, numbered in ABC order to the third letter (computed)
 *   spell  write the word: a picture, a clue sentence, a pattern hint, or a word to read, cover, write and check
 *   fix    a sentence with one misspelled word: circle it, then write it right (the bank's word, checked in the sentence)
 *   frame  a form to fill in (a research plan, a publishing page, a sources list): labelled writing rows
 *   checklist  a list of boxes to check (a writer's or listener's checklist; no right or wrong answer)
 *
 * Kindergarten: the teacher reads the text, every card and every question aloud; the child circles a picture, a face or
 * a word the teacher names, colors, draws or writes. Grades 1-3: the child reads; oral-direction parts are read by the
 * teacher in every grade (the child listens).
 *
 * Built by import on the T3 kit (curr-en-t3-kit.js → curr-en-t2-kit.js → lit-de-3c-kit.js, su-de-1-kit.js) and
 * dk-kinder.js: none of these files is changed. Every page runs dk-kinder's page check (the stack 620-740 px, nothing
 * colliding or running out of its card), the DE-3c check and tx4VerifyInPage below.
 *
 * Marks (never printed): data-c3-item + data-c3-key on every closed item, data-c3-opt + data-c3-right on its options;
 * an item with no options is a box or a row the child writes in (its key is the answer) or a row of pictures marked as
 * the teacher says (its key is the marks); data-t2-record on a part with no right or wrong answer; data-tx-part=
 * "<kind>:<pool>" on each part; data-tx-calc on the row of a computed question (the gate computes its key again).
 * Gate: qa/verify-curr-en-tx4.js.
 */
'use strict';
const DK = require('./dk-kinder.js');
const X = require('./curr-en-t3-kit.js');
const BANK = require('../../data/curr-en/tx4.js');
const { K, T, W, IW, esc, vNo, picture, readBox, chipItem, optItem, faceOpt, block, places, placed, patterned, teacherPage, gapItem, writeItem } = X;

const GRADE = (id) => (id.startsWith('K-') ? 'k' : id.startsWith('G1-') ? 'g1' : id.startsWith('G2-') ? 'g2' : 'g3');
const FS = { k: 17, g1: 17, g2: 16, g3: 16 };
const take = (rng, a, n) => rng.shuffle(a.slice()).slice(0, n);
const byCopy = (list, ctx, off = 0) => list[(vNo(ctx) - 1 + off) % list.length];
const head = (s, size = 17) => K.head(s, '', `font-size:${size}px;line-height:${size + 4}px`);
/** a sentence line (it wraps; the page check holds it to four lines) */
const ITAL_RE = /(^|[\s(“‘])_([A-Z][^_]*?)_(?=[\s.,;:!?)”’]|$)/g;
const ital = (h) => h.replace(ITAL_RE, '$1<i>$2</i>');
const ln = (text, w, size) => `<span class="t2-read" data-dk-box data-tx-line="1" style="width:${Math.round(w)}px;font-size:${size}px;line-height:${size + 6}px;display:inline-block">${ital(esc(text).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>'))}</span>`;
const row1 = (n, inner, attrs = '') => K.card(`<div style="display:flex;align-items:center;gap:12px;width:100%">${K.num(n)}${inner}</div>`, W, 'auto', attrs, 'display:flex;align-items:center;padding:5px 14px;flex:1 1 auto;');
const list = (rows, attrs, gap = 6) => `<div ${attrs} style="display:flex;flex-direction:column;gap:${gap}px;flex:1 1 auto;width:${W}px">${rows.join('')}</div>`;
const partHead = (st, s) => (st.numbered ? X.part(++st.partNo, s, 17) : X.lead(s, 17));
const CHIP = (w) => Math.round(String(w).length * 9.2 + 40); // measured: Nunito 800 19 px, padding 18 + border 2 each side
const chipsW = (opts) => opts.reduce((a, o) => a + CHIP(o), 0) + 12 * (opts.length - 1);
const shortOpts = (opts) => opts.every((o) => String(o).length <= 24);
const ROW_IN = IW - 28 - 12;
const plural = (w) => (/[^aeiou]y$/.test(w) ? w.slice(0, -1) + 'ies' : /(s|ch|sh|x)$/.test(w) ? w + 'es' : w + 's');
/** the word a library picture names: 'theme/noun' or 'theme/noun=what the teacher calls it' */
const pname = (p) => { const s = String(p); if (s.includes('=')) return s.slice(s.indexOf('=') + 1); const m = /^(one|many):/.exec(s); const noun = s.replace(/^(one|many):/, '').split('/')[1].replace(/_\d+$/, '').replace(/_/g, ' '); return m ? (m[1] === 'many' ? 'three ' + plural(noun) : 'one ' + noun) : noun; };
const ppath = (p) => { const s = String(p); return s.includes('=') ? s.slice(0, s.indexOf('=')) : s; };
const pic = (p, size) => picture(ppath(p), size);
const pickPic = (p, right, size, pad = 6) => `<span class="t2-pick" data-dk-box data-c3-opt="${esc(String(p))}" data-c3-right="${right ? 1 : 0}" style="padding:${pad}px">${pic(p, size)}</span>`;
const picItemX = (id, pics, rightIdx, size, gap = 14, extra = '') => `<div data-c3-item="${esc(id)}" data-c3-key="${esc(String(pics[rightIdx]))}" style="display:flex;align-items:center;gap:${gap}px;flex-shrink:0;${extra}">${pics.map((p, i) => pickPic(p, i === rightIdx, size)).join('')}</div>`;
const word = (s, size = 22, extra = '') => `<span class="t2-word" data-dk-box style="font-size:${size}px;line-height:${size + 6}px;${extra}">${esc(s)}</span>`;
const nbox = (id, key, w = 46, h = 42) => `<span data-tx-nbox="1" data-c3-item="${esc(id)}" data-c3-key="${esc(String(key))}" style="line-height:0;display:inline-block;flex-shrink:0">${K.box(w, h)}</span>`;
const hrow = (inner, gap = 10, extra = '') => `<div style="display:flex;align-items:center;gap:${gap}px;${extra}">${inner}</div>`;
const vcol = (inner, gap = 5, extra = '') => `<div style="display:flex;flex-direction:column;gap:${gap}px;align-items:flex-start;${extra}">${inner}</div>`;
const calcAttr = (o) => `data-tx-calc="${esc(JSON.stringify(o))}"`;
const fixedChips = (id, words, rightIdx, extra = '') => chipItem(id, words, rightIdx, extra).replace('<div data-c3-item=', '<div data-tx-fixed="1" data-c3-item=');
const small = (s, size = 14, extra = '') => K.small(s, '', `font-size:${size}px;line-height:${size + 4}px;${extra}`);
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);

/* ================================================================ the bank, normalized */
const nq = (x) => (Array.isArray(x) ? { s: x[0], right: x[1], wrong: x.slice(2) } : x);
const norm = {
  sort: (S) => ({ ...S, cards: S.cards.map((c) => (Array.isArray(c) ? { t: c[0], c: c[1], pic: c[2] || null } : c)) }),
  choose: (C) => ({ ...C, items: C.items.map(nq) }),
  pick: (P) => ({ ...P, items: P.items.map((x) => (Array.isArray(x) ? { q: x[0], right: x[1], wrong: x.slice(2) } : x)) }),
  match: (M) => ({ ...M, items: M.items.map((x) => (Array.isArray(x) ? { a: x[0], b: x[1], pic: x[2] || null, also: x[3] || [] } : { also: [], ...x })) }),
  // a text question: [question, right, wrong…] with its evidence (ev, a phrase of the text) in the object form
  text: (P) => ({ ...P, texts: P.texts.map((t) => ({ ...t, qs: (t.qs || []).map(nq) })) }),
  fix: (P) => ({ ...P, items: P.items.map((x) => (Array.isArray(x) ? { s: x[0], bad: x[1], good: x[2], pic: x[3] || null } : x)) }),
  spell: (P) => ({ ...P, items: P.items.map((x) => (Array.isArray(x) ? { w: x[0], pic: x[1] || null, clue: x[2] || null, hint: x[3] || null } : x)) }),
};
const KIND = (name) => name.replace(/\d+$/, '');
function normBank(raw) {
  const b = { ...raw };
  for (const [k, v] of Object.entries(raw)) if (norm[KIND(k)] && v && typeof v === 'object' && !Array.isArray(v)) b[k] = norm[KIND(k)](v);
  return b;
}
function typeBank(id) {
  const raw = BANK[id];
  if (!raw) throw new Error('curr-en-tx4: no bank for ' + id);
  return normBank(raw);
}

/* ================================================================ the parts of TX1-TX3 */
function learnPart(B, pool, g) {
  const L = B[pool];
  const size = g === 'k' ? 17 : 16;
  return { html: readBox({ title: L.title, lines: L.lines.map((l) => ital(esc(l).replace(/\*\*([^*]+)\*\*/g, '<b class="t3-b">$1</b>'))), html: true, pic: L.pic ? ppath(L.pic) : null, size, lh: size + 7, picSize: 96, attrs: `data-tx-part="${pool}"` }) };
}

function sortPart(B, pool, n, g, rng, st) {
  const S = B[pool], k = S.cols.length;
  let cards = null;
  for (let t = 0; t < 400 && !cards; t++) {
    let counts;
    // S.free (a German bank, 2026-12-17): two groups may also stand 3:1, else four cards only ever come as ABBA / BAAB
    if (S.free && k === 2 && n >= 4) { const a = rng.int(1, n - 1); counts = [a, n - a]; } else {
      counts = Array(k).fill(Math.floor(n / k));
      rng.shuffle([...Array(k).keys()]).slice(0, n - counts.reduce((a, b) => a + b, 0)).forEach((i) => counts[i]++);
    }
    const pick = [];
    let ok = true;
    S.cols.forEach((c, ci) => { const av = S.cards.filter((x) => x.c === ci && !st.used.has(x.t || x.pic)); if (av.length < counts[ci]) ok = false; else pick.push(...take(rng, av, counts[ci])); });
    if (!ok) continue;
    const order = rng.shuffle(pick);
    if (k === 2 && n >= 4 && patterned(order.map((x) => x.c === 0))) continue;
    if (k >= 3 && order.some((x, i) => i >= 2 && x.c === order[i - 1].c && x.c === order[i - 2].c)) continue;
    cards = order;
  }
  if (!cards) throw new Error(`curr-en-tx4 ${st.id}: the ${pool} cards cannot fill ${n} rows`);
  cards.forEach((c) => st.used.add(c.t || c.pic));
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
    st.key.push(`${st.keyNo++}. ${c.t || pname(c.pic)} → ${faces ? (c.c === 0 ? 'happy face (' + S.cols[0] + ')' : 'sad face (' + S.cols[1] + ')') : S.cols[c.c]}`);
    st.items.push(c.t || pname(c.pic));
    return row1(i + 1, inner);
  });
  const leadText = S.lead || (faces ? `Circle the happy face for ${S.cols[0]}. Circle the sad face for ${S.cols[1]}.` : `Circle ${S.cols.map((c) => `“${c}”`).join(k === 2 ? ' or ' : ', ').replace(/, (“[^”]+”)$/, ', or $1')} for each card.`);
  return { html: partHead(st, leadText) + list(rows, `data-tx-part="sort:${pool}"`), grow: true };
}

function chooseRows(st, pool, items, n, g, rng, ask, chips, picOpts = false) {
  const k = Math.min(3, 1 + Math.min(...items.map((x) => x.wrong.length)));
  const at = places(rng, n, k);
  const fs = FS[g];
  return items.map((x, i) => {
    const id = `${pool}${i + 1}`;
    const opts = placed(x.right, rng.shuffle(take(rng, x.wrong, k - 1)), at[i]);
    let q = x.q || ask;
    let inner;
    const ps = x.pic ? 60 : 0, cw = ROW_IN - (ps ? ps + 12 : 0);
    if (picOpts) {
      // the options are library pictures (Kindergarten: the teacher reads the question, the child circles a picture)
      const pw = opts.length * (64 + 12) + 12 * (opts.length - 1);
      inner = hrow(ln(x.s, cw - pw - 20, fs) + picItemX(id, opts, at[i], 64, 12, 'margin-left:auto'), 10, 'width:100%');
      st.key.push(`${st.keyNo++}. ${pname(x.right)}`);
      st.items.push(x.s);
      return row1(i + 1, inner);
    }
    if (chips) {
      if (q) q = q.replace(/^Check /, 'Circle ');
      inner = `<div style="display:flex;flex-direction:column;gap:5px;align-items:flex-start">${ln(x.s, cw - 4, fs)}${q ? head(q, 15) : ''}${chipItem(id, opts, at[i])}</div>`;
    } else {
      if (q) q = q.replace(/^Circle /, 'Check ');
      // check boxes side by side when the options fit one row, else one under the other
      const box = boxOpts(id, opts, at[i], cw, fs);
      inner = `<div style="display:flex;flex-direction:column;gap:4px;align-items:flex-start">${ln(x.s, cw - 4, fs)}${q ? head(q, 15) : ''}${box}</div>`;
    }
    if (ps) inner = hrow(pic(x.pic, ps) + inner, 12);
    st.key.push(`${st.keyNo++}. ${x.right}`);
    st.items.push(x.s);
    return row1(i + 1, inner);
  });
}
const poolChips = (items) => items.every((x) => { const o = [x.right, ...x.wrong]; return shortOpts(o) && chipsW(o.sort((a, b) => b.length - a.length).slice(0, Math.min(3, o.length))) <= ROW_IN - (x.pic ? 72 : 0) - 8; });
/** check-box options: one row of equal columns when they fit, else each option at its own width, wrapping to the next
 * line only where the row is full (never one option a line when two fit side by side) */
const boxOpts = (id, opts, rightIdx, cw, fs) => {
  const wOf = (o) => Math.min(cw - 8 - 34, Math.ceil(String(o).length * (fs - 1) * 0.52) + 12);
  const ow = Math.max(...opts.map(wOf));
  if (opts.length * (ow + 34) + 26 * (opts.length - 1) <= cw - 8) return optItem(id, opts, rightIdx, ow, fs - 1, 'flex-direction:row;flex-wrap:nowrap;column-gap:26px');
  const spans = opts.map((o, i) => { const h = optItem(id, [o], 0, wOf(o), fs - 1); return h.slice(h.indexOf('>') + 1, h.lastIndexOf('</div>')).replace('data-c3-right="1"', `data-c3-right="${i === rightIdx ? 1 : 0}"`); }).join('');
  return `<div data-c3-item="${esc(id)}" data-c3-key="${esc(opts[rightIdx])}" style="display:flex;flex-direction:row;flex-wrap:wrap;column-gap:26px;row-gap:5px;flex-shrink:0;width:${cw - 8}px">${spans}</div>`;
};
const verbLead = (lead, chips, k) => (lead || (k === 2 ? 'Read each one. Circle the better answer.' : 'Read each question. Check the best answer.')).replace(/\b(Circle|Check|circle|check)\b/, (m) => (m[0] === 'C' ? (chips ? 'Circle' : 'Check') : (chips ? 'circle' : 'check')));

/** the right answers of a part are spread (no answer twice while another never comes) — review TX3 2026-12-15 */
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
  const avail = C.items.filter((x) => !st.used.has(x.s) && (!C.fromFix || (st.fixedBad || []).includes(x.s)));
  // the first try is this copy's own window of the pool (copy 1 the first items, copy 2 the next…), so two copies of a level
  // never ask the same questions by chance; the random draws follow only when the window breaks a rule
  const win = (k) => Array.from({ length: n }, (_, i) => avail[(k * n + i) % avail.length]);
  for (let t = 0; t < 400 && items.length < n; t++) { items = t === 0 && avail.length >= 2 * n ? rng.shuffle(win((st.copy || 1) - 1)) : take(rng, avail, n); if (new Set(items.map((x) => x.s)).size < items.length || new Set(items.map((x, i) => x.g || 'q' + i)).size < items.length || (t < 300 && !balanced(items, avail, n))) items = []; }
  if (items.length < n) throw new Error(`curr-en-tx4 ${st.id}: the ${pool} problems cannot fill ${n} rows`);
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
  if (items.length < n) throw new Error(`curr-en-tx4 ${st.id}: the ${pool} picture choices cannot fill ${n} rows`);
  items.forEach((x) => st.used.add(x.q));
  const k = Math.min(...items.map((x) => 1 + x.wrong.length), 3);
  const at = places(rng, n, k);
  const ps = P.size || 70;
  const rows = items.map((x, i) => {
    const id = `${pool}${i + 1}`;
    const pics = placed(x.right, rng.shuffle(take(rng, x.wrong, k - 1)), at[i]);
    const pw = k * (ps + 16) + 14 * (k - 1);
    st.key.push(`${st.keyNo++}. ${x.q} → ${pname(x.right)}`);
    st.items.push(x.q);
    // P.say: what the teacher says is not printed (the child would read it); it goes to the teacher's page
    if (P.say) { st.script.push(`Row ${i + 1}: “${x.q}”`); return row1(i + 1, picItemX(id, pics, at[i], ps, 40, 'margin:0 auto'), `data-tx-say="1"`); }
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
  if (!items) throw new Error(`curr-en-tx4 ${st.id}: the ${pool} matches cannot fill ${n} rows`);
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
    const o = chipsAll ? chipItem(id, opts, at[i], side ? 'margin-left:auto;flex-wrap:nowrap' : '') : boxOpts(id, opts, at[i], tw + 4, fs);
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
  const cap1 = D.caption ? `${small(D.caption, 15)}${K.writeRows(1, IW, 44, 4)}` : '';
  return { html: block(`${head(D.prompt, 16)}${K.drawBox(IW, D.h || 150, '', '', `flex:1 1 auto;min-height:${D.h || 150}px;`)}${cap1}`, `data-t2-record="1" data-tx-part="draw:${pool}"`, true, 'l2-card', 'justify-content:flex-start;') };
}
/** a talk card: sentence starters to say aloud with a partner, a box for one note (its key: what to accept) */
function talkPart(B, pool, g, ctx, st) {
  const Tk = byCopy(B[pool].cards, ctx);
  st.open.push(Tk.accept);
  const size = g === 'k' ? 18 : 17;
  const lines = Tk.starters.map((s) => `<div style="display:flex;align-items:center;gap:10px"><span class="t2-word" data-dk-box style="font-size:20px;color:${T.teal}">💬</span><span class="t2-read" data-dk-box style="width:${IW - 40}px;font-size:${size}px;line-height:${size + 7}px">${esc(s)}</span></div>`).join('');
  const note = Tk.note ? `${head(Tk.note, 16)}${K.writeRows(Tk.rows || 1, IW, g === 'g3' ? 40 : 44, 4)}` : '';
  return { html: block(`${head(Tk.title, 17)}${lines}${note}`, `data-t2-record="1" data-tx-part="talk:${pool}"`, true, 'l2-card', 'justify-content:flex-start;') };
}

/* ================================================================ the literacy parts */
const GEN = {};

/** the card of a text (prose paragraphs, verses, a play's lines) */
function textCard(T0, g, pool) {
  const size = T0.size || (g === 'k' || g === 'g1' ? 17 : 16), lh = size + 8;
  const ps = T0.pic ? (T0.picSize || 92) : 0;
  const tw = W - 32 - (ps ? ps + 14 : 0);
  const bold = (s) => ital(esc(s).replace(/\*\*([^*]+)\*\*/g, '<b class="t3-b">$1</b>'));
  let body = '';
  if (T0.poem) {
    body = T0.poem.map((l) => (l === '' ? '<div style="height:7px"></div>'
      : `<div class="t2-read" data-dk-box data-tx-verse="1" style="width:${tw}px;font-size:${size}px;line-height:${lh}px;white-space:nowrap;${T0.center ? 'text-align:center;' : ''}">${T0.acro ? `<b style="font-family:'Baloo 2',cursive;font-weight:800;color:${T.teal};font-size:${size + 5}px">${esc(l.charAt(0))}</b>${esc(l.slice(1))}` : bold(l)}</div>`)).join('');
  } else if (T0.play) {
    body = T0.play.map(([who, words]) => (who
      ? `<div class="t2-read" data-dk-box data-tx-say="${esc(who)}" style="width:${tw}px;font-size:${size}px;line-height:${lh}px"><b style="font-family:'Baloo 2',cursive;font-weight:800;color:${T.teal}">${esc(who)}:</b> ${esc(words)}</div>`
      : `<div class="t2-read" data-dk-box data-tx-stage="1" style="width:${tw}px;font-size:${size - 1}px;line-height:${lh - 2}px;color:#5A5348">(${esc(words)})</div>`)).join('');
  } else if (T0.list) {
    // numbered steps or a list: one line each
    body = T0.lines.map((l) => `<div class="t2-read" data-dk-box data-tx-para="1" style="width:${tw}px;font-size:${size}px;line-height:${lh}px">${bold(l)}</div>`).join('');
  } else {
    const paras = [[]];
    for (const l of T0.lines) { if (l === '') paras.push([]); else paras[paras.length - 1].push(l); }
    body = paras.filter((p) => p.length).map((p) => `<div class="t2-read" data-dk-box data-tx-para="1" style="width:${tw}px;font-size:${size}px;line-height:${lh}px">${bold(p.join(' '))}</div>`).join('');
  }
  const tag = (g === 'k' || T0.aloud) ? small('Your teacher reads this aloud.', 14, `color:${T.teal};font-weight:800`) : '';
  const kind = T0.kind ? small(T0.kind, 14, 'font-weight:800') : '';
  const title = T0.title ? `<span class="t2-title" data-dk-box data-t2-texttitle="1" style="font-size:${size + 3}px;line-height:${size + 8}px">${esc(T0.title)}</span>` : '';
  const by = T0.by ? small(T0.by, 14) : '';
  return K.card(`<div style="display:flex;flex-direction:column;gap:3px">${tag}${kind}${title}${by}${body}</div>${ps ? pic(T0.pic, ps) : ''}`, W, 'auto', `data-t2-text="1" data-tx-part="text:${pool}" data-tx-title="${esc(T0.title || T0.id || '')}"`, `display:flex;align-items:center;justify-content:space-between;gap:14px;padding:8px 14px;${T0.frame ? `border:3px solid ${T.teal};` : ''}`);
}
/** the texts a level may show (a text may be kept to some levels: lv: [1, 2]); level L starts L - 1 texts further on, so the
 * three levels of one copy number show different texts */
const textsAt = (P, lv) => P.texts.filter((t) => !t.lv || t.lv.includes(lv));
GEN.text = function (B, pool, lv, g, rng, ctx, st, n) {
  const P = B[pool];
  const T0 = byCopy(textsAt(P, lv), ctx, (P.off || 0) + (P.lvOff === false ? 0 : lv - 1));
  st.txt[pool] = T0;
  st.items.push(T0.title || T0.id || 'text');
  // after a "before you read" card the picture has been shown once already
  let html = textCard(st.preShown ? Object.assign({}, T0, { pic: null }) : T0, g, pool);
  if (n > 0) {
    const qs = T0.qs.filter((x) => !x.lv || x.lv.includes(lv));
    if (qs.length < n) throw new Error(`curr-en-tx4 ${st.id}: the text “${T0.title}” has ${qs.length} questions for ${n} rows`);
    let items = [];
    // a question marked must (the “how do you know” question of a level) is always on the page
    const must = qs.filter((x) => x.must).slice(0, n), rest = qs.filter((x) => !must.includes(x));
    for (let t = 0; t < 300 && items.length < n; t++) { items = [...must, ...take(rng, rest, n - must.length)]; if (t < 200 && !balanced(items, qs, n)) items = []; }
    // the questions in the order of the text (the order the bank lists them)
    items.sort((a, b) => qs.indexOf(a) - qs.indexOf(b));
    const allQs = P.texts.flatMap((t) => t.qs || []);
    const chips = P.boxes ? false : P.picOpts ? true : poolChips(allQs);
    const k = Math.min(3, 1 + Math.min(...items.map((x) => x.wrong.length)));
    const rows = chooseRows(st, pool, items, n, g, rng, P.ask, chips, !!P.picOpts);
    html += partHead(st, P.picOpts ? (P.lead || 'Listen to each question. Circle the right picture.') : verbLead(P.lead || (g === 'k' ? 'Listen to each question. Your teacher reads each answer. Circle the right one.' : 'Read each question. Check the best answer.'), chips, k)) + list(rows, `data-tx-part="tq:${pool}" data-tx-of="${esc(T0.title || T0.id || '')}"`);
  }
  return { html, grow: true };
};
/** before the text: its title, its picture and what kind of text it is; the child's guess (drawn or written) and, after the
 * reading, whether the guess came true (no right or wrong answer; the key is the text's own) */
GEN.pre = function (B, pool, lv, g, rng, ctx, st) {
  const P = B[pool];
  const T0 = byCopy(textsAt(P, lv), ctx, (P.off || 0) + (P.lvOff === false ? 0 : lv - 1));
  const Pr = T0.pre;
  st.open.push(Pr.accept);
  st.preShown = true;
  const h = g === 'g3' ? 40 : 44;
  const ps = T0.pic ? 84 : 0;
  const info = vcol(`${small('Before you read', 14, `color:${T.teal};font-weight:800`)}<span class="t2-title" data-dk-box style="font-size:20px;line-height:26px">${esc(T0.title)}</span>${Pr.clue ? `<span class="t2-read" data-dk-box style="width:${IW - ps - 20}px;font-size:16px;line-height:22px">${esc(Pr.clue)}</span>` : ''}${ps ? `<div style="width:${IW - ps - 20}px">${head(Pr.prompt, 16)}</div>` : ''}`, 3);
  const top = hrow((ps ? pic(T0.pic, ps) : '') + info, 14);
  const space = g === 'k' || Pr.draw ? K.drawBox(IW, Pr.h || 110, '', '', `flex:1 1 auto;min-height:${Pr.h || 110}px;`) : K.writeRows(Pr.rows || 2, IW, h, 4);
  const checked = (st.plan || []).some((p) => /^tw/.test(p) && p.split(':')[0].replace(/^tw/, 'text') === pool);
  const after = checked ? '' : `<div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap">${small(Pr.after || (g === 'k' || g === 'g1' ? 'After reading: was your guess right?' : 'After reading: was your prediction right?'), 15, 'font-weight:800')}<div data-t2-record="1" style="display:flex;gap:10px">${(Pr.chips || ['yes', 'almost', 'no']).map((w) => X.recChip(w, 'height:32px;padding:0 12px;font-size:15px')).join('')}</div></div>${Pr.fix ? `${small(Pr.fix, 15, 'font-weight:800')}${K.writeRows(1, IW, h, 4)}` : ''}`;
  return { html: block(`${top}${ps ? '' : head(Pr.prompt, 16)}${space}${after}`, `data-t2-record="1" data-tx-part="pre:${pool}"`, true, 'l2-card', 'justify-content:flex-start;') };
};

/** Kindergarten: a picture dictionary strip (letter pages, each with its pictures and words); which page a picture is
 * on, and the word copied from the dictionary */
GEN.dict = function (B, pool, lv, g, rng, ctx, st) {
  const P = B[pool], L = P.lv[lv];
  const letters = take(rng, Object.keys(P.pages), L.letters).sort();
  // each page shows two of its words in ABC order; a picture to place is one the strip does NOT show (so the child goes by
  // the first sound, not by matching the same picture), a word to copy is one it shows
  const pages = letters.map((l) => ({ l, words: take(rng, P.pages[l], 2).sort((a, b) => (a[0] < b[0] ? -1 : 1)) }));
  const hidden = pages.flatMap((pg) => P.pages[pg.l].filter((x) => !pg.words.includes(x)).map(([w, p]) => ({ w, p, l: pg.l })));
  const strip = `<div data-tx-dict="1" style="display:flex;gap:8px;justify-content:space-between;width:${IW}px">${pages.map((pg) => `<div class="l2-card" data-dk-box style="flex:1 1 0;display:flex;flex-direction:column;align-items:center;gap:3px;padding:4px 4px 6px;border:2px solid ${T.teal}">${word(pg.l.toUpperCase() + ' ' + pg.l, 24, `color:${T.teal}`)}${pg.words.map(([w, p]) => `<div style="display:flex;flex-direction:column;align-items:center">${pic(p, 56)}${word(w, 17)}</div>`).join('')}</div>`).join('')}</div>`;
  const all = pages.flatMap((pg) => pg.words.map(([w, p]) => ({ w, p, l: pg.l })));
  let place = [];
  for (let t = 0; t < 200 && place.length < L.ask; t++) { place = take(rng, hidden, L.ask); if (t < 150 && new Set(place.map((x) => x.l)).size < place.length) place = []; }
  const asks = [...place, ...take(rng, all, L.copy)];
  const at = places(rng, L.ask, 3);
  const rows = [];
  asks.slice(0, L.ask).forEach((x, i) => {
    const opts = placed(x.l, take(rng, letters.filter((l) => l !== x.l), 2), at[i]);
    st.key.push(`${st.keyNo++}. ${x.w} → the ${x.l} page`);
    st.items.push(x.w);
    rows.push(row1(rows.length + 1, hrow(pic(x.p, 64) + ln('Which letter page would it be on?', 250, 16) + chipItem(`${pool}${i + 1}`, opts, at[i], 'margin-left:auto'), 12, 'width:100%'), `data-tx-word="${esc(x.w)}"`));
  });
  asks.slice(L.ask).forEach((x, i) => {
    st.key.push(`${st.keyNo++}. ${x.w}`);
    st.items.push(x.w);
    rows.push(row1(rows.length + 1, hrow(pic(x.p, 64) + ln('Find it. Copy the word.', 200, 16) + writeItem(`${pool}c${i + 1}`, x.w, 220, 44), 12, 'width:100%'), `data-tx-word="${esc(x.w)}"`));
  });
  const card = K.card(`<div style="display:flex;flex-direction:column;gap:4px;width:100%">${small('Our picture dictionary: the words are in ABC order. Each letter has its own page.', 14, 'font-weight:800')}${strip}</div>`, W, 'auto', `data-tx-part="dictpages:${pool}" data-tx-pages="${esc(JSON.stringify(pages.map((pg) => [pg.l, pg.words.map((x) => x[0])])))}"`, 'display:flex;padding:6px 12px;');
  return { html: card + partHead(st, P.lead || (L.copy ? 'Say the name of each picture. Which letter page would it be on? Circle the letter. Then find each word in the dictionary and copy it.' : 'Say the name of each picture. Which letter page would it be on? Circle the letter.')) + list(rows, `data-tx-part="dict:${pool}"`), grow: true };
};

/** phonemes: the teacher says the name of each picture (on the teacher's page); the child makes a dot in a box for each
 * sound and circles how many sounds (the number comes from the bank's sound spelling, f-r-o-g) */
GEN.sounds = function (B, pool, lv, g, rng, ctx, st, n) {
  const P = B[pool], L = (P.lv && P.lv[lv]) || {};
  const nums = L.nums || [3, 4, 5];
  const avail = P.items.filter(([, , ph]) => nums.includes(ph.split('-').length));
  let items = [];
  for (let t = 0; t < 400 && items.length < n; t++) { items = take(rng, avail, n); const c = nums.map((k) => items.filter((x) => x[2].split('-').length === k).length); if (t < 350 && (Math.max(...c) - Math.min(...c) > 1)) items = []; }
  const rows = items.map(([p, w, ph], i) => {
    const k = ph.split('-').length;
    st.script.push(`Row ${i + 1}: “${w}”`);
    st.key.push(`${st.keyNo++}. ${w}: ${k} sounds (${ph.split('-').map((x) => '/' + x + '/').join(' ')})`);
    st.items.push(w);
    const boxes = `<div data-t2-record="1" style="display:flex;gap:6px;line-height:0">${Array(Math.max(...nums)).fill(K.box(34, 34)).join('')}</div>`;
    return row1(i + 1, hrow(pic(p, 64) + boxes + fixedChips(`${pool}${i + 1}`, nums.map(String), nums.indexOf(k), 'margin-left:auto'), 18, 'width:100%'), `data-tx-word="${esc(w)}" ${calcAttr({ ph })}`);
  });
  return { html: partHead(st, P.lead || 'Your teacher says the name of each picture. Make a dot in a box for each sound. Circle how many sounds.') + list(rows, `data-tx-part="sounds:${pool}"`), grow: true };
};

/** the child's own writing about the text just shown (its prompt and key are the text's) */
GEN.tw = function (B, pool, lv, g, rng, ctx, st) {
  const T0 = st.txt[pool];
  if (!T0) throw new Error(`curr-en-tx4 ${st.id}: tw:${pool} before its text`);
  const F = T0.w;
  st.open.push(F.accept);
  const h = g === 'g3' ? 40 : 44;
  const inner = F.draw ? K.drawBox(IW, F.h || 120, '', '', `flex:1 1 auto;min-height:${F.h || 120}px;`) + (F.rows ? K.writeRows(F.rows, IW, h, 4) : '') : K.writeRows(F.rows || 2, IW, h, 4);
  return { html: block(`${head(F.prompt, 16)}${inner}`, `data-t2-record="1" data-tx-part="tw:${pool}"`, true, 'l2-card', 'justify-content:flex-start;') };
};

/** Kindergarten: count the words of a sentence the teacher reads (a box to color for each word, then the number) */
const wordCount = (s) => s.replace(/[.,!?”“]/g, ' ').trim().split(/\s+/).filter(Boolean).length;
GEN.count = function (B, pool, lv, g, rng, ctx, st, n) {
  const P = B[pool];
  const avail = P.items.filter((s) => !st.used.has(s) && (!P.lv || !P.lv[lv] || (wordCount(s) >= P.lv[lv][0] && wordCount(s) <= P.lv[lv][1])));
  const lens = [...new Set(avail.map(wordCount))];
  let items = [];
  for (let t = 0; t < 400 && items.length < n; t++) { items = take(rng, avail, n); const c = lens.map((k) => items.filter((s) => wordCount(s) === k).length); if (t < 350 && Math.max(...c) - Math.min(...c) > 1) items = []; }
  if (items.length < n) throw new Error(`curr-en-tx4 ${st.id}: the ${pool} sentences cannot fill ${n} rows`);
  const rows = items.map((s, i) => {
    st.used.add(s);
    const c = wordCount(s);
    const lo = Math.max(2, c - rng.int(0, 2));
    const opts = [lo, lo + 1, lo + 2].map(String);
    const boxes = `<span data-t2-record="1" style="display:inline-flex;gap:6px;line-height:0">${Array.from({ length: 7 }, () => K.box(34, 34)).join('')}</span>`;
    // a SPOKEN sentence: it is not printed for the child (it is on the teacher's page, read aloud)
    st.script.push(`Row ${i + 1}: “${s}”`);
    st.key.push(`${st.keyNo++}. “${s}” → ${c} words`);
    st.items.push(s);
    return row1(i + 1, hrow(boxes + fixedChips(`${pool}${i + 1}`, opts, opts.indexOf(String(c)), 'margin-left:auto'), 14, 'width:100%'), calcAttr({ s, n: c }));
  });
  return { html: partHead(st, P.lead || 'Listen to the sentence your teacher says. Clap each word. Color one box for each word. Circle how many words.') + list(rows, `data-tx-part="count:${pool}"`), grow: true };
};

/** directions the teacher reads aloud, done on a row of pictures (the key: the marks) */
const ACT = {
  circle: (a) => `circle the ${a}`,
  under: (a) => `draw a line under the ${a}`,
  cross: (a) => `put an X on the ${a}`,
  color: (a) => `color the box under the ${a}`,
  dot: (a) => `draw a dot in the box under the ${a}`,
  num: (a, b, k) => `write ${k} in the box under the ${a}`,
  line: (a, b) => `draw a line from the ${a} to the ${b}`,
};
const MARK = {
  circle: (a) => `the ${a} circled`, under: (a) => `a line under the ${a}`, cross: (a) => `an X on the ${a}`, color: (a) => `the box under the ${a} colored`,
  dot: (a) => `a dot in the box under the ${a}`, num: (a, b, k) => `${k} in the box under the ${a}`, line: (a, b) => `a line from the ${a} to the ${b}`,
};
const BOXED = new Set(['color', 'dot', 'num']);
/** the steps of one row: different acts, no two marks in one box, never two acts on one picture that hide each other */
function dirSteps(rng, npics, acts, k) {
  for (let t = 0; t < 400; t++) {
    const as = take(rng, acts, k);
    if (as.length < k) break;
    const used = new Set(), boxed = new Set();
    const steps = [];
    let ok = true;
    for (const a of as) {
      const free = [...Array(npics).keys()].filter((i) => !used.has(i));
      if (a === 'line') { if (free.length < 2) { ok = false; break; } const [i, j] = take(rng, free, 2); used.add(i); used.add(j); steps.push([a, i, j]); continue; }
      if (!free.length) { ok = false; break; }
      const i = rng.pick(free);
      if (BOXED.has(a) && boxed.has(i)) { ok = false; break; }
      if (BOXED.has(a)) boxed.add(i);
      used.add(i);
      steps.push(a === 'num' ? [a, i, rng.int(2, 9)] : [a, i]);
    }
    if (ok) return steps;
  }
  throw new Error('curr-en-tx4: no directions for this row');
}
const SEQ = (k) => (k === 2 ? ['First', 'Then'] : k === 3 ? ['First', 'Next', 'Last'] : ['First', 'Next', 'Then', 'Last']);
function dirScript(names, steps) {
  const sq = SEQ(steps.length);
  return steps.map(([a, i, j], s) => `${sq[s]}, ${ACT[a](names[i], a === 'line' ? names[j] : null, j)}.`).join(' ');
}
const dirKey = (names, steps) => steps.map(([a, i, j]) => MARK[a](names[i], a === 'line' ? names[j] : null, j)).join('; ');
GEN.dir = function (B, pool, lv, g, rng, ctx, st, n) {
  const P = B[pool], L = P.lv[lv];
  const np = L.pics || 3, ps = L.size || (np >= 4 ? 70 : 84);
  const rows = [];
  const usedRows = new Set(), usedPics = new Set();
  for (let r = 0; r < n; r++) {
    let pics;
    // each row its own pictures (a picture comes back only when the pool runs short), so no two rows sound alike
    for (let t = 0; t < 300; t++) { pics = take(rng, t < 200 ? P.pics.filter((p) => !usedPics.has(p)) : P.pics, np); const key = pics.slice().sort().join(); const kinds = new Set(pics.map((p) => P.kind && P.kind[p] || p)); if (pics.length === np && !usedRows.has(key) && kinds.size === np) { usedRows.add(key); pics.forEach((p) => usedPics.add(p)); break; } }
    const names = pics.map(pname);
    const steps = dirSteps(rng, np, L.acts, L.steps);
    const script = dirScript(names, steps);
    const key = dirKey(names, steps);
    st.script.push(`Row ${r + 1}: “${script}”`);
    st.key.push(`${st.keyNo++}. Row ${r + 1}: ${key}`);
    st.items.push(script);
    const cells = pics.map((p) => `<div style="display:flex;flex-direction:column;align-items:center;gap:6px">${pic(p, ps)}${K.box(54, 34)}</div>`).join('');
    rows.push(row1(r + 1, `<div data-c3-item="${pool}${r + 1}" data-c3-key="${esc(key)}" data-tx-dir="1" style="display:flex;align-items:flex-end;justify-content:space-around;flex:1 1 auto">${cells}</div>`, calcAttr({ names, steps })));
  }
  if (L.free) {
    let pics = take(rng, P.pics.filter((p) => !usedPics.has(p)), np);
    if (pics.length < np) pics = take(rng, P.pics, np);
    const cells = pics.map((p) => `<div style="display:flex;flex-direction:column;align-items:center;gap:6px">${pic(p, ps)}${K.box(54, 34)}</div>`).join('');
    rows.push(row1(n + 1, `<div style="display:flex;flex-direction:column;gap:4px;flex:1 1 auto">${small('Partner row: your partner follows your steps here.', 14, 'font-weight:800')}<div data-t2-record="1" data-tx-partner="1" style="display:flex;align-items:flex-end;justify-content:space-around">${cells}</div></div>`));
  }
  return { html: partHead(st, P.lead || 'Listen to your teacher. Do each step on the row, in order.') + list(rows, `data-tx-part="dir:${pool}"`), grow: true };
};

/** Grade 3: a town map; directions the teacher reads; where the walk ends or what it passes (computed) */
const DIRS = { north: [0, -1], south: [0, 1], east: [1, 0], west: [-1, 0] };
const OPP = { north: 'south', south: 'north', east: 'west', west: 'east' };
function mapSvg(grid, cols, rows, cw, chh, gap) {
  const w = cols * cw + (cols + 1) * gap, h = rows * chh + (rows + 1) * gap;
  let s = `<svg data-lcs-prim="sk-art" data-tx-art="town-map" width="${w + 92}" height="${h}" viewBox="0 0 ${w + 92} ${h}" xmlns="http://www.w3.org/2000/svg">`;
  s += `<rect x="0" y="0" width="${w}" height="${h}" rx="10" fill="#D9D4CA"/>`;
  for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) {
    const px = gap + x * (cw + gap), py = gap + y * (chh + gap);
    const name = grid[y][x];
    const words = name.split(' ');
    const lines = words.length > 1 && name.length > 11 ? [words.slice(0, Math.ceil(words.length / 2)).join(' '), words.slice(Math.ceil(words.length / 2)).join(' ')] : [name];
    s += `<rect x="${px}" y="${py}" width="${cw}" height="${chh}" rx="7" fill="#FFFDF7" stroke="#8A8276" stroke-width="1.5" data-tx-place="${esc(name)}" data-tx-at="${x},${y}"/>`;
    lines.forEach((l, i) => { s += `<text x="${px + cw / 2}" y="${py + chh / 2 + (i - (lines.length - 1) / 2) * 16 + 5}" text-anchor="middle" font-family="Nunito, sans-serif" font-weight="800" font-size="14" fill="#2D2A26">${esc(l)}</text>`; });
  }
  // the compass rose (N at the top)
  const cx = w + 46, cy = h / 2;   // E and W both inside the drawing (E was cut off at w + 70)
  s += `<g data-tx-compass="1" font-family="Baloo 2, cursive" font-weight="800" font-size="15" fill="#146B5E" text-anchor="middle"><path d="M${cx} ${cy - 28} L${cx + 7} ${cy} L${cx} ${cy + 28} L${cx - 7} ${cy} Z" fill="#146B5E"/><path d="M${cx - 28} ${cy} L${cx} ${cy - 6} L${cx + 28} ${cy} L${cx} ${cy + 6} Z" fill="#8FC9BF"/><text x="${cx}" y="${cy - 33}">N</text><text x="${cx}" y="${cy + 45}">S</text><text x="${cx + 36}" y="${cy + 5}" font-size="13">E</text><text x="${cx - 36}" y="${cy + 5}" font-size="13">W</text></g>`;
  return s + '</svg>';
}
function walk(start, legs) {
  let [x, y] = start; const pass = [];
  for (const [d, k] of legs) { for (let i = 0; i < k; i++) { x += DIRS[d][0]; y += DIRS[d][1]; pass.push([x, y]); } }
  pass.pop();
  return { end: [x, y], pass };
}
function mapLegs(rng, cols, rows, nlegs, minLen = 1) {
  for (let t = 0; t < 500; t++) {
    const start = [rng.int(0, cols - 1), rng.int(0, rows - 1)];
    const legs = []; let [x, y] = start; let axis = rng.int(0, 1); let ok = true;
    for (let i = 0; i < nlegs; i++) {
      const ds = axis ? ['north', 'south'] : ['east', 'west'];
      const opts = [];
      for (const d of ds) for (let k = minLen; k <= 3; k++) { const nx = x + DIRS[d][0] * k, ny = y + DIRS[d][1] * k; if (nx >= 0 && nx < cols && ny >= 0 && ny < rows) opts.push([d, k]); }
      if (!opts.length) { ok = false; break; }
      const [d, k] = rng.pick(opts); legs.push([d, k]); x += DIRS[d][0] * k; y += DIRS[d][1] * k; axis = 1 - axis;
    }
    if (!ok) continue;
    if (x === start[0] && y === start[1]) continue;
    return { start, legs };
  }
  throw new Error('curr-en-tx4: no walk on the map');
}
const blocks = (k) => (k === 1 ? '1 block' : `${k} blocks`);
GEN.map = function (B, pool, lv, g, rng, ctx, st, n) {
  const P = B[pool], L = P.lv[lv];
  const cols = 5, rows = 4;
  const names = take(rng, P.places, cols * rows);
  const grid = Array.from({ length: rows }, (_, y) => names.slice(y * cols, y * cols + cols));
  const at = (x, y) => grid[y][x];
  const svg = mapSvg(grid, cols, rows, 100, 50, 10);
  const items = [];
  const qs = [];
  const asks = L.asks;   // e.g. ['end','end','pass']
  const seen = new Set();
  for (let r = 0; r < n; r++) {
    const ask = asks[r % asks.length];
    let w, legs, start;
    for (let t = 0; t < 200; t++) {
      ({ start, legs } = mapLegs(rng, cols, rows, L.legs, ask === 'pass' ? 2 : 1));
      w = walk(start, legs);
      // every step stays on the map, and a walk never crosses its own path (the answer would be ambiguous)
      const cells = [start, ...w.pass, w.end].map((p) => p.join());
      if (ask === 'pass' && !w.pass.length) continue;
      if (new Set(cells).size < cells.length) continue;
      const sig = at(...start) + legs.join();
      if (seen.has(sig)) continue; seen.add(sig); break;
    }
    const right = ask === 'end' ? at(...w.end) : at(...rng.pick(w.pass));
    // wrong answers: where the walk ends with one leg turned the other way, one block short, or a place it never passes
    const onPath = new Set([at(...start), at(...w.end), ...w.pass.map((p) => at(...p))]);
    const cand = [];
    if (ask === 'end') {
      legs.forEach((lg, i) => { const l2 = legs.map((q, j) => (j === i ? [OPP[q[0]], q[1]] : q)); const e = walk(start, l2).end; if (e[0] >= 0 && e[0] < cols && e[1] >= 0 && e[1] < rows) cand.push(at(...e)); });
      legs.forEach((lg, i) => { if (lg[1] > 1) { const l2 = legs.map((q, j) => (j === i ? [q[0], q[1] - 1] : q)); const e = walk(start, l2).end; if (e[0] >= 0 && e[0] < cols && e[1] >= 0 && e[1] < rows) cand.push(at(...e)); } });
      w.pass.forEach((p) => cand.push(at(...p)));
    } else {
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) for (const p of w.pass) { const nx = p[0] + dx, ny = p[1] + dy; if (nx >= 0 && nx < cols && ny >= 0 && ny < rows) cand.push(at(nx, ny)); }
    }
    let wrong = [...new Set(cand)].filter((c) => c !== right && (ask === 'end' ? true : !onPath.has(c)));
    if (ask === 'end') wrong = wrong.filter((c) => c !== at(...start));
    if (wrong.length < 2) wrong = wrong.concat(take(rng, names.filter((c) => c !== right && !onPath.has(c) && !wrong.includes(c)), 2 - wrong.length));
    wrong = take(rng, wrong, 2);
    const script = `Start at the ${at(...start)}. ` + legs.map(([d, k], i) => `${i === 0 ? 'Walk' : i === legs.length - 1 ? 'Last, walk' : 'Then walk'} ${blocks(k)} ${d}.`).join(' ') + (ask === 'end' ? ' Where are you now?' : ' Which place did you walk past?');
    st.script.push(`${r + 1}. “${script}”`);
    items.push({ ask, right, wrong, calc: { grid, start, legs, ask } });
    st.items.push(script);
  }
  const at2 = places(rng, n, 3);
  const rowsHtml = items.map((x, i) => {
    const opts = placed(x.right, x.wrong, at2[i]);
    st.key.push(`${st.keyNo++}. ${x.right}`);
    const q = x.ask === 'end' ? 'Where are you now?' : 'Which place did you walk past?';
    const qw = x.ask === 'end' ? 160 : 250;
    // the chips beside the question when they fit the row, else on their own line under it
    const inner = chipsW(opts) <= ROW_IN - qw - 10
      ? hrow(ln(q, qw, 16) + chipItem(`${pool}${i + 1}`, opts, at2[i], 'margin-left:auto;flex-wrap:nowrap'), 10, 'width:100%')
      : `<div style="display:flex;flex-direction:column;gap:4px;width:100%">${ln(q, ROW_IN, 16)}${chipItem(`${pool}${i + 1}`, opts, at2[i], 'flex-wrap:nowrap')}</div>`;
    return row1(i + 1, inner, calcAttr(x.calc));
  });
  const mapCard = K.card(`<div style="display:flex;flex-direction:column;gap:4px;align-items:center;width:100%">${small('Our town: each step from one place to the next is one block.', 14, 'font-weight:800')}${K.art(svg, `data-tx-map="${esc(JSON.stringify(grid))}"`)}</div>`, W, 'auto', `data-tx-part="map:${pool}"`, 'display:flex;padding:6px 10px;');
  let html = mapCard + partHead(st, P.lead || 'Listen to your teacher. Follow the walk on the map with your finger. Circle the answer.') + list(rowsHtml, `data-tx-part="mapq:${pool}"`);
  // level 3: the child's own directions from one place to another (the key: the shortest route)
  if (L.give) {
    let a, b;
    for (let t = 0; t < 200; t++) { a = [rng.int(0, cols - 1), rng.int(0, rows - 1)]; b = [rng.int(0, cols - 1), rng.int(0, rows - 1)]; if (Math.abs(a[0] - b[0]) >= 1 && Math.abs(a[1] - b[1]) >= 1) break; }
    const dx = b[0] - a[0], dy = b[1] - a[1];
    const route = [dy ? `${blocks(Math.abs(dy))} ${dy < 0 ? 'north' : 'south'}` : null, dx ? `${blocks(Math.abs(dx))} ${dx > 0 ? 'east' : 'west'}` : null].filter(Boolean).join(', then ');
    st.open.push(`directions from the ${at(...a)} to the ${at(...b)} that end there, e.g. “Walk ${route}.” (or the same blocks east or west first); the partner follows them and checks`);
    html += block(`${head(`Your turn: write directions from the ${at(...a)} to the ${at(...b)}. Then read them to a partner, who follows them on the map.`, 16)}${K.writeRows(2, IW, 40, 4)}`, `data-t2-record="1" data-tx-part="give:${pool}" ${calcAttr({ a, b })}`, true, 'l2-card', 'justify-content:flex-start;');
  }
  return { html, grow: true };
};

/** Grade 3: words that share their first two letters, numbered in ABC order (the key: each word's place) */
const abcSort = (ws) => ws.slice().sort((a, b) => (a < b ? -1 : a > b ? 1 : 0));
GEN.abc = function (B, pool, lv, g, rng, ctx, st, n) {
  const P = B[pool], L = P.lv[lv];
  const groups = take(rng, P.groups.filter((gr) => !st.used.has(gr[0])), n);
  if (groups.length < n) throw new Error(`curr-en-tx4 ${st.id}: the ${pool} word groups cannot fill ${n} rows`);
  const rows = groups.map((gr, r) => {
    st.used.add(gr[0]);
    let ws;
    for (let t = 0; t < 200; t++) { ws = take(rng, gr.slice(1), L.words); const thirds = ws.map((w) => w.slice(0, 3)); if (new Set(thirds).size === ws.length || L.fourth) break; }
    const sorted = abcSort(ws);
    st.items.push(ws.join(' '));
    if (L.first) {
      const k = sorted[0];
      st.key.push(`${st.keyNo++}. ${ws.join(', ')} → ${k}`);
      return row1(r + 1, hrow(chipItem(`${pool}${r + 1}`, ws, ws.indexOf(k)), 10), calcAttr({ words: ws, first: 1 }));
    }
    st.key.push(`${st.keyNo++}. ${ws.join(', ')} → ${sorted.join(', ')}`);
    const cells = ws.map((w, i) => `<div style="display:flex;align-items:center;gap:6px">${nbox(`${pool}${r + 1}${String.fromCharCode(97 + i)}`, sorted.indexOf(w) + 1, 40, 40)}${word(w, 20)}</div>`).join('');
    return row1(r + 1, `<div style="display:flex;flex-wrap:wrap;gap:8px 22px;align-items:center">${cells}</div>`, calcAttr({ words: ws }));
  });
  return { html: partHead(st, L.first ? (P.leadFirst || 'Look at the third letter. Circle the word that comes first in ABC order.') : (P.lead || 'Write 1, 2, 3 … in the boxes to put the words in ABC order. Look at the third letter.').replace(/Write 1, 2, 3( …)?/, `Write ${Array.from({ length: L.words }, (_, i) => i + 1).join(', ')}`)) + list(rows, `data-tx-part="abc:${pool}"`), grow: true };
};

/** write the word: from a picture, a clue, a hint, or read-cover-write-check */
GEN.spell = function (B, pool, lv, g, rng, ctx, st, n) {
  const P = B[pool], L = P.lv[lv];
  let items = [];
  const printed = st.items.concat(Object.values(st.txt).filter(Boolean).map(textOf)).map((s) => String(s).replace(/\*/g, '').toLowerCase());
  const shown = (w) => { const re = new RegExp(`(^|[^a-z’'])${ESC_RE(w.toLowerCase())}($|[^a-z’'])`); return printed.some((s) => re.test(s)); };
  const avail = P.items.filter((x) => !st.used.has(x.w) && !shown(x.w) && (!L.need || L.need.every((k) => x[k])));
  for (let t = 0; t < 200 && items.length < n; t++) { items = take(rng, avail, n); if (P.groupBy && t < 150) { const gs = items.map((x) => x[P.groupBy]); if (new Set(gs).size < Math.min(n, new Set(avail.map((x) => x[P.groupBy])).size)) items = []; } }
  if (items.length < n) throw new Error(`curr-en-tx4 ${st.id}: the ${pool} words cannot fill ${n} rows`);
  const fs = FS[g];
  const rows = items.map((x, i) => {
    st.used.add(x.w);
    const id = `${pool}${i + 1}`;
    st.key.push(`${st.keyNo++}. ${x.w}`);
    st.items.push(x.w);
    if (L.say) {
      // the teacher says the word (and a sentence with it); the child writes it, then checks it with the teacher
      st.script.push(x.say ? `Row ${i + 1}: “${x.say}”` : x.clue ? `Row ${i + 1}: say “${x.w}”, then “${x.clue.replace(/_{3,}/, x.w)}”, then “${x.w}” again` : `Row ${i + 1}: “${x.w}”`);
      return row1(i + 1, hrow(`${small('Listen and write:', 15, 'font-weight:800')}${writeItem(id, x.w, 300, g === 'k' || g === 'g1' ? 60 : 50)}${small('Check:', 14)}<span data-t2-record="1" style="line-height:0">${K.box(34, 34)}</span>`, 14), `data-tx-word="${esc(x.w)}"`);
    }
    if (L.rcwc) {
      // read · cover · write · check
      const big = g === 'k' || g === 'g1';
      const card = `<span style="display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;width:120px;height:${big ? 60 : 50}px;border:2px dashed ${T.teal};border-radius:12px">${word(x.w, big ? 28 : 24)}</span>`;
      const cells = `${card}${small('Cover it. Write it:', 14, 'width:70px')}${writeItem(id, x.w, big ? 260 : 240, big ? 60 : 50)}${small('Check:', 14)}<span data-t2-record="1" style="line-height:0">${K.box(34, 34)}</span>`;
      return row1(i + 1, hrow(cells, 14), `data-tx-word="${esc(x.w)}"`);
    }
    const ps = L.pic && x.pic ? 64 : 0;
    const clue = L.clue && x.clue ? ln(x.clue, ROW_IN - (ps ? ps + 12 : 0) - (L.inline ? 230 : 4), fs) : '';
    const hint = L.hint && x.hint ? word(x.hint, 22, 'letter-spacing:2px') : '';
    const gap = writeItem(id, x.w, L.inline ? 210 : Math.min(320, ROW_IN - (ps ? ps + 12 : 0) - 10), 44);
    const body = L.inline ? hrow(clue + hint + gap, 12) : vcol((clue || '') + hrow(hint + gap, 12), 4);
    return row1(i + 1, (ps ? pic(x.pic, ps) : '') + body, `data-tx-word="${esc(x.w)}"`);
  });
  return { html: partHead(st, (P.leads && P.leads[lv]) || P.lead || 'Write the word.') + list(rows, `data-tx-part="spell:${pool}"`), grow: true };
};

/** a sentence with one misspelled word: circle it, then write it right */
const wordsOf = (s) => s.replace(/[.,!?;:”“"]/g, ' ').split(/\s+/).filter(Boolean);
GEN.fix = function (B, pool, lv, g, rng, ctx, st, n) {
  const P = B[pool];
  const avail = P.items.filter((x) => !st.used.has(x.s));
  const ruleWords = P.ruleFrom ? B[P.ruleFrom].items.map((x) => x.s) : [];
  const need = (P.ruleNeed && P.ruleNeed[lv]) || 0;
  const ruleOf = (bad) => (B[P.ruleFrom].items.find((y) => y.s === bad) || {}).right;
  const low = (s) => wordsOf(s).map((w) => w.toLowerCase());
  let items = [];
  // a right spelling never printed in another sentence of the part (the child would copy it)
  for (let t = 0; t < 300 && items.length < n; t++) { items = take(rng, avail, n); if (new Set(items.filter((x) => ruleWords.includes(x.bad)).map((x) => ruleOf(x.bad))).size < need || items.some((x) => items.some((y) => y !== x && low(y.s).includes(x.good.toLowerCase())))) items = []; }
  if (items.length < n) throw new Error(`curr-en-tx4 ${st.id}: the ${pool} sentences cannot fill ${n} rows`);
  st.fixedBad = (st.fixedBad || []).concat(items.map((x) => x.bad));
  const at = places(rng, n, 3);
  const fs = FS[g];
  const write = !P.lv || !P.lv[lv] || P.lv[lv].write !== false;
  const rows = items.map((x, i) => {
    st.used.add(x.s);
    st.used.add(`${x.bad} → ${x.good}`);   // a rule item later on the page never shows this word's right spelling
    // other words of the sentence, one spelling each (never “the” beside “The”)
    const seenLow = new Set([x.bad.toLowerCase()]);
    const others = wordsOf(x.s).filter((w) => w.length >= (P.minLen || 2) && !seenLow.has(w.toLowerCase()) && seenLow.add(w.toLowerCase()));
    // the longer words of the sentence (never only the little ones: the misspelled word would stand out by its length)
    const wrong = take(rng, others.slice().sort((p, q) => q.length - p.length).slice(0, 3), 2);
    const opts = placed(x.bad, wrong, at[i]);
    st.key.push(`${st.keyNo++}. ${x.bad} → ${x.good}`);
    st.items.push(x.s);
    const ps = x.pic && !(P.lv && P.lv[lv] && P.lv[lv].nopic) ? 60 : 0;
    const wr = write ? small('Write it right:', 15, 'font-weight:800;white-space:nowrap;flex-shrink:0') + writeItem(`${pool}${i + 1}w`, x.good, 190, 46) : '';
    // the write line beside the chips when both fit the row, else on a line of its own
    const room = ROW_IN - (ps ? ps + 12 : 0) - 4;
    const beside = write && chipsW(opts) * (g === 'k' || g === 'g1' ? 1.35 : 1) + 10 + 120 + 190 <= room;
    const body = vcol(ln(x.s, room, fs) + (beside ? hrow(chipItem(`${pool}${i + 1}`, opts, at[i]) + wr, 10) : chipItem(`${pool}${i + 1}`, opts, at[i]) + (wr ? hrow(wr, 10) : '')), 5);
    return row1(i + 1, (ps ? pic(x.pic, ps) : '') + body, `data-tx-fix="${esc(JSON.stringify([x.bad, x.good]))}"`);
  });
  return { html: partHead(st, (P.leads && P.leads[lv]) || P.lead || (write ? 'Circle the word that is spelled wrong. Then write it right.' : 'Circle the word that is spelled wrong.')) + list(rows, `data-tx-part="fix:${pool}"`), grow: true };
};

/** a form to fill in: labelled writing rows (a research plan, a publishing page, a sources list) */
GEN.frame = function (B, pool, lv, g, rng, ctx, st) {
  const F = byCopy(B[pool].frames, ctx);
  st.open.push((F.acceptLv && F.acceptLv[lv]) || F.accept);
  const h = g === 'g3' ? 40 : 44;
  const fields = F.fields.filter((f) => !f.lv || f.lv.includes(lv)).map((f) => {
    const lab = typeof f === 'string' ? f : f.label;
    const nrows = (typeof f === 'object' && f.rows) || 1;
    if (typeof f === 'object' && f.choices) return `<div style="display:flex;flex-direction:column;gap:4px">${small(lab, 15, 'font-weight:800')}<div data-t2-record="1" style="display:flex;gap:16px;flex-wrap:wrap">${f.choices.map((c) => X.recTick(c, 15, 24)).join('')}</div></div>`;
    if (typeof f === 'object' && f.draw) return `<div style="display:flex;flex-direction:column;gap:4px;flex:1 1 auto">${small(lab, 15, 'font-weight:800')}${K.drawBox(IW, f.draw, '', '', `flex:1 1 auto;min-height:${f.draw}px;`)}</div>`;
    if (nrows === 1) return X.field(lab, IW, h);
    return `<div style="display:flex;flex-direction:column;gap:3px">${small(lab, 15, 'font-weight:800')}${K.writeRows(nrows, IW, h, 3)}</div>`;
  }).join('');
  const model = F.model ? `<div class="t2-read" data-dk-box style="width:${IW}px;font-size:16px;line-height:22px;background:${T.cream};border-radius:8px;padding:4px 8px;box-sizing:border-box"><b>Model:</b> ${ital(esc(F.model))}</div>` : '';
  return { html: block(`${head(F.title, 17)}${model}<div style="display:flex;flex-direction:column;gap:7px;flex:1 1 auto;justify-content:space-around">${fields}</div>`, `data-t2-record="1" data-tx-part="frame:${pool}"`, true, 'l2-card', 'justify-content:flex-start;') };
};

/** a checklist (a writer's, reader's or listener's): boxes to check, no right or wrong answer */
GEN.checklist = function (B, pool, lv, g, rng, ctx, st) {
  const C = byCopy(B[pool].lists, ctx);
  st.open.push(C.accept);
  const items = C.items.filter((x) => typeof x === 'string' || !x.lv || x.lv.includes(lv)).map((x) => (typeof x === 'string' ? x : x.t));
  const rows = items.map((t) => `<div style="display:flex;align-items:center;gap:10px">${K.box(26, 26)}<span class="t2-read" data-dk-box style="width:${IW - 40}px;font-size:16px;line-height:22px">${esc(t)}</span></div>`).join('');
  return { html: block(`${head(C.title, 17)}${rows}`, `data-t2-record="1" data-tx-part="checklist:${pool}"`, false, 'l2-card', 'justify-content:flex-start;') };
};

/* ================================================================ the page */
function buildPage(id, lv, rng, ctx, B = typeBank(id)) {
  const g = GRADE(id);
  const plan = B.plan[lv];
  const counted = plan.filter((p) => !/^(learn|tw|pre|text:0|frame|checklist|talk|draw|write)/.test(p));
  const st = { id, plan, copy: vNo(ctx), used: new Set(), key: [], keyNo: 1, items: [], open: [], script: [], txt: {}, partNo: 0, numbered: counted.length >= 2 };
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
    else if (kind === 'tw') parts.push(GEN.tw(B, name.replace(/^tw/, 'text'), lv, g, rng, ctx, st));
    else if (kind === 'pre') parts.push(GEN.pre(B, name.replace(/^pre/, 'text'), lv, g, rng, ctx, st));
    else if (GEN[kind]) parts.push(GEN[kind](B, name, lv, g, rng, ctx, st, n));
    else throw new Error(`curr-en-tx4 ${id}: unknown part ${p}`);
  }
  const html = `<div style="display:flex;flex-direction:column;gap:8px;flex:1 1 auto;width:${W}px">${parts.map((x) => x.html).join('')}</div>`;
  const teacher = [{ label: 'How to use the page', text: (g === 'k' ? 'Read the text, every card, every question and every answer aloud; the child circles or checks the right picture, face or word, colors, draws or writes. ' : '') + B.teach }];
  const eg = (Object.values(st.txt).find((t) => t && t.eg) || {}).eg;
  st.open = st.open.map((a) => { if (/\{eg\}/.test(a) && !eg) throw new Error(`curr-en-tx4 ${id}: an Accept with {eg} and no text on the page`); return a.replace(/\{eg\}/g, eg).replace(/\.+$/, ''); });
  if (st.script.length) teacher.push({ label: 'Read aloud', text: st.script.join('\n'), read: true });
  if (B.lines) teacher.push({ label: 'Texas TEKS', text: B.lines, small: true });
  if (st.key.length) teacher.push({ label: 'Key', text: st.key.join('\n') });
  if (st.open.length) teacher.push({ label: 'The child’s own part', text: `Accept: ${st.open.join('; ')}.`, small: true });
  if (B.note) teacher.push({ label: 'A note for the teacher', text: B.note, small: true });
  return { html, teacher, meta: { items: st.items.map((x) => String(x).replace(ITAL_RE, '$1$2').slice(0, 48)) } };
}

/* ================================================================ the bank's own faults, at load */
let HAVE_PICTURES = true;
try { require('../../image-cache/resolve.js').manifest(); } catch (e) { HAVE_PICTURES = false; }
const NEEDS = (plan) => { const need = {}; for (const lv of [1, 2, 3]) for (const p of plan[lv] || []) { const [name, n] = p.split(':'); need[name] = Math.max(need[name] || 0, Number(n) || 1); } return need; };
const ESC_RE = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const textOf = (T0) => (T0.poem ? T0.poem.join(' ') : T0.play ? [T0.kind || '', ...T0.play.map((x) => x.join(' '))].join(' ') : T0.lines.join(' ')).replace(/\*\*/g, '').replace(ITAL_RE, '$1$2');
function bankFaults(bank = BANK) {
  const f = [];
  const distinct = (where, xs) => { if (new Set(xs).size !== xs.length) f.push(`${where}: an option twice (${xs.join(' / ')})`); };
  const picsSeen = new Set();
  const pic1 = (where, p) => { if (!p) return; const bare = ppath(p).replace(/^(one|many):/, ''); if (/ bw\//.test(bare) || / bw \d\//.test(bare)) f.push(`${where}: a black-and-white picture ${bare}`); picsSeen.add(bare + '|' + where); };
  const qHead = (where, s) => { if (/\.$/.test(s) && /^(If|When|After|Before)\b|^[A-Z][a-z]+ing\b/.test(s)) f.push(`${where}: the heading “${s}” is a fragment`); };
  for (const [id, raw] of Object.entries(bank)) {
    let B;
    try { B = normBank(raw); } catch (e) { f.push(`${id}: ${e.message}`); continue; }
    if (!B.plan || ![1, 2, 3].every((l) => Array.isArray(B.plan[l]))) { f.push(`${id}: no plan for three levels`); continue; }
    if (!B.teach) f.push(`${id}: no teacher text`);
    if (!B.lines) f.push(`${id}: no TEKS lines`);
    if (JSON.stringify(B.plan[1]) === JSON.stringify(B.plan[2]) || JSON.stringify(B.plan[2]) === JSON.stringify(B.plan[3])) f.push(`${id}: two levels with the same plan`);
    // Kindergarten: the child circles a word the teacher names, so every closed choice is a row of chips
    if (GRADE(id) === 'k') {
      const used = new Set([1, 2, 3].flatMap((l) => B.plan[l].map((t) => t.split(':')[0].replace(/\[.*$/, ''))));
      for (const name of used) {
        const P = B[name];
        if (!P || P.boxes || P.picOpts) continue;
        const qs = P.texts ? P.texts.flatMap((t) => t.qs || []) : /^choose/.test(name) && P.items ? P.items : null;
        if (qs && qs.length && !poolChips(qs)) f.push(`${id} ${name}: Kindergarten options too long for one row of chips (${qs.filter((x) => !poolChips([x])).slice(0, 3).map((x) => x.right).join(' / ')})`);
      }
    }
    for (const [name, n] of Object.entries(NEEDS(B.plan))) {
      const kind = KIND(name);
      if (kind === 'pre') { const P = B[name.replace(/^pre/, 'text')]; if (!P) f.push(`${id}: ${name} without its text`); else P.texts.forEach((t, i) => { if (!t.pre || !t.pre.prompt || !t.pre.accept) f.push(`${id} ${name}: text ${i + 1} (${t.title}) has no prediction prompt with its own key`); }); continue; }
      if (kind === 'sounds') { const P = B[name]; P.items.forEach(([p, w, ph]) => { pic1(id, p); if (!/^[a-z]+(-[a-z]+)+$/.test(ph)) f.push(`${id} ${name}: “${w}” has no sound spelling`); }); continue; }
      if (kind === 'dict') { const P = B[name]; Object.entries(P.pages).forEach(([l, ws]) => ws.forEach(([w, p]) => { pic1(id, p); if (w[0] !== l) f.push(`${id} ${name}: “${w}” on the ${l} page`); })); continue; }
      if (kind === 'tw') { const P = B[name.replace(/^tw/, 'text')]; if (!P) f.push(`${id}: ${name} without its text`); else P.texts.forEach((t, i) => { if (!t.w || !t.w.prompt || !t.w.accept) f.push(`${id} ${name}: text ${i + 1} (${t.title}) has no writing prompt with its own key`); }); continue; }
      const P = B[name];
      if (!P) { f.push(`${id}: the plan names ${name}, the bank has none`); continue; }
      if (kind === 'learn') { if (!P.title || !P.lines) f.push(`${id}: no learn box`); pic1(id, P.pic); continue; }
      if (kind === 'text') {
        for (const lv of [1, 2, 3]) { const need = Math.max(0, ...B.plan[lv].filter((x) => x.split(':')[0] === name).map((x) => Number(x.split(':')[1]) || 0)); if (B.plan[lv].some((x) => x.split(':')[0] === name)) { const ts = textsAt(P, lv); if (ts.length < 2) f.push(`${id} ${name}: ${ts.length} text(s) at level ${lv} (copies 1 and 2 need two)`); ts.forEach((t) => { const q = t.qs.filter((x) => !x.lv || x.lv.includes(lv)); if (q.length < need) f.push(`${id} ${name} “${t.title}”: ${q.length} questions at level ${lv} for ${need}`); }); } }
        P.texts.forEach((t) => {
          pic1(id, t.pic);
          if (!(t.lines || t.poem || t.play)) f.push(`${id} ${name}: a text with no words`);
          const body = textOf(t);
          t.qs.forEach((x) => {
            distinct(`${id} ${name} “${x.s}”`, [x.right, ...x.wrong]);
            if (P.picOpts) [x.right, ...x.wrong].forEach((p) => pic1(id, p));
            if (t.pre && !t.pre.accept) f.push(`${id} ${name} “${t.title}”: a prediction without its key`);
            if (!x.wrong.length) f.push(`${id} ${name} “${x.s}”: no wrong answer`);
            // the answer stands in the text: its evidence is a phrase of the text ('*' for a question about the whole text: its kind, its purpose)
            if (!x.ev) f.push(`${id} ${name} “${x.s}”: no evidence`);
            else if (x.ev !== '*' && ![].concat(x.ev).every((e) => body.includes(e))) f.push(`${id} ${name} “${x.s}”: the evidence “${x.ev}” is not in the text “${t.title}”`);
          });
        });
        continue;
      }
      if (kind === 'count') { P.items.forEach((s) => { if (/[’']/.test(s)) f.push(`${id} ${name}: “${s}” has a contraction (one word or two?)`); }); if (P.items.length < n + 2) f.push(`${id} ${name}: ${P.items.length} sentences for ${n}`); continue; }
      if (kind === 'dir') { P.pics.forEach((p) => pic1(id, p)); if (P.pics.length < 8) f.push(`${id} ${name}: ${P.pics.length} pictures`); for (const lv of [1, 2, 3]) if (B.plan[lv].some((x) => x.split(':')[0] === name) && !(P.lv && P.lv[lv])) f.push(`${id} ${name}: no settings for level ${lv}`); continue; }
      if (kind === 'map') { if (new Set(P.places).size < 20) f.push(`${id} ${name}: fewer than 20 places`); continue; }
      if (kind === 'abc') { P.groups.forEach((gr) => { const pre = gr[0]; gr.slice(1).forEach((w) => { if (!w.startsWith(pre)) f.push(`${id} ${name}: “${w}” does not start with ${pre}`); }); if (new Set(gr.slice(1).map((w) => w.slice(0, 3))).size < 5) f.push(`${id} ${name} ${pre}: fewer than five different third letters`); }); continue; }
      if (kind === 'spell') { P.items.forEach((x) => { pic1(id, x.pic); if (x.clue && !/_{3,}/.test(x.clue) && !P.clueFree) f.push(`${id} ${name} ${x.w}: the clue has no blank`); if (x.clue && x.clue.toLowerCase().includes(x.w.toLowerCase()) && !P.clueFree) f.push(`${id} ${name} ${x.w}: the clue gives the word`); }); if (P.items.length < n + 2) f.push(`${id} ${name}: ${P.items.length} words for ${n}`); continue; }
      if (kind === 'fix') { P.items.forEach((x) => { pic1(id, x.pic); if (!new RegExp(`(^|[^A-Za-z])${ESC_RE(x.bad)}([^A-Za-z]|$)`).test(x.s)) f.push(`${id} ${name}: “${x.bad}” is not in “${x.s}”`); if (x.bad === x.good) f.push(`${id} ${name}: “${x.bad}” is spelled right`); if (wordsOf(x.s).includes(x.good)) f.push(`${id} ${name}: “${x.s}” also has “${x.good}”`); if (wordsOf(x.s).filter((w) => w !== x.bad && w.length >= (P.minLen || 2)).length < 2) f.push(`${id} ${name}: “${x.s}” has too few other words`); }); if (P.items.length < n + 2) f.push(`${id} ${name}: ${P.items.length} sentences for ${n}`); continue; }
      if (kind === 'frame') { if (!P.frames || !P.frames.length) f.push(`${id} ${name}: no frame`); else P.frames.forEach((F, i) => { if (!F.accept) f.push(`${id} ${name}: frame ${i + 1} has no key of its own`); }); continue; }
      if (kind === 'checklist') { if (!P.lists || !P.lists.length) f.push(`${id} ${name}: no list`); else P.lists.forEach((F, i) => { if (!F.accept) f.push(`${id} ${name}: list ${i + 1} has no key of its own`); }); continue; }
      if (kind === 'sort') {
        P.cols.forEach((c, ci) => { const m = P.cards.filter((x) => x.c === ci).length; if (m < Math.ceil(n / P.cols.length) + 1) f.push(`${id} ${name}: ${m} cards for “${c}” (a page of ${n} needs more)`); });
        distinct(`${id} ${name} cards`, P.cards.map((x) => x.t || x.pic));
        P.cards.forEach((x) => { if (!(x.c >= 0 && x.c < P.cols.length)) f.push(`${id} ${name}: “${x.t}” has no group`); pic1(id, x.pic); });
        if (GRADE(id) === 'k' && P.cols.length !== 2) f.push(`${id} ${name}: a Kindergarten sort has two groups`);
      } else if (kind === 'choose') {
        if (P.items.length < n + 2) f.push(`${id} ${name}: ${P.items.length} problems for ${n} rows (copies would repeat)`);
        P.items.forEach((x) => { pic1(id, x.pic); distinct(`${id} ${name} “${x.s}”`, [x.right, ...x.wrong]); if (!x.wrong.length) f.push(`${id} ${name} “${x.s}”: no wrong answer`); if (!(x.q || P.ask || /\?/.test(P.lead || "")) && !/[?…:_]$/.test(x.s) && !/_{3,}/.test(x.s)) f.push(`${id} ${name} “${x.s}”: no question`); });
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
if (FAULTS.length) throw new Error('curr-en-tx4 bank: ' + FAULTS.slice(0, 60).join('; '));

/* ================================================================ the in-page check */
function tx4VerifyInPage() {
  const f = [];
  const R = document.querySelector('[data-dk^="c3-tx4-"]');
  if (!R) return ['no curr-en-tx4 root'];
  const grade = R.dataset.tx4Grade;
  const rect = (e) => e.getBoundingClientRect();
  R.querySelectorAll('img').forEach((im) => { const w = rect(im).width; const many = im.closest('[data-t2-many]'); if (w < (many ? 28 : 52)) f.push(`a picture ${Math.round(w)} px wide (52 or more)`); });
  R.querySelectorAll('.t2-word, .c3-optw, .c3-chip, .c3-wrap').forEach((e) => { if (parseFloat(getComputedStyle(e).fontSize) < 14) f.push(`a word below 14 px: "${e.textContent.slice(0, 30)}"`); });
  // a text the child reads: 16 px or more (Kindergarten 16: the teacher reads it, the child follows)
  R.querySelectorAll('.t2-read').forEach((e) => { if (parseFloat(getComputedStyle(e).fontSize) < (e.dataset.txStage ? 15 : 16)) f.push(`a reading line below 16 px: "${e.textContent.slice(0, 30)}"`); });
  R.querySelectorAll('.c3-opt svg').forEach((s) => { if (rect(s).width < 22) f.push('a check box below 22 px'); });
  R.querySelectorAll('[data-dk-writerow]').forEach((s) => { if (rect(s).height < 34) f.push(`a writing row ${Math.round(rect(s).height)} px tall (34 or more)`); });
  // a writing space for a word: 160 px wide or more (a K-3 child writes large)
  R.querySelectorAll('[data-tx-part^="spell:"] [data-c3-item] [data-dk-writerow], [data-tx-part^="fix:"] [data-c3-item] [data-dk-writerow]').forEach((s) => { if (rect(s).width < 160) f.push(`a word's writing row ${Math.round(rect(s).width)} px wide (160 or more)`); });
  R.querySelectorAll('[data-tx-nbox] > .c3-box').forEach((s) => { if (rect(s).width < 36 || rect(s).height < 34) f.push('a number box below 36 × 34 px'); });
  R.querySelectorAll('[data-tx-part^="order:"] .c3-box').forEach((s) => { if (rect(s).width < 34 || rect(s).height < 34) f.push('a number box below 34 px'); });
  R.querySelectorAll('.t2-pick').forEach((s) => { if (rect(s).width < 52 || rect(s).height < 52) f.push('a picture option below 52 px'); });
  R.querySelectorAll('[data-tx-line]').forEach((e) => { const lh = parseFloat(getComputedStyle(e).lineHeight) || 24; if (rect(e).height > lh * 4.2) f.push(`a sentence runs over four lines: "${e.textContent.slice(0, 30)}"`); });
  // a verse of a poem stays on one line
  R.querySelectorAll('[data-tx-verse]').forEach((e) => { const lh = parseFloat(getComputedStyle(e).lineHeight) || 24; if (rect(e).height > lh * 1.3 || e.scrollWidth > rect(e).width + 2) f.push(`a verse wraps or runs out: "${e.textContent.slice(0, 30)}"`); });
  R.querySelectorAll('[data-c3-item]').forEach((it) => { const o = [...it.querySelectorAll('[data-c3-opt]')].map((x) => x.dataset.c3Opt); if (o.length && o.length < 2) f.push(`${it.dataset.c3Item}: one option only`); if (new Set(o).size !== o.length) f.push(`${it.dataset.c3Item}: an option twice`); });
  R.querySelectorAll('[data-t2-record] [data-c3-right], [data-t2-record][data-c3-right], [data-t2-record] [data-c3-item], [data-t2-record][data-c3-item]').forEach(() => f.push('a record part carries a right answer'));
  R.querySelectorAll('[data-tx-part]').forEach((p) => { const k = p.dataset.txPart.split(':')[0]; if (['sort', 'choose', 'pick', 'match', 'order', 'tq', 'count', 'dir', 'mapq', 'abc', 'spell', 'fix'].includes(k) && !p.querySelector('[data-c3-item]')) f.push(`the ${k} part has no item`); });
  R.querySelectorAll('[data-tx-part^="sort:"] [data-c3-item], [data-tx-part^="match:"] [data-c3-item]').forEach((it) => { const r = it.closest('.l2-card'); const t = r && r.querySelector('[data-tx-line]'); if (!t) return; const a = rect(t), b = rect(it); if (Math.min(a.right, b.right) - Math.max(a.left, b.left) > 1 && Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > 1) f.push(`a row's words run under its options: "${t.textContent.slice(0, 30)}"`); });
  // the map: every place name inside its block; the map inside the page
  R.querySelectorAll('[data-tx-art="town-map"] text').forEach((tx) => { if (tx.closest('[data-tx-compass]')) return; const a = rect(tx); const blocks = [...R.querySelectorAll('[data-tx-place]')].map(rect); if (!blocks.some((b) => a.left >= b.left - 1 && a.right <= b.right + 1 && a.top >= b.top - 1 && a.bottom <= b.bottom + 1)) f.push(`a place name runs out of its block: "${tx.textContent}"`); });
  // the compass: N, S, E and W all inside the drawing
  R.querySelectorAll('[data-tx-art="town-map"]').forEach((sv) => { const a = rect(sv); sv.querySelectorAll('[data-tx-compass] text').forEach((tx) => { const b = rect(tx); if (b.left < a.left - 1 || b.right > a.right + 1 || b.top < a.top - 1 || b.bottom > a.bottom + 1) f.push(`a compass letter runs out of the map: "${tx.textContent}"`); }); });
  // a direction row: its pictures 60 px or more, each with its box
  R.querySelectorAll('[data-tx-dir] img').forEach((im) => { if (rect(im).width < 60) f.push('a direction picture below 60 px'); });
  return f;
}

function makeTx4Type({ id, slug, i18n, printTitle, exerciseType }) {
  const g = GRADE(id);
  if (!BANK[id]) throw new Error('curr-en-tx4: no bank for ' + id);
  return {
    id, slug, gradeBand: { k: 'K', g1: 'G1', g2: 'G2', g3: 'G3' }[g], assetClass: 'icon-placement', exerciseType,
    themeAxis: { applicable: false },
    onlyLocales: ['en'],
    difficulty: { 1: {}, 2: {}, 3: {} },
    i18n,
    ...(printTitle ? { printTitle } : {}),
    tx4: true,
    build({ difficulty: lv, locale }, ctx) {
      const L = String(locale || 'en').slice(0, 2);
      if (L !== 'en') throw new Error(`${id}: printed in American English only (no ${locale} page; the type teaches a Texas TEKS line)`);
      const level = Number(lv) || 2;
      const out = buildPage(id, level, ctx.rng, ctx);
      const title = (i18n.en && i18n.en.title) || id;
      return {
        bodyHtml: `<style>${DK.CSS}${X.CSS}</style><div class="dk-root" data-ws-content data-dk="c3-tx4-${id.toLowerCase()}" data-c3-level="${level}" data-tx4-grade="${g}"${g === 'k' ? ' data-t2-grade="k"' : ''} style="justify-content:space-between;gap:9px">${out.html}</div>`,
        meta: { level, ...out.meta },
        extraPages: [teacherPage(title, out.teacher)],
      };
    },
    levelSetWords(meta) { return (meta.items || []).map((x) => 'item:' + x); },
    async verify(page) {
      return [].concat(await page.evaluate(DK.dkVerifyInPage), await page.evaluate(X.K.c3VerifyInPage), await page.evaluate(tx4VerifyInPage));
    },
  };
}

module.exports = { makeTx4Type, bankFaults, buildPage, typeBank, normBank, tx4VerifyInPage, GRADE, GEN, wordCount, walk, dirKey, dirScript, abcSort, textOf, wordsOf, OPP, DIRS };
