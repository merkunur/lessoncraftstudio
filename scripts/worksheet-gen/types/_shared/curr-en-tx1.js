/**
 * curr-en-tx1.js — the factory of the English Texas batch TX1 (Daily Teaching System, 2026-12-15): the K-3 health pages
 * the Texas TEKS (19 TAC 115, Health Education) still needed after the coordinator's triage of every open expectation
 * (lcs-stage-d/stage-f/curr-en/tx-c2/LINES-TX1.md, 84 lines). Ids K-800 …, G1-830 …, G2-800 …, G3-870 ….
 * American English only (another locale refuses); themeless; PDF only. Every text, fact and picture stands in the banks
 * data/curr-en/tx1-k.js, tx1-g1.js, tx1-g2.js, tx1-g3.js (merged by data/curr-en/tx1.js): one entry per type, with its
 * parts (a box to learn from, cards to sort, problems with three answers, picture choices, matches, steps to number, a
 * food label, a safety card, a place to write or draw) and its plan, which part each level shows. The levels differ by
 * what the child does: level 1 learns and sorts, level 2 adds problems to solve, level 3 works without the box or adds
 * the child's own plan in writing.
 *
 * Kindergarten: the teacher reads the box, every card and every question aloud; the child circles a face or a picture
 * (the pictures and the faces carry the options), or writes 1, 2, 3 in the boxes. Grades 1-3: the child reads.
 *
 * Built by import on the T3 kit (curr-en-t3-kit.js → curr-en-t2-kit.js → lit-de-3c-kit.js, su-de-1-kit.js) and
 * dk-kinder.js: none of these files is changed. Every page runs dk-kinder's page check (the stack 620-740 px, nothing
 * colliding or running out of its card), the DE-3c check (keys, chips, wrapped text) and tx1VerifyInPage below.
 *
 * Marks (never printed): data-c3-item + data-c3-key on every closed item, data-c3-opt + data-c3-right on its options;
 * data-t2-record on a part with no right or wrong answer (a safety card, the child's own plan, a drawing);
 * data-tx-part="<kind>:<pool>" on each part (the gate finds the bank entry of an item through it).
 * Gate: qa/verify-curr-en-tx1.js.
 */
'use strict';
const DK = require('./dk-kinder.js');
const X = require('./curr-en-t3-kit.js');
const BANK = require('../../data/curr-en/tx1.js');
const ART = require('./curr-en-tx1-art.js');
const { K, A, T, W, IW, esc, vNo, picture, readBox, picItem, chipItem, optItem, faceOpt, block, places, placed, patterned, teacherPage } = X;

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
const CHIP = (w) => Math.round(w.length * 8.9 + 30);
const chipsW = (opts) => opts.reduce((a, o) => a + CHIP(o), 0) + 12 * (opts.length - 1);
const shortOpts = (opts) => opts.every((o) => o.length <= 24);
const ROW_IN = IW - 28 - 12;
/** the name of a library picture for the key ('many:' is the picture three times) */
const plural = (w) => (/[^aeiou]y$/.test(w) ? w.slice(0, -1) + 'ies' : /(s|ch|sh)$/.test(w) ? w + 'es' : w + 's');
const pname = (p) => { if (ART.isArt(p)) return ART.artLabel(p); const m = /^(one|many):/.exec(p); const noun = String(p).replace(/^(one|many):/, '').split('/')[1].replace(/_\d+$/, '').replace(/_/g, ' '); return m ? (m[1] === 'many' ? 'three ' + plural(noun) : 'one ' + noun) : noun; };   // the inner width of a numbered row after its number

/** a picture: a library picture, or one of the batch's own drawings ('art:<name>', curr-en-tx1-art.js) */
const pic = (p, size) => (ART.isArt(p) ? K.art(ART.drawArt(p, size), `data-tx-art="${esc(ART.artName(p))}"`) : picture(p, size));
/** a picture option the child circles, and a closed item of pictures (as the kit's picItem, with the drawings) */
const pickPic = (p, right, size, pad = 6) => `<span class="t2-pick" data-dk-box data-c3-opt="${esc(String(p))}" data-c3-right="${right ? 1 : 0}" style="padding:${pad}px">${pic(p, size)}</span>`;
const picItemX = (id, pics, rightIdx, size, gap = 14, extra = '') => `<div data-c3-item="${esc(id)}" data-c3-key="${esc(String(pics[rightIdx]))}" style="display:flex;align-items:center;gap:${gap}px;flex-shrink:0;${extra}">${pics.map((p, i) => pickPic(p, i === rightIdx, size)).join('')}</div>`;

