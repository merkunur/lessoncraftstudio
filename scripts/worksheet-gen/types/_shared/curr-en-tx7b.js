/**
 * curr-en-tx7b.js — the factory of the English Texas batch TX7b (Daily Teaching System, 2026-12-16): 20 K-3 science,
 * social studies and health pages for the TEKS (and one C3) lines the page review of 2026-12-16 found only partly taught
 * (lcs-stage-d/stage-f/curr-en/tx7/LINES-TX7.md, lines 10-29). Ids K-897 …, G1-898 …, G2-885 …, G3-963 …. American
 * English only (another locale refuses); themeless; PDF only. Every text, fact and picture stands in the banks
 * data/curr-en/tx7b-k.js, tx7b-g1.js, tx7b-g2.js, tx7b-g3.js (merged by data/curr-en/tx7b.js): one entry per type, with
 * its parts and its plan (which part each level shows).
 *
 * The page is built by the TX4 factory (curr-en-tx4.js: buildPage with this batch's own bank; its parts: a box to learn
 * from, cards to sort, problems with two or three answers, picture choices, matches, steps to number, a text with its
 * questions, a place to write or draw, a form), which is not changed. The parts below are new and are added to the TX4
 * part table under names no other bank uses (x7b…: a TX4 page, or another batch's, never reaches them):
 *   x7bgt      a guess-and-test chart (K-897): a picture; “My guess” (yes or no, the child's own: no key); “We tested”
 *              (yes or no: does the magnet pull it, keyed)
 *   x7bpoles   two bar magnets drawn end to end (N red, S blue); the ends that face each other push apart (the same) or
 *              pull together (different): all four pairs of facing ends, in a shuffled order
 *   x7bpicrow  a big picture, three answers in a fixed column beside it (K-898: the bear in a sunny, a dim, a dark room)
 *   x7btwo     two pictures side by side with their names (K-899: a desert town and a beach town), shown, not asked
 *   x7bopt     a story with three ideas (K-900, a grade 1 lesson); cards with one good or one bad thing; the child
 *              circles the idea a card is about (the three ideas always in the story's order)
 *   x7bgrid    a chart: a row for each thing (its picture and name), a column for each property, the answers of a cell one
 *              under the other (G1-899, G1-900); a cell the property cannot be read from is printed, not asked
 *   x7bbal     a pan balance: the thing on the left pan, a wooden block on the right, the heavier side down (G1-898)
 *   x7brule    a finished sort of two groups of pictures; the child circles the property it was sorted by (G1-898)
 *   x7bbudget  three price tags and the money a family has; exactly one pair of the three fits it (G1-901)
 *   x7bmap     Texas with four numbered fossil sites and their key (G3-964)
 *   x7border   TX4's steps to number, its pictures at the bank's size (G1-899's bodies of water; review TX7b 2026-12-16)
 * A chart column may name its own width (w) and a chart its name width (nameW); a sort may pin a card every copy shows
 * (pin: K-901's vaccine card), beside a different window of its column's other cards each copy.
 *
 * Pictures the library does not have are drawn in curr-en-tx7b-art.js; a bank names one as 'tx7b:<name>=<word>', and
 * while a TX7b page is built the kit's picture box draws it inline in place of a library file.
 *
 * Kindergarten: the teacher reads the box, every card, every question and every answer aloud. Grades 1-3: the child reads.
 * Every page runs dk-kinder's page check (the stack 620-740 px, nothing colliding or running out of its card), the DE-3c
 * check, TX4's in-page check (read for this batch's root) and tx7bVerifyInPage below. Gate: qa/verify-curr-en-tx7b.js.
 */
'use strict';
const DK = require('./dk-kinder.js');
const X = require('./curr-en-t3-kit.js');
const TX4 = require('./curr-en-tx4.js');
const TX2A = require('./curr-en-tx2-art.js');
const BANK = require('../../data/curr-en/tx7b.js');
const ART = require('./curr-en-tx7b-art.js');
const LK = require('./lit-de-3c-kit.js');
const { K, T, W, IW, esc, vNo, chipItem, optItem, block, places, placed, patterned, teacherPage } = X;

const GRADE = TX4.GRADE;
const take = (rng, a, n) => rng.shuffle(a.slice()).slice(0, n);
const byCopy = (list, ctx, off = 0) => list[(vNo(ctx) - 1 + off) % list.length];
const FS = { k: 17, g1: 17, g2: 16, g3: 16 };
const head = (s, size = 17) => K.head(s, '', `font-size:${size}px;line-height:${size + 4}px`);
const ln = (text, w, size) => `<span class="t2-read" data-dk-box data-tx-line="1" style="width:${Math.round(w)}px;font-size:${size}px;line-height:${size + 6}px;display:inline-block">${esc(text)}</span>`;
const row1 = (n, inner, attrs = '') => K.card(`<div style="display:flex;align-items:center;gap:12px;width:100%">${K.num(n)}${inner}</div>`, W, 'auto', attrs, 'display:flex;align-items:center;padding:5px 14px;flex:1 1 auto;');
const list = (rows, attrs, gap = 6) => `<div ${attrs} style="display:flex;flex-direction:column;gap:${gap}px;flex:1 1 auto;width:${W}px">${rows.join('')}</div>`;
const partHead = (st, s) => (st.numbered ? X.part(++st.partNo, s, 17) : X.lead(s, 17));
const word = (s, size = 22, extra = '') => `<span class="t2-word" data-dk-box style="font-size:${size}px;line-height:${size + 6}px;${extra}">${esc(s)}</span>`;
const small = (s, size = 14, extra = '') => K.small(s, '', `font-size:${size}px;line-height:${size + 4}px;${extra}`);
const hrow = (inner, gap = 10, extra = '') => `<div style="display:flex;align-items:center;gap:${gap}px;${extra}">${inner}</div>`;
const vcol = (inner, gap = 5, extra = '') => `<div style="display:flex;flex-direction:column;gap:${gap}px;align-items:flex-start;${extra}">${inner}</div>`;
const fixedChips = (id, words, rightIdx, extra = '') => chipItem(id, words, rightIdx, extra).replace('<div data-c3-item=', '<div data-tx-fixed="1" data-c3-item=');
const CHIP = (w) => Math.round(String(w).length * 9.2 + 40); // TX4's measure: Nunito 800 19 px, padding and border
const ROW_IN = IW - 28 - 12;
const ppath = (p) => { const s = String(p); return s.includes('=') ? s.slice(0, s.indexOf('=')) : s; };
const pname = (p) => { const s = String(p); if (s.includes('=')) return s.slice(s.indexOf('=') + 1); return s.split('/')[1].replace(/_\d+$/, '').replace(/_/g, ' '); };
const recYesNo = () => `<div data-t2-record="1" style="display:flex;gap:10px">${['yes', 'no'].map((w) => X.recChip(w)).join('')}</div>`;

