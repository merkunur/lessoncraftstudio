/**
 * curr-en-tx5.js — the factory of the English Texas batch TX5 (Daily Teaching System, 2026-12-15): the last 20 K-3 TEKS
 * lines nothing taught yet, found when the TEKS statements without lettered parts began to count
 * (lcs-stage-d/stage-f/curr-en/tx5/LINES-TX5.md: math, ELAR, science, social studies, health). Ids K-849 …, G1-895 …,
 * G2-881 …, G3-949 …. American English only (another locale refuses); themeless; PDF only. Every text, fact and picture
 * stands in the banks data/curr-en/tx5-k.js, tx5-g1.js, tx5-g2.js, tx5-g3.js (merged by data/curr-en/tx5.js): one entry
 * per type, with its parts and its plan (which part each level shows).
 *
 * The page is built by the TX4 factory (curr-en-tx4.js: buildPage with this batch's own bank; its parts: a box to learn
 * from, cards to sort, problems with three answers, picture choices, matches, steps to number, a text with its
 * questions, a place to write or draw, a talk card, a form, a checklist), which is not changed. Three kinds of part are
 * new here and are added to the TX4 part table under names no TX4 bank uses (a TX4 page never reaches them):
 *   learncoins  the four U.S. coins at their real size (the fronts drawn for dk-social-1, reviewed there), each with its
 *               name and one thing to look for (the teacher reads it)
 *   coinname    a coin at its real size; the child circles its name (penny, nickel, dime, quarter: always in that order)
 *   coinpick    the teacher names a coin; the child circles it among three coins at their real size
 *   cointray    a tray of eight mixed coins; how many of each kind the teacher names (1 to 4; counted, never valued)
 *   cursive     questions printed, each with ruled rows to answer in joined cursive (the G3-401 family's font, ruling and
 *               x-height: us-trad, us3, X 16); level 1 shows a gray model answer to trace first; no key
 *   writelog    a reading log the child keeps over weeks: its columns, one model entry, empty rows to fill (no key)
 *   learnp      the box to learn from with a picture beside each line (K-851: a symbol of what each person did); with
 *               names, a strip of the pictures alone, each with the name the child circles (a level without the box)
 *
 * Pictures the library does not have are drawn in curr-en-tx5-art.js (review TX5, 2026-12-16); a bank names one as
 * 'tx5art:<name>=<word>', and while a TX5 page is built the kit's picture box draws it inline in place of a library file.
 *
 * Kindergarten: the teacher reads the box, every card, every question and every answer aloud. Grades 1-3: the child reads.
 * Every page runs dk-kinder's page check (the stack 620-740 px, nothing colliding or running out of its card), the DE-3c
 * check, TX4's in-page check (read for this batch's root) and tx5VerifyInPage below (coins at their real size, the
 * cursive rows and their font). Gate: qa/verify-curr-en-tx5.js.
 */
'use strict';
const DK = require('./dk-kinder.js');
const X = require('./curr-en-t3-kit.js');
const TX4 = require('./curr-en-tx4.js');
const A1 = require('./dk-social-1-art.js');
const CW = require('../../templates/components-b6/cursive-writing.js');
const SR = require('../../primitives/school-ruling.js');
const BANK = require('../../data/curr-en/tx5.js');
const ART = require('./curr-en-tx5-art.js');
const LK = require('./lit-de-3c-kit.js');
const { K, T, W, IW, esc, vNo, chipItem, block, places, placed, teacherPage } = X;

