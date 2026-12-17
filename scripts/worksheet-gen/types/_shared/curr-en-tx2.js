/**
 * curr-en-tx2.js — the factory of the English Texas batch TX2 (Daily Teaching System, 2026-12-15): the K-3 social
 * studies pages the Texas TEKS (19 TAC 113, Social Studies) still needed after the coordinator's triage of every open
 * expectation (lcs-stage-d/stage-f/curr-en/tx-c2/LINES-TX2.md, 60 lines). Ids K-810 …, G1-845 …, G2-820 …, G3-890 ….
 * American English only (another locale refuses); themeless; PDF only. Every text, fact and picture stands in the banks
 * data/curr-en/tx2-k.js, tx2-g1.js, tx2-g2.js, tx2-g3.js (merged by data/curr-en/tx2.js): one entry per type, with its
 * parts and its plan (which part each level shows). The levels differ by what the child does: level 1 learns and
 * matches or sorts, level 2 adds problems to solve or a map, a timeline or a table to read, level 3 adds harder reading
 * or the child's own work in writing.
 *
 * The parts of batch TX1 (curr-en-tx1.js: a box to learn from, cards to sort, problems with three answers, picture
 * choices, matches, steps to number, a place to write or draw, a card to fill in) stand here as there (that file is
 * not changed: its parts are private, so this factory carries its own copy, with the review rulings of TX1 built in:
 * every copy's prompt has its own key, a choose part is all chips or all check boxes and its heading says which, a step
 * heading is a question). New parts for social studies:
 *   text      a text to learn by heart, each line with its picture cue (the two pledges, word for word)
 *   story     a short text (a legend, a story of a person) with its own questions, chosen by the copy number
 *   timeline  a timeline of real dates; its questions are made from its events (which came first, the year, how many
 *             years apart, the decade, the century), so the key is computed, and the gate computes it again
 *   grid      a map seen from above (the school, the classroom, a town with a route); questions made from where the
 *             places stand (just left of, just right of, across the hall from, between, where the route starts and
 *             ends, the one place the route passes)
 *   usmap     the lower 48 with Canada, Mexico and Texas, letters at real places; globe: the globe of the Americas
 *   vote      a class vote in tally marks; questions computed (the winner, the fewest, how many more, how many voted,
 *             more than half)
 *   table     a table comparing two communities; each question names a fact the table holds in one column
 *   budget    money problems with their numbers drawn by the seed (spend what is left, weeks of saving, give, save
 *             and spend)
 *   venn      two circles for the child's own comparison (no right or wrong answer)
 *
 * Kindergarten: the teacher reads the box, every card and every question aloud; the child circles a face, a word chip
 * the teacher has named, or a picture (the pictures carry the options), or writes 1, 2, 3. Grades 1-3: the child reads.
 *
 * Built by import on the T3 kit (curr-en-t3-kit.js → curr-en-t2-kit.js → lit-de-3c-kit.js, su-de-1-kit.js) and
 * dk-kinder.js; drawings in curr-en-tx2-art.js (which imports dk-social-1-art.js). None of these files is changed.
 * Every page runs dk-kinder's page check (the stack 620-740 px, nothing colliding or running out of its card), the
 * DE-3c check and tx2VerifyInPage below.
 *
 * Marks (never printed): data-c3-item + data-c3-key on every closed item, data-c3-opt + data-c3-right on its options;
 * data-t2-record on a part with no right or wrong answer; data-tx-part="<kind>:<pool>" on each part; data-tx-q on a
 * computed question (its form), data-tx-year on a timeline event, data-tx-place / data-tx-cell on a map place,
 * data-tx-mark / data-tx-letter on a letter, data-tx-count on a tally. Gate: qa/verify-curr-en-tx2.js.
 */
'use strict';
// The catalogue family of each TX2 type (the site's exercise-type taxonomy has no "social-studies" family): as the
// earlier English social studies types do, geography is "maps", economics is "money", history and civics "family".
const TX2_FAMILY = {
  'K-812': 'maps', 'G1-852': 'maps', 'G1-853': 'maps', 'G1-854': 'maps', 'G2-833': 'maps', 'G2-834': 'maps', 'G3-900': 'maps',
  'K-814': 'money', 'G1-855': 'money', 'G2-835': 'money', 'G2-836': 'money', 'G2-837': 'money', 'G3-894': 'money', 'G3-895': 'money', 'G3-896': 'money',
};
const DK = require('./dk-kinder.js');
const X = require('./curr-en-t3-kit.js');
const BANK = require('../../data/curr-en/tx2.js');
const ART = require('./curr-en-tx2-art.js');
const { K, A, T, W, IW, esc, vNo, picture, readBox, chipItem, optItem, faceOpt, block, places, placed, patterned, teacherPage } = X;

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
const ROW_IN = IW - 28 - 12;   // the inner width of a numbered row after its number
const plural = (w) => (/[^aeiou]y$/.test(w) ? w.slice(0, -1) + 'ies' : /(s|ch|sh)$/.test(w) ? w + 'es' : w + 's');
const pname = (p) => { if (ART.isArt(p)) return ART.artLabel(p); const m = /^(one|many):/.exec(p); const noun = String(p).replace(/^(one|many):/, '').split('/')[1].replace(/_\d+$/, '').replace(/_/g, ' '); return m ? (m[1] === 'many' ? 'three ' + plural(noun) : 'one ' + noun) : noun; };

/** a picture: a library picture, or one of the batch's own drawings ('art:<name>', curr-en-tx2-art.js) */
const pic = (p, size) => (ART.isArt(p) ? K.art(ART.drawArt(p, size), `data-tx-art="${esc(ART.artName(p))}"`) : picture(p, size));
const pickPic = (p, right, size, pad = 6) => `<span class="t2-pick" data-dk-box data-c3-opt="${esc(String(p))}" data-c3-right="${right ? 1 : 0}" style="padding:${pad}px">${pic(p, size)}</span>`;
const picItemX = (id, pics, rightIdx, size, gap = 14, extra = '') => `<div data-c3-item="${esc(id)}" data-c3-key="${esc(String(pics[rightIdx]))}" style="display:flex;align-items:center;gap:${gap}px;flex-shrink:0;${extra}">${pics.map((p, i) => pickPic(p, i === rightIdx, size)).join('')}</div>`;
/** a picture with its word under it, as one option the child circles (the map places of Kindergarten) */
const pickLab = (id, label, p, right, size) => `<span class="t2-pick" data-dk-box data-c3-opt="${esc(id)}" data-c3-right="${right ? 1 : 0}" style="padding:4px 6px;flex-direction:column;gap:2px">${pic(p, size)}<span class="t2-word" style="font-size:15px">${esc(label)}</span></span>`;

/* ================================================================ the bank, normalized */
const norm = {
  sort: (S) => ({ ...S, cards: S.cards.map((c) => (Array.isArray(c) ? { t: c[0], c: c[1], pic: c[2] || null } : c)) }),
  choose: (C) => ({ ...C, items: C.items.map((x) => (Array.isArray(x) ? { s: x[0], right: x[1], wrong: x.slice(2) } : x)) }),
  pick: (P) => ({ ...P, items: P.items.map((x) => (Array.isArray(x) ? { q: x[0], right: x[1], wrong: x.slice(2) } : x)) }),
  match: (M) => ({ ...M, items: M.items.map((x) => (Array.isArray(x) ? { a: x[0], b: x[1], pic: x[2] || null, also: x[3] || [] } : { also: [], ...x })) }),
  story: (S) => ({ ...S, texts: S.texts.map((t) => ({ ...t, qs: t.qs.map((x) => (Array.isArray(x) ? { s: x[0], right: x[1], wrong: x.slice(2) } : x)) })) }),
};
const KIND = (name) => { const k = name.replace(/\d+$/, ''); return k === 'budgetplan' ? 'plan' : k; };
function normBank(raw) {
  const b = { ...raw };
  for (const [k, v] of Object.entries(raw)) if (norm[KIND(k)] && v && typeof v === 'object') b[k] = norm[KIND(k)](v);
  return b;
}
function typeBank(id) {
  const raw = BANK[id];
  if (!raw) throw new Error('curr-en-tx2: no bank for ' + id);
  return normBank(raw);
}

/* ================================================================ the parts of TX1 */
/** the box to learn from (K: the teacher reads it aloud) */
function learnPart(B, pool, g) {
  const L = B[pool];
  const size = g === 'k' ? 17 : 16;
  if (!L.pic || !ART.isArt(L.pic)) return { html: readBox({ title: L.title, lines: L.lines, pic: L.pic || null, size, lh: size + 7, picSize: 104, attrs: `data-tx-part="${pool}"` }) };
  const tw = W - 32 - (104 + 14);
  const body = L.lines.map((l, i) => `<div class="t2-read" data-dk-box data-t2-line="${i + 1}" style="width:${tw}px;font-size:${size}px;line-height:${size + 7}px">${esc(l)}</div>`).join('');
  return { html: K.card(`<div style="display:flex;flex-direction:column;gap:2px"><span class="t2-title" data-dk-box data-t2-texttitle="1" style="font-size:${size + 4}px;line-height:${size + 9}px">${esc(L.title)}</span>${body}</div>${pic(L.pic, 104)}`,
    W, 'auto', `data-t2-text="1" data-tx-part="${pool}"`, 'display:flex;align-items:center;justify-content:space-between;gap:14px;padding:8px 14px;') };
}