/* ================================================================ drawn pictures */
/** run fn with the kit's picture box drawing 'tx7b:' pictures inline (only for the length of one TX7b build: every other
 * page, and every library picture of this one, is drawn exactly as before) */
function withArt(fn) {
  const orig = LK.picBox;
  LK.picBox = (p, size, attrs, style) => (ART.artName(p) ? ART.artBox(p, size, attrs) : orig(p, size, attrs, style));
  try { return fn(); } finally { LK.picBox = orig; }
}
const pic = (p, size) => X.picture(ppath(p), size);

/* ================================================================ the parts */
const GEN = {};
const cardsOf = (B, P) => (typeof P.cards === 'string' ? B[P.cards].cards : P.cards);

/** a guess-and-test chart: half the rows a thing the magnet pulls, half not (the child's guess is a record: no key) */
GEN.x7bgt = function (B, pool, lv, g, rng, ctx, st, n) {
  const P = B[pool], cards = cardsOf(B, P);
  let rows = null;
  for (let t = 0; t < 400 && !rows; t++) {
    const k0 = Math.ceil(n / 2) - (t % 2 && n % 2 ? 1 : 0);
    const a = take(rng, cards.filter((x) => x.c === 0 && !st.used.has(x.t)), k0), b = take(rng, cards.filter((x) => x.c === 1 && !st.used.has(x.t)), n - k0);
    if (a.length + b.length < n) continue;
    const o = rng.shuffle(a.concat(b));
    if (patterned(o.map((x) => x.c === 0))) continue;
    rows = o;
  }
  if (!rows) throw new Error(`curr-en-tx7b ${st.id}: the ${pool} cards cannot fill ${n} rows`);
  rows.forEach((x) => st.used.add(x.t));
  const html = rows.map((x, i) => {
    st.key.push(`${st.keyNo++}. ${x.t} → we tested: ${x.c === 0 ? 'yes (the magnet pulls it)' : 'no (the magnet does not pull it)'}`);
    st.items.push(x.t);
    const guess = vcol(small('My guess', 15, 'font-weight:800') + recYesNo(), 3, 'align-items:center');
    const test = vcol(small('We tested', 15, 'font-weight:800') + fixedChips(`${pool}${i + 1}`, ['yes', 'no'], x.c, 'flex-wrap:nowrap'), 3, 'align-items:center');
    return row1(i + 1, hrow(pic(x.pic, 60) + ln(x.t, 150, FS[g]) + `<div style="display:flex;gap:30px;margin-left:auto;align-items:center">${guess}${test}</div>`, 12, 'width:100%'), `data-x7b-gt="${x.c}"`);
  });
  return { html: partHead(st, P.lead) + list(html, `data-tx-part="x7bgt:${pool}"`), grow: true };
};

/** a bar magnet: its left end and its right end (N red, S blue), a letter on each half */
const POLE = { N: '#D9473B', S: '#2F6FB8' };
function barMagnet(left, right, w = 104, h = 36) {
  const half = w / 2;
  return `<span data-dk-box data-x7b-magnet="${left}${right}" style="display:block;line-height:0;flex-shrink:0"><svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" style="display:block" data-lcs-prim="sk-art">` +
    `<rect x="0" y="0" width="${half}" height="${h}" fill="${POLE[left]}"/><rect x="${half}" y="0" width="${half}" height="${h}" fill="${POLE[right]}"/>` +
    `<rect x="1" y="1" width="${w - 2}" height="${h - 2}" fill="none" stroke="#3A3530" stroke-width="2"/>` +
    `<text x="${half / 2}" y="${h / 2 + 8}" text-anchor="middle" font-family="Nunito, sans-serif" font-weight="800" font-size="22" fill="#FFFFFF">${left}</text>` +
    `<text x="${half * 1.5}" y="${h / 2 + 8}" text-anchor="middle" font-family="Nunito, sans-serif" font-weight="800" font-size="22" fill="#FFFFFF">${right}</text></svg></span>`;
}
const OTHER = { N: 'S', S: 'N' };
const POLE_OPTS = ['push apart', 'pull together'];
/** the four pairs of facing ends, shuffled: the same ends push apart, different ends pull together */
GEN.x7bpoles = function (B, pool, lv, g, rng, ctx, st, n) {
  const P = B[pool];
  let pairs;
  for (let t = 0; t < 200; t++) { pairs = rng.shuffle([['N', 'N'], ['S', 'S'], ['N', 'S'], ['S', 'N']]).slice(0, n); if (!patterned(pairs.map(([a, b]) => a === b))) break; }
  const rows = pairs.map(([a, b], i) => {
    const push = a === b;
    st.key.push(`${st.keyNo++}. ${a} faces ${b} → ${push ? 'push apart (the same ends)' : 'pull together (different ends)'}`);
    st.items.push(`${a} and ${b}`);
    const pairHtml = hrow(barMagnet(OTHER[a], a) + barMagnet(b, OTHER[b]), 16);
    return row1(i + 1, hrow(pairHtml + fixedChips(`${pool}${i + 1}`, POLE_OPTS, push ? 0 : 1, 'margin-left:auto;flex-wrap:nowrap'), 12, 'width:100%'), `data-x7b-faces="${a},${b}"`);
  });
  return { html: partHead(st, P.lead) + list(rows, `data-tx-part="x7bpoles:${pool}"`), grow: true };
};