const GRADE = TX4.GRADE;
const take = (rng, a, n) => rng.shuffle(a.slice()).slice(0, n);
const byCopy = (list, ctx, off = 0) => list[(vNo(ctx) - 1 + off) % list.length];
const head = (s, size = 17) => K.head(s, '', `font-size:${size}px;line-height:${size + 4}px`);
const ln = (text, w, size) => `<span class="t2-read" data-dk-box data-tx-line="1" style="width:${Math.round(w)}px;font-size:${size}px;line-height:${size + 6}px;display:inline-block">${esc(text)}</span>`;
const row1 = (n, inner, attrs = '') => K.card(`<div style="display:flex;align-items:center;gap:12px;width:100%">${K.num(n)}${inner}</div>`, W, 'auto', attrs, 'display:flex;align-items:center;padding:5px 14px;flex:1 1 auto;');
const list = (rows, attrs, gap = 6) => `<div ${attrs} style="display:flex;flex-direction:column;gap:${gap}px;flex:1 1 auto;width:${W}px">${rows.join('')}</div>`;
const partHead = (st, s) => (st.numbered ? X.part(++st.partNo, s, 17) : X.lead(s, 17));
const word = (s, size = 22, extra = '') => `<span class="t2-word" data-dk-box style="font-size:${size}px;line-height:${size + 6}px;${extra}">${esc(s)}</span>`;
const small = (s, size = 14, extra = '') => K.small(s, '', `font-size:${size}px;line-height:${size + 4}px;${extra}`);
const hrow = (inner, gap = 10, extra = '') => `<div style="display:flex;align-items:center;gap:${gap}px;${extra}">${inner}</div>`;
const vcol = (inner, gap = 5, extra = '') => `<div style="display:flex;flex-direction:column;gap:${gap}px;align-items:flex-start;${extra}">${inner}</div>`;
const calcAttr = (o) => `data-tx-calc="${esc(JSON.stringify(o))}"`;
const fixedChips = (id, words, rightIdx, extra = '') => chipItem(id, words, rightIdx, extra).replace('<div data-c3-item=', '<div data-tx-fixed="1" data-c3-item=');
const ROW_IN = IW - 28 - 12;

/* ================================================================ drawn pictures */
/** run fn with the kit's picture box drawing 'tx5art:' pictures inline (only for the length of one TX5 build: every other
 * page, and every library picture of this one, is drawn exactly as before) */
function withArt(fn) {
  const orig = LK.picBox;
  LK.picBox = (p, size, attrs, style) => (ART.artName(p) ? ART.artBox(p, size, attrs) : orig(p, size, attrs, style));
  try { return fn(); } finally { LK.picBox = orig; }
}
const anyPic = (p, size) => (ART.artName(p) ? ART.artBox(p, size) : X.picture(String(p).split('=')[0], size));

/* ================================================================ the coins */
/** the four U.S. coins in the order a child learns them (and the chips stand in), with their minted diameters (mm) */
const COINS = ['penny', 'nickel', 'dime', 'quarter'];
const MM = { penny: 19.05, nickel: 21.21, dime: 17.91, quarter: 24.26 };
const coinPx = (k) => Math.round((MM[k] / 25.4) * 96 * 10) / 10;
/** one coin's front at its real size (96 px to the inch); uid keeps its LIBERTY path id its own on the page */
function coinSvg(k, st) {
  const px = coinPx(k);
  st.coinUid = (st.coinUid || 0) + 1;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${px}" height="${px}" viewBox="0 0 ${px} ${px}" style="display:block;flex-shrink:0" data-lcs-prim="sk-art" data-tx5-coin="${k}" data-tx5-mm="${MM[k]}">${A1.usCoin(k, px / 2 - 2, 'c5' + st.coinUid)}</svg>`;
}
const coinBox = (k, st) => `<span data-dk-box style="display:block;flex-shrink:0;line-height:0">${coinSvg(k, st)}</span>`;
const coinOpt = (k, right, st) => `<span class="t2-pick" data-dk-box data-c3-opt="${k}" data-c3-right="${right ? 1 : 0}" style="padding:5px;line-height:0">${coinSvg(k, st)}</span>`;
const plural = (k) => (k === 'penny' ? 'pennies' : k + 's');

/** kinds for n rows: at most two of a kind, at least three kinds (or n), never the same kind twice in a row */
function coinKinds(rng, n) {
  for (let t = 0; t < 400; t++) {
    const ks = Array.from({ length: n }, () => rng.pick(COINS));
    const c = {}; ks.forEach((k) => { c[k] = (c[k] || 0) + 1; });
    if (Object.values(c).some((x) => x > 2) || Object.keys(c).length < Math.min(n, 3) || ks.some((k, i) => i && k === ks[i - 1])) continue;
    return ks;
  }
  throw new Error('curr-en-tx5: no coin rows');
}