/* ================================================================ the bank, normalized */
const norm = {
  sort: (S) => ({ ...S, cards: S.cards.map((c) => (Array.isArray(c) ? { t: c[0], c: c[1], pic: c[2] || null } : c)) }),
  choose: (C) => ({ ...C, items: C.items.map((x) => (Array.isArray(x) ? { s: x[0], right: x[1], wrong: x.slice(2) } : x)) }),
  pick: (P) => ({ ...P, items: P.items.map((x) => (Array.isArray(x) ? { q: x[0], right: x[1], wrong: x.slice(2) } : x)) }),
  match: (M) => ({ ...M, items: M.items.map((x) => (Array.isArray(x) ? { a: x[0], b: x[1], pic: x[2] || null, also: x[3] || [] } : { also: [], ...x })) }),
};
const KIND = (name) => name.replace(/\d+$/, '');
function typeBank(id) {
  const raw = BANK[id];
  if (!raw) throw new Error('curr-en-tx1: no bank for ' + id);
  const b = { ...raw };
  for (const [k, v] of Object.entries(raw)) if (norm[KIND(k)] && v && typeof v === 'object') b[k] = norm[KIND(k)](v);
  return b;
}

/* ================================================================ the parts */
/** the box to learn from (K: the teacher reads it aloud) */
function learnPart(B, g) {
  const L = B.learn;
  const size = g === 'k' ? 17 : 16;
  if (!L.pic || !ART.isArt(L.pic)) return { html: readBox({ title: L.title, lines: L.lines, pic: L.pic || null, size, lh: size + 7, picSize: 104, attrs: 'data-tx-part="learn"' }) };
  // (as the kit's readBox, with a drawing at the right)
  const tw = W - 32 - (104 + 14);
  const body = L.lines.map((l, i) => `<div class="t2-read" data-dk-box data-t2-line="${i + 1}" style="width:${tw}px;font-size:${size}px;line-height:${size + 7}px">${esc(l)}</div>`).join('');
  return { html: K.card(`<div style="display:flex;flex-direction:column;gap:2px"><span class="t2-title" data-dk-box data-t2-texttitle="1" style="font-size:${size + 4}px;line-height:${size + 9}px">${esc(L.title)}</span>${body}</div>${pic(L.pic, 104)}`,
    W, 'auto', 'data-t2-text="1" data-tx-part="learn"', 'display:flex;align-items:center;justify-content:space-between;gap:14px;padding:8px 14px;') };
}