/** a big picture and its answers in a fixed column (the same order every row) */
GEN.x7bpicrow = function (B, pool, lv, g, rng, ctx, st, n) {
  const P = B[pool];
  const items = take(rng, P.items, n);
  if (P.across) {
    // the pictures side by side in one card, each with its number and its answers under it
    const cells = items.map((x, i) => {
      st.key.push(`${st.keyNo++}. ${pname(x.pic)} → ${x.right}`);
      st.items.push(pname(x.pic));
      return `<div data-x7b-cellpic="${i + 1}" style="display:flex;flex-direction:column;align-items:center;gap:6px">${hrow(K.num(i + 1) + pic(x.pic, P.size || 100), 6)}${fixedChips(`${pool}${i + 1}`, P.opts, P.opts.indexOf(x.right), 'flex-direction:column;align-items:stretch;gap:5px;flex-wrap:nowrap')}</div>`;
    }).join('');
    return { html: partHead(st, P.lead) + K.card(`<div style="display:flex;justify-content:space-around;align-items:flex-start;width:100%">${cells}</div>`, W, 'auto', `data-tx-part="x7bpicrow:${pool}"`, 'display:flex;padding:8px 10px;flex:1 1 auto;'), grow: true };
  }
  const rows = items.map((x, i) => {
    st.key.push(`${st.keyNo++}. ${pname(x.pic)} → ${x.right}`);
    st.items.push(pname(x.pic));
    return row1(i + 1, hrow(pic(x.pic, P.size || 100) + fixedChips(`${pool}${i + 1}`, P.opts, P.opts.indexOf(x.right), 'margin-left:auto;flex-direction:column;align-items:stretch;gap:6px;flex-wrap:nowrap'), 24, 'width:100%'));
  });
  return { html: partHead(st, P.lead) + list(rows, `data-tx-part="x7bpicrow:${pool}"`), grow: true };
};

/** two pictures with their names, to look at (no question of its own) */
GEN.x7btwo = function (B, pool) {
  const P = B[pool];
  const cells = P.pics.map((p, i) => `<div style="display:flex;flex-direction:column;align-items:center;gap:3px">${pic(p, P.size || 150)}${word(P.names[i], 20)}</div>`).join('');
  return { html: K.card(`<div style="display:flex;flex-direction:column;gap:4px;width:100%">${head(P.title, 18)}<div style="display:flex;justify-content:space-around;width:100%">${cells}</div></div>`, W, 'auto', `data-tx-part="${pool}" data-t2-text="1"`, 'display:flex;padding:6px 14px;') };
};

/** a story with three ideas; cards with a good or a bad thing about one idea (each idea once or twice) */
GEN.x7bopt = function (B, pool, lv, g, rng, ctx, st, n) {
  const P = B[pool];
  const S = byCopy(P.stories, ctx);
  let rows = null;
  for (let t = 0; t < 400 && !rows; t++) {
    const r = take(rng, S.rows, n);
    const c = [0, 1, 2].map((k) => r.filter((x) => x.right === k).length);
    if (c.some((x) => x < Math.floor(n / 3) || x > Math.ceil(n / 3)) || c.filter((x) => x > 0).length < Math.min(3, n)) continue;
    if (r.some((x, i) => i && x.right === r[i - 1].right)) continue;
    rows = r;
  }
  if (!rows) throw new Error(`curr-en-tx7b ${st.id}: the ${pool} cards cannot fill ${n} rows`);
  st.items.push(S.title);
  const tag = g === 'k' ? small('Your teacher reads this aloud.', 14, `color:${T.teal};font-weight:800`) : '';
  const lines = S.lines.map((l) => `<div class="t2-read" data-dk-box style="width:${W - 32}px;font-size:${FS[g]}px;line-height:${FS[g] + 7}px">${esc(l)}</div>`).join('');
  const ideas = `<div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center">${small('The ideas:', 15, 'font-weight:800')}${S.opts.map((o, i) => word(`${i + 1}. ${o}`, 18)).join('')}</div>`;
  const story = K.card(`<div style="display:flex;flex-direction:column;gap:3px">${tag}<span class="t2-title" data-dk-box data-t2-texttitle="1" style="font-size:20px;line-height:26px">${esc(S.title)}</span>${lines}${ideas}</div>`, W, 'auto', `data-t2-text="1" data-tx-part="text:${pool}" data-tx-title="${esc(S.title)}"`, 'display:flex;padding:8px 14px;');
  const html = rows.map((x, i) => {
    st.key.push(`${st.keyNo++}. ${x.s} → ${S.opts[x.right]}`);
    st.items.push(x.s);
    return row1(i + 1, vcol(ln(x.s, ROW_IN - 4, FS[g]) + fixedChips(`${pool}${i + 1}`, S.opts, x.right, 'flex-wrap:nowrap'), 5));
  });
  return { html: story + partHead(st, P.lead) + list(html, `data-tx-part="x7bopt:${pool}" data-x7b-story="${esc(S.title)}"`), grow: true };
};