const GEN = {};
/** the four coins with their names (the teacher reads each name and what to look for) */
GEN.learncoins = function (B, pool, lv, g, rng, ctx, st) {
  const P = B[pool];
  const cells = COINS.map((k) => `<div data-tx5-keycoin="${k}" style="display:flex;flex-direction:column;align-items:center;gap:2px;flex:1 1 0">${hrow(coinBox(k, st), 0, `height:${Math.ceil(coinPx('quarter'))}px`)}${word(k, 21)}${small(P.clues[k], 14)}</div>`).join('');
  // (a little tighter than the other boxes: the nickel's label takes two lines, review TX5)
  return { html: K.card(`<div style="display:flex;flex-direction:column;gap:2px;width:100%">${head(P.title, 18)}<div style="display:flex;align-items:flex-start;justify-content:space-around;width:100%">${cells}</div></div>`, W, 'auto', `data-tx-part="${pool}" data-t2-text="1"`, 'display:flex;padding:5px 14px;') };
};
/** a coin; the child circles its name (the four names always in the same order: a fixed row) */
GEN.coinname = function (B, pool, lv, g, rng, ctx, st, n) {
  const P = B[pool];
  const ks = coinKinds(rng, n);
  const rows = ks.map((k, i) => {
    st.key.push(`${st.keyNo++}. ${k}`);
    st.items.push(k);
    return row1(i + 1, hrow(hrow(coinBox(k, st), 0, `width:${Math.ceil(coinPx('quarter'))}px;justify-content:center`) + fixedChips(`${pool}${i + 1}`, COINS, COINS.indexOf(k), 'margin-left:auto;flex-wrap:nowrap'), 14, 'width:100%'), `data-tx5-ask="name"`);
  });
  return { html: partHead(st, P.lead) + list(rows, `data-tx-part="coinname:${pool}"`), grow: true };
};
/** the teacher names a coin; three coins of three kinds, the named one among them */
GEN.coinpick = function (B, pool, lv, g, rng, ctx, st, n) {
  const P = B[pool];
  const ks = take(rng, COINS, n);
  const at = places(rng, n, 3);
  const rows = ks.map((k, i) => {
    const opts = placed(k, take(rng, COINS.filter((x) => x !== k), 2), at[i]);
    st.key.push(`${st.keyNo++}. the ${k}`);
    st.items.push(k);
    const item = `<div data-c3-item="${pool}${i + 1}" data-c3-key="${k}" style="display:flex;align-items:center;gap:26px;margin-left:auto;flex-shrink:0">${opts.map((o, j) => coinOpt(o, j === at[i], st)).join('')}</div>`;
    return row1(i + 1, hrow(ln(`Circle the ${k}.`, 190, 18) + item, 14, 'width:100%'), `data-tx5-ask="${k}"`);
  });
  return { html: partHead(st, P.lead) + list(rows, `data-tx-part="coinpick:${pool}"`), grow: true };
};
/** a tray of eight mixed coins; how many of the kinds the teacher names (1 to 4 of each kind: counted, never valued) */
GEN.cointray = function (B, pool, lv, g, rng, ctx, st, n) {
  const P = B[pool];
  let counts, asked;
  for (let t = 0; t < 400; t++) {
    counts = {}; COINS.forEach((k) => { counts[k] = 1 + rng.int(0, 3); });
    if (COINS.reduce((a, k) => a + counts[k], 0) !== 8) continue;
    asked = take(rng, COINS, n);
    if (new Set(asked.map((k) => counts[k])).size < Math.min(n, 2)) continue;
    break;
  }
  const tray = rng.shuffle(COINS.flatMap((k) => Array(counts[k]).fill(k)));
  for (let t = 0; t < 50 && tray.some((k, i) => i && k === tray[i - 1]); t++) rng.shuffle(tray);
  const trayHtml = K.card(`<div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-around;row-gap:8px;width:100%" data-tx5-tray="${esc(JSON.stringify(counts))}">${tray.map((k) => `<span data-dk-box data-tx5-traycoin="${k}" style="flex:0 0 24%;line-height:0;display:flex;justify-content:center">${coinSvg(k, st)}</span>`).join('')}</div>`, W, 'auto', 'data-tx5-traycard="1"', `display:flex;padding:8px 14px;border:3px solid ${T.teal};`);
  const opts = ['1', '2', '3', '4'];
  const rows = asked.map((k, i) => {
    st.key.push(`${st.keyNo++}. ${counts[k]} ${counts[k] === 1 ? k : plural(k)}`);
    st.items.push(plural(k));
    return row1(i + 1, hrow(ln(`How many ${plural(k)}?`, 260, 18) + fixedChips(`${pool}${i + 1}`, opts, opts.indexOf(String(counts[k])), 'margin-left:auto'), 14, 'width:100%'), `data-tx5-ask="${k}" ${calcAttr({ kind: k })}`);
  });
  return { html: partHead(st, P.lead) + trayHtml + list(rows, `data-tx-part="cointray:${pool}"`), grow: true };
};