/** cards to sort into two or three groups (K: a happy face for the first group, a sad face for the second) */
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
  if (!cards) throw new Error(`curr-en-tx1 ${st.id}: the ${pool} cards cannot fill ${n} rows`);
  cards.forEach((c) => st.used.add(c.t));
  const fs = FS[g];
  const faces = g === 'k' && k === 2;
  const optW = faces ? 2 * 56 + 16 : chipsW(S.cols);
  const rows = cards.map((c, i) => {
    const id = `${pool}${i + 1}`;
    const ps = c.pic ? (g === 'k' ? 64 : 58) : 0;
    const opts = faces ? `<div data-c3-item="${id}" data-c3-key="${c.c === 0 ? 'good' : 'not'}" style="display:flex;gap:16px;margin-left:auto;flex-shrink:0">${faceOpt('good', c.c === 0, 44)}${faceOpt('not', c.c === 1, 44)}</div>`
      : chipItem(id, S.cols, c.c, 'margin-left:auto;flex-wrap:nowrap');
    let tw = ROW_IN - (ps ? ps + 12 : 0) - 12 - optW - 6;
    // the words beside the options when they fit on one line there, or the line is wide enough to wrap well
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

/** problems, each with its answers to check (three; two where the bank gives one wrong answer) */
function choosePart(B, pool, n, g, rng, st) {
  const C = B[pool];
  // (never the same problem line twice on a page: a bank may ask about one food group with several pairs)
  let items = [];
  for (let t = 0; t < 200 && items.length < n; t++) { items = take(rng, C.items.filter((x) => !st.used.has(x.s)), n); if (new Set(items.map((x) => x.s)).size < items.length) items = []; }
  if (items.length < n) throw new Error(`curr-en-tx1 ${st.id}: the ${pool} problems cannot fill ${n} rows`);
  items.forEach((x) => st.used.add(x.s));
  const k = Math.min(3, 1 + Math.min(...items.map((x) => x.wrong.length)));
  const at = places(rng, n, k);
  const fs = FS[g];
  // circled chips or check boxes: decided once for the bank pool, so every row and every copy agrees with the heading
  const chips = C.items.every((x) => { const o = [x.right, ...x.wrong]; return shortOpts(o) && chipsW(o.sort((a, b) => b.length - a.length).slice(0, Math.min(3, o.length))) <= ROW_IN - 40; });
  let boxes = 0;
  const rows = items.map((x, i) => {
    const id = `${pool}${i + 1}`;
    const opts = placed(x.right, take(rng, x.wrong, k - 1), at[i]);
    let q = x.q || C.ask;
    let inner;
    if (chips) {
      // short answers: chips under the problem (the child circles one: a question that says "Check" says "Circle")
      if (q) q = q.replace(/^Check /, 'Circle ');
      inner = `<div style="display:flex;flex-direction:column;gap:5px;align-items:flex-start">${ln(x.s, ROW_IN - 4, fs)}${q ? head(q, 15) : ''}${chipItem(id, opts, at[i])}</div>`;
    } else {
      boxes++;
      if (q) q = q.replace(/^Circle /, 'Check ');
      inner = `<div style="display:flex;flex-direction:column;gap:4px;align-items:flex-start">${ln(x.s, ROW_IN - 4, fs)}${q ? head(q, 15) : ''}${optItem(id, opts, at[i], ROW_IN - 34, fs - 1)}</div>`;
    }
    st.key.push(`${st.keyNo++}. ${x.right}`);
    st.items.push(x.s);
    return row1(i + 1, inner);
  });
  const verb = boxes ? 'Check' : 'Circle';
  const leadText = (C.lead || (k === 2 ? 'Read each one. Circle the better answer.' : 'Read each problem. Check the best answer.')).replace(/\b(Circle|Check) the (better|best|healthier)/, `${verb} the $2`);
  return { html: partHead(st, leadText) + list(rows, `data-tx-part="choose:${pool}"`), grow: true };
}

/** picture choices (the teacher reads the question; the child circles a picture) */
function pickPart(B, pool, n, g, rng, st) {
  const P = B[pool];
  // (never the same question twice on a page: a bank may ask one question about several pictures)
  let items = [];
  // (and never two questions of one group: near-duplicates, such as two questions about a helmet, share a group)
  for (let t = 0; t < 200 && items.length < n; t++) { items = take(rng, P.items.filter((x) => !st.used.has(x.q)), n); if (new Set(items.map((x) => x.q)).size < items.length || new Set(items.map((x, i) => x.g || 'q' + i)).size < items.length) items = []; }
  if (items.length < n) throw new Error(`curr-en-tx1 ${st.id}: the ${pool} picture choices cannot fill ${n} rows`);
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

/** each thing on the left with three answers (the right one and two others of the bank, never one it could defend) */
function matchPart(B, pool, n, g, rng, st) {
  const M = B[pool];
  let items = null;
  for (let t = 0; t < 200 && !items; t++) {
    const p = take(rng, M.items.filter((x) => !st.used.has(x.a)), n);
    if (p.length < n) break;
    if (new Set(p.map((x) => x.b)).size !== n) continue;
    items = p;
  }
  if (!items) throw new Error(`curr-en-tx1 ${st.id}: the ${pool} matches cannot fill ${n} rows`);
  items.forEach((x) => st.used.add(x.a));
  const at = places(rng, n, 3);
  const all = [...new Set(M.items.map((x) => x.b).concat(M.extra || []))];
  const fs = FS[g];
  const rows = items.map((x, i) => {
    const id = `${pool}${i + 1}`;
    const pool2 = (M.wrongFrom === 'extra' ? M.extra : all).filter((b) => b !== x.b && !x.also.includes(b));
    const opts = placed(x.b, take(rng, pool2, 2), at[i]);
    const ps = x.pic ? 58 : 0;
    const chips = shortOpts(opts);
    const ow = chips ? chipsW(opts) : 0;
    let tw = ROW_IN - (ps ? ps + 12 : 0) - 12 - ow - 6;
    const side = chips && tw >= 200;
    if (!side) tw = ROW_IN - (ps ? ps + 12 : 0) - 4;
    const text = ln(x.a, tw, fs);
    const o = chips ? chipItem(id, opts, at[i], side ? 'margin-left:auto;flex-wrap:nowrap' : '') : optItem(id, opts, at[i], tw - 30, fs - 1);
    st.key.push(`${st.keyNo++}. ${x.a} → ${x.b}`);
    st.items.push(x.a);
    return row1(i + 1, (ps ? pic(x.pic, ps) : '') + (side ? text + o : `<div style="display:flex;flex-direction:column;gap:5px;align-items:flex-start">${text}${o}</div>`));
  });
  return { html: partHead(st, M.lead) + list(rows, `data-tx-part="match:${pool}"`), grow: true };
}

/** steps to number in order (the copy number chooses the list; the steps stand shuffled, never in order) */
function orderPart(B, pool, g, rng, ctx, st) {
  const O = byCopy(B[pool].lists, ctx);
  const n = O.steps.length;
  let ord;
  for (let t = 0; t < 100; t++) { ord = rng.shuffle([...Array(n).keys()]); if (ord.some((x, i) => x !== i) && !(n > 3 && ord.every((x, i) => x === n - 1 - i))) break; }
  const fs = FS[g];
  const rows = ord.map((si, r) => K.card(`<div style="display:flex;align-items:center;gap:14px;width:100%"><div data-c3-item="${pool}${r + 1}" data-c3-key="${si + 1}" style="line-height:0;flex-shrink:0">${K.box(40, 40)}</div>${ln(O.steps[si], ROW_IN - 40, fs)}</div>`, W, 'auto', '', 'display:flex;align-items:center;padding:5px 14px;flex:1 1 auto;'));
  st.key.push(`${st.keyNo}. ${O.head}: ` + ord.map((si) => si + 1).join(', ') + ' (top to bottom)');
  st.keyNo++;
  st.items.push(O.head);
  return { html: partHead(st, `${O.head} Write 1, 2, 3${n > 3 ? ', 4' : ''} in the boxes to put the ${O.what || 'steps'} in order.`) + list(rows, `data-tx-part="order:${pool}"`), grow: true };
}

/** a food label (Nutrition Facts sugars, the ingredients, the allergen statement) and two questions about it */
function labelPart(B, pool, g, rng, st) {
  const L = B[pool];
  const p = take(rng, L.products.filter((x) => !st.used.has(x.name)), 1)[0];
  st.used.add(p.name);
  const fs = 15;
  const lw = 318;
  const tbl = `<div class="t2-read" data-dk-box style="width:${lw - 28}px;border:2px solid ${T.ink};border-radius:4px;padding:4px 8px;box-sizing:border-box;font-size:${fs}px;line-height:${fs + 5}px;background:#FFFFFF">` +
    `<div style="font-family:'Baloo 2',cursive;font-weight:800;font-size:17px;line-height:20px;border-bottom:3px solid ${T.ink}">Nutrition Facts</div>` +
    `<div>Serving size ${esc(p.serving)}</div><div style="border-top:1px solid ${T.ink}"><b>Total Sugars</b> ${p.total}g</div><div style="padding-left:14px">Includes ${p.added}g Added Sugars</div></div>`;
  const ing = `<div class="t2-read" data-dk-box data-tx-ingredients="1" style="width:${lw - 28}px;font-size:${fs}px;line-height:${fs + 5}px"><b>Ingredients:</b> ${esc(p.ingredients)}.</div>`;
  const con = `<div class="t2-read" data-dk-box data-tx-contains="1" style="width:${lw - 28}px;font-size:${fs}px;line-height:${fs + 5}px"><b>Contains:</b> ${esc(p.contains.join(', '))}.</div>`;
  const labelCard = K.card(`<div style="display:flex;flex-direction:column;gap:4px"><span class="t2-title" data-dk-box style="font-size:19px;line-height:24px">${esc(p.name)}</span>${tbl}${ing}${con}</div>`, lw, 'auto', 'data-tx-label="1"', 'display:flex;padding:8px 12px;flex-shrink:0;');
  const n0 = st.labelNo = (st.labelNo || 0) + 1;
  const yes = p.added > 0;
  const a1 = rng.int(0, 1);
  const o1 = a1 === 0 ? ['yes', 'no'] : ['no', 'yes'];
  const right1 = yes ? 'yes' : 'no';
  const allergen = rng.pick(p.contains);
  const others = take(rng, L.allergens.filter((x) => !p.contains.includes(x) && !(p.avoid || []).includes(x) && !p.ingredients.toLowerCase().includes(x.replace(/s$/, '').toLowerCase())), 2);
  const a2 = rng.int(0, 2);
  const o2 = placed(allergen, others, a2);
  const qs = `<div style="display:flex;flex-direction:column;gap:10px;align-items:flex-start;width:${IW - lw - 14}px">` +
    `${head('Does this food have added sugars?', 16)}${chipItem(`label${n0}a`, o1, o1.indexOf(right1))}` +
    `${head('Which allergen is in this food?', 16)}${chipItem(`label${n0}b`, o2, a2)}</div>`;
  st.key.push(`${st.keyNo++}. ${p.name}: added sugars ${right1} (${p.added}g)`, `${st.keyNo++}. ${p.name}: ${allergen}`);
  st.items.push(p.name);
  return { html: K.card(`<div style="display:flex;gap:14px;align-items:center;width:100%">${labelCard}${qs}</div>`, W, 'auto', `data-tx-part="label:${pool}"`, 'display:flex;padding:8px 14px;flex:1 1 auto;') };
}

/** the child's own words: a prompt and writing rows (no right or wrong answer) */
function writePart(B, pool, g, ctx, st) {
  const F = byCopy(B[pool].frames, ctx);
  const h = g === 'g3' ? 40 : 44;
  const rows = F.rows || 2;
  st.open.push(F.accept || B[pool].accept || 'any answer that fits the prompt');
  return { html: block(`${head(F.prompt, 16)}${K.writeRows(rows, IW, h, 4)}`, `data-t2-record="1" data-tx-part="write:${pool}"`, true, 'l2-card', 'justify-content:flex-start;') };
}

/** a drawing box (Kindergarten; no right or wrong answer) */
function drawPart(B, pool, ctx, st) {
  const D = byCopy(B[pool].frames, ctx);
  st.open.push(D.accept || B[pool].accept || 'any drawing that fits the prompt');
  return { html: block(`${head(D.prompt, 16)}${K.drawBox(IW, 150, '', '', 'flex:1 1 auto;min-height:150px;')}`, `data-t2-record="1" data-tx-part="draw:${pool}"`, true, 'l2-card', 'justify-content:flex-start;') };
}

/** a safety card: labelled writing rows the child fills in with a grown-up's help (no right or wrong answer) */
function cardPart(B, pool, lv, st) {
  const Cd = B[pool];
  const fields = Cd.fields.filter((f) => !f.lv || f.lv <= lv).map((f) => (typeof f === 'string' ? f : f.label));
  const fixed = (Cd.fixed || []).map((s) => `<span class="t2-word" data-dk-box style="font-size:16px">${esc(s)}</span>`).join('');
  st.open.push(Cd.accept || 'the child’s own information, checked by a grown-up at home');
  const rows = fields.map((f) => X.field(f, IW, 42)).join('');
  return { html: block(`${head(Cd.title, 17)}<div style="display:flex;flex-direction:column;gap:8px;flex:1 1 auto;justify-content:space-around">${rows}${fixed}</div>`, `data-t2-record="1" data-tx-part="card:${pool}"`, true, 'l2-card', 'justify-content:flex-start;') };
}

/* ================================================================ the page */
function buildPage(id, lv, rng, ctx) {
  const B = typeBank(id);
  const g = GRADE(id);
  const plan = B.plan[lv];
  const listParts = plan.filter((p) => !/^learn/.test(p));
  const st = { id, used: new Set(), key: [], keyNo: 1, items: [], open: [], partNo: 0, numbered: listParts.length >= 2 };
  const parts = [];
  for (const p of plan) {
    const [name, nn] = p.split(':');
    const n = Number(nn) || 0;
    const kind = KIND(name);
    if (kind === 'learn') parts.push(learnPart(B, g));
    else if (kind === 'sort') parts.push(sortPart(B, name, n, g, rng, st));
    else if (kind === 'choose') parts.push(choosePart(B, name, n, g, rng, st));
    else if (kind === 'pick') parts.push(pickPart(B, name, n, g, rng, st));
    else if (kind === 'match') parts.push(matchPart(B, name, n, g, rng, st));
    else if (kind === 'order') parts.push(orderPart(B, name, g, rng, ctx, st));
    else if (kind === 'label') { for (let i = 0; i < (n || 1); i++) parts.push(labelPart(B, name, g, rng, st)); }
    else if (kind === 'write') parts.push(writePart(B, name, g, ctx, st));
    else if (kind === 'draw') parts.push(drawPart(B, name, ctx, st));
    else if (kind === 'card') parts.push(cardPart(B, name, lv, st));
    else throw new Error(`curr-en-tx1 ${id}: unknown part ${p}`);
  }
  const html = `<div style="display:flex;flex-direction:column;gap:8px;flex:1 1 auto;width:${W}px">${parts.map((x) => x.html).join('')}</div>`;
  const teacher = [{ label: 'How to use the page', text: (g === 'k' ? 'Read the box, every card and every question aloud; the child circles a face or a picture, or writes the numbers. ' : '') + B.teach }];
  if (B.lines) teacher.push({ label: 'Texas TEKS', text: B.lines, small: true });
  if (st.key.length) teacher.push({ label: 'Key', text: st.key.join('\n') });
  if (st.open.length) teacher.push({ label: 'The child’s own part', text: `There is no wrong answer here: accept ${st.open.join('; ')}.`, small: true });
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
  const pic = (where, p) => { if (!p) return; if (ART.isArt(p)) { if (!ART.ART[ART.artName(p)]) f.push(`${where}: no drawing ${p}`); return; } const bare = String(p).replace(/^(one|many):/, ''); if (/ bw\//.test(bare)) f.push(`${where}: a black-and-white picture ${bare}`); picsSeen.add(bare + '|' + where); };
  for (const [id, raw] of Object.entries(bank)) {
    let B;
    try { B = { ...raw }; for (const [k, v] of Object.entries(raw)) if (norm[KIND(k)] && v && typeof v === 'object') B[k] = norm[KIND(k)](v); } catch (e) { f.push(`${id}: ${e.message}`); continue; }
    if (!B.plan || ![1, 2, 3].every((l) => Array.isArray(B.plan[l]))) { f.push(`${id}: no plan for three levels`); continue; }
    if (!B.teach) f.push(`${id}: no teacher text`);
    if (!B.lines) f.push(`${id}: no TEKS lines`);
    if (JSON.stringify(B.plan[1]) === JSON.stringify(B.plan[2]) || JSON.stringify(B.plan[2]) === JSON.stringify(B.plan[3])) f.push(`${id}: two levels with the same plan`);
    for (const [name, n] of Object.entries(NEEDS(B.plan))) {
      const kind = KIND(name);
      if (kind === 'learn') { if (!B.learn || !B.learn.title || !B.learn.lines) f.push(`${id}: no learn box`); pic(id, B.learn && B.learn.pic); continue; }
      const P = B[name];
      if (!P) { f.push(`${id}: the plan names ${name}, the bank has none`); continue; }
      if (kind === 'sort') {
        P.cols.forEach((c, ci) => { const m = P.cards.filter((x) => x.c === ci).length; if (m < Math.ceil(n / P.cols.length) + 1) f.push(`${id} ${name}: ${m} cards for “${c}” (a page of ${n} needs more)`); });
        distinct(`${id} ${name} cards`, P.cards.map((x) => x.t || x.pic));
        P.cards.forEach((x) => { if (!(x.c >= 0 && x.c < P.cols.length)) f.push(`${id} ${name}: “${x.t}” has no group`); pic(id, x.pic); });
        if (GRADE(id) === 'k' && P.cols.length !== 2) f.push(`${id} ${name}: a Kindergarten sort has two groups (the faces)`);
      } else if (kind === 'choose') {
        if (P.items.length < n + 2) f.push(`${id} ${name}: ${P.items.length} problems for ${n} rows (copies would repeat)`);
        P.items.forEach((x) => { distinct(`${id} ${name} “${x.s}”`, [x.right, ...x.wrong]); if (!x.wrong.length) f.push(`${id} ${name} “${x.s}”: no wrong answer`); if (!(x.q || P.ask)) f.push(`${id} ${name} “${x.s}”: no question`); });
      } else if (kind === 'pick') {
        if (P.items.length < n + 1) f.push(`${id} ${name}: ${P.items.length} picture choices for ${n} rows`);
        const groups = new Set(P.items.map((x, i) => x.g || 'q' + i)).size;
        if (groups < n + 1) f.push(`${id} ${name}: ${groups} groups of picture choices for ${n} rows`);
        P.items.forEach((x) => { distinct(`${id} ${name} “${x.q}”`, [x.right, ...x.wrong]); [x.right, ...x.wrong].forEach((p) => pic(id, p)); });
      } else if (kind === 'match') {
        if (P.items.length < n + 2) f.push(`${id} ${name}: ${P.items.length} matches for ${n} rows`);
        const bs = [...new Set(P.items.map((x) => x.b).concat(P.extra || []))];
        P.items.forEach((x) => { pic(id, x.pic); if ((P.wrongFrom === 'extra' ? P.extra : bs).filter((b) => b !== x.b && !x.also.includes(b)).length < 2) f.push(`${id} ${name} “${x.a}”: fewer than two answers to offer beside it`); });
      } else if (kind === 'order') {
        P.lists.forEach((l) => { if (l.steps.length < 3) f.push(`${id} ${name}: a list of ${l.steps.length} steps`); distinct(`${id} ${name} steps`, l.steps); if (!/[.:?!]$/.test(l.head)) f.push(`${id} ${name}: the heading “${l.head}” does not end a sentence`);
          // a heading is a whole sentence or a question, never a fragment (“If someone bullies you.”, “Getting into the car.”)
          if (/\.$/.test(l.head) && /^(If|When|After|Before)\b|^[A-Z][a-z]+ing\b|step by step/.test(l.head)) f.push(`${id} ${name}: the heading “${l.head}” is a fragment`); });
      } else if (kind === 'label') {
        P.products.forEach((p) => { if (!p.contains.length) f.push(`${id} label ${p.name}: no allergen`); p.contains.forEach((a) => { if (!P.allergens.includes(a)) f.push(`${id} label ${p.name}: ${a} is not one of the nine`); }); if (p.added > p.total) f.push(`${id} label ${p.name}: more added sugars than sugars`); });
      } else if (kind === 'write' || kind === 'draw') {
        if (!P.frames || !P.frames.length) f.push(`${id} ${name}: no prompt`);
        // each copy's prompt carries the key that answers it (the teacher page reads the key of the copy printed)
        else P.frames.forEach((F, i) => { if (!F.accept) f.push(`${id} ${name}: the prompt of copy ${i + 1} has no key of its own`); });
      } else if (kind === 'card') {
        if (!P.fields || P.fields.length < 2) f.push(`${id} ${name}: a card of fewer than two fields`);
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
if (FAULTS.length) throw new Error('curr-en-tx1 bank: ' + FAULTS.slice(0, 6).join('; '));

/* ================================================================ the in-page check */
function tx1VerifyInPage() {
  const f = [];
  const R = document.querySelector('[data-dk^="c3-tx1-"]');
  if (!R) return ['no curr-en-tx1 root'];
  const grade = R.dataset.tx1Grade;
  const rect = (e) => e.getBoundingClientRect();
  // pictures a child names: 56 px or more (a picture of three, each 28 or more)
  R.querySelectorAll('img').forEach((im) => { const w = rect(im).width; const many = im.closest('[data-t2-many]'); if (w < (many ? 28 : 56)) f.push(`a picture ${Math.round(w)} px wide (56 or more)`); });
  // words a child reads or circles: 14 px or more; a reading line 16 px or more (Kindergarten 15: the teacher reads it)
  R.querySelectorAll('.t2-word, .c3-optw, .c3-chip, .c3-wrap').forEach((e) => { if (parseFloat(getComputedStyle(e).fontSize) < 14) f.push(`a word below 14 px: "${e.textContent.slice(0, 30)}"`); });
  const minRead = grade === 'k' ? 15 : 16;
  R.querySelectorAll('.t2-read').forEach((e) => { if (e.closest('[data-tx-label]')) return; if (parseFloat(getComputedStyle(e).fontSize) < minRead) f.push(`a reading line below ${minRead} px: "${e.textContent.slice(0, 30)}"`); });
  // the food label: its print 15 px or more
  R.querySelectorAll('[data-tx-label] .t2-read').forEach((e) => { if (parseFloat(getComputedStyle(e).fontSize) < 15) f.push('a food label printed below 15 px'); });
  // a check box 22 px or more; a writing row 34 px or more; a number box 34 px or more
  R.querySelectorAll('.c3-opt svg').forEach((s) => { if (rect(s).width < 22) f.push('a check box below 22 px'); });
  R.querySelectorAll('[data-dk-writerow]').forEach((s) => { if (rect(s).height < 34) f.push(`a writing row ${Math.round(rect(s).height)} px tall (34 or more)`); });
  R.querySelectorAll('[data-tx-part^="order:"] .c3-box').forEach((s) => { if (rect(s).width < 34 || rect(s).height < 34) f.push('a number box below 34 px'); });
  // a face or picture option 52 px or more (a child circles it with a pencil)
  R.querySelectorAll('.t2-pick').forEach((s) => { if (rect(s).width < 52 || rect(s).height < 52) f.push('a picture option below 52 px'); });
  // a sentence line never runs over four lines
  R.querySelectorAll('[data-tx-line]').forEach((e) => { const lh = parseFloat(getComputedStyle(e).lineHeight) || 24; if (rect(e).height > lh * 4.2) f.push(`a sentence runs over four lines: "${e.textContent.slice(0, 30)}"`); });
  // a closed item has at least two options and no option twice; its options stay on the page and inside its row
  R.querySelectorAll('[data-c3-item]').forEach((it) => { const o = [...it.querySelectorAll('[data-c3-opt]')].map((x) => x.dataset.c3Opt); if (o.length && o.length < 2) f.push(`${it.dataset.c3Item}: one option only`); if (new Set(o).size !== o.length) f.push(`${it.dataset.c3Item}: an option twice`); });
  // a record part carries no key; a part that is not a record carries one
  R.querySelectorAll('[data-t2-record] [data-c3-right], [data-t2-record][data-c3-right], [data-t2-record] [data-c3-item], [data-t2-record][data-c3-item]').forEach(() => f.push('a record part carries a right answer'));
  R.querySelectorAll('[data-tx-part]').forEach((p) => { const k = p.dataset.txPart.split(':')[0]; if (['sort', 'choose', 'pick', 'match', 'order', 'label'].includes(k) && !p.querySelector('[data-c3-item]')) f.push(`the ${k} part has no item`); });
  // a row's words never run under its options (side by side, no overlap)
  R.querySelectorAll('[data-tx-part^="sort:"] [data-c3-item], [data-tx-part^="match:"] [data-c3-item]').forEach((it) => { const r = it.closest('.l2-card'); const t = r && r.querySelector('[data-tx-line]'); if (!t) return; const a = rect(t), b = rect(it); if (Math.min(a.right, b.right) - Math.max(a.left, b.left) > 1 && Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > 1) f.push(`a row's words run under its options: "${t.textContent.slice(0, 30)}"`); });
  return f;
}

/** the words a level set lists for a page: the items it shows */
function makeTx1Type({ id, slug, i18n, printTitle }) {
  const g = GRADE(id);
  if (!BANK[id]) throw new Error('curr-en-tx1: no bank for ' + id);
  return {
    id, slug, gradeBand: { k: 'K', g1: 'G1', g2: 'G2', g3: 'G3' }[g], assetClass: 'icon-placement', exerciseType: 'healthy-habits',
    themeAxis: { applicable: false },
    onlyLocales: ['en'],
    difficulty: { 1: {}, 2: {}, 3: {} },
    i18n,
    ...(printTitle ? { printTitle } : {}),
    tx1: true,
    build({ difficulty: lv, locale }, ctx) {
      const L = String(locale || 'en').slice(0, 2);
      if (L !== 'en') throw new Error(`${id}: printed in American English only (no ${locale} page; the type teaches a Texas TEKS line)`);
      const level = Number(lv) || 2;
      const out = buildPage(id, level, ctx.rng, ctx);
      const title = (i18n.en && i18n.en.title) || id;
      return {
        bodyHtml: `<style>${DK.CSS}${X.CSS}</style><div class="dk-root" data-ws-content data-dk="c3-tx1-${id.toLowerCase()}" data-c3-level="${level}" data-tx1-grade="${g}"${g === 'k' ? ' data-t2-grade="k"' : ''} style="justify-content:space-between;gap:9px">${out.html}</div>`,
        meta: { level, ...out.meta },
        extraPages: [teacherPage(title, out.teacher)],
      };
    },
    levelSetWords(meta) { return (meta.items || []).map((x) => 'item:' + x); },
    async verify(page) {
      return [].concat(await page.evaluate(DK.dkVerifyInPage), await page.evaluate(X.K.c3VerifyInPage), await page.evaluate(tx1VerifyInPage));
    },
  };
}

module.exports = { makeTx1Type, bankFaults, buildPage, typeBank, tx1VerifyInPage, GRADE };