/** a chart: one row a thing, one column a property; a cell's answers one under the other */
GEN.x7bgrid = function (B, pool, lv, g, rng, ctx, st, n) {
  const P = B[pool];
  const rowsData = n >= P.rows.length ? rng.shuffle(P.rows.slice()) : take(rng, P.rows, n);
  const nc = P.cols.length;
  const PS = P.pic || 56;
  const NW = P.nameW || 104, NAMEW = PS + 8 + NW;
  // a column may name its own width (w: a long answer chip); the others share what is left
  const fixedW = P.cols.reduce((a, c) => a + (c.w || 0), 0), nFree = P.cols.filter((c) => !c.w).length;
  const CWS = P.cols.map((c) => c.w || Math.floor((ROW_IN - NAMEW - 12 * nc - fixedW) / nFree));
  const headRow = `<div data-x7b-gridhead="1" style="display:flex;align-items:flex-end;gap:12px;width:${W}px;padding:0 14px;box-sizing:border-box"><span style="width:${28 + 12 + NAMEW}px;flex-shrink:0"></span>${P.cols.map((c, ci) => `<div style="width:${CWS[ci]}px;display:flex;justify-content:center;flex-shrink:0">${small(c.h, 15, `font-weight:800;text-align:center;width:${CWS[ci]}px;white-space:normal`)}</div>`).join('')}</div>`;
  const rows = rowsData.map((r, i) => {
    const cells = P.cols.map((c, ci) => {
      const a = r.ans[ci];
      const inner = a == null ? small((r.notes && r.notes[ci]) || '—', 15, `text-align:center;width:${CWS[ci] - 8}px;white-space:normal;font-style:italic`)
        : fixedChips(`${pool}${i + 1}${'abcd'[ci]}`, c.opts, c.opts.indexOf(a), 'flex-direction:column;align-items:stretch;gap:5px;flex-wrap:nowrap');
      return `<div data-x7b-cell="${ci}" style="width:${CWS[ci]}px;display:flex;justify-content:center;flex-shrink:0">${inner}</div>`;
    }).join('');
    st.key.push(`${st.keyNo++}. ${r.name}: ${P.cols.map((c, ci) => (r.ans[ci] == null ? null : `${c.h.toLowerCase()} ${r.ans[ci]}`)).filter(Boolean).join('; ')}`);
    st.items.push(r.name);
    return row1(i + 1, `<div style="display:flex;align-items:center;gap:8px;width:${NAMEW}px;flex-shrink:0">${pic(r.pic, PS)}${ln(r.name, NW, 16)}</div>${cells}`, `data-x7b-row="${esc(r.name)}"`);
  });
  return { html: partHead(st, P.lead) + headRow + list(rows, `data-tx-part="x7bgrid:${pool}"`), grow: true };
};

/** a pan balance: the thing on the left pan, the block on the right; the heavier side hangs lower */
function balance(p, ref, heavier) {
  const w = 250, h = 124, cx = 125, cy = 38, L = 88, deg = heavier ? -11 : 11, r = (deg * Math.PI) / 180;
  const end = (s) => [cx + s * L * Math.cos(r), cy + s * L * Math.sin(r)];
  const [lx, ly] = end(-1), [rx, ry] = end(1);
  // a pan hangs from each end of the beam on two strings
  const pan = (x, y) => `<path d="M${x} ${y} L${x - 30} ${y + 44} M${x} ${y} L${x + 30} ${y + 44}" stroke="#8A8F96" stroke-width="2"/><path d="M${x - 38} ${y + 44} Q${x} ${y + 56} ${x + 38} ${y + 44}z" fill="#B9BEC3" stroke="#6F767D" stroke-width="2"/>`;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" style="position:absolute;left:0;top:0;display:block" data-lcs-prim="sk-art">` +
    `<path d="M${cx - 30} ${h - 2} L${cx + 30} ${h - 2} L${cx + 8} ${cy + 6} L${cx - 8} ${cy + 6}z" fill="#8A6A48"/>` +
    `<path d="M${lx} ${ly} L${rx} ${ry}" stroke="#6B4E33" stroke-width="7" stroke-linecap="round"/><circle cx="${cx}" cy="${cy}" r="7" fill="#C9A06A" stroke="#6B4E33" stroke-width="2"/>` +
    pan(lx, ly) + pan(rx, ry) + `</svg>`;
  const at = (x, y, q) => `<div style="position:absolute;left:${Math.round(x - 28)}px;top:${Math.round(y + 46 - 56)}px;line-height:0">${pic(q, 56)}</div>`;
  return `<div data-dk-box data-x7b-bal="${heavier ? 'left' : 'right'}" style="position:relative;width:${w}px;height:${h}px;flex-shrink:0">${svg}${at(lx, ly, p)}${at(rx, ry, ref)}</div>`;
}
GEN.x7bbal = function (B, pool, lv, g, rng, ctx, st, n) {
  const P = B[pool];
  let items = null;
  for (let t = 0; t < 400 && !items; t++) {
    const r = take(rng, P.items, n);
    const h = r.filter((x) => x.heavier).length;
    if (n >= 2 && (h === 0 || h === n)) continue;
    items = r;
  }
  const refName = pname(P.ref);
  const rows = items.map((x, i) => {
    st.key.push(`${st.keyNo++}. the ${x.name} is ${x.heavier ? 'heavier' : 'lighter'} than the ${refName.replace(/^a /, '')}`);
    st.items.push(x.name);
    const q = `Is the ${x.name} heavier or lighter than the ${refName.replace(/^a /, '')}?`;
    return row1(i + 1, hrow(balance(x.pic, P.ref, x.heavier) + vcol(ln(q, ROW_IN - 250 - 16, FS[g]) + fixedChips(`${pool}${i + 1}`, ['heavier', 'lighter'], x.heavier ? 0 : 1, 'flex-wrap:nowrap'), 8), 14, 'width:100%'), `data-x7b-thing="${esc(x.name)}"`);
  });
  return { html: partHead(st, P.lead) + list(rows, `data-tx-part="x7bbal:${pool}"`), grow: true };
};