/* ================================================================ cursive answers (the G3-401 family's font and ruling) */
const CUR = { unit: 'us-trad', kind: 'us3', X: 16, marginX: 34 };
const curGeom = () => SR.rulingGeometry({ unit: CUR.unit, kind: CUR.kind, X: CUR.X, cap: true });
/** the width a cursive line needs (the copy face's own estimate: 0.62 em a character) */
const cursiveW = (s) => [...s].length * 0.62 * curGeom().fs;
const CUR_ROOM = IW - CUR.marginX - 16 - 8;
GEN.cursive = function (B, pool, lv, g, rng, ctx, st) {
  const P = B[pool], L = P.lv[lv];
  const geom = curGeom();
  st.open.push(L.accept);
  const rowsHtml = (k0, nrows, model) => Array.from({ length: nrows }, (_, r) => CW.cwRow({ kind: CUR.kind, unit: CUR.unit, geom, w: IW, marginX: CUR.marginX, row: k0 + r,
    inner: r === 0 && model ? CW.cwText({ unit: CUR.unit, text: model, fs: geom.fs, yB: geom.yB, left: CUR.marginX + 12, role: 'trace' }) : '' })).join('<div style="height:4px"></div>');
  const parts = [];
  let rowNo = 0;
  if (L.model) {
    const M = byCopy(P.models, ctx);
    st.items.push(M.q);
    parts.push(`<div data-tx5-cq="model" style="display:flex;flex-direction:column;gap:3px">${head(M.q, 17)}${small('Trace the answer in cursive. Then write it again on the next line.', 15, 'font-weight:800')}${rowsHtml(rowNo, 2, M.a)}</div>`);
    rowNo += 2;
  }
  // the questions: this copy's own window of the pool first (two copies never ask the same questions by chance)
  const qs = P.qs;
  const start = ((vNo(ctx) - 1) * L.n + (lv - 1) * 2) % qs.length;
  const items = rng.shuffle(Array.from({ length: L.n }, (_, i) => qs[(start + i) % qs.length]));
  items.forEach((x) => {
    st.items.push(x.q);
    const hint = L.starters ? small(`Start with: ${x.start} …`, 15) : '';
    parts.push(`<div data-tx5-cq="${esc(x.q)}" style="display:flex;flex-direction:column;gap:3px">${head(x.q, 17)}${hint}${rowsHtml(rowNo, L.rows, null)}</div>`);
    rowNo += L.rows;
  });
  const lead = (L.lead || P.lead);
  return { html: CW.cwFontFace(CUR.unit) + block(`${head(lead, 17)}<div style="display:flex;flex-direction:column;gap:8px;flex:1 1 auto;justify-content:space-around">${parts.join('')}</div>`, `data-t2-record="1" data-tx-part="cursive:${pool}" data-tx5-rows="${rowNo}"`, true, 'l2-card', 'justify-content:flex-start;') };
};