/** cards to sort into two, three or four groups (K: faces for good / not good, or word chips the teacher names) */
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
    S.cols.forEach((c, ci) => { const av = S.cards.filter((x) => x.c === ci && !st.used.has(x.t)); if (av.length < counts[ci]) ok = false; else pick.push(...take(rng, av, counts[ci])); });
    if (!ok) continue;
    const order = rng.shuffle(pick);
    if (k === 2 && n >= 4 && patterned(order.map((x) => x.c === 0))) continue;
    if (k >= 3 && order.some((x, i) => i >= 2 && x.c === order[i - 1].c && x.c === order[i - 2].c)) continue;
    cards = order;
  }
  if (!cards) throw new Error(`curr-en-tx2 ${st.id}: the ${pool} cards cannot fill ${n} rows`);
  cards.forEach((c) => st.used.add(c.t));
  const fs = FS[g];
  const faces = g === 'k' && k === 2 && !S.chips;
  const optW = faces ? 2 * 56 + 16 : chipsW(S.cols);
  const rows = cards.map((c, i) => {
    const id = `${pool}${i + 1}`;
    const ps = c.pic ? (g === 'k' ? 64 : 58) : 0;
    const opts = faces ? `<div data-c3-item="${id}" data-c3-key="${c.c === 0 ? 'good' : 'not'}" style="display:flex;gap:16px;margin-left:auto;flex-shrink:0">${faceOpt('good', c.c === 0, 44)}${faceOpt('not', c.c === 1, 44)}</div>`
      : chipItem(id, S.cols, c.c, 'margin-left:auto;flex-wrap:nowrap');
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

/** rows of a question and its options: circled chips when every option of the pool is short, else check boxes */
function chooseRows(st, pool, items, n, g, rng, ask, chips) {
  const k = Math.min(3, 1 + Math.min(...items.map((x) => x.wrong.length)));
  const at = places(rng, n, k);
  const fs = FS[g];
  return items.map((x, i) => {
    const id = `${pool}${i + 1}`;
    const opts = placed(x.right, take(rng, x.wrong, k - 1), at[i]);
    let q = x.q || ask;
    let inner;
    if (chips) {
      if (q) q = q.replace(/^Check /, 'Circle ');
      inner = `<div style="display:flex;flex-direction:column;gap:5px;align-items:flex-start">${ln(x.s, ROW_IN - 4, fs)}${q ? head(q, 15) : ''}${chipItem(id, opts, at[i])}</div>`;
    } else {
      if (q) q = q.replace(/^Circle /, 'Check ');
      inner = `<div style="display:flex;flex-direction:column;gap:4px;align-items:flex-start">${ln(x.s, ROW_IN - 4, fs)}${q ? head(q, 15) : ''}${optItem(id, opts, at[i], ROW_IN - 34, fs - 1)}</div>`;
    }
    st.key.push(`${st.keyNo++}. ${x.right}`);
    st.items.push(x.s);
    return row1(i + 1, inner);
  });
}
const poolChips = (items) => items.every((x) => { const o = [x.right, ...x.wrong]; return shortOpts(o) && chipsW(o.sort((a, b) => b.length - a.length).slice(0, Math.min(3, o.length))) <= ROW_IN - 40; });
const verbLead = (lead, chips, k) => (lead || (k === 2 ? 'Read each one. Circle the better answer.' : 'Read each question. Check the best answer.')).replace(/\b(Circle|Check) the (better|best|right)/, `${chips ? 'Circle' : 'Check'} the $2`);

/** problems, each with its answers to check (three; two where the bank gives one wrong answer) */
function choosePart(B, pool, n, g, rng, st) {
  const C = B[pool];
  let items = [];
  // a group (g) holds problems that would tell each other's answer; a pool with one question for all (ask) never gives
  // three or more rows the same answer (a pattern a child could ride)
  for (let t = 0; t < 200 && items.length < n; t++) { items = take(rng, C.items.filter((x) => !st.used.has(x.s)), n); if (new Set(items.map((x) => x.s)).size < items.length || new Set(items.map((x, i) => x.g || 's' + i)).size < items.length || (C.ask && n >= 3 && new Set(items.map((x) => x.right)).size < 2)) items = []; }
  if (items.length < n) throw new Error(`curr-en-tx2 ${st.id}: the ${pool} problems cannot fill ${n} rows`);
  items.forEach((x) => st.used.add(x.s));
  const chips = poolChips(C.items);
  const k = Math.min(3, 1 + Math.min(...items.map((x) => x.wrong.length)));
  const rows = chooseRows(st, pool, items, n, g, rng, C.ask, chips);
  return { html: partHead(st, verbLead(C.lead, chips, k)) + list(rows, `data-tx-part="choose:${pool}"`), grow: true };
}

/** picture choices (the teacher reads the question; the child circles a picture) */
function pickPart(B, pool, n, g, rng, st) {
  const P = B[pool];
  let items = [];
  // a group (g) holds questions that would tell each other's answer: one of a group on a page, in this part and in any other
  for (let t = 0; t < 200 && items.length < n; t++) { items = take(rng, P.items.filter((x) => !st.used.has(x.q) && !(x.g && st.used.has('g:' + x.g))), n); if (new Set(items.map((x) => x.q)).size < items.length || new Set(items.map((x, i) => x.g || 'q' + i)).size < items.length) items = []; }
  if (items.length < n) throw new Error(`curr-en-tx2 ${st.id}: the ${pool} picture choices cannot fill ${n} rows`);
  items.forEach((x) => { st.used.add(x.q); if (x.g) st.used.add('g:' + x.g); });
  const k = Math.min(...items.map((x) => 1 + x.wrong.length), 3);
  const at = places(rng, n, k);
  const ps = P.size || 70;
  const rows = items.map((x, i) => {
    const id = `${pool}${i + 1}`;
    const pics = placed(x.right, take(rng, x.wrong, k - 1), at[i]);
    if (P.labels) {
      // each picture stands for a word printed under it (a holiday): the question above, the labelled pictures below it
      st.key.push(`${st.keyNo++}. ${x.q} → ${P.labels[x.right]}`);
      st.items.push(x.q);
      return row1(i + 1, `<div style="display:flex;flex-direction:column;gap:4px;align-items:flex-start">${ln(x.q, ROW_IN - 4, FS[g])}<div data-c3-item="${esc(id)}" data-c3-key="${esc(String(x.right))}" style="display:flex;align-items:flex-start;gap:18px;flex-shrink:0">${pics.map((p, j) => pickLab(p, P.labels[p], p, j === at[i], ps)).join('')}</div></div>`);
    }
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
    // an item marked always is asked on every page (the person a TEKS line names); a group (g) never twice on a page
    const must = M.items.filter((x) => x.always && !st.used.has(x.a));
    const p = must.length ? rng.shuffle(must.concat(take(rng, M.items.filter((x) => !x.always && !st.used.has(x.a)), n - must.length))) : take(rng, M.items.filter((x) => !st.used.has(x.a)), n);
    if (p.length < n) break;
    if (new Set(p.map((x) => x.b)).size !== n) continue;
    if (new Set(p.map((x, i) => x.g || 'a' + i)).size !== n) continue;
    items = p;
  }
  if (!items) throw new Error(`curr-en-tx2 ${st.id}: the ${pool} matches cannot fill ${n} rows`);
  items.forEach((x) => st.used.add(x.a));
  const at = places(rng, n, 3);
  const all = [...new Set(M.items.map((x) => x.b).concat(M.extra || []))];
  const fs = FS[g];
  // the options of every row first: the part is all word chips or all check boxes (never both)
  const optsOf = items.map((x, i) => placed(x.b, take(rng, (M.wrongFrom === 'extra' ? M.extra : all).filter((b) => b !== x.b && !x.also.includes(b)), 2), at[i]));
  const chipsAll = optsOf.every((o) => shortOpts(o));
  const rows = items.map((x, i) => {
    const id = `${pool}${i + 1}`;
    const opts = optsOf[i];
    const ps = x.pic ? 58 : 0;
    const chips = chipsAll;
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
  return { html: partHead(st, String(M.lead).replace(/\b(Circle|Check)\b/, chipsAll ? 'Circle' : 'Check')) + list(rows, `data-tx-part="match:${pool}"`), grow: true };
}

/** steps to number in order (the copy number chooses the list; the steps stand shuffled, never in order) */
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
  return { html: partHead(st, `${O.head} Write ${nums.slice(0, -1).join(', ')} and ${n} in the boxes to put the ${O.what || B[pool].what || 'steps'} in order.`) + list(rows, `data-tx-part="order:${pool}"`), grow: true };
}

/** the child's own words: a prompt and writing rows (no right or wrong answer) */
function writePart(B, pool, g, ctx, st) {
  const F = byCopy(B[pool].frames, ctx);
  const h = g === 'g3' ? 40 : 44;
  const rows = F.rows || 2;
  st.open.push(F.accept);
  return { html: block(`${head(F.prompt, 16)}${K.writeRows(rows, IW, h, 4)}`, `data-t2-record="1" data-tx-part="write:${pool}"`, true, 'l2-card', 'justify-content:flex-start;') };
}

/** a drawing box (no right or wrong answer) */
function drawPart(B, pool, ctx, st) {
  const D = byCopy(B[pool].frames, ctx);
  st.open.push(D.accept);
  return { html: block(`${head(D.prompt, 16)}${K.drawBox(IW, 150, '', '', 'flex:1 1 auto;min-height:150px;')}`, `data-t2-record="1" data-tx-part="draw:${pool}"`, true, 'l2-card', 'justify-content:flex-start;') };
}

/** a card the child fills in: labelled writing rows (no right or wrong answer; or names to look up) */
function cardPart(B, pool, lv, st) {
  const Cd = B[pool];
  const fields = Cd.fields.filter((f) => !f.lv || f.lv <= lv).map((f) => (typeof f === 'string' ? f : f.label));
  if (Cd.look) st.look.push(Cd.accept); else st.open.push(Cd.accept);
  const rows = fields.map((f) => X.field(f, IW, 42)).join('');
  return { html: block(`${head(Cd.title, 17)}<div style="display:flex;flex-direction:column;gap:8px;flex:1 1 auto;justify-content:space-around">${rows}</div>`, `data-t2-record="1" data-tx-part="card:${pool}"`, true, 'l2-card', 'justify-content:flex-start;') };
}

/* ================================================================ the new parts */
/** a text to learn by heart, each line with its picture cue (the pledges, word for word) */
function textPart(B, pool, g, st) {
  const Tt = B[pool];
  const size = g === 'k' ? 18 : 17, ps = Tt.picSize || 56;
  const rows = Tt.lines.map((l, i) => `<div style="display:flex;align-items:center;gap:12px" data-tx-textline="${i + 1}">${l.pic ? pic(l.pic, ps) : `<span style="width:${ps}px;flex-shrink:0"></span>`}<span class="t2-read" data-dk-box data-tx-say="1" style="width:${IW - ps - 14}px;font-size:${size}px;line-height:${size + 7}px">${esc(l.t)}</span></div>`).join('');
  st.items.push(Tt.title);
  return { html: K.card(`<div style="display:flex;flex-direction:column;gap:4px;width:100%"><span class="t2-title" data-dk-box data-t2-texttitle="1" style="font-size:${size + 3}px;line-height:${size + 8}px">${esc(Tt.title)}</span>${rows}</div>`,
    W, 'auto', `data-t2-text="1" data-tx-part="text:${pool}" data-tx-text="${esc(Tt.id || pool)}"`, 'display:flex;padding:8px 14px;flex:1 1 auto;') };
}

/** a short text with its own questions (the copy number chooses the text) */
function storyPart(B, pool, n, g, rng, ctx, st) {
  const S = B[pool];
  const Tx = byCopy(S.texts, ctx);
  const qs = take(rng, Tx.qs, Math.min(n, Tx.qs.length));
  const chips = poolChips(S.texts.flatMap((t) => t.qs));
  const k = Math.min(3, 1 + Math.min(...qs.map((x) => x.wrong.length)));
  let text = X.numberedText({ title: Tx.title, sents: Tx.sents, size: FS[g], lh: FS[g] + 8, pic: Tx.pic && !ART.isArt(Tx.pic) ? Tx.pic : null, picSize: 96, attrs: `data-tx-story="${esc(Tx.title)}"` });
  if (Tx.pic && ART.isArt(Tx.pic)) {
    // the story's own drawing (a bluebonnet): the same card, the text narrower by the picture
    const tw = W - 32 - (96 + 14), size = FS[g];
    const body = `<div class="t2-read" data-dk-box data-t2-line="0" data-t3-para="1" style="width:${tw}px;font-size:${size}px;line-height:${size + 8}px">${Tx.sents.map((x, i) => `<span class="t3-num">${i + 1}</span>${esc(x)}`).join(' ')}</div>`;
    text = K.card(`<div style="display:flex;flex-direction:column;gap:3px"><span class="t2-title" data-dk-box data-t2-texttitle="1" style="font-size:${size + 4}px;line-height:${size + 9}px">${esc(Tx.title)}</span>${body}</div>${pic(Tx.pic, 96)}`,
      W, 'auto', `data-t2-text="1" data-tx-story="${esc(Tx.title)}"`, 'display:flex;align-items:center;justify-content:space-between;gap:14px;padding:8px 14px;');
  }
  st.items.push(Tx.title);
  const rows = chooseRows(st, pool, qs, qs.length, g, rng, null, chips);
  return { html: text + partHead(st, verbLead(S.lead, chips, k)) + list(rows, `data-tx-part="story:${pool}"`), grow: true };
}

/* ---------------------------------------------------------------- the timeline */
const decadeOf = (y) => `the ${Math.floor(y / 10) * 10}s`;
const centuryOf = (y) => `the ${Math.floor(y / 100) * 100}s`;
function timelineSvg(Tl, w) {
  const ys = Tl.events.map((e) => e[0]);
  const from = Tl.from != null ? Tl.from : Math.floor(Math.min(...ys) / 10) * 10, to = Tl.to != null ? Tl.to : Math.ceil((Math.max(...ys) + 1) / 10) * 10;
  const step = Tl.step || 10;
  const pad = 24, x = (y) => pad + ((y - from) / (to - from)) * (w - 2 * pad);
  // the event labels sit above and below the line in turn (the page check holds them apart)
  const lineY = 92, h = 184;
  let s = `<line x1="${pad - 8}" y1="${lineY}" x2="${w - pad + 8}" y2="${lineY}" stroke="${ART.OUT}" stroke-width="3"/><path d="M${w - pad + 8},${lineY - 6} L${w - pad + 18},${lineY} L${w - pad + 8},${lineY + 6} Z" fill="${ART.OUT}"/>`;
  for (let y = from; y <= to; y += step) s += `<line x1="${ART.f1(x(y))}" y1="${lineY - 7}" x2="${ART.f1(x(y))}" y2="${lineY + 7}" stroke="${ART.OUT}" stroke-width="2"/><text x="${ART.f1(x(y))}" y="${lineY + 24}" text-anchor="middle" font-family="Nunito, sans-serif" font-weight="800" font-size="14" fill="#6E6556">${y}</text>`;
  const sorted = Tl.events.slice().sort((a, b) => a[0] - b[0]);
  sorted.forEach(([yr, lab], i) => {
    const up = i % 2 === 0, cx = x(yr);
    const ty = up ? 16 : lineY + 44;
    s += `<circle cx="${ART.f1(cx)}" cy="${lineY}" r="6" fill="#E4574B" stroke="${ART.OUT}" stroke-width="1.6"/><line x1="${ART.f1(cx)}" y1="${up ? 52 : lineY + 30}" x2="${ART.f1(cx)}" y2="${up ? lineY - 6 : lineY + 40}" stroke="#E4574B" stroke-width="1.6"/>`;
    s += `<g data-tx-year="${yr}" data-tx-ev="${esc(lab)}"><text x="${ART.f1(cx)}" y="${ty + 14}" text-anchor="middle" font-family="Nunito, sans-serif" font-weight="800" font-size="15" fill="${ART.OUT}">${yr}</text>` +
      lab.split('|').map((part, j) => `<text x="${ART.f1(cx)}" y="${ty + 31 + j * 16}" text-anchor="middle" font-family="Nunito, sans-serif" font-weight="700" font-size="14" fill="${ART.OUT}">${esc(part)}</text>`).join('') + '</g>';
  });
  return ART.svg(w, h, `0 0 ${w} ${h}`, s, 'timeline', `data-tx-from="${from}" data-tx-to="${to}"`);
}
/** the questions a timeline asks, each made from its events: { s, right, wrong, form } */
function timelineQs(Tl, forms, rng) {
  const ev = Tl.events.map(([y, l]) => ({ y, l: l.replace(/\|/g, ' ') }));
  const out = [];
  const usedEv = new Set();
  const fresh = (n, from = ev) => { const av = from.filter((e) => !usedEv.has(e.l)); const p = take(rng, av.length >= n ? av : from, n); p.forEach((e) => usedEv.add(e.l)); return p; };
  // “the 1900s” names a century here: a decade is never asked of an event of 1900-1909 (or 1800-1809 …), nor offered
  const decadeEv = ev.filter((e) => e.y % 100 >= 10);
  for (const f of forms) {
    if (f === 'first' || f === 'last') {
      const [a, b] = take(rng, ev, 2);
      const right = (f === 'first') === (a.y < b.y) ? a.l : b.l;
      out.push({ form: f, s: `Which came ${f === 'first' ? 'first' : 'later'}: “${a.l}” or “${b.l}”?`, right, wrong: [right === a.l ? b.l : a.l] });
    } else if (f === 'year') {
      const [e] = fresh(1);
      const others = ev.filter((x) => x.y !== e.y).map((x) => String(x.y));
      out.push({ form: f, s: `In what year did this happen: “${e.l}”?`, right: String(e.y), wrong: take(rng, [...new Set(others)], 2) });
    } else if (f === 'apart') {
      // a list with apartMax (the German Klasse-2 twin G2-912): only two events a child can count apart on the ruler
      const [a, b] = Tl.apartMax ? rng.pick(ev.flatMap((p, i) => ev.slice(i + 1).map((q) => [p, q])).filter(([p, q]) => Math.abs(p.y - q.y) <= Tl.apartMax)).slice().sort((p, q) => p.y - q.y) : take(rng, ev, 2).sort((p, q) => p.y - q.y);
      const d = b.y - a.y;
      const pool = [...new Set([d + 10, d - 10 > 0 ? d - 10 : d + 20, d + 1, d + 5].filter((v) => v > 0 && v !== d))];
      out.push({ form: f, s: `How many years after “${a.l}” did this happen: “${b.l}”?`, right: `${d} years`, wrong: take(rng, pool, 2).map((v) => `${v} years`) });
    } else if (f === 'decade') {
      const [e] = fresh(1, decadeEv);
      const dd = Math.floor(e.y / 10) * 10;
      out.push({ form: f, s: `In which decade did this happen: “${e.l}”?`, right: decadeOf(e.y), wrong: take(rng, [dd - 10, dd + 10, dd + 20, dd - 20, dd + 30].filter((v) => v % 100 !== 0), 2).map((v) => `the ${v}s`) });
    } else if (f === 'century') {
      const [e] = fresh(1);
      const cc = Math.floor(e.y / 100) * 100;
      out.push({ form: f, s: `In which century did this happen: “${e.l}”?`, right: centuryOf(e.y), wrong: take(rng, [cc - 100, cc + 100, cc - 200].filter((v) => v >= 1500 && v <= 2000), 2).map((v) => `the ${v}s`) });
    } else if (f === 'decades') {
      const [a, b] = take(rng, ev.filter((x) => x.y % 10 === 0), 2).sort((p, q) => p.y - q.y);
      if (!a || !b) continue;
      const d = (b.y - a.y) / 10;
      out.push({ form: f, s: `How many decades passed from “${a.l}” to “${b.l}”?`, right: `${d} decades`, wrong: take(rng, [d + 1, d - 1, d * 10, d + 2].filter((v) => v > 0 && v !== d), 2).map((v) => `${v} decades`) });
    } else throw new Error('timeline: no form ' + f);
  }
  return out;
}
function timelinePart(B, pool, lv, g, rng, ctx, st) {
  const TL = B[pool];
  const Tl = byCopy(TL.lists, ctx);
  const qs = timelineQs(Tl, TL.asks[lv], rng);
  const n = qs.length;
  const at = places(rng, n, 3);
  // a row of two answers (which came first) takes its place from a draw of two, so the right one stands first or second evenly
  const at2 = qs.some((x) => x.wrong.length === 1) ? places(rng, n, 2) : null;
  // one kind of answer in a part: all word chips, or all check boxes when one row of chips would not fit
  const fitsAll = qs.every((x) => { const o = [x.right, ...x.wrong]; return chipsW(o) <= ROW_IN - 8 && shortOpts(o); });
  const rows = qs.map((x, i) => {
    const id = `${pool}${i + 1}`;
    const k = 1 + x.wrong.length;
    const a = k === 2 && at2 ? at2[i] : Math.min(at[i], k - 1);
    const opts = placed(x.right, x.wrong, a);
    const fits = fitsAll;
    st.key.push(`${st.keyNo++}. ${x.right}`);
    st.items.push(x.s);
    return row1(i + 1, `<div style="display:flex;flex-direction:column;gap:5px;align-items:flex-start" data-tx-q="${x.form}">${ln(x.s, ROW_IN - 4, FS[g])}${fits ? chipItem(id, opts, a) : optItem(id, opts, a, ROW_IN - 34, FS[g] - 1)}</div>`);
  });
  const chart = K.card(`<div style="display:flex;flex-direction:column;gap:2px;width:100%"><span class="t2-title" data-dk-box style="font-size:19px;line-height:24px">${esc(Tl.title)}</span>${K.art(timelineSvg(Tl, IW))}</div>`, W, 'auto', 'data-tx-timeline="1"', 'display:flex;padding:6px 14px;');
  st.items.push(Tl.title);
  const anyBox = !fitsAll;
  return { html: chart + partHead(st, (TL.lead || 'Use the timeline. Circle the right answer.').replace(/\b(Circle|Check) the/, anyBox ? 'Check the' : 'Circle the')) + list(rows, `data-tx-part="timeline:${pool}"`), grow: true };
}

/* ---------------------------------------------------------------- the grid map */
const cellOf = (M, id) => { const p = M.places.find((x) => x[0] === id); return p ? [p[1], p[2]] : null; };
const atCell = (M, r, c) => { const p = M.places.find((x) => x[1] === r && x[2] === c); return p ? p[0] : null; };
/** the cells a route passes (every cell but its two ends) and the places beside them */
const routeBeside = (M) => { const mid = M.route.slice(1, -1); const ends = [M.route[0], M.route[M.route.length - 1]].map(([r, c]) => atCell(M, r, c)); return M.places.filter(([id, r, c]) => !ends.includes(id) && mid.some(([a, b]) => Math.abs(a - r) + Math.abs(b - c) === 1)).map((p) => p[0]); };
/**
 * a place a child could defend as the answer, so it is never offered as a wrong one: for "next to", any place touching
 * the place asked about (side, corner) or straight across the hall; for "just left / right of", the places on the corner
 * on that side; for "across the hall from", the rooms on the corner across; for the route, every place beside it.
 */
function gridNear(M, f, about, o) {
  const [r, c] = cellOf(M, o);
  const A = about.map((x) => cellOf(M, x));
  if (f === 'next') return A.some(([ar, ac]) => (Math.abs(ar - r) <= 1 && Math.abs(ac - c) <= 1) || (M.hallRow != null && r === 2 * M.hallRow - ar && Math.abs(ac - c) <= 1));
  if (f === 'left' || f === 'right') { const d = f === 'left' ? -1 : 1; return A.some(([ar, ac]) => Math.abs(ar - r) === 1 && c === ac + d); }
  if (f === 'across') return A.some(([ar, ac]) => r === 2 * M.hallRow - ar && Math.abs(ac - c) === 1);
  if (f === 'pass' || f === 'start' || f === 'end') return routeBeside(M).includes(o);
  return false;
}
/** the questions a grid map asks: { form, s, right (place id), wrong (ids) } */
function gridQs(G, M, forms, rng) {
  const lab = (id) => G.places[id].label;
  const ids = M.places.map((p) => p[0]);
  const out = [];
  const asked = new Set();
  for (const f of forms) {
    const cands = [];
    for (const id of ids) {
      const [r, c] = cellOf(M, id);
      if (f === 'left' || f === 'right') { const o = atCell(M, r, c + (f === 'left' ? -1 : 1)); if (o) cands.push({ about: [id], right: o, s: `What is just ${f} of the ${lab(id)}?` }); }
      if (f === 'across' && M.hallRow != null) { const o = atCell(M, 2 * M.hallRow - r, c); if (o) cands.push({ about: [id], right: o, s: `What is across the hall from the ${lab(id)}?` }); }
      if (f === 'between') { const a = atCell(M, r, c - 1), b = atCell(M, r, c + 1); if (a && b) cands.push({ about: [a, b], right: id, s: `What is between the ${lab(a)} and the ${lab(b)}?` }); }
      if (f === 'next') { const a = atCell(M, r, c - 1), b = atCell(M, r, c + 1); const ns = [a, b].filter(Boolean); if (ns.length === 1) cands.push({ about: [id], right: ns[0], s: `What is next to the ${lab(id)}?` }); }
    }
    if (f === 'start' || f === 'end') { const [r, c] = M.route[f === 'start' ? 0 : M.route.length - 1]; cands.push({ about: [], right: atCell(M, r, c), s: f === 'start' ? 'Where does the route start?' : 'Where does the route end?' }); }
    if (f === 'pass') cands.push({ about: [], right: M.passes, s: 'Which place does the route go past on the way?' });
    const fresh = cands.filter((x) => !asked.has(x.s) && !x.about.some((a) => asked.has('about:' + a)));
    if (!fresh.length) throw new Error(`grid: no ${f} question left`);
    const q = rng.pick(fresh);
    asked.add(q.s);
    q.about.forEach((x) => asked.add('about:' + x));
    // wrong answers: places that do not answer the question, never one a child could defend (gridNear)
    const bad = (o) => o === q.right || q.about.includes(o) || gridNear(M, f, q.about, o);
    let wrong = ids.filter((o) => !bad(o));
    if (f === 'start' || f === 'end' || f === 'pass') { const ends = M.route.map(([r, c]) => atCell(M, r, c)).filter(Boolean); wrong = wrong.filter((o) => !(f === 'pass' ? ends.includes(o) : o === M.passes)); }
    out.push({ form: f, s: q.s, right: q.right, wrong: take(rng, wrong, 2) });
  }
  return out;
}
function gridSvg(G, M, cell) {
  const B0 = ART.gridBase(M.cols, M.rows, cell, { hallRow: M.hallRow, route: M.route, grid: M.grid, streets: M.streets, ground: G.ground });
  let s = B0.s;
  for (const [id, r, c] of M.places) {
    const P = G.places[id];
    if (P.outdoor) { s += `<g data-tx-place="${id}" data-tx-cell="${r},${c}" data-tx-outdoor="1">${ART.outdoorCell(r, c, cell, M.hallRow)}</g>`; continue; }
    s += `<g data-tx-place="${id}" data-tx-cell="${r},${c}"><rect x="${c * cell + 4}" y="${r * cell + 4}" width="${cell - 8}" height="${cell - 8}" rx="8" fill="#FFFFFF" stroke="${ART.OUT}" stroke-width="1.8"/></g>`;
  }
  return { ...B0, s };
}
/** the map: an svg of the cells, with each place's picture and word laid over it in html (pictures come from the library) */
function gridMap(G, M, cell) {
  const g0 = gridSvg(G, M, cell);
  const ps = Math.round(cell * 0.5);
  const over = M.places.map(([id, r, c]) => { const P = G.places[id]; return `<div style="position:absolute;left:${c * cell + 4}px;top:${r * cell + 6}px;width:${cell - 8}px;display:flex;flex-direction:column;align-items:center;gap:1px">${pic(P.pic, ps)}<span class="t2-word" data-dk-box style="font-size:14px;line-height:16px;white-space:normal;text-align:center;width:${cell - 12}px">${esc(P.label)}</span></div>`; }).join('');
  // the key's end arrow points the way the route's own arrow points on this map
  const endSym = (x) => { if (x.t !== 'end' || !M.route) return x.sym; const [[r1, c1], [r2, c2]] = M.route.slice(-2); return ART.keyArrow(c2 - c1, r2 - r1); };
  const key = M.key ? `<div data-tx-mapkey="1" style="display:flex;flex-direction:column;gap:4px;margin-left:12px">${head('Map key', 15)}${M.key.map((x) => `<div style="display:flex;align-items:center;gap:6px">${K.art(ART.svg(34, 14, '0 0 34 14', endSym(x), 'key', x.t === 'end' ? 'data-tx-keyend="1"' : ''))}<span class="t2-word" data-dk-box style="font-size:14px">${esc(x.t)}</span></div>`).join('')}</div>` : '';
  return `<div style="display:flex;align-items:center;justify-content:center;width:100%"><div data-tx-grid="1" style="position:relative;width:${g0.w}px;height:${g0.h}px;flex-shrink:0"><div style="line-height:0">${ART.svg(g0.w, g0.h, `0 0 ${g0.w} ${g0.h}`, g0.s, 'grid-map')}</div>${over}</div>${key}</div>`;
}
function gridPart(B, pool, lv, g, rng, ctx, st) {
  const G = B[pool];
  const M = byCopy(G.maps, ctx);
  const cell = G.cell || 96;
  const qs = gridQs(G, M, G.asks[lv], rng);
  const n = qs.length;
  const at = places(rng, n, 3);
  const rows = qs.map((x, i) => {
    const id = `${pool}${i + 1}`;
    const opts = placed(x.right, x.wrong, at[i]);
    st.key.push(`${st.keyNo++}. ${G.places[x.right].label}`);
    st.items.push(x.s);
    if (g === 'k') {
      const ps = 46;
      return row1(i + 1, `${ln(x.s, ROW_IN - 3 * (ps + 30) - 30, FS[g])}<div data-c3-item="${id}" data-c3-key="${x.right}" data-tx-q="${x.form}" style="display:flex;gap:10px;margin-left:auto;flex-shrink:0">${opts.map((o, j) => pickLab(o, G.places[o].label, G.places[o].pic, j === at[i], ps)).join('')}</div>`);
    }
    const words = opts.map((o) => G.places[o].label);
    return row1(i + 1, `<div style="display:flex;flex-direction:column;gap:5px;align-items:flex-start" data-tx-q="${x.form}">${ln(x.s, ROW_IN - 4, FS[g])}${chipItem(id, words, at[i]).replace(`data-c3-key="${esc(words[at[i]])}"`, `data-c3-key="${esc(words[at[i]])}" data-tx-ids="${opts.join(',')}"`)}</div>`);
  });
  st.items.push(M.name || pool);
  const map = K.card(`<div style="display:flex;flex-direction:column;gap:3px;width:100%">${M.title ? `<span class="t2-title" data-dk-box style="font-size:19px;line-height:24px">${esc(M.title)}</span>` : ''}${gridMap(G, M, cell)}</div>`, W, 'auto', 'data-tx-map="grid"', 'display:flex;padding:6px 14px;');
  return { html: map + partHead(st, G.lead || 'Look at the map. Circle the right answer.') + list(rows, `data-tx-part="grid:${pool}"`, 5), grow: true };
}

/* ---------------------------------------------------------------- the map of the United States, the globe */
const LETTERS = ['A', 'B', 'C', 'D', 'E', 'F'];
function letterQs(rng, marks, n, name, verb) {
  const qs = take(rng, marks, n).map((m) => ({ s: `Which letter marks ${name(m.id)}?`, right: m.letter, wrong: marks.filter((x) => x !== m).map((x) => x.letter) }));
  return qs;
}
function usmapPart(B, pool, lv, g, rng, ctx, st) {
  const U = B[pool];
  const ids = U.marks[lv];
  const letters = rng.shuffle(LETTERS.slice(0, ids.length));
  const marks = ids.map((id, i) => ({ id, letter: letters[i], ...(U.offset && U.offset[id] ? U.offset[id] : {}) }));
  const nm = (id) => ART.PLACES[id].name.replace(/^the /, 'the ');
  const n = U.asks[lv];
  const qs = take(rng, marks, n);
  const at = qs.map(() => 0);
  const mapW = U.mapW || 420;
  const map = ART.usMapLetters(mapW, marks);
  const rows = qs.map((m, i) => {
    const id = `${pool}${i + 1}`;
    const opts = marks.map((x) => x.letter).sort();
    st.key.push(`${st.keyNo++}. ${nm(m.id)}: ${m.letter}`);
    st.items.push('map:' + m.id);
    return `<div style="display:flex;align-items:center;gap:10px;flex:1 1 auto">${K.num(i + 1)}<div style="display:flex;flex-direction:column;gap:4px">${ln(`Which letter marks ${nm(m.id)}?`, IW - mapW - 70, FS[g])}${chipItem(id, opts, opts.indexOf(m.letter), 'gap:8px').replace('data-c3-item', `data-tx-ask="${m.id}" data-c3-item`)}</div></div>`;
  });
  const html = K.card(`<div style="display:flex;gap:12px;align-items:center;width:100%">${K.art(map.svg, 'data-tx-usmap="1"')}<div style="display:flex;flex-direction:column;gap:8px;flex:1 1 auto;justify-content:space-around;align-self:stretch">${rows.join('')}</div></div>`, W, 'auto', `data-tx-part="usmap:${pool}"`, 'display:flex;padding:8px 14px;flex:1 1 auto;');
  return { html: partHead(st, U.lead || 'Look at the map. Circle the letter.') + html, grow: true };
}
function globePart(B, pool, lv, g, rng, ctx, st) {
  const U = B[pool];
  const ids = U.marks[lv];
  const letters = rng.shuffle(LETTERS.slice(0, ids.length));
  const marks = ids.map((id, i) => ({ id, letter: letters[i] }));
  const nm = (id) => U.names[id];
  const qs = take(rng, marks, U.asks[lv]);
  const px = U.px || 220;
  const rows = qs.map((m, i) => {
    const id = `${pool}${i + 1}`;
    const opts = marks.map((x) => x.letter).sort();
    st.key.push(`${st.keyNo++}. ${nm(m.id)}: ${m.letter}`);
    st.items.push('globe:' + m.id);
    return `<div style="display:flex;align-items:center;gap:10px">${K.num(i + 1)}<div style="display:flex;flex-direction:column;gap:4px">${ln(`On the globe, which letter marks ${nm(m.id)}?`, IW - px - 70, FS[g])}${chipItem(id, opts, opts.indexOf(m.letter), 'gap:8px').replace('data-c3-item', `data-tx-ask="${m.id}" data-c3-item`)}</div></div>`;
  });
  const html = K.card(`<div style="display:flex;gap:16px;align-items:center;width:100%">${K.art(ART.globeLetters(px, marks), 'data-tx-globe="1"')}<div style="display:flex;flex-direction:column;gap:10px;flex:1 1 auto;justify-content:space-around;align-self:stretch">${rows.join('')}</div></div>`, W, 'auto', `data-tx-part="globe:${pool}"`, 'display:flex;padding:8px 14px;flex:1 1 auto;');
  return { html: partHead(st, U.lead || 'Look at the globe. Circle the letter.') + html, grow: true };
}

/* ---------------------------------------------------------------- the class vote */
function tallySvg(n, h = 30) {
  let s = '';
  const groups = Math.floor(n / 5), rest = n % 5;
  let x = 4;
  for (let gI = 0; gI < groups; gI++) { for (let i = 0; i < 4; i++) s += `<line x1="${x + i * 7}" y1="3" x2="${x + i * 7}" y2="${h - 3}" stroke="${ART.OUT}" stroke-width="2.6" stroke-linecap="round"/>`; s += `<line x1="${x - 4}" y1="${h - 6}" x2="${x + 25}" y2="5" stroke="${ART.OUT}" stroke-width="2.6" stroke-linecap="round"/>`; x += 40; }
  for (let i = 0; i < rest; i++) s += `<line x1="${x + i * 7}" y1="3" x2="${x + i * 7}" y2="${h - 3}" stroke="${ART.OUT}" stroke-width="2.6" stroke-linecap="round"/>`;
  const w = Math.max(30, x + rest * 7 + 6);
  return ART.svg(w, h, `0 0 ${w} ${h}`, s, 'tally', `data-tx-count="${n}"`);
}
function voteCounts(rng, k) {
  for (let t = 0; t < 400; t++) {
    const c = Array.from({ length: k }, () => rng.int(2, 12));
    const total = c.reduce((a, b) => a + b, 0);
    if (total < 16 || total > 26) continue;
    if (new Set(c).size !== k) continue;
    return c;
  }
  return [9, 6, 4].slice(0, k);
}
/** halfMix (the German Klasse-2 page G2-826): the winner has more than half of the votes on about half the copies */
function voteCountsMix(rng, k) {
  const want = rng.int(0, 1) === 1;
  for (let t = 0; t < 2000; t++) {
    const c = voteCounts(rng, k);
    const total = c.reduce((a, b) => a + b, 0);
    if ((2 * Math.max(...c) > total) === want) return c;
  }
  return want ? [12, 3, 2].slice(0, k) : [9, 6, 4].slice(0, k);
}
function votePart(B, pool, lv, g, rng, ctx, st) {
  const V = B[pool];
  const P = byCopy(V.polls, ctx);
  const counts = V.halfMix ? voteCountsMix(rng, P.choices.length) : voteCounts(rng, P.choices.length);
  const ch = P.choices.map((c, i) => ({ c, n: counts[i] }));
  const total = counts.reduce((a, b) => a + b, 0);
  const max = Math.max(...counts), min = Math.min(...counts);
  const win = ch.find((x) => x.n === max), low = ch.find((x) => x.n === min);
  const qs = [];
  for (const f of V.asks[lv]) {
    if (f === 'most') qs.push({ form: f, s: 'Which choice got the most votes?', right: win.c, wrong: ch.filter((x) => x !== win).map((x) => x.c) });
    if (f === 'fewest') qs.push({ form: f, s: 'Which choice got the fewest votes?', right: low.c, wrong: ch.filter((x) => x !== low).map((x) => x.c) });
    if (f === 'count') { const o = rng.pick(ch.filter((x) => x !== win)); qs.push({ form: f, s: `How many votes did “${o.c}” get?`, right: String(o.n), wrong: [...new Set([o.n + 1, o.n - 1, o.n + 5, max].filter((v) => v > 0 && v !== o.n))].slice(0, 2).map(String) }); }
    if (f === 'more') { const o = rng.pick(ch.filter((x) => x !== win)); const d = win.n - o.n; qs.push({ form: f, s: `How many more votes did “${win.c}” get than “${o.c}”?`, right: String(d), wrong: [...new Set([d + 1, d - 1, win.n + o.n, d + 2].filter((v) => v > 0 && v !== d))].slice(0, 2).map(String) }); }
    if (f === 'total') qs.push({ form: f, s: 'How many children voted in all?', right: String(total), wrong: [...new Set([total + 1, total - 1, total - 2, max].filter((v) => v !== total))].slice(0, 2).map(String) });
    if (f === 'half') { const y = 2 * max > total; qs.push({ form: f, s: `Did “${win.c}” get more than half of all the votes?`, right: y ? 'yes' : 'no', wrong: [y ? 'no' : 'yes'] }); }
  }
  const rowsT = ch.map((x) => `<tr><td class="t4-cell" style="padding:3px 10px;border:1.5px solid ${ART.OUT}"><span class="t2-word" data-dk-box style="font-size:16px">${esc(x.c)}</span></td><td style="padding:2px 10px;border:1.5px solid ${ART.OUT};width:260px">${K.art(tallySvg(x.n))}</td></tr>`).join('');
  const table = `<table data-dk-box data-tx-vote="1" style="border-collapse:collapse;background:#FFFFFF"><tr><th style="border:1.5px solid ${ART.OUT};padding:3px 10px;background:${T.tealSoft}"><span class="t2-word" style="font-size:15px">Choice</span></th><th style="border:1.5px solid ${ART.OUT};padding:3px 10px;background:${T.tealSoft}"><span class="t2-word" style="font-size:15px">Votes (tally marks)</span></th></tr>${rowsT}</table>`;
  const card = K.card(`<div style="display:flex;flex-direction:column;gap:5px;width:100%"><span class="t2-title" data-dk-box style="font-size:19px;line-height:24px">${esc(P.q)}</span><div style="display:flex;gap:14px;align-items:center">${table}${K.art(ART.drawArt('art:ballot-box', 80))}</div></div>`, W, 'auto', 'data-tx-poll="1"', 'display:flex;padding:6px 14px;');
  const at = places(rng, qs.length, 3);
  const rows = qs.map((x, i) => {
    const id = `${pool}${i + 1}`;
    const k = 1 + x.wrong.length;
    const a = Math.min(at[i], k - 1);
    const opts = placed(x.right, take(rng, x.wrong, k - 1), a);
    st.key.push(`${st.keyNo++}. ${x.right}`);
    st.items.push(x.s);
    return row1(i + 1, `<div style="display:flex;align-items:center;gap:10px;width:100%" data-tx-q="${x.form}">${ln(x.s, ROW_IN - chipsW(opts) - 16, FS[g])}${chipItem(id, opts, a, 'margin-left:auto;flex-wrap:nowrap')}</div>`);
  });
  st.items.push(P.q);
  return { html: card + partHead(st, V.lead || 'Read the tally marks. Circle the right answer.') + list(rows, `data-tx-part="vote:${pool}"`, 5), grow: true };
}

/* ---------------------------------------------------------------- the table of two communities */
function tablePart(B, pool, n, g, rng, ctx, st) {
  const Tb = B[pool];
  const D = byCopy(Tb.tables, ctx);
  const cell = (s, hd = false) => `<td style="border:1.5px solid ${ART.OUT};padding:3px 8px;vertical-align:middle${hd ? ';background:' + T.tealSoft : ''}"><span class="c3-wrap" data-dk-box style="font-size:15px;line-height:19px;display:block;font-weight:${hd ? 800 : 700}">${esc(s)}</span></td>`;
  const tw = [150, (IW - 150) / 2, (IW - 150) / 2];
  const table = `<table data-dk-box data-tx-table="1" style="border-collapse:collapse;background:#FFFFFF;width:${IW}px;table-layout:fixed"><colgroup>${tw.map((w) => `<col style="width:${Math.floor(w)}px">`).join('')}</colgroup><tr>${cell('', true)}${D.names.map((x) => cell(x, true)).join('')}</tr>` +
    D.rows.map((r) => `<tr data-tx-row="${esc(r[0])}">${cell(r[0], true)}${cell(r[1])}${cell(r[2])}</tr>`).join('') + '</table>';
  const qs = take(rng, D.qs, n);
  const at = places(rng, qs.length, 2);
  const rows = qs.map(([s, c], i) => {
    const id = `${pool}${i + 1}`;
    const ri = D.rows.findIndex((r) => r[1].includes(c) || r[2].includes(c));
    const right = D.rows[ri][1].includes(c) ? D.names[0] : D.names[1];
    const opts = placed(right, [D.names.find((x) => x !== right)], at[i]);
    st.key.push(`${st.keyNo++}. ${right}`);
    st.items.push(s);
    return row1(i + 1, `<div style="display:flex;flex-direction:column;gap:5px;align-items:flex-start" data-tx-cellask="${esc(c)}">${ln(s, ROW_IN - 4, FS[g])}${chipItem(id, opts, at[i])}</div>`);
  });
  st.items.push(D.title);
  const card = K.card(`<div style="display:flex;flex-direction:column;gap:4px;width:100%"><span class="t2-title" data-dk-box style="font-size:19px;line-height:24px">${esc(D.title)}</span>${table}</div>`, W, 'auto', '', 'display:flex;padding:6px 14px;');
  return { html: card + partHead(st, Tb.lead || 'Use the table. Circle the community.') + list(rows, `data-tx-part="table:${pool}"`, 5), grow: true };
}

/* ---------------------------------------------------------------- money problems */
function budgetQs(Bd, forms, rng) {
  const names = rng.shuffle(Bd.names.slice());
  const out = [];
  forms.forEach((f, i) => {
    const who = names[i % names.length];
    if (f === 'spend') { const a = rng.pick([10, 12, 15, 20]); const s = rng.int(2, a - 4); out.push({ form: f, s: `${who} gets $${a}. ${who} puts $${s} in savings. How much money is left to spend?`, right: a - s, wrong: [a + s, s, a - s + 2, a - s - 1].filter((v) => v > 0 && v !== a - s) }); }
    else if (f === 'weeks') { const per = rng.pick([2, 3, 4, 5]); const wk = rng.int(3, 6); const thing = rng.pick(Bd.things); out.push({ form: f, s: `${who} saves $${per} every week for ${thing}. It costs $${per * wk}. How many weeks must ${who} save?`, right: wk, wrong: [wk + 1, wk - 1, per * wk, wk + 2].filter((v) => v > 0 && v !== wk), unit: 'weeks' }); }
    else if (f === 'give') { const a = rng.pick([10, 15, 20]); const d = rng.int(1, 4); const s = rng.int(2, 6); const left = a - d - s; out.push({ form: f, s: `${who} earns $${a}. ${who} donates $${d} to ${rng.pick(Bd.causes)} and saves $${s}. How much is left to spend?`, right: left, wrong: [a - d, a - s, left + 2, left - 1].filter((v) => v > 0 && v !== left) }); }
  });
  return out.map((x) => { const wrong = [...new Set(x.wrong)]; const fmt = (v) => (x.unit ? `${v} ${x.unit}` : `$${v}`); return { ...x, right: fmt(x.right), wrong: wrong.map(fmt) }; });
}
function budgetPart(B, pool, lv, g, rng, ctx, st) {
  const Bd = B[pool];
  const qs = budgetQs(Bd, Bd.asks[lv], rng);
  const at = places(rng, qs.length, 3);
  const rows = qs.map((x, i) => {
    const id = `${pool}${i + 1}`;
    const opts = placed(x.right, take(rng, x.wrong, 2), at[i]);
    st.key.push(`${st.keyNo++}. ${x.right}`);
    st.items.push(x.s);
    return row1(i + 1, `<div style="display:flex;flex-direction:column;gap:5px;align-items:flex-start" data-tx-q="${x.form}">${ln(x.s, ROW_IN - 4, FS[g])}${chipItem(id, opts, at[i])}</div>`);
  });
  return { html: partHead(st, Bd.lead || 'Solve each money problem. Circle the answer.') + list(rows, `data-tx-part="budget:${pool}"`), grow: true };
}
/** the child's own budget: a table to fill in (no right or wrong answer) */
function planPart(B, pool, ctx, st) {
  const P = byCopy(B[pool].frames, ctx);
  st.open.push(P.accept);
  const cell = (s, hd) => `<td style="border:1.5px solid ${ART.OUT};padding:4px 8px;height:40px${hd ? ';background:' + T.tealSoft : ''}"><span class="t2-word" data-dk-box style="font-size:15px">${esc(s)}</span></td>`;
  const table = `<table data-dk-box style="border-collapse:collapse;background:#FFFFFF;width:${IW}px"><tr>${P.cols.map((c) => cell(c, true)).join('')}</tr>${P.rows.map((r) => `<tr>${P.cols.map((c, j) => cell(r[j] || '', false)).join('')}</tr>`).join('')}</table>`;
  return { html: block(`${head(P.prompt, 16)}${table}`, `data-t2-record="1" data-tx-part="plan:${pool}"`, true, 'l2-card', 'justify-content:flex-start;') };
}

/* ---------------------------------------------------------------- the child's own Venn diagram */
function vennPart(B, pool, ctx, st) {
  const V = byCopy(B[pool].frames, ctx);
  st.open.push(V.accept);
  const w = IW, h = 190, r = 96, cx1 = w / 2 - 70, cx2 = w / 2 + 70, cy = 104;
  const s = `<circle cx="${cx1}" cy="${cy}" r="${r}" fill="#CFE6F2" fill-opacity="0.55" stroke="${ART.OUT}" stroke-width="2.4"/><circle cx="${cx2}" cy="${cy}" r="${r}" fill="#F7D9A8" fill-opacity="0.55" stroke="${ART.OUT}" stroke-width="2.4"/>`;
  const labs = `<div style="display:flex;justify-content:space-between;width:${w}px"><span class="t2-word" data-dk-box style="font-size:16px;width:${w / 2 - 70}px;text-align:center">${esc(V.a)}</span><span class="t2-word" data-dk-box style="font-size:16px">both</span><span class="t2-word" data-dk-box style="font-size:16px;width:${w / 2 - 70}px;text-align:center">${esc(V.b)}</span></div>`;
  return { html: block(`${head(V.prompt, 16)}${labs}${K.art(ART.svg(w, h, `0 0 ${w} ${h}`, s, 'venn'))}`, `data-t2-record="1" data-tx-part="venn:${pool}"`, true, 'l2-card', 'justify-content:flex-start;') };
}

/* ================================================================ the page */
function buildPage(id, lv, rng, ctx, B = typeBank(id)) {
  const g = GRADE(id);
  const plan = B.plan[lv];
  const listParts = plan.filter((p) => !/^(learn|text)/.test(p));
  const st = { id, used: new Set(), key: [], keyNo: 1, items: [], open: [], look: [], partNo: 0, numbered: listParts.length >= 2 };
  const parts = [];
  for (const p of plan) {
    const [name, nn] = p.split(':');
    const n = Number(nn) || 0;
    const kind = KIND(name);
    if (kind === 'learn') parts.push(learnPart(B, name, g));
    else if (kind === 'text') parts.push(textPart(B, name, g, st));
    else if (kind === 'sort') parts.push(sortPart(B, name, n, g, rng, st));
    else if (kind === 'choose') parts.push(choosePart(B, name, n, g, rng, st));
    else if (kind === 'pick') parts.push(pickPart(B, name, n, g, rng, st));
    else if (kind === 'match') parts.push(matchPart(B, name, n, g, rng, st));
    else if (kind === 'order') parts.push(orderPart(B, name, g, rng, ctx, st));
    else if (kind === 'write') parts.push(writePart(B, name, g, ctx, st));
    else if (kind === 'draw') parts.push(drawPart(B, name, ctx, st));
    else if (kind === 'card') parts.push(cardPart(B, name, lv, st));
    else if (kind === 'story') parts.push(storyPart(B, name, n, g, rng, ctx, st));
    else if (kind === 'timeline') parts.push(timelinePart(B, name, lv, g, rng, ctx, st));
    else if (kind === 'grid') parts.push(gridPart(B, name, lv, g, rng, ctx, st));
    else if (kind === 'usmap') parts.push(usmapPart(B, name, lv, g, rng, ctx, st));
    else if (kind === 'globe') parts.push(globePart(B, name, lv, g, rng, ctx, st));
    else if (kind === 'vote') parts.push(votePart(B, name, lv, g, rng, ctx, st));
    else if (kind === 'table') parts.push(tablePart(B, name, n, g, rng, ctx, st));
    else if (kind === 'budget') parts.push(budgetPart(B, name, lv, g, rng, ctx, st));
    else if (kind === 'plan') parts.push(planPart(B, name, ctx, st));
    else if (kind === 'venn') parts.push(vennPart(B, name, ctx, st));
    else throw new Error(`curr-en-tx2 ${id}: unknown part ${p}`);
  }
  const html = `<div style="display:flex;flex-direction:column;gap:8px;flex:1 1 auto;width:${W}px">${parts.map((x) => x.html).join('')}</div>`;
  const teacher = [{ label: 'How to use the page', text: (g === 'k' ? 'Read the box, every card and every question aloud; the child circles a face, a word you name or a picture, or writes the numbers. ' : '') + B.teach }];
  if (B.lines) teacher.push({ label: 'Texas TEKS', text: B.lines, small: true });
  if (st.key.length) teacher.push({ label: 'Key', text: st.key.join('\n') });
  if (st.look.length) teacher.push({ label: 'Names to look up', text: st.look.join('; '), small: true });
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
  const pic1 = (where, p) => { if (!p) return; if (ART.isArt(p)) { if (!ART.ART[ART.artName(p)]) f.push(`${where}: no drawing ${p}`); return; } const bare = String(p).replace(/^(one|many):/, ''); if (/ bw\//.test(bare) || / bw \d\//.test(bare)) f.push(`${where}: a black-and-white picture ${bare}`); picsSeen.add(bare + '|' + where); };
  const qHead = (where, s) => { if (/\.$/.test(s) && /^(If|When|After|Before)\b|^[A-Z][a-z]+ing\b/.test(s)) f.push(`${where}: the heading “${s}” is a fragment`); };
  for (const [id, raw] of Object.entries(bank)) {
    let B;
    try { B = normBank(raw); } catch (e) { f.push(`${id}: ${e.message}`); continue; }
    if (!B.plan || ![1, 2, 3].every((l) => Array.isArray(B.plan[l]))) { f.push(`${id}: no plan for three levels`); continue; }
    if (!B.teach) f.push(`${id}: no teacher text`);
    if (!B.lines) f.push(`${id}: no TEKS lines`);
    if (JSON.stringify(B.plan[1]) === JSON.stringify(B.plan[2]) || JSON.stringify(B.plan[2]) === JSON.stringify(B.plan[3])) f.push(`${id}: two levels with the same plan`);
    for (const [name, n] of Object.entries(NEEDS(B.plan))) {
      const kind = KIND(name);
      const P = B[name];
      if (!P) { f.push(`${id}: the plan names ${name}, the bank has none`); continue; }
      if (kind === 'learn') { if (!P.title || !P.lines) f.push(`${id}: no learn box`); pic1(id, P.pic); continue; }
      if (kind === 'text') { if (!P.lines || !P.lines.length) f.push(`${id} ${name}: no lines`); (P.lines || []).forEach((l) => pic1(id, l.pic)); continue; }
      if (kind === 'sort') {
        P.cols.forEach((c, ci) => { const m = P.cards.filter((x) => x.c === ci).length; if (m < Math.ceil(n / P.cols.length) + 1) f.push(`${id} ${name}: ${m} cards for “${c}” (a page of ${n} needs more)`); });
        distinct(`${id} ${name} cards`, P.cards.map((x) => x.t || x.pic));
        P.cards.forEach((x) => { if (!(x.c >= 0 && x.c < P.cols.length)) f.push(`${id} ${name}: “${x.t}” has no group`); pic1(id, x.pic); });
        if (GRADE(id) === 'k' && P.cols.length !== 2) f.push(`${id} ${name}: a Kindergarten sort has two groups`);
      } else if (kind === 'choose') {
        if (P.items.length < n + 2) f.push(`${id} ${name}: ${P.items.length} problems for ${n} rows (copies would repeat)`);
        P.items.forEach((x) => { distinct(`${id} ${name} “${x.s}”`, [x.right, ...x.wrong]); if (!x.wrong.length) f.push(`${id} ${name} “${x.s}”: no wrong answer`); if (!(x.q || P.ask) && !/[?…]$/.test(x.s)) f.push(`${id} ${name} “${x.s}”: no question`); });
      } else if (kind === 'pick') {
        if (P.items.length < n + 1) f.push(`${id} ${name}: ${P.items.length} picture choices for ${n} rows`);
        const groups = new Set(P.items.map((x, i) => x.g || 'q' + i)).size;
        if (groups < n + 1) f.push(`${id} ${name}: ${groups} groups of picture choices for ${n} rows`);
        P.items.forEach((x) => { distinct(`${id} ${name} “${x.q}”`, [x.right, ...x.wrong]); [x.right, ...x.wrong].forEach((p) => pic1(id, p)); });
      } else if (kind === 'match') {
        if (P.items.length + (P.extra || []).length < n + 2 || P.items.length < n) f.push(`${id} ${name}: ${P.items.length} matches for ${n} rows`);
        const bs = [...new Set(P.items.map((x) => x.b).concat(P.extra || []))];
        P.items.forEach((x) => { pic1(id, x.pic); if ((P.wrongFrom === 'extra' ? P.extra : bs).filter((b) => b !== x.b && !x.also.includes(b)).length < 2) f.push(`${id} ${name} “${x.a}”: fewer than two answers to offer beside it`); });
        if (!P.lead) f.push(`${id} ${name}: no heading`);
      } else if (kind === 'order') {
        P.lists.forEach((l) => { if (l.steps.length < 3) f.push(`${id} ${name}: a list of ${l.steps.length} steps`); distinct(`${id} ${name} steps`, l.steps); if (!/[.:?!]$/.test(l.head)) f.push(`${id} ${name}: the heading “${l.head}” does not end a sentence`); qHead(`${id} ${name}`, l.head); (l.pics || []).forEach((p) => pic1(id, p)); });
      } else if (kind === 'write' || kind === 'draw' || kind === 'plan' || kind === 'venn') {
        if (!P.frames || !P.frames.length) f.push(`${id} ${name}: no prompt`);
        else P.frames.forEach((F, i) => { if (!F.accept) f.push(`${id} ${name}: the prompt of copy ${i + 1} has no key of its own`); });
      } else if (kind === 'card') {
        if (!P.fields || P.fields.length < 2) f.push(`${id} ${name}: a card of fewer than two fields`);
        if (!P.accept) f.push(`${id} ${name}: no key for the card`);
      } else if (kind === 'story') {
        P.texts.forEach((t) => { if (t.qs.length < n) f.push(`${id} ${name} “${t.title}”: ${t.qs.length} questions for ${n} rows`); t.qs.forEach((x) => { distinct(`${id} ${name} “${x.s}”`, [x.right, ...x.wrong]); if (!x.wrong.length) f.push(`${id} ${name} “${x.s}”: no wrong answer`); }); });
      } else if (kind === 'timeline') {
        P.lists.forEach((l) => { if (new Set(l.events.map((e) => e[0])).size !== l.events.length) f.push(`${id} ${name} “${l.title}”: two events in one year`); if (new Set(l.events.map((e) => Math.floor(e[0] / 10))).size !== l.events.length && P.asks[3].includes('decade')) f.push(`${id} ${name} “${l.title}”: two events in one decade`); });
      } else if (kind === 'grid') {
        P.maps.forEach((M, mi) => { M.places.forEach(([pid]) => { if (!P.places[pid]) f.push(`${id} ${name} map ${mi + 1}: no place ${pid}`); else pic1(id, P.places[pid].pic); }); });
      } else if (kind === 'table') {
        P.tables.forEach((D) => D.qs.forEach(([s, c]) => { const hits = D.rows.flatMap((r) => [r[1], r[2]]).filter((x) => x.includes(c)).length; if (hits !== 1) f.push(`${id} ${name} “${D.title}”: “${c}” stands in ${hits} cells`); }));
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
if (FAULTS.length) throw new Error('curr-en-tx2 bank: ' + FAULTS.slice(0, 6).join('; '));

/* ================================================================ the in-page check */
function tx2VerifyInPage() {
  const f = [];
  const R = document.querySelector('[data-dk^="c3-tx2-"]');
  if (!R) return ['no curr-en-tx2 root'];
  const grade = R.dataset.tx2Grade;
  const rect = (e) => e.getBoundingClientRect();
  R.querySelectorAll('img').forEach((im) => { const w = rect(im).width; const many = im.closest('[data-t2-many]'); if (w < (many ? 28 : 40)) f.push(`a picture ${Math.round(w)} px wide (40 or more)`); });
  R.querySelectorAll('.t2-word, .c3-optw, .c3-chip, .c3-wrap').forEach((e) => { if (parseFloat(getComputedStyle(e).fontSize) < 14) f.push(`a word below 14 px: "${e.textContent.slice(0, 30)}"`); });
  const minRead = grade === 'k' ? 15 : 16;
  R.querySelectorAll('.t2-read').forEach((e) => { if (parseFloat(getComputedStyle(e).fontSize) < minRead) f.push(`a reading line below ${minRead} px: "${e.textContent.slice(0, 30)}"`); });
  R.querySelectorAll('.c3-opt svg').forEach((s) => { if (rect(s).width < 22) f.push('a check box below 22 px'); });
  R.querySelectorAll('[data-dk-writerow]').forEach((s) => { if (rect(s).height < 34) f.push(`a writing row ${Math.round(rect(s).height)} px tall (34 or more)`); });
  R.querySelectorAll('[data-tx-part^="order:"] .c3-box').forEach((s) => { if (rect(s).width < 34 || rect(s).height < 34) f.push('a number box below 34 px'); });
  R.querySelectorAll('.t2-pick').forEach((s) => { if (rect(s).width < 52 || rect(s).height < 52) f.push('a picture option below 52 px'); });
  R.querySelectorAll('[data-tx-line]').forEach((e) => { const lh = parseFloat(getComputedStyle(e).lineHeight) || 24; if (rect(e).height > lh * 4.2) f.push(`a sentence runs over four lines: "${e.textContent.slice(0, 30)}"`); });
  R.querySelectorAll('[data-c3-item]').forEach((it) => { const o = [...it.querySelectorAll('[data-c3-opt]')].map((x) => x.dataset.c3Opt); if (o.length && o.length < 2) f.push(`${it.dataset.c3Item}: one option only`); if (new Set(o).size !== o.length) f.push(`${it.dataset.c3Item}: an option twice`); });
  R.querySelectorAll('[data-t2-record] [data-c3-right], [data-t2-record][data-c3-right], [data-t2-record] [data-c3-item], [data-t2-record][data-c3-item]').forEach(() => f.push('a record part carries a right answer'));
  R.querySelectorAll('[data-tx-part]').forEach((p) => { const k = p.dataset.txPart.split(':')[0]; if (['sort', 'choose', 'pick', 'match', 'order', 'story', 'timeline', 'grid', 'usmap', 'globe', 'vote', 'table', 'budget'].includes(k) && !p.querySelector('[data-c3-item]')) f.push(`the ${k} part has no item`); });
  R.querySelectorAll('[data-tx-part^="sort:"] [data-c3-item], [data-tx-part^="match:"] [data-c3-item]').forEach((it) => { const r = it.closest('.l2-card'); const t = r && r.querySelector('[data-tx-line]'); if (!t) return; const a = rect(t), b = rect(it); if (Math.min(a.right, b.right) - Math.max(a.left, b.left) > 1 && Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > 1) f.push(`a row's words run under its options: "${t.textContent.slice(0, 30)}"`); });
  // the timeline: no two event labels overlap; every label inside the drawing
  R.querySelectorAll('[data-tx-art="timeline"]').forEach((sv) => { const box = rect(sv); const gs = [...sv.querySelectorAll('[data-tx-year]')].map((g) => rect(g)); gs.forEach((a, i) => { if (a.left < box.left - 1 || a.right > box.right + 1) f.push('a timeline label runs out of the drawing'); gs.slice(i + 1).forEach((b) => { if (Math.min(a.right, b.right) - Math.max(a.left, b.left) > 1 && Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > 1) f.push('two timeline labels overlap'); }); }); });
  // a map's words stay inside their own cell
  R.querySelectorAll('[data-tx-grid] .t2-word').forEach((e) => { const g = e.closest('[data-tx-grid]'); const a = rect(e), b = rect(g); if (a.left < b.left - 1 || a.right > b.right + 1 || a.bottom > b.bottom + 1) f.push(`a map word runs out of the map: "${e.textContent.slice(0, 20)}"`); });
  // the letters of a map: each letter once
  R.querySelectorAll('[data-tx-usmap], [data-tx-globe]').forEach((m) => { const ls = [...m.querySelectorAll('[data-tx-letter]')].map((x) => x.dataset.txLetter); if (new Set(ls).size !== ls.length) f.push('a letter twice on a map'); });
  return f;
}

/**
 * Baloo 2 draws its lowercase f like a capital F (“Draw the way From …”, “a happy face For yes”): the headings, prompt
 * lines and titles of these pages, and the labels of their teacher page, are set in Nunito, the reading font.
 */
const TX2_CSS = `[data-dk^="c3-tx2-"] .dk-head,[data-dk^="c3-tx2-"] .l2-head,[data-dk^="c3-tx2-"] .s1-colhead,[data-dk^="c3-tx2-"] .l2-chip,[data-dk^="c3-tx2-"] .dk-pill,[data-dk^="c3-tx2-"] .t2-title{font-family:'Nunito',sans-serif;font-weight:800}`;
const fFix = (tp) => ({ ...tp, bodyHtml: tp.bodyHtml.replace(/font-family:'Baloo 2',cursive;font-weight:700;/g, "font-family:'Nunito',sans-serif;font-weight:800;") });

/** the type */
function makeTx2Type({ id, slug, i18n, printTitle }) {
  const g = GRADE(id);
  if (!BANK[id]) throw new Error('curr-en-tx2: no bank for ' + id);
  return {
    id, slug, gradeBand: { k: 'K', g1: 'G1', g2: 'G2', g3: 'G3' }[g], assetClass: 'icon-placement', exerciseType: TX2_FAMILY[id] || 'family',
    themeAxis: { applicable: false },
    onlyLocales: ['en'],
    difficulty: { 1: {}, 2: {}, 3: {} },
    i18n,
    ...(printTitle ? { printTitle } : {}),
    tx2: true,
    build({ difficulty: lv, locale }, ctx) {
      const L = String(locale || 'en').slice(0, 2);
      if (L !== 'en') throw new Error(`${id}: printed in American English only (no ${locale} page; the type teaches a Texas TEKS line)`);
      const level = Number(lv) || 2;
      const out = buildPage(id, level, ctx.rng, ctx);
      const title = (i18n.en && i18n.en.title) || id;
      return {
        bodyHtml: `<style>${DK.CSS}${X.CSS}${TX2_CSS}</style><div class="dk-root" data-ws-content data-dk="c3-tx2-${id.toLowerCase()}" data-c3-level="${level}" data-tx2-grade="${g}"${g === 'k' ? ' data-t2-grade="k"' : ''} style="justify-content:space-between;gap:9px">${out.html}</div>`,
        meta: { level, ...out.meta },
        extraPages: [fFix(teacherPage(title, out.teacher))],
      };
    },
    levelSetWords(meta) { return (meta.items || []).map((x) => 'item:' + x); },
    async verify(page) {
      return [].concat(await page.evaluate(DK.dkVerifyInPage), await page.evaluate(X.K.c3VerifyInPage), await page.evaluate(tx2VerifyInPage));
    },
  };
}

module.exports = { gridNear, routeBeside, makeTx2Type, bankFaults, buildPage, typeBank, normBank, tx2VerifyInPage, GRADE, timelineQs, gridQs, budgetQs, decadeOf, centuryOf };