/** a finished sort: two groups of three pictures; the property it was sorted by (each row its own rule) */
GEN.x7brule = function (B, pool, lv, g, rng, ctx, st, n) {
  const P = B[pool];
  let sorts = null;
  for (let t = 0; t < 400 && !sorts; t++) { const r = take(rng, P.sorts, n); if (new Set(r.map((x) => x.rule)).size === n) sorts = r; }
  if (!sorts) throw new Error(`curr-en-tx7b ${st.id}: the ${pool} sorts cannot fill ${n} rows with different rules`);
  const group = (ps, k) => `<div data-dk-box data-x7b-group="${k}" style="display:flex;gap:6px;padding:5px 8px;border:2.5px dashed ${T.teal};border-radius:12px;flex-shrink:0">${ps.map((p) => pic(p, 54)).join('')}</div>`;
  const rows = sorts.map((s, i) => {
    st.key.push(`${st.keyNo++}. ${s.rule} (${s.a.map(pname).join(', ')} | ${s.b.map(pname).join(', ')})`);
    st.items.push(`sorted by ${s.rule}`);
    const groups = hrow(small('Group A', 15, 'font-weight:800') + group(s.a, 'a') + small('Group B', 15, 'font-weight:800') + group(s.b, 'b'), 8);
    return row1(i + 1, vcol(groups + hrow(small('Sam sorted by:', 16, 'font-weight:800') + fixedChips(`${pool}${i + 1}`, P.opts, P.opts.indexOf(s.rule), 'flex-wrap:nowrap'), 12), 8), `data-x7b-rule="${s.rule}"`);
  });
  return { html: partHead(st, P.lead) + list(rows, `data-tx-part="x7brule:${pool}"`), grow: true };
};

/** the prices of three things and a budget with exactly one pair that fits it (whole dollars) */
function budgetDraw(P, rng, avoid) {
  for (let t = 0; t < 4000; t++) {
    const its = take(rng, P.items.filter((x) => !avoid.has(x.name)), 3);
    if (its.length < 3) return null;
    const B = rng.pick(P.budgets);
    const pr = its.map((x) => x.lo + rng.int(0, x.hi - x.lo));
    if (new Set(pr).size < 3) continue;
    const pairs = [[0, 1], [0, 2], [1, 2]].filter(([a, b]) => pr[a] + pr[b] <= B);
    if (pairs.length !== 1) continue;
    const [a, b] = pairs[0];
    if (pr[a] + pr[b] < B - 2) continue; // the pair uses most of the money (not a guess by the smallest numbers alone)
    return { B, its, pr, pair: [a, b] };
  }
  return null;
}
GEN.x7bbudget = function (B, pool, lv, g, rng, ctx, st, n) {
  const P = B[pool];
  const at = places(rng, n, 3);
  const used = new Set();
  const rows = [];
  for (let i = 0; i < n; i++) {
    const d = budgetDraw(P, rng, used);
    if (!d) throw new Error(`curr-en-tx7b ${st.id}: no budget for row ${i + 1}`);
    d.its.forEach((x) => used.add(x.name));
    const pairText = ([a, b]) => `${d.its[a].name} and ${d.its[b].name}`;
    const right = pairText(d.pair);
    const wrong = [[0, 1], [0, 2], [1, 2]].filter((p) => p.join() !== d.pair.join()).map(pairText);
    const opts = placed(right, rng.shuffle(wrong), at[i]);
    st.key.push(`${st.keyNo++}. ${right} ($${d.pr[d.pair[0]]} + $${d.pr[d.pair[1]]} = $${d.pr[d.pair[0]] + d.pr[d.pair[1]]}, the family has $${d.B})`);
    st.items.push(`$${d.B}`);
    const tags = d.its.map((x, k) => `<span class="t2-word" data-dk-box data-x7b-tag="${d.pr[k]}" style="font-size:17px;line-height:22px;border:2.5px solid ${T.teal};border-radius:10px;padding:4px 10px;background:${T.cream}">${esc(x.name)}: $${d.pr[k]}</span>`).join('');
    const calc = esc(JSON.stringify({ budget: d.B, prices: d.its.map((x, k) => [x.name, d.pr[k]]) }));
    rows.push(row1(i + 1, vcol(ln(`The family has $${d.B}. Which two can they buy?`, ROW_IN - 4, FS[g]) + `<div style="display:flex;gap:10px;flex-wrap:wrap">${tags}</div>` + optItem(`${pool}${i + 1}`, opts, at[i], 330, 16, 'flex-direction:column;row-gap:4px'), 6), `data-x7b-budget="${calc}"`));
  }
  return { html: partHead(st, P.lead) + list(rows, `data-tx-part="x7bbudget:${pool}"`), grow: true };
};

/** steps to number in order, with pictures at the bank's size (TX4's order part draws them at 52 px: G1-899's bodies of
 * water need room to show how big each one is, review TX7b 2026-12-16); the same markup as TX4's order part */
GEN.x7border = function (B, pool, lv, g, rng, ctx, st) {
  const O = byCopy(B[pool].lists, ctx);
  const n = O.steps.length, PS = B[pool].pic || 52;
  let ord;
  for (let t = 0; t < 100; t++) { ord = rng.shuffle([...Array(n).keys()]); if (ord.some((x, i) => x !== i) && !(n > 3 && ord.every((x, i) => x === n - 1 - i))) break; }
  const rows = ord.map((si, r) => K.card(`<div style="display:flex;align-items:center;gap:14px;width:100%"><div data-c3-item="${pool}${r + 1}" data-c3-key="${si + 1}" style="line-height:0;flex-shrink:0">${K.box(40, 40)}</div>${O.pics ? (O.pics[si] ? pic(O.pics[si], PS) : `<span style="width:${PS}px;flex-shrink:0"></span>`) : ''}${ln(O.steps[si], ROW_IN - 40 - (O.pics ? PS + 12 : 0), FS[g])}</div>`, W, 'auto', '', 'display:flex;align-items:center;padding:3px 14px;flex:1 1 auto;'));
  st.key.push(`${st.keyNo}. ${O.head} ` + ord.map((si) => si + 1).join(', ') + ' (top to bottom)');
  st.keyNo++;
  st.items.push(O.head);
  const nums = Array.from({ length: n }, (_, i) => i + 1);
  return { html: partHead(st, `${O.head} Write ${nums.slice(0, -1).join(', ')} and ${n} in the boxes to put the ${O.what || 'steps'} in order.`) + list(rows, `data-tx-part="order:${pool}"`), grow: true };
};