/* ================================================================ a reading log */
GEN.writelog = function (B, pool, lv, g, rng, ctx, st) {
  const P = B[pool], L = P.lv[lv];
  st.open.push(L.accept);
  const cols = L.cols;
  const lineH = 36;
  const cell = (inner, w, extra = '') => `<div style="width:${w}px;box-sizing:border-box;padding:3px 5px;border-right:1.5px solid ${T.teal};display:flex;flex-direction:column;justify-content:center;${extra}">${inner}</div>`;
  const rowDiv = (inner, extra = '') => `<div style="display:flex;width:${IW}px;border-bottom:1.5px solid ${T.teal};${extra}">${inner}</div>`;
  const header = rowDiv(cols.map((c) => cell(small(c.label, 15, 'font-weight:800'), c.w)).join(''), `background:${T.cream}`);
  const model = L.model ? rowDiv(cols.map((c, i) => cell(`<span class="t2-read" data-dk-box style="width:${c.w - 12}px;font-size:16px;line-height:20px;color:#5A5348">${esc(L.model[i])}</span>`, c.w)).join(''), 'background:#F6F3EC') : '';
  const empty = Array.from({ length: L.rows }, () => rowDiv(cols.map((c) => cell(K.writeRows(L.lines || 2, c.w - 10, lineH, 2), c.w)).join(''))).join('');
  const tag = L.model ? small(L.modelTag || 'The first row is a model entry.', 14, `color:${T.teal};font-weight:800`) : '';
  return { html: block(`${head(L.title, 17)}${tag}<div data-tx5-log="1" style="display:flex;flex-direction:column;border:1.5px solid ${T.teal};border-bottom:none;border-right:none;width:${IW}px;box-sizing:border-box">${header}${model}${empty}</div>`, `data-t2-record="1" data-tx-part="writelog:${pool}"`, true, 'l2-card', 'justify-content:flex-start;') };
};

/* ================================================================ a box to learn from, a picture beside each line */
GEN.learnp = function (B, pool, lv, g) {
  const L = B.learn, P = B[pool];
  const size = g === 'k' ? 17 : 16, lh = size + 7, ps = P.size || 56;
  const rows = L.lines.map((l, i) => hrow(anyPic(P.pics[i], ps) + `<div class="t2-read" data-dk-box data-t2-line="${i + 1}" style="width:${W - 32 - ps - 12}px;font-size:${size}px;line-height:${lh}px">${esc(l)}</div>`, 12)).join('');
  const title = `<span class="t2-title" data-dk-box data-t2-texttitle="1" style="font-size:${size + 4}px;line-height:${size + 9}px">${esc(P.title || L.title)}</span>`;
  // a strip (a level without the box): the pictures in a row, each with the name the child circles
  if (P.names) {
    const cells = P.pics.map((p, i) => `<div style="display:flex;flex-direction:column;align-items:center;gap:2px;flex:1 1 0">${anyPic(p, ps)}${word(P.names[i], 18)}</div>`).join('');
    return { html: K.card(`<div style="display:flex;flex-direction:column;gap:4px;width:100%">${title}<div style="display:flex;justify-content:space-around;width:100%">${cells}</div></div>`, W, 'auto', `data-tx-part="${pool}" data-t2-text="1"`, 'display:flex;padding:8px 14px;') };
  }
  return { html: K.card(`<div style="display:flex;flex-direction:column;gap:${P.gap || 4}px">${title}${rows}</div>`, W, 'auto', `data-tx-part="${pool}" data-t2-text="1"`, 'display:flex;padding:8px 14px;') };
};

// the new parts join TX4's part table under names no TX4 bank uses (a TX4 page is built exactly as before)
for (const [k, fn] of Object.entries(GEN)) {
  if (TX4.GEN[k] && TX4.GEN[k] !== fn) throw new Error(`curr-en-tx5: the part ${k} is already a TX4 part`);
  TX4.GEN[k] = fn;
}

/* ================================================================ the bank's own faults, at load */
const NEEDS = (plan) => { const need = {}; for (const lv of [1, 2, 3]) for (const p of plan[lv] || []) { const [name, n] = p.split(':'); need[name] = Math.max(need[name] || 0, Number(n) || 1); } return need; };
function bankFaults(bank = BANK) {
  // TX4 looks every picture up in the library: a drawn one (tx5art:) is checked here instead
  const f = TX4.bankFaults(bank).filter((x) => !/^no library picture tx5art:/.test(x)).map((x) => x.replace(/^curr-en-tx4/, 'curr-en-tx5'));
  const drawn = (id, at, p) => { const n = ART.artName(p); if (n && !ART.NAMES.includes(n)) f.push(`${id} ${at}: no drawing ${p}`); if (n && !/=./.test(String(p))) f.push(`${id} ${at}: the drawing ${p} has no word for the teacher's key`); };
  const walkP = (id, o, at) => { if (typeof o === 'string') { if (/^tx5art:/.test(o)) drawn(id, at, o); return; } if (o && typeof o === 'object') for (const [k, v] of Object.entries(o)) walkP(id, v, at ? at + '.' + k : k); };
  for (const [id, B] of Object.entries(bank)) walkP(id, B, '');
  for (const [id, B] of Object.entries(bank)) {
    if (!B.plan) continue;
    for (const [name, n] of Object.entries(NEEDS(B.plan))) {
      const kind = name.replace(/\d+$/, ''), P = B[name];
      if (!P) continue;
      if (kind === 'learnp') { if (!B.learn || !P.pics || P.pics.length !== B.learn.lines.length) f.push(`${id} ${name}: not one picture for each line of the box`); }
      if (kind === 'learncoins') { if (!P.title || COINS.some((k) => !(P.clues && P.clues[k]))) f.push(`${id} ${name}: a coin without its clue`); }
      if (/^coin(name|pick|tray)$/.test(kind)) { if (!P.lead) f.push(`${id} ${name}: no heading`); if (kind === 'coinpick' && n > 4) f.push(`${id} ${name}: more rows than kinds of coins`); }
      if (kind === 'cursive') {
        for (const lv of [1, 2, 3]) { const L = P.lv[lv]; if (!B.plan[lv].some((x) => x.split(':')[0] === name)) continue; if (!L || !L.n || !L.rows || !L.accept) f.push(`${id} ${name}: level ${lv} without its questions, rows or key`); else if (P.qs.length < 2 * L.n) f.push(`${id} ${name}: ${P.qs.length} questions for two copies of ${L.n}`); }
        (P.models || []).forEach((M) => { if (cursiveW(M.a) > CUR_ROOM) f.push(`${id} ${name}: the model “${M.a}” runs past one row`); if (/[<>&]/.test(M.a)) f.push(`${id} ${name}: the model “${M.a}” is not a cursive literal`); });
        P.qs.forEach((x) => { if (!x.q || !x.start) f.push(`${id} ${name}: a question without its starter`); });
        if (!(P.models || []).length && [1, 2, 3].some((lv) => P.lv[lv] && P.lv[lv].model)) f.push(`${id} ${name}: a model level without models`);
      }
      if (kind === 'writelog') {
        for (const lv of [1, 2, 3]) { const L = P.lv[lv]; if (!B.plan[lv].some((x) => x.split(':')[0] === name)) continue; if (!L || !L.cols || !L.rows || !L.accept || !L.title) { f.push(`${id} ${name}: level ${lv} without columns, rows, a title or a key`); continue; } const w = L.cols.reduce((a, c) => a + c.w, 0); if (w !== IW) f.push(`${id} ${name}: level ${lv} columns ${w} px wide (${IW})`); if (L.model && L.model.length !== L.cols.length) f.push(`${id} ${name}: level ${lv} model entry does not fill the columns`); }
      }
    }
  }
  return f;
}
const FAULTS = bankFaults();
if (FAULTS.length) throw new Error('curr-en-tx5 bank: ' + FAULTS.slice(0, 60).join('; '));