/** a sort part whose bank names a card every copy must show (pin): that card's column draws only it and a window of the
 * column's other cards, a different window each copy (K-901: the vaccine card, review TX7b 2026-12-16) */
function pinCards(B, plan, copy) {
  const out = { ...B };
  for (const p of plan) {
    const [name, nn] = p.split(':');
    const S = B[name];
    if (!S || !S.pin || !Array.isArray(S.cards)) continue;
    const pinned = S.cards.find((c) => c.t === S.pin);
    const col = S.cards.filter((c) => c.c === pinned.c && c !== pinned);
    const need = Math.ceil(Number(nn) / S.cols.length) - 1;
    const keep = Array.from({ length: need }, (_, i) => col[((copy - 1) * need + i) % col.length]);
    out[name] = { ...S, cards: S.cards.filter((c) => c === pinned || c.c !== pinned.c || keep.includes(c)) };
  }
  return out;
}

/** Texas with numbered sites (lon, lat) and their key beside the map */
GEN.x7bmap = function (B, pool, lv, g, rng, ctx, st) {
  const P = B[pool];
  const w = 280, h = 262;
  const pts = TX2A.TEXAS.map(([a, b]) => TX2A.albersXY(a, b));
  const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]);
  const bx0 = Math.min(...xs), bx1 = Math.max(...xs), by0 = Math.min(...ys), by1 = Math.max(...ys);
  const k = Math.min((w - 8) / (bx1 - bx0), (h - 8) / (by1 - by0));
  const ox = (w - (bx1 - bx0) * k) / 2, oy = (h - (by1 - by0) * k) / 2;
  const T2 = ([x, y]) => [ox + (x - bx0) * k, oy + (y - by0) * k];
  const f1 = (v) => Math.round(v * 10) / 10;
  let s = `<path d="M${pts.map((p) => T2(p).map(f1).join(',')).join(' L')} Z" fill="#F2D3A5" stroke="#3A3530" stroke-width="2" stroke-linejoin="round"/>`;
  for (const S of P.sites) {
    const [x, y] = T2(TX2A.albersXY(S.lon, S.lat));
    s += `<g data-x7b-site="${S.n}"><circle cx="${f1(x)}" cy="${f1(y)}" r="11" fill="#FFFFFF" stroke="#B0452A" stroke-width="3"/><text x="${f1(x)}" y="${f1(y + 5.5)}" text-anchor="middle" font-family="Nunito, sans-serif" font-weight="800" font-size="15" fill="#3A3530">${S.n}</text></g>`;
  }
  const map = `<div data-dk-box style="line-height:0;flex-shrink:0"><svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" style="display:block" data-lcs-prim="sk-art" data-x7b-map="1">${s}</svg></div>`;
  const keyW = W - 32 - w - 16;
  const legend = P.sites.map((S) => `<div class="t2-read" data-dk-box data-x7b-key="${S.n}" style="width:${keyW}px;font-size:17px;line-height:23px"><b>${S.n}. ${esc(S.name)}:</b> ${esc(S.fossil)}</div>`).join('');
  st.items.push(P.title);
  return { html: K.card(`${map}<div style="display:flex;flex-direction:column;gap:8px">${head(P.title, 19)}${legend}</div>`, W, 'auto', `data-tx-part="${pool}" data-t2-text="1"`, 'display:flex;align-items:center;gap:16px;padding:8px 14px;') };
};

// the new parts join TX4's part table under names no other bank uses (a TX4 page is built exactly as before)
for (const [k, fn] of Object.entries(GEN)) {
  if (TX4.GEN[k] && TX4.GEN[k] !== fn) throw new Error(`curr-en-tx7b: the part ${k} is already a part`);
  TX4.GEN[k] = fn;
}