/* ================================================================ the in-page checks */
/** TX4's in-page check, read for this batch's root */
const TX4_CHECK = '(' + TX4.tx4VerifyInPage.toString().replace(/c3-tx4-/g, 'c3-tx5-').replace(/tx4Grade/g, 'tx5Grade').replace(/curr-en-tx4/g, 'curr-en-tx5') + ')()';
function tx5VerifyInPage() {
  const f = [];
  const R = document.querySelector('[data-dk^="c3-tx5-"]');
  if (!R) return ['no curr-en-tx5 root'];
  const rect = (e) => e.getBoundingClientRect();
  // a coin at its real size (96 px to the inch), within a pixel
  R.querySelectorAll('svg[data-tx5-coin]').forEach((s) => { const want = (Number(s.dataset.tx5Mm) / 25.4) * 96, w = rect(s).width; if (Math.abs(w - want) > 1.2) f.push(`a ${s.dataset.tx5Coin} drawn ${w.toFixed(1)} px wide (real size ${want.toFixed(1)})`); });
  // the coins of a tray never touch one another
  const tc = [...R.querySelectorAll('[data-tx5-traycoin] svg')].map(rect);
  tc.forEach((a, i) => tc.slice(i + 1).forEach((b) => { if (Math.min(a.right, b.right) - Math.max(a.left, b.left) > 0 && Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > 0) f.push('two coins of the tray overlap'); }));
  // cursive: every row 56 px or more, every model in the cursive font and inside its row
  R.querySelectorAll('.cw-row').forEach((r) => { if (rect(r).height < 56) f.push(`a cursive row ${Math.round(rect(r).height)} px tall (56 or more)`); if (rect(r).right > rect(R).right + 1) f.push('a cursive row runs out of the page'); });
  R.querySelectorAll('[data-lcs-cursive]').forEach((t) => { const a = rect(t), b = rect(t.closest('.cw-row')); if (a.right > b.right + 1 || a.left < b.left - 1) f.push(`a cursive model runs out of its row: "${t.textContent}"`); if (getComputedStyle(t).fontFamily.indexOf('LCS Cursive') < 0) f.push('a cursive model not in the cursive font'); });
  if (R.querySelector('[data-lcs-cursive]') && !document.fonts.check("30px 'LCS Cursive us-trad'")) f.push('the cursive font is not loaded');
  // a log: every column inside the page, every cell at least one writing row
  R.querySelectorAll('[data-tx5-log]').forEach((lg) => { if (rect(lg).right > rect(R).right + 1) f.push('the reading log runs out of the page'); });
  return f;
}

/** the words a level set lists for a page: the items it shows */
function makeTx5Type({ id, slug, i18n, printTitle, exerciseType }) {
  const g = GRADE(id);
  if (!BANK[id]) throw new Error('curr-en-tx5: no bank for ' + id);
  return {
    id, slug, gradeBand: { k: 'K', g1: 'G1', g2: 'G2', g3: 'G3' }[g], assetClass: 'icon-placement', exerciseType,
    themeAxis: { applicable: false },
    onlyLocales: ['en'],
    difficulty: { 1: {}, 2: {}, 3: {} },
    i18n,
    ...(printTitle ? { printTitle } : {}),
    tx5: true,
    build({ difficulty: lv, locale }, ctx) {
      const L = String(locale || 'en').slice(0, 2);
      if (L !== 'en') throw new Error(`${id}: printed in American English only (no ${locale} page; the type teaches a Texas TEKS line)`);
      const level = Number(lv) || 2;
      const out = withArt(() => TX4.buildPage(id, level, ctx.rng, ctx, typeBank(id)));
      const title = (i18n.en && i18n.en.title) || id;
      return {
        bodyHtml: `<style>${DK.CSS}${X.CSS}</style><div class="dk-root" data-ws-content data-dk="c3-tx5-${id.toLowerCase()}" data-c3-level="${level}" data-tx5-grade="${g}"${g === 'k' ? ' data-t2-grade="k"' : ''} style="justify-content:space-between;gap:9px">${out.html}</div>`,
        meta: { level, ...out.meta },
        extraPages: [teacherPage(title, out.teacher)],
      };
    },
    levelSetWords(meta) { return (meta.items || []).map((x) => 'item:' + x); },
    async verify(page) {
      return [].concat(await page.evaluate(DK.dkVerifyInPage), await page.evaluate(X.K.c3VerifyInPage), await page.evaluate(TX4_CHECK), await page.evaluate(tx5VerifyInPage));
    },
  };
}
function typeBank(id) {
  if (!BANK[id]) throw new Error('curr-en-tx5: no bank for ' + id);
  return TX4.normBank(BANK[id]);
}

module.exports = { makeTx5Type, bankFaults, typeBank, tx5VerifyInPage, TX4_CHECK, GRADE, COINS, MM, coinPx, cursiveW, CUR, CUR_ROOM };