/* ================================================================ the bank's own faults, at load */
const NEEDS = (plan) => { const need = {}; for (const lv of [1, 2, 3]) for (const p of plan[lv] || []) { const [name, n] = p.split(':'); need[name] = Math.max(need[name] || 0, Number(n) || 1); } return need; };
let HAVE_PICTURES = true;
try { require('../../image-cache/resolve.js').manifest(); } catch (e) { HAVE_PICTURES = false; }
function bankFaults(bank = BANK) {
  // TX4 looks every picture up in the library: a drawn one (tx7b:) is checked here instead
  const f = TX4.bankFaults(bank).filter((x) => !/^no library picture tx7b:/.test(x));
  const lib = new Set();
  const drawn = (id, at, p) => { const n = ART.artName(p); if (n && !ART.NAMES.includes(n)) f.push(`${id} ${at}: no drawing ${p}`); if (n && !/=./.test(String(p))) f.push(`${id} ${at}: the drawing ${p} has no word for the teacher's key`); };
  const walkP = (id, o, at) => { if (typeof o === 'string') { if (/^tx7b:/.test(o)) drawn(id, at, o); return; } if (o && typeof o === 'object') for (const [k, v] of Object.entries(o)) walkP(id, v, at ? at + '.' + k : k); };
  for (const [id, B] of Object.entries(bank)) walkP(id, B, '');
  const libPic = (p) => { if (p && !/^tx7b:/.test(p)) lib.add(ppath(p)); };
  for (const [id, raw] of Object.entries(bank)) {
    const B = TX4.normBank(raw);
    if (!B.plan) continue;
    if (!/^(SCI|SS|HE|ELAR|D2)\./.test(B.lines || '')) f.push(`${id}: the lines do not start with a TEKS or C3 code`);
    // a pinned card: it is one of its sort's cards, and its column has cards enough for a window each copy
    for (const [name, P] of Object.entries(B)) if (P && P.pin) { const c = (P.cards || []).find((x) => x.t === P.pin); if (!c) f.push(`${id} ${name}: the pinned card “${P.pin}” is not a card`); else if (P.cards.filter((x) => x.c === c.c).length < 5) f.push(`${id} ${name}: too few cards beside the pinned one`); }
    for (const [name, n] of Object.entries(NEEDS(B.plan))) {
      const kind = name.replace(/\d+$/, ''), P = B[name];
      if (!/^x7b/.test(kind)) continue;
      if (!P) { f.push(`${id}: the plan names ${name}, the bank has none`); continue; }
      if (kind !== 'x7btwo' && kind !== 'x7bmap' && kind !== 'x7border' && !P.lead) f.push(`${id} ${name}: no heading`);
      if (kind === 'x7border') { if (!P.lists || P.lists.length < 1) f.push(`${id} ${name}: no list`); else P.lists.forEach((l) => { if (l.steps.length < 3) f.push(`${id} ${name}: a list of ${l.steps.length} steps`); if (new Set(l.steps).size !== l.steps.length) f.push(`${id} ${name}: a step twice`); if (!/[.:?!]$/.test(l.head)) f.push(`${id} ${name}: the heading “${l.head}” does not end a sentence`); (l.pics || []).forEach(libPic); }); if (!(P.pic >= 52 && P.pic <= 110)) f.push(`${id} ${name}: a picture size out of 52-110`); }
      if (kind === 'x7bgt') { const cards = typeof P.cards === 'string' ? (B[P.cards] || {}).cards : P.cards; if (!cards) { f.push(`${id} ${name}: no cards`); continue; } [0, 1].forEach((c) => { if (cards.filter((x) => x.c === c).length < Math.ceil(n / 2) + 1) f.push(`${id} ${name}: too few cards of group ${c}`); }); cards.forEach((x) => libPic(x.pic)); }
      if (kind === 'x7bpoles' && n > 4) f.push(`${id} ${name}: more rows than pairs of ends`);
      if (kind === 'x7bpicrow') { if (P.items.length < n) f.push(`${id} ${name}: ${P.items.length} pictures for ${n} rows`); P.items.forEach((x) => { if (!P.opts.includes(x.right)) f.push(`${id} ${name}: “${x.right}” is not an answer`); libPic(x.pic); }); if (new Set(P.items.map((x) => x.right)).size < P.items.length) f.push(`${id} ${name}: two pictures with one answer`); }
      if (kind === 'x7btwo') { if (!P.title || P.pics.length !== 2 || P.names.length !== 2) f.push(`${id} ${name}: two pictures with two names`); P.pics.forEach(libPic); }
      if (kind === 'x7bopt') {
        if (P.stories.length < 2) f.push(`${id} ${name}: one story for two copies`);
        P.stories.forEach((S) => { if (S.opts.length !== 3 || S.opts.some((o) => o.length > 24)) f.push(`${id} ${name} “${S.title}”: three short ideas`); if (S.opts.join('').length > 50) f.push(`${id} ${name} “${S.title}”: the three ideas do not fit one row of chips (${S.opts.join('').length} letters, 50 at most)`); [0, 1, 2].forEach((k) => { if (S.rows.filter((x) => x.right === k).length < 2) f.push(`${id} ${name} “${S.title}”: idea ${k + 1} has fewer than two cards`); }); if (S.rows.length < n + 1) f.push(`${id} ${name} “${S.title}”: ${S.rows.length} cards for ${n}`); });
      }
      if (kind === 'x7bgrid') {
        P.rows.forEach((r) => { libPic(r.pic); if (r.ans.length !== P.cols.length) f.push(`${id} ${name} ${r.name}: not one answer a column`); r.ans.forEach((a, ci) => { if (a == null) { if (!(r.notes && r.notes[ci])) f.push(`${id} ${name} ${r.name}: an empty cell without its note`); } else if (!P.cols[ci].opts.includes(a)) f.push(`${id} ${name} ${r.name}: “${a}” is not an answer of ${P.cols[ci].h}`); }); });
        if (n > P.rows.length) f.push(`${id} ${name}: ${P.rows.length} rows for ${n}`);
      }
      if (kind === 'x7bbal') { libPic(P.ref); P.items.forEach((x) => libPic(x.pic)); if (P.items.filter((x) => x.heavier).length < 2 || P.items.filter((x) => !x.heavier).length < 2) f.push(`${id} ${name}: too few heavier or lighter things`); }
      if (kind === 'x7brule') { P.sorts.forEach((s) => { if (!P.opts.includes(s.rule)) f.push(`${id} ${name}: “${s.rule}” is not an answer`); if (s.a.length !== 3 || s.b.length !== 3) f.push(`${id} ${name}: a group of more or fewer than three`); s.a.concat(s.b).forEach(libPic); }); if (new Set(P.sorts.map((s) => s.rule)).size < n) f.push(`${id} ${name}: fewer rules than rows`); }
      if (kind === 'x7bbudget') { const rng = require('../../lib/rng.js').makeRng('tx7b-budget-' + id); for (let t = 0; t < 30; t++) { const used = new Set(); for (let r = 0; r < n; r++) { const d = budgetDraw(P, rng, used); if (!d) { f.push(`${id} ${name}: a row without a budget`); break; } d.its.forEach((x) => used.add(x.name)); } } }
      if (kind === 'x7bmap') { P.sites.forEach((S) => { if (S.lon < -106.7 || S.lon > -93.5 || S.lat < 25.8 || S.lat > 36.5) f.push(`${id} ${name}: ${S.name} is not in Texas`); }); }
    }
  }
  if (HAVE_PICTURES) {
    const { fileUri } = require('../../image-cache/resolve.js');
    for (const p of lib) { const i = p.indexOf('/'); try { fileUri(p.slice(0, i), p.slice(i + 1)); } catch (e) { f.push('no library picture ' + p); } }
  }
  return f;
}
const FAULTS = bankFaults();
if (FAULTS.length) throw new Error('curr-en-tx7b bank: ' + FAULTS.slice(0, 60).join('; '));

/* ================================================================ the in-page checks */
/** TX4's in-page check, read for this batch's root */
const TX4_CHECK = '(' + TX4.tx4VerifyInPage.toString().replace(/c3-tx4-/g, 'c3-tx7b-').replace(/tx4Grade/g, 'tx7bGrade').replace(/curr-en-tx4/g, 'curr-en-tx7b') + ')()';
function tx7bVerifyInPage() {
  const f = [];
  const R = document.querySelector('[data-dk^="c3-tx7b-"]');
  if (!R) return ['no curr-en-tx7b root'];
  const rect = (e) => e.getBoundingClientRect();
  const inside = (a, b, m = 1) => a.left >= b.left - m && a.right <= b.right + m && a.top >= b.top - m && a.bottom <= b.bottom + m;
  // the two magnets of a pair side by side, apart; their letters N or S
  R.querySelectorAll('[data-x7b-faces]').forEach((row) => { const m = [...row.querySelectorAll('[data-x7b-magnet]')]; if (m.length !== 2) { f.push('a magnet row without two magnets'); return; } const a = rect(m[0]), b = rect(m[1]); if (b.left < a.right + 4) f.push('two magnets touch'); const [x, y] = row.dataset.x7bFaces.split(','); if (m[0].dataset.x7bMagnet[1] !== x || m[1].dataset.x7bMagnet[0] !== y) f.push('the facing ends are not the ends drawn'); });
  // a balance: both pictures inside it; the side named heavier hangs lower
  R.querySelectorAll('[data-x7b-bal]').forEach((b) => { const im = [...b.querySelectorAll('img, svg[data-tx7b-art]')].filter((e) => !e.closest('svg') || e.matches('svg[data-tx7b-art]')); const bb = rect(b); im.forEach((e) => { if (!inside(rect(e), bb)) f.push('a picture runs out of its balance'); }); if (im.length >= 2) { const lowL = rect(im[0]).top > rect(im[im.length - 1]).top; if (lowL !== (b.dataset.x7bBal === 'left')) f.push('the balance hangs the wrong way'); } });
  // a chart: every cell's answers inside the row's card
  R.querySelectorAll('[data-x7b-cell]').forEach((c) => { const card = c.closest('.l2-card'); if (card && !inside(rect(c), rect(card))) f.push('a chart cell runs out of its row'); });
  // the map: every site inside the map
  R.querySelectorAll('[data-x7b-map]').forEach((m) => { m.querySelectorAll('[data-x7b-site]').forEach((s) => { if (!inside(rect(s), rect(m))) f.push('a site runs out of the map'); }); });
  // price tags: one row of tags inside the card
  R.querySelectorAll('[data-x7b-tag]').forEach((t) => { const card = t.closest('.l2-card'); if (card && !inside(rect(t), rect(card))) f.push('a price tag runs out of its row'); });
  return f;
}

function makeTx7bType({ id, slug, i18n, printTitle, exerciseType }) {
  const g = GRADE(id);
  if (!BANK[id]) throw new Error('curr-en-tx7b: no bank for ' + id);
  return {
    id, slug, gradeBand: { k: 'K', g1: 'G1', g2: 'G2', g3: 'G3' }[g], assetClass: 'icon-placement', exerciseType,
    themeAxis: { applicable: false },
    onlyLocales: ['en'],
    difficulty: { 1: {}, 2: {}, 3: {} },
    i18n,
    ...(printTitle ? { printTitle } : {}),
    tx7b: true,
    build({ difficulty: lv, locale }, ctx) {
      const L = String(locale || 'en').slice(0, 2);
      if (L !== 'en') throw new Error(`${id}: printed in American English only (no ${locale} page; the type teaches a Texas TEKS line)`);
      const level = Number(lv) || 2;
      const B = typeBank(id);
      const out = withArt(() => TX4.buildPage(id, level, ctx.rng, ctx, pinCards(B, B.plan[level], vNo(ctx))));
      // a C3 line is not a TEKS line: its teacher-page heading says so (G3-967, review TX7b 2026-12-16)
      if (/^D2\./.test(B.lines || '')) out.teacher.forEach((t) => { if (t.label === 'Texas TEKS') t.label = 'C3 Framework'; });
      const title = (i18n.en && i18n.en.title) || id;
      return {
        bodyHtml: `<style>${DK.CSS}${X.CSS}</style><div class="dk-root" data-ws-content data-dk="c3-tx7b-${id.toLowerCase()}" data-c3-level="${level}" data-tx7b-grade="${g}"${g === 'k' ? ' data-t2-grade="k"' : ''} style="justify-content:space-between;gap:9px">${out.html}</div>`,
        meta: { level, ...out.meta },
        extraPages: [teacherPage(title, out.teacher)],
      };
    },
    levelSetWords(meta) { return (meta.items || []).map((x) => 'item:' + x); },
    async verify(page) {
      return [].concat(await page.evaluate(DK.dkVerifyInPage), await page.evaluate(X.K.c3VerifyInPage), await page.evaluate(TX4_CHECK), await page.evaluate(tx7bVerifyInPage));
    },
  };
}
function typeBank(id) {
  if (!BANK[id]) throw new Error('curr-en-tx7b: no bank for ' + id);
  return TX4.normBank(BANK[id]);
}

module.exports = { makeTx7bType, bankFaults, typeBank, tx7bVerifyInPage, TX4_CHECK, GRADE, budgetDraw, POLE_OPTS };
