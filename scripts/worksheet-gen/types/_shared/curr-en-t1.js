/**
 * curr-en-t1.js — the English C3 batch T1 (Daily Teaching System, 2026-12-14): the worksheet types the US curriculum
 * still needed after the coordinator's triage of every open Common Core / NGSS / C3 / NHES objective of grades K-3.
 *
 *   G2-756 t1-hundreds    Hundreds: 100 to 900                       2.NBT.A.1.b
 *   G3-785 t1-unitsq      Measure Area With Unit Squares             3.MD.C.5.a, 3.MD.C.5.b
 *   G3-786 t1-split       Split a Rectangle to Find Its Area         3.MD.C.7.c
 *   K-752  t1-boat        What Must the Boat Do?                     K-2-ETS1-1
 *   G2-757 t1-cleanup     Who Does What on Clean-Up Day?             D2.Civ.6.K-2
 *   G3-787 .. G3-801      social studies (civics, economics, geography, history)   see TYPES below
 *   G2-758, G2-759        health (influences on others; steps to a goal)
 *   G3-802 .. G3-820      health (healthy body and choices; safe, kind and ready to help)
 *
 * Built on the Batch S3 page (dk-social-3.js: its CSS, its layout kit and its page checks, which in turn run the Batch K,
 * G1, SK, S1 and S2 checks). Each T1 mode is added to the S3 modes table at load time (the S3 pages and modes are not
 * changed), and each type gets the T1 page checks on top. English (American) only; themeless; PDF only (the S3 family
 * has no screen version). CLOSED items carry their one answer as data-dk-answer (never printed); the gate
 * qa/verify-curr-en-t1.js re-derives each from its own tables. RECORD parts hold no answer.
 */
'use strict';
const S3 = require('./dk-social-3.js');
const S1 = require('./dk-social-1.js');
const DK = require('./dk-kinder.js');
const G = require('./dk-g1.js');
const ART = require('./curr-en-t1-art.js');
const B = require('../../data/curr-en/t1.js');
const baseTenBlocks = require('../../primitives/base-ten.js');

const W = 675;
const { scene, txt, q, pick, letterBadge, frames, matchRows } = S3.kit;
const { box, col, row, grow, lineBox, frameLine, numBox, esc, f1, pic, labelledDraw } = G.kit;
const { placesFor, patterned, derange } = DK;
const MODES = S3.MODES;

/* ================================================================ the T1 layout kit */
const white = (inner, attrs = '', style = '') => box('dk-tile dk-tile--white', W, 'auto', inner, attrs, 'padding:6px 14px;flex-shrink:0;' + style);
const cream = (inner, attrs = '', style = '') => box('dk-tile', W, 'auto', inner, attrs, 'padding:6px 10px;' + style);
const say = (t, w, fs = 17, attrs = '', style = '') => txt(t, w, attrs, 's3-text', `font-size:${fs}px;line-height:${fs + 5}px${style ? ';' + style : ''}`);
/** a group the child circles ONE of (data-g1-one: the G1 page check holds it to one right) */
const oneOf = (item, opts, right, fs = 17, attrs = '', dir = 'row', wrapW = 0) => `<div class="dk-row" data-g1-one="1" data-dk-item="${esc(item)}"${attrs ? ' ' + attrs : ''} style="gap:${wrapW ? 5 : 8}px;${typeof dir === 'number' ? `flex-direction:row;flex-wrap:wrap;width:${dir}px;row-gap:5px;justify-content:flex-start` : `flex-direction:${dir}`};align-items:${dir === 'column' ? 'flex-start' : 'center'};flex-shrink:0">` +
  opts.map((o) => pick(o, o === right ? 'right' : 'no', `data-t1-opt="${esc(o)}" style="font-size:${fs}px;line-height:${fs + 4}px;padding:3px ${fs > 15 ? 13 : 9}px${wrapW ? `;white-space:normal;width:${wrapW}px;justify-content:flex-start;text-align:left;border-radius:14px` : ''}"`)).join('') + '</div>';
/** a group the child circles EVERY right one of (data-t1-some: the T1 page check wants one right and one not at least) */
const someOf = (item, opts, rights, fs = 15, w = 300) => `<div data-t1-some="1" data-dk-item="${esc(item)}" style="display:flex;flex-direction:column;gap:5px;align-items:flex-start;flex-shrink:0">` +
  opts.map((o) => `<span class="s3-pick" data-dk-box data-t1-opt="${esc(o)}" data-dk-answer="${rights.includes(o) ? 'right' : 'no'}" style="font-size:${fs}px;line-height:${fs + 4}px;white-space:normal;justify-content:flex-start;text-align:left;border-radius:14px;width:${w}px;padding:3px 10px">${esc(o)}</span>`).join('') + '</div>';
/** picks the child circles for a record (no answer: nothing is right or wrong) */
const recPicks = (opts, fs = 15) => row(opts.map((w0) => `<span class="s3-pick" data-dk-box data-t1-record="1" style="font-size:${fs}px">${esc(w0)}</span>`).join(''), 8, 'flex-wrap:wrap;justify-content:flex-start;row-gap:6px');
/** a numbered row of a page: its badge, its text and its choices; `under` goes below (a writing line) */
const itemRow = (n, key, textHtml, choiceHtml, under = '', minH = 54, attrs = '') => box('dk-tile dk-tile--white', W, 'auto',
  col(row(letterBadge(String(n)) + textHtml + '<span style="flex:1 1 auto"></span>' + choiceHtml, 10, 'align-items:center;width:100%;justify-content:flex-start') + under, 4, 'align-items:flex-start;width:100%'),
  `data-t1-row="${esc(key)}"${attrs ? ' ' + attrs : ''}`, `padding:5px 12px;flex:1 0 auto;min-height:${minH}px;justify-content:center`);
/** the rows container: it grows to the page and the rows share the room */
const rowsBox = (rows, gap = 6) => `<div style="display:flex;flex-direction:column;gap:${gap}px;flex:1 0 auto">${rows.join('')}</div>`;
/** a key of the choices: each word as it is circled, and what it means */
const keyTile = (entries, head = 'Key', fs = 15) => white(row(q(head + ':', '', 'font-size:18px') + entries.map(([w0, m]) => row(`<span class="s3-pick" data-dk-box style="font-size:${fs}px;line-height:${fs + 4}px;padding:2px 10px">${esc(w0)}</span>` + (m ? say('= ' + m, Math.min(260, Math.max(120, m.length * 7.2 + 14)), 14, '', 'white-space:normal') : ''), 6, 'align-items:center')).join(''), 12, 'flex-wrap:wrap;justify-content:flex-start;row-gap:6px'), 'data-t1-key="1"', 'padding:6px 12px');
/** a heading and paragraphs (a story, a text, a source) */
const textTile = (head, lines, fs = 17, attrs = '', style = '') => white(col((head ? q(head) : '') + lines.map((l, i) => say(l, W - 40, fs, `data-t1-line="${i}"`)).join(''), 3, 'align-items:flex-start;width:100%'), attrs, style);
/** an order of items whose kinds a child cannot read off the order: on every dimension (kindOf may return a list, one
 *  kind per circle-one group of the row), never all one kind, never taking turns, never DK's patterned order */
const turnsOrSame = (seq) => seq.length >= 3 && (new Set(seq).size === 1 || (seq.length >= 4 && seq.every((x, i) => i === 0 || x !== seq[i - 1]) && new Set(seq).size === 2));
function fairOrder(rng, items, kindOf, strict = false) {
  const dims = (x) => [].concat(kindOf(x));
  for (let t = 0; t < 600; t++) {
    const o = rng.shuffle(items), D = dims(o[0]).length;
    let bad = false;
    for (let k = 0; k < D && !bad; k++) {
      const seq = o.map((x) => dims(x)[k]), ks = [...new Set(items.map((x) => dims(x)[k]))];
      if (ks.length < 2) { if (o.length >= 3) bad = true; continue; }
      // DK's patterned order only for a kind with two or more on the page and two or more of the rest (a kind once is never a block)
      if (turnsOrSame(seq) || (o.length >= 4 && ks.some((kk) => { const c = seq.filter((v) => v === kk).length; return c >= 2 && o.length - c >= 2 && patterned(seq.map((v) => v === kk)); }))) bad = true;
    }
    if (!bad) return o;
  }
  return strict ? null : rng.shuffle(items);
}
/** a set (made by makeSet) that has a fair order on every dimension; the first such set and its order */
function pickFair(rng, makeSet, dimsOf) {
  for (let t = 0; t < 300; t++) { const o = fairOrder(rng, makeSet(), dimsOf, true); if (o) return o; }
  throw new Error('curr-en-t1: no fair order');
}
/** n items, the same number of each kind (kinds in `ks`), drawn from the bank */
function balanced(rng, items, kindOf, ks, n, dimsOf = null) {
  const per = Math.floor(n / ks.length), extra = n - per * ks.length, out = [];
  const order = rng.shuffle(ks);
  const counts = order.map((k, i) => per + (i < extra ? 1 : 0));
  if (ks.length === 2 && !extra && n >= 4 && rng.next() < 0.5) { counts[0]++; counts[1]--; }
  order.forEach((k, i) => out.push(...rng.sample(items.filter((x) => kindOf(x) === k), counts[i])));
  return fairOrder(rng, out, dimsOf || kindOf);
}
/** two places of the right answer over a page: every place used, never all alike */
const places = (n, k, rng) => placesFor(n, k, rng);
/** a frame tile (S3's: one frame a line) */
/** writing frames; `fill` grows the card to the space left and spreads its lines evenly down it */
const frameTile = (lines, attrs = '', rowH = 44, fill = false) => !fill ? frames(lines, attrs, W, rowH)
  : box('dk-tile dk-tile--white', W, 'auto', col(lines.map((l) => (l.head ? q(l.head) : frameLine(l, rowH))).join(''), 4, 'align-items:flex-start;flex:1 1 auto;justify-content:space-evenly;align-self:stretch'),
    'data-g1-frames="1"' + (attrs ? ' ' + attrs : ''), 'padding:6px 14px;justify-content:flex-start;flex:1 0 auto');
/** a match of lefts to rights (S3's matchRows; the right column a derangement from 3) with its two heads */
function matchPart(pairs, rng, { lw = 285, rw = 285, h = 64, fs = 17, heads = null, attrs = '' } = {}) {
  if (lw + rw > 575) throw new Error('t1 match: ' + lw + ' + ' + rw + ' px is wider than the page');
  const perm = S1.rightOrder(pairs.length, rng);
  const card = (t, a) => say(t, (a === 'L' ? lw : rw) - 18, fs, '', 'padding:0 8px;box-sizing:border-box;text-align:left');
  const lefts = pairs.map((p) => ({ key: p.key, partner: p.key + '~', html: card(p.left, 'L') }));
  const rights = perm.map((j) => pairs[j]).map((p) => ({ key: p.key + '~', html: card(p.right, 'R') }));
  const hd = heads ? row(`<span class="s3-q" data-dk-box style="width:${lw}px;text-align:center">${esc(heads[0])}</span><span class="s3-q" data-dk-box style="width:${rw}px;text-align:center">${esc(heads[1])}</span>`, 20, 'justify-content:space-between;width:100%;padding:0 12px;box-sizing:border-box') : '';
  return { html: cream(col(hd + matchRows(lefts, rights, lw, rw, h, 40), 10, 'justify-content:space-evenly;align-self:stretch;flex:1 1 auto'), `data-t1-match="1"${attrs ? ' ' + attrs : ''}`, 'flex:1 1 auto;justify-content:center;padding:6px 0'), order: perm };
}
const cap = (s0) => s0[0].toUpperCase() + s0.slice(1);

/* ================================================================ G2-756 hundreds: 100 to 900 (2.NBT.A.1.b) */
/** hundred-flats for n (rows of up to five) */
function flatsSvg(n, unit) {
  const rows0 = n <= 5 ? [n] : [5, n - 5];
  return `<div data-dk-box data-t1-flats="${n}" style="display:flex;flex-direction:column;gap:6px;line-height:0;flex-shrink:0">` + rows0.map((k) => baseTenBlocks({ h: k, unit }).svg).join('') + '</div>';
}
MODES['t1-hundreds'] = function hundreds(d, rng) {
  const L = d.level, rowsN = L === 1 ? 4 : L === 2 ? 3 : 2;
  const pool = L === 1 ? [1, 2, 3, 4, 5] : [1, 2, 3, 4, 5, 6, 7, 8, 9];
  // level 2 always has a 6-9 (two rows of flats); level 3's numbers to write come from the same pool
  let ns;
  for (let t = 0; t < 200; t++) { ns = rng.sample(pool, rowsN + (L === 3 ? 6 : 0)); if (L === 1 || ns.slice(0, rowsN).some((n) => n > 5)) break; }
  const unit = 4.6;
  const lab = (t, w) => `<span class="s3-text" data-dk-box style="font-size:15px;line-height:19px;width:${w}px;text-align:center">${t}</span>`;
  const given = (v) => `<span class="ws-blankbox" data-dk-box data-t1-given="${v}" style="display:inline-flex;align-items:center;justify-content:center;width:52px;height:44px;border-style:solid;font-family:'Baloo 2';font-weight:700;font-size:24px;color:#3A3530">${v}</span>`;
  const blank = (k, v, w = 52) => numBox(w, 44, `data-t1-blank="${k}" data-dk-answer="${v}"`);
  // a place-value chart: hundreds | tens | ones, then = the number
  const chart = (n) => row(['hundreds', 'tens', 'ones'].map((h0, k) => col(lab(h0, k === 0 ? 70 : 54) + (k === 0 ? blank('h', n) : L === 1 ? given(0) : blank(k === 1 ? 't' : 'o', 0)), 3)).join('') +
    col(`<span class="s3-head" style="font-size:24px;line-height:44px">=</span>`, 3) + col(lab('number', 66) + blank('n', n * 100, 66), 3), 4, 'align-items:flex-end');
  const parts = [];
  const rows = ns.slice(0, rowsN).map((n, i) => itemRow(i + 1, 'flats:' + n, flatsSvg(n, unit), chart(n), '', L === 1 ? 100 : 136, `data-t1-hundreds="${n}"`));
  parts.push(rowsBox(rows, 8));
  const items = ns.slice(0, rowsN).map((n) => 'flats:' + n);
  if (L === 3) {
    // the other way: a number, the child writes its hundreds, tens and ones (0 tens and 0 ones)
    const back = ns.slice(rowsN, rowsN + 3), mt = ns.slice(rowsN + 3);
    parts.push(white(col(q('Write how many hundreds, tens and ones.') + row(back.map((n) => col(`<span class="s3-head" data-dk-box data-t1-number="${n * 100}" style="font-size:26px;line-height:30px">${n * 100}</span>` +
      row(numBox(46, 40, `data-t1-blank="h" data-dk-answer="${n}"`) + lab('hundred(s)', 84), 4) + row(numBox(46, 40, `data-t1-blank="t" data-dk-answer="0"`) + lab('tens', 76), 4) + row(numBox(46, 40, `data-t1-blank="o" data-dk-answer="0"`) + lab('ones', 76), 4), 4, 'align-items:flex-end')).join(''), 16, 'justify-content:space-around;width:100%'), 6, 'width:100%'), 'data-t1-back="1"', 'padding:8px 10px'));
    items.push(...back.map((n) => 'number:' + n * 100));
    // match each number to its blocks: three pictures (A, B, C), the numbers in another order, a box for the letter
    const pics = rng.shuffle(mt.slice()); let nums = rng.shuffle(mt.slice());
    while (nums.some((n, k) => n === pics[k])) nums = rng.shuffle(mt.slice());   // no number sits under its own picture
    parts.push(white(col(q('Match each number to its blocks. Write the letter.') +
      row(pics.map((n, k) => row(`<span class="s3-q" data-dk-box style="font-size:20px">${'ABC'[k]}</span>` + `<div data-t1-matchpic="${'ABC'[k]}" style="display:flex">${flatsSvg(n, 2.6)}</div>`, 6, 'align-items:center')).join(''), 18, 'justify-content:space-around;width:100%;align-items:center') +
      row(nums.map((n) => row(`<span class="s3-head" data-dk-box data-t1-matchnum="${n * 100}" style="font-size:24px;line-height:30px">${n * 100}</span>` + say('is', 24, 17) + numBox(46, 40, `data-t1-blank="match" data-dk-answer="${'ABC'[pics.indexOf(n)]}"`), 6)).join(''), 16, 'justify-content:space-around;width:100%'), 6, 'width:100%'), 'data-t1-matchblocks="1"', 'padding:8px 10px'));
    items.push(...mt.map((n) => 'match:' + n * 100));
  }
  return { html: grow(parts.join(''), 'gap:8px'), meta: { items } };
};

/* ================================================================ G3-785 measure area with unit squares (3.MD.C.5.a, b) */
const UNIT = 30;   // one unit on the page
/** a figure from its cells [[c, r], ...]: each cell a unit square (the grid lines drawn), the outline thick */
function figureSvg(cells, u, attrs = '', fill = '#DDEBE8') {
  const cs = Math.max(...cells.map((c) => c[0])) + 1, rs = Math.max(...cells.map((c) => c[1])) + 1;
  const sq = cells.map(([c, r]) => `<rect x="${f1(2 + c * u)}" y="${f1(2 + r * u)}" width="${u}" height="${u}" fill="${fill}" stroke="#146B5E" stroke-width="1.2" data-t1-cell="1"/>`).join('');
  return scene(sq, cs * u + 4, rs * u + 4, `0 0 ${cs * u + 4} ${rs * u + 4}`, attrs);
}
/** a figure of n cells: a rectangle or an L (never a line of one row on level 3) */
function figureCells(rng, kind, maxW, maxH, minA, maxA) {
  for (let t = 0; t < 400; t++) {
    const w = rng.int(2, maxW), h = rng.int(2, maxH);
    let cells = [];
    for (let r = 0; r < h; r++) for (let c = 0; c < w; c++) cells.push([c, r]);
    if (kind === 'L') { const cw = rng.int(1, w - 1), ch = rng.int(1, h - 1); cells = cells.filter(([c, r]) => !(c >= w - cw && r < ch)); }
    if (cells.length >= minA && cells.length <= maxA) return cells;
  }
  throw new Error('t1-unitsq: no figure');
}
/** a covering of a w x h rectangle: right (no gap, no overlap), gap (one square missing), overlap (two squares on top) */
function coveringSvg(kind, w, h, u, attrs) {
  let s = `<rect x="2" y="2" width="${w * u}" height="${h * u}" fill="#FFFFFF" stroke="#3A3530" stroke-width="2.2"/>`;
  const miss = kind === 'gap' ? [w - 1, 0] : null;
  for (let r = 0; r < h; r++) for (let c = 0; c < w; c++) {
    if (miss && c === miss[0] && r === miss[1]) continue;
    let x = 2 + c * u, y = 2 + r * u;
    if (kind === 'overlap' && r === h - 1 && c === w - 1) { x -= u * 0.5; y -= u * 0.45; }
    s += `<rect x="${f1(x + 1)}" y="${f1(y + 1)}" width="${u - 2}" height="${u - 2}" fill="#FBE3D8" fill-opacity="0.85" stroke="#F2784B" stroke-width="1.4" data-t1-tile="1"/>`;
  }
  return scene(s, w * u + 4, h * u + 4, `0 0 ${w * u + 4} ${h * u + 4}`, attrs);
}
MODES['t1-unitsq'] = function unitSquares(d, rng) {
  const L = d.level;
  const parts = [];
  // part A: the unit square among tiles of other sizes (1 unit shown by a bar)
  const tiles = rng.shuffle([{ id: 'unit', w: 1, h: 1 }, { id: 'two', w: 2, h: 1 }, { id: 'four', w: 2, h: 2 }, { id: 'half', w: 0.5, h: 0.5 }].concat(L === 3 ? [{ id: 'tall', w: 1, h: 2 }] : []));
  const bar = scene(`<line x1="4" y1="10" x2="${4 + UNIT}" y2="10" stroke="#3A3530" stroke-width="3"/><line x1="4" y1="3" x2="4" y2="17" stroke="#3A3530" stroke-width="2"/><line x1="${4 + UNIT}" y1="3" x2="${4 + UNIT}" y2="17" stroke="#3A3530" stroke-width="2"/>`, UNIT + 8, 20, `0 0 ${UNIT + 8} 20`, 'data-t1-unitbar="1"');
  const tileSvg = (t) => scene(`<rect x="2" y="2" width="${t.w * UNIT}" height="${t.h * UNIT}" fill="#FBE3D8" stroke="#F2784B" stroke-width="2"/>`, t.w * UNIT + 4, t.h * UNIT + 4, `0 0 ${t.w * UNIT + 4} ${t.h * UNIT + 4}`, `data-t1-tilesize="${t.w}x${t.h}"`);
  const tileRow = row(tiles.map((t, i) => col(tileSvg(t) + `<span class="s3-pick" data-dk-box data-t1-tilepick="${t.id}" data-dk-answer="${t.id === 'unit' ? 'right' : 'no'}" style="font-size:17px">${'ABCDE'[i]}</span>`, 6, 'justify-content:flex-end')).join(''), 30, 'align-items:flex-end;justify-content:center');
  parts.push(white(col(row(q('1. Which tile is a unit square?') + row(bar + say('= 1 unit', 80, 16), 6), 16, 'justify-content:space-between;width:100%') +
    say('A unit square is 1 unit long on every side. Circle its letter.', W - 40, 15) + `<div data-g1-one="1" data-dk-item="unit-square" style="display:contents">${tileRow}</div>`, 6, 'align-items:flex-start;width:100%'), 'data-t1-parta="1"', 'padding:6px 14px'));
  // part B: figures covered by unit squares: the area in square units
  const nFig = L === 1 ? 3 : 3;
  const kinds = L === 1 ? ['R', 'R', 'R'] : L === 2 ? ['R', 'L', 'L'] : ['L', 'L', 'R'];
  const caps = L === 1 ? [4, 3, 4, 12] : L === 2 ? [5, 4, 5, 16] : [6, 3, 8, 18];
  const figs = [];
  for (let i = 0; i < nFig; i++) { let c; for (let t = 0; t < 60; t++) { c = figureCells(rng, kinds[i], caps[0], caps[1], caps[2], caps[3]); if (!figs.some((x) => x.length === c.length)) break; } figs.push(c); }
  const figCard = (cells, i) => col(figureSvg(cells, UNIT - (L === 3 ? 6 : L === 2 ? 4 : 2), `data-t1-figure="${cells.length}"`) + row(say('Area =', 66, 17) + numBox(56, 40, `data-t1-blank="area" data-dk-answer="${cells.length}"`) + say('square units', 110, 16), 4), 6, 'justify-content:flex-end');
  parts.push(white(col(q(`2. Count the unit squares. Write each area.`) + row(figs.map(figCard).join(''), 18, 'justify-content:space-around;align-items:flex-end;width:100%;flex-wrap:wrap'), 8, 'width:100%;align-items:flex-start'), 'data-t1-partb="1"', 'padding:6px 12px;flex:1 1 auto'));
  // part C: coverings: circle the one that shows the area, cross out the ones with a gap or an overlap
  const cw = L === 1 ? 3 : 4, chh = 2;
  const kindsC = L === 1 ? ['right', 'gap', 'overlap'] : ['right', 'gap', 'overlap', 'overlap2'];
  const order = rng.shuffle(kindsC);
  const cov = order.map((k, i) => col(coveringSvg(k === 'overlap2' ? 'overlap' : k, cw, chh, 26, `data-t1-covering="${k === 'overlap2' ? 'overlap' : k}"`) + `<span class="s3-pick" data-dk-box data-t1-covpick="${k}" data-dk-answer="${k === 'right' ? 'right' : 'no'}" style="font-size:17px">${'ABCD'[i]}</span>`, 6)).join('');
  parts.push(white(col(q(`3. Circle the letter of the rectangle covered with no gaps and no overlaps.`) + say('Cross out the ones that have a gap or an overlap.', W - 40, 15) + `<div data-g1-one="1" data-dk-item="covering" style="display:contents">${row(cov, 24, 'justify-content:space-around;width:100%')}</div>`, 6, 'align-items:flex-start;width:100%'), 'data-t1-partc="1"', 'padding:6px 14px'));
  if (L === 3) parts.push(frameTile([['12 unit squares cover a figure. Its area is', 270, '.']], 'data-t1-frame="area-means"', 40));
  return { html: grow(parts.join(''), 'gap:8px'), meta: { items: [...figs.map((c) => 'fig' + c.length), 'tiles:' + tiles.map((t) => t.id).join('-'), 'cov:' + order.join('-')] } };
};

/* ================================================================ G3-786 split a rectangle (3.MD.C.7.c) */
function splitSvg(a, b, c, u, drawSplit, attrs) {
  let s = '';
  for (let r = 0; r < a; r++) for (let k = 0; k < b + c; k++) s += `<rect x="${f1(4 + k * u)}" y="${f1(4 + r * u)}" width="${u}" height="${u}" fill="${!drawSplit ? '#FFFFFF' : k < b ? '#DDEBE8' : '#FBE3D8'}" stroke="#8A8276" stroke-width="0.9" data-t1-cell="1"/>`;
  s += `<rect x="4" y="4" width="${(b + c) * u}" height="${a * u}" fill="none" stroke="#3A3530" stroke-width="2.4"/>`;
  if (drawSplit) s += `<line x1="${4 + b * u}" y1="1" x2="${4 + b * u}" y2="${a * u + 7}" stroke="#146B5E" stroke-width="3.4" data-t1-splitline="${b}"/>`;
  return scene(s, (b + c) * u + 8, a * u + 8, `0 0 ${(b + c) * u + 8} ${a * u + 8}`, attrs);
}
MODES['t1-split'] = function split(d, rng) {
  const L = d.level, n = L === 3 ? 3 : 2;
  const u = L === 3 ? 20 : 24;
  const items = [], cards = [];
  const used = new Set();
  for (let i = 0; i < n; i++) {
    let a, b, c;
    for (let t = 0; t < 200; t++) { a = rng.int(L === 1 ? 2 : 3, L === 1 ? 5 : 7); b = rng.int(L === 3 ? 5 : 2, 6); c = rng.int(2, L === 3 ? 4 : 5); if (b + c <= 10 && !used.has(`${a}x${b + c}`)) break; }
    used.add(`${a}x${b + c}`); items.push(`${a}x(${b}+${c})`);
    const bx = (k, v, w = 52) => numBox(w, 38, `data-t1-blank="${k}" data-dk-answer="${v}"`);
    const s0 = (t) => `<span class="s3-text" data-dk-box style="font-size:19px;line-height:24px;white-space:nowrap">${t}</span>`;
    let eq;
    if (L === 1) eq = col(row(s0(`${a} × ${b} =`) + bx('p1', a * b), 6) + row(s0(`${a} × ${c} =`) + bx('p2', a * c), 6) + row(bx('s1', a * b, 46) + s0('+') + bx('s2', a * c, 46) + s0('=') + bx('sum', a * (b + c)), 6) + row(s0(`Check: ${a} × ${b + c} =`) + bx('check', a * (b + c)), 6), 6, 'align-items:flex-start');
    else if (L === 2) eq = col(say(`Draw a line to split it into ${a} × ${b} and ${a} × ${c}. Color the two parts.`, 300, 15) + row(s0(`${a} × ${b + c} = ${a} × ${b} + ${a} × ${c}`), 6) + row(s0('=') + bx('p1', a * b, 46) + s0('+') + bx('p2', a * c, 46) + s0('=') + bx('sum', a * (b + c)), 6), 6, 'align-items:flex-start');
    else eq = col(say('Split it your way: draw a line and color the two parts. Write the two facts.', 300, 15) + row(s0(`${a} × ${b + c} = ${a} ×`) + numBox(40, 36) + s0(`+ ${a} ×`) + numBox(40, 36), 4) + row(s0('=') + numBox(46, 36) + s0('+') + numBox(46, 36) + s0('=') + bx('sum', a * (b + c)), 4), 6, 'align-items:flex-start');
    cards.push(box('dk-tile dk-tile--white', W, 'auto', row(letterBadge(String(i + 1)) + splitSvg(a, b, c, u, L === 1, `data-t1-rect="${a}x${b + c}" data-t1-split="${b}"`) + '<span style="flex:1 1 auto"></span>' + eq, 12, 'align-items:center;width:100%;justify-content:flex-start'), `data-t1-row="rect:${i}"`, 'padding:8px 12px;flex:1 1 auto;justify-content:center'));
  }
  const parts = [rowsBox(cards, 8)];
  if (L > 1) parts.push(frameTile([['Splitting a rectangle helps because', 330, '.']], 'data-t1-frame="why-split"', 40));
  return { html: grow(parts.join(''), 'gap:8px'), meta: { items } };
};

/* ================================================================ K-752 what must the boat do? (K-2-ETS1-1) */
MODES['t1-boat'] = function boat(d, rng) {
  const L = d.level;
  const P = L === 3 ? rng.pick(B.K_PROBLEMS) : B.K_PROBLEMS[0];
  const parts = [];
  parts.push(white(col(say(P.title, W - 40, 20, 'data-t1-problem="1"', 'text-align:center') + scene(ART.problemScene(P.who), L === 1 ? 420 : L === 2 ? 300 : 250, L === 1 ? 210 : L === 2 ? 150 : 125, '0 0 240 120', `data-t1-art="problem-${P.who}"`), 4, 'width:100%'), 'data-t1-scene="1"', 'padding:6px'));
  const pairs = L === 1 ? ['float', 'big'] : ['float', 'dry', 'big'];
  const pos = places(pairs.length, 2, rng);
  const ph = L === 1 ? 118 : L === 2 ? 78 : 68;
  const pairRow = pairs.map((k, i) => {
    const pp = B.K_PAIRS[k], right = pos[i] === 0 ? [true, false] : [false, true];
    const pics = right.map((r) => `<span class="s3-pick" data-dk-box data-t1-opt="${r ? pp.right : pp.wrong}" data-dk-answer="${r ? 'right' : 'no'}" style="padding:4px;border-radius:16px">${scene(ART.pairPicture(k, r, P.who), ph * 4 / 3, ph, '0 0 120 90', `data-t1-art="pair-${k}-${r ? 'right' : 'wrong'}"`)}</span>`).join('');
    return box('dk-tile dk-tile--white', W, 'auto', row(letterBadge(String(i + 1)) + say(pp.say, 190, 18) + `<div class="dk-row" data-g1-one="1" data-dk-item="${k}" style="gap:20px">${pics}</div>`, 14, 'justify-content:flex-start;width:100%'), `data-t1-row="pair:${k}"`, 'padding:4px 10px;flex:1 0 auto');
  });
  parts.push(rowsBox(pairRow, 6));
  if (L >= 2) {
    const qs = B.K_QUESTIONS[P.who];
    const pick2 = [rng.pick(qs.filter((x) => x.helps)), rng.pick(qs.filter((x) => !x.helps))];
    const ord = rng.shuffle(pick2);
    parts.push(white(col(say('Which question helps solve the problem? Circle it.', W - 40, 18) + `<div data-g1-one="1" data-dk-item="question" class="dk-row" style="gap:30px">` + ord.map((x) => `<span class="s3-pick" data-dk-box data-t1-opt="${x.id}" data-dk-answer="${x.helps ? 'right' : 'no'}" style="flex-direction:column;padding:6px 10px;border-radius:16px;white-space:normal;width:230px">${scene(ART.questionCue(x.draw, P.who), 72, 56, '0 0 90 70', `data-t1-art="cue-${x.draw}"`)}<span class="s3-sm" data-dk-box style="width:200px;text-align:center">${esc(x.say)}</span></span>`).join('') + '</div>', 6, 'width:100%'), 'data-t1-questions="1"', 'padding:6px'));
  }
  if (L === 3) parts.push(frameTile([['The boat must', 420, '.'], ['Tell your teacher. Your teacher writes it.']], 'data-t1-frame="must"', 40));
  return { html: grow(parts.join(''), 'gap:8px'), meta: { items: [P.id, ...pairs] } };
};

/* ================================================================ G2-757 who does what on clean-up day? (D2.Civ.6.K-2) */
MODES['t1-cleanup'] = function cleanup(d, rng) {
  const L = d.level, E = rng.pick(B.G2_EVENTS);
  const n = L === 1 ? 3 : 4;
  const who = L === 1 ? [E.who.find((x) => x.id === E.leader), ...rng.sample(E.who.filter((x) => x.id !== E.leader), 2)] : E.who.slice();
  const pairs = rng.shuffle(who).map((x) => ({ key: x.id, left: cap(x.task) + '.', right: x.word }));
  const parts = [textTile(E.head, E.story, L === 1 ? 19 : 18, 'data-t1-story="1"')];
  const m = matchPart(pairs, rng, { lw: 370, rw: 200, h: L === 1 ? 84 : 64, fs: L === 1 ? 19 : 18, heads: ['The job', 'Who does it'] });
  parts.push(m.html);
  if (L >= 2) { const opts = rng.shuffle([E.who.find((x) => x.id === E.leader).word, E.who.find((x) => x.id === E.leaderWrong).word]); parts.push(white(row(say(E.leaderAsk, 330, 18) + oneOf('leader', opts, E.who.find((x) => x.id === E.leader).word, 18), 12, 'justify-content:space-between;width:100%'), 'data-t1-leader="1"')); }
  if (L === 3) parts.push(frameTile([['A class job I am responsible for:', 290, '.'], ['If I do not do it,', 440, '.']], 'data-t1-frame="my-job"', 44));
  return { html: grow(parts.join(''), 'gap:8px'), meta: { event: E.id, items: [E.id, ...pairs.map((p) => p.key)] } };
};

/* ================================================================ a circle-one sort of sentence cards (many types) */
/**
 * rowsSort: the cards of `set` (each { id, text }), n of them, balanced over the kinds, each row: badge, text, the kinds to
 * circle (one right). opts: { kindOf, ks (kind ids), word (kind id -> word printed), key: [[word, means]], fs, textW,
 * write (a writing line under each row: its frame), intro (a tile above) }
 */
function rowsSort(rng, set, n, o) {
  const cards = balanced(rng, set, o.kindOf, o.ks, n);
  const words = o.ks.map((k) => o.word[k]);
  const rows = cards.map((c, i) => itemRow(i + 1, c.id, say(c.text, o.textW || 400, o.fs || 17, `data-t1-card="${c.id}"`), oneOf(c.id, words, o.word[o.kindOf(c)], o.optFs || 16, '', o.dir || 'row'), o.write ? frameLine(o.write, 34) : '', o.minH || 52));
  return { rows, cards };
}

/* ================================================================ G3-787 citizens take part (D2.Civ.2.3-5) */
/** sets of ways with exactly ONE perfect matching of ways to reasons (each way's own reason or one it could still defend) */
function uniqueMatch(rng, set, n, also) {
  for (let t = 0; t < 400; t++) { const p = rng.sample(set, n); if (S3.matchings(p.map((x) => [x.id, ...also(x).filter((a) => p.some((y) => y.id === a))]), p.map((x) => x.id)) === 1) return p; }
  throw new Error('t1: no single-answer set');
}
MODES['t1-takepart'] = function takepart(d, rng) {
  const L = d.level, n = L === 1 ? 3 : 5;
  const set = uniqueMatch(rng, B.PARTICIPATE, n, (x) => x.also);
  const pairs = set.map((x) => ({ key: x.id, left: x.left || 'Citizens ' + x.way + '.', right: x.why }));
  const m = matchPart(pairs, rng, { lw: 300, rw: 270, h: L === 1 ? 96 : 66, fs: L === 1 ? 19 : 17, heads: ['How citizens take part', 'Why a democracy needs it'] });
  const parts = [textTile('', ['In a democracy, the people rule. It works only when citizens take part.'], 17, 'data-t1-intro="1"'), m.html];
  if (L >= 2) parts.push(frameTile([['One way a third grader can take part now:', 220], [W - 40, '.']], 'data-t1-frame="my-part"', 40));
  if (L === 3) parts.push(frameTile([['It helps our democracy because', 360, '.']], 'data-t1-frame="why"', 40));
  return { html: grow(parts.join(''), 'gap:8px'), meta: { items: set.map((x) => x.id) } };
};

/* ================================================================ G3-788 working together (D2.Civ.6.3-5) */
MODES['t1-together'] = function together(d, rng) {
  const L = d.level, n = L === 2 ? 5 : 4;
  const parts = [keyTile([['benefit', B.TOGETHER_KINDS.benefit], ['challenge', B.TOGETHER_KINDS.challenge]])];
  const cards = L === 1 ? balanced(rng, B.TOGETHER, (x) => x.kind, ['benefit', 'challenge'], n) : pickFair(rng, () => balanced(rng, B.TOGETHER, (x) => x.kind, ['benefit', 'challenge'], n), (x) => [x.kind, x.group]);
  const gw = Object.values(B.TOGETHER_GROUPS);
  const rows = cards.map((c, i) => itemRow(i + 1, c.id, say(c.text, L === 1 ? 410 : 290, L === 1 ? 17 : 16, `data-t1-card="${c.id}"`),
    L === 1 ? oneOf(c.id, ['benefit', 'challenge'], c.kind, 16, '', 'column') : col(oneOf(c.id, ['benefit', 'challenge'], c.kind, 15) + oneOf(c.id + ':group', gw, B.TOGETHER_GROUPS[c.group], 13, 'data-t1-group="1"', 270), 5, 'align-items:flex-start'), '', L === 1 ? 70 : 52));
  parts.push(rowsBox(rows, 6));
  if (L >= 2) parts.unshift(white(say('Who is working together? Circle the group, too.', W - 40, 15), 'data-t1-tip="1"', 'padding:4px 14px'));
  if (L === 3) parts.push(frameTile([['Challenge number', 60, '. One way to solve it:'], [W - 40, '.']], 'data-t1-frame="solve"', 40));
  return { html: grow(parts.join(''), 'gap:6px'), meta: { items: cards.map((c) => c.id) } };
};

/* ================================================================ G3-789 why people see it differently (D2.Civ.10.3-5) */
MODES['t1-views'] = function views(d, rng) {
  const L = d.level, Q = rng.pick(B.VIEWS), n = L === 1 ? 3 : 4;
  let people; for (let t = 0; t < 100; t++) { people = rng.sample(Q.people, n); if (new Set(people.map((p) => p.side)).size === 2) break; }
  const pairs = people.map((p) => ({ key: p.id, left: p.who + ': ' + p.says, right: p.value }));
  const m = matchPart(pairs, rng, { lw: 380, rw: 190, h: L === 1 ? 110 : 80, fs: L === 1 ? 17 : 16, heads: ['Who says what', 'What shapes the view'] });
  const parts = [textTile('A question for a made-up town', [Q.question], 19, 'data-t1-question="1"'), m.html];
  if (L >= 2) parts.push(frameTile([['My view:', 520, '.'], ['because', 540, '.']], 'data-t1-frame="my-view"', 40));
  if (L === 3) parts.push(frameTile([['Someone who disagrees might care about', 270, '.']], 'data-t1-frame="other-view"', 40));
  return { html: grow(parts.join(''), 'gap:8px'), meta: { q: Q.id, items: [Q.id, ...people.map((p) => p.id)] } };
};

/* ================================================================ G3-790 benefits and costs of a choice (D2.Eco.1.3-5) */
MODES['t1-choice'] = function choice(d, rng) {
  const L = d.level, S = rng.pick(B.CHOICES), n = L === 1 ? 4 : L === 2 ? 6 : 5;
  // level 1: four cards; level 2: all six (two benefits and one cost a choice); level 3: five, then a second point of view
  const cards = pickFair(rng, () => { for (;;) { const x = n === 6 ? S.cards.slice() : rng.sample(S.cards, n); if (new Set(x.map((c) => c.ch)).size === 2 && new Set(x.map((c) => c.kind)).size === 2) return x; } }, (c) => [c.ch, c.kind]);
  const lab = (t) => say(t, 92, 14, '', 'text-align:right');
  const rows = cards.map((c, i) => itemRow(i + 1, c.id, say(c.text, 282, 17, `data-t1-card="${c.id}"`),
    col(row(lab(`If ${S.pron} picks:`) + oneOf(c.id + ':choice', [S.a, S.b], c.ch === 'a' ? S.a : S.b, 14, 'data-t1-choice="1"'), 6) + row(lab('it is a') + oneOf(c.id, ['benefit', 'cost'], c.kind, 14), 6), 5, 'align-items:flex-start'), '', 64));
  const parts = [textTile('', [S.head, 'A benefit is something good you get. A cost is what you give up when you choose.'], 17, 'data-t1-scenario="1"'), white(say(`For each card, circle the choice ${S.who} makes when this happens. Then circle benefit or cost.`, W - 40, 15), 'data-t1-tip="1"', 'padding:3px 14px'), rowsBox(rows, 5)];
  if (L >= 2) parts.push(frameTile([['I would choose', 200, 'because', 190, '.'], ['I would give up', 460, '.']].concat(L === 3 ? [['Someone else might choose the other one because', 150], [W - 40, '.']] : []), 'data-t1-frame="decide"', 38));
  return { html: grow(parts.join(''), 'gap:6px'), meta: { s: S.id, items: [S.id, ...cards.map((c) => c.id)] } };
};

/* ================================================================ G3-791 incentives (D2.Eco.2.3-5) */
MODES['t1-incentives'] = function incentives(d, rng) {
  const L = d.level, n = L === 1 ? 6 : L === 2 ? 8 : 6;
  const parts = [keyTile([['positive', B.INCENTIVE_KINDS.positive], ['negative', B.INCENTIVE_KINDS.negative]], 'Incentives')];
  const r = rowsSort(rng, B.INCENTIVES, n, { kindOf: (x) => x.kind, ks: ['positive', 'negative'], word: { positive: 'positive', negative: 'negative' }, textW: 400, fs: 17,
    write: L === 3 ? ['It makes people', 380, '.'] : null, minH: L === 3 ? 84 : 46, dir: 'row' });
  parts.push(rowsBox(r.rows, 5));
  if (L === 2) parts.push(frameTile([['Card', 60, 'is a', 100, 'incentive because'], [W - 40, '.']], 'data-t1-frame="why-kind"', 38));
  return { html: grow(parts.join(''), 'gap:6px'), meta: { items: r.cards.map((c) => c.id) } };
};

/* ================================================================ G3-792 why workers specialize (D2.Eco.4.3-5) */
MODES['t1-specialize'] = function specialize(d, rng) {
  const L = d.level, S = rng.pick(B.SPECIALIZE);
  const per = rng.int(3, L === 1 ? 4 : 5), workers = 3, team = workers * per + rng.int(L === 1 ? 3 : 4, L === 1 ? 4 : 7);
  const solo = workers * per;
  // way 1 in three groups, one group a worker (so the count can be read worker by worker); way 2 in one row
  const PX = L === 1 ? 33 : 26;
  const groups = (k, attr) => `<div data-dk-box ${attr} style="display:flex;gap:10px;flex-shrink:0">` + Array.from({ length: workers }, () => `<div style="display:flex;flex-wrap:nowrap;gap:2px;padding:3px;border:1.5px dashed #C9B27E;border-radius:8px">` + Array.from({ length: k / workers }, () => pic(S.pic, PX)).join('') + '</div>').join('') + '</div>';
  const picRow = (k, attr) => `<div data-dk-box ${attr} style="display:flex;flex-wrap:wrap;gap:2px;width:${Math.min(k, L === 1 ? 11 : 15) * (PX + 2)}px;flex-shrink:0">` + Array.from({ length: k }, () => pic(S.pic, PX)).join('') + '</div>';
  const bx = (k, v, w = 60) => numBox(w, 40, `data-t1-blank="${k}" data-dk-answer="${v}"`);
  const way1 = `Way 1: each worker does all three steps. Each one makes ${per} ${S.thing} in an hour.`;
  const way2 = L === 1 ? 'Way 2: each worker does just one step, again and again.' : `Way 2: each worker does just one step, again and again. Together they make ${team} ${S.thing} in an hour.`;
  const parts = [textTile(cap(S.shop) + ' has 3 workers.', [`The three steps: ${S.steps.join(', ')}.`, way1, way2], 17, 'data-t1-ways="1"')];
  const eqL1 = (k, v) => (L === 1 ? row(say('=', 16, 18) + bx(k, v), 4) : '');
  parts.push(white(col(row(say('Way 1:', 70, 18) + groups(solo, 'data-t1-pics="way1"') + '<span style="flex:1 1 auto"></span>' + eqL1('way1', solo), 10, 'justify-content:flex-start;width:100%') +
    row(say('Way 2:', 70, 18) + picRow(team, 'data-t1-pics="way2"') + '<span style="flex:1 1 auto"></span>' + eqL1('way2', team), 10, 'justify-content:flex-start;width:100%'), 10, 'width:100%;justify-content:space-evenly'), 'data-t1-count="1"', 'padding:10px 14px'));
  if (L > 1) {
    parts.push(white(col(row(say(`Way 1: 3 workers × ${per} ${S.thing} =`, 440, 20) + bx('way1', solo), 8, 'justify-content:flex-start') +
      row(say('Way 2 makes', 140, 20) + bx('more', team - solo) + say(`more ${S.thing} in an hour.`, 330, 20), 8, 'justify-content:flex-start'), 8, 'align-items:flex-start;width:100%'), 'data-t1-eq="1"', 'padding:8px 14px'));
  }
  const wayOpts = rng.shuffle(['Way 1', 'Way 2']);
  parts.push(white(row(say('Which way makes more in an hour?', 330, 18) + oneOf('more', wayOpts, 'Way 2', 18), 12, 'justify-content:space-between;width:100%'), 'data-t1-which="1"'));
  parts.push(frameTile([['Workers who do one step get more done because', 240]].concat(L === 1 ? [[W - 40], [W - 40, '.']] : [[W - 40, '.']]), 'data-t1-frame="why"', 44, true));
  if (L === 3) { const T0 = rng.pick(B.TRADE_TOWNS); parts.push(frameTile([[`${T0.a} ${T0.aMakes}. ${T0.b} ${T0.bMakes}. They trade because`], [W - 40, '.']], 'data-t1-frame="trade"', 40)); }
  return { html: grow(parts.join(''), 'gap:7px'), meta: { items: [S.id, `${per}/${team}`] } };
};

/* ================================================================ G3-793 barter or money? (D2.Eco.5.3-5) */
MODES['t1-barter'] = function barter(d, rng) {
  const L = d.level, steps = L === 1 ? 2 : 3;
  const dead = L !== 2;   // levels 1 and 3 add a trader who also wants Sam's good (a dead end), so the order of the cards never solves it
  const goods = rng.sample(B.GOODS, steps + 1 + (dead ? 1 : 0));
  // the chain: Sam has goods[0], wants goods[steps]; trader k has goods[k+1] and wants goods[k]; L3 adds a trader Sam cannot use
  const names = rng.sample(B.TRADERS, steps + (dead ? 1 : 0));
  const traders = Array.from({ length: steps }, (_, k) => ({ name: names[k], has: goods[k + 1], wants: goods[k] }));
  // level 3: a trader who also wants Sam's first good but has a good nobody on the page wants (a dead end)
  if (dead) traders.push({ name: names[steps], has: goods[steps + 1], wants: goods[0] });
  let shown = rng.shuffle(traders);
  while (shown.slice(0, steps).every((t, k) => t === traders[k])) shown = rng.shuffle(traders);   // never the chain in order
  const PX = L === 1 ? 62 : 50;
  const card = (t) => box('dk-tile dk-tile--white', L === 1 ? 172 : 150, 'auto', col(`<span class="s3-q" data-dk-box style="font-size:18px">${esc(t.name)}</span>` + row(col(pic(t.has.pic, PX) + say('has ' + t.has.word, L === 1 ? 76 : 70, 13, '', 'text-align:center'), 2) + col(pic(t.wants.pic, PX) + say('wants ' + t.wants.word, L === 1 ? 76 : 70, 13, '', 'text-align:center'), 2), 4), 4), `data-t1-trader="${esc(t.name)}"`, 'padding:6px 4px');
  const parts = [textTile('', [`Sam has ${goods[0].word}. He wants ${goods[steps].word}.`, 'No one takes money in this made-up market. People only trade.'], 18, 'data-t1-barter="1"'),
    cream(row(col(pic(goods[0].pic, L === 1 ? 70 : 56) + say('Sam has', 80, 14, '', 'text-align:center'), 2) + shown.map(card).join(''), 8, 'flex-wrap:wrap;justify-content:center;width:100%'), 'data-t1-traders="1"', 'padding:6px')];
  const order = traders.slice(0, steps);
  const lines = order.map((t, k) => ['Trade ' + (k + 1) + ': Sam trades with', 110, 'and gets', 150, '.']);
  parts.push(white(col(q('Find the trades, in order.') + lines.map((l, k) => frameLine(l, L === 1 ? 52 : 40).replace('data-g1-frame="1"', `data-g1-frame="1" data-t1-trade="${k + 1}" data-dk-answer="${esc(order[k].name + '|' + order[k].has.word)}"`)).join(''), 2, 'align-items:flex-start'), 'data-g1-frames="1" data-t1-trades="1"', 'justify-content:center'));
  parts.push(frameTile([[`With money, Sam could sell ${goods[0].word} and buy ${goods[steps].word} in`, 60, 'steps.'], ['Money makes trading easier because', 290], [W - 40, '.']], 'data-t1-frame="money"', 40, true).replace('data-t1-frame="money"', `data-t1-frame="money" data-dk-answer="2"`));
  return { html: grow(parts.join(''), 'gap:7px'), meta: { items: goods.map((x) => x.id), chain: order.map((t) => t.name + '|' + t.has.id) } };
};

/* ================================================================ G3-794 profit at the stands (D2.Eco.7.3-5) */
MODES['t1-profit'] = function profit(d, rng) {
  const L = d.level, max = L === 1 ? 20 : L === 2 ? 50 : 100;
  // the stand with more money in has the bigger profit on half the copies only (more sales never tells the answer)
  const salesWin = rng.next() < 0.5;
  let st;
  for (let t = 0; t < 400; t++) {
    st = B.STANDS.map((s) => { const amounts = L === 3 ? s.costs.map(() => rng.int(2, 12)) : [rng.int(2, Math.floor(max / 3))]; const c = amounts.reduce((a, b) => a + b, 0); const money = rng.int(c + 2, max); return { ...s, amounts, c, money, p: money - c }; });
    const [a, b] = st; if (Math.abs(a.p - b.p) >= 2 && a.money !== b.money && ((a.money > b.money) === (a.p > b.p)) === salesWin) break;
  }
  const best = st[0].p > st[1].p ? st[0] : st[1];
  const bx = (k, v) => numBox(64, 40, `data-t1-blank="${k}" data-dk-answer="${v}"`);
  const card = (s) => box('dk-tile dk-tile--white', (W - 12) / 2, 'auto', col(row(pic(s.pic, 52) + `<span class="s3-q" data-dk-box style="font-size:19px">${esc(cap(s.word.replace('the ', '')))}</span>`, 8) +
    say(`Money in from sales: $${s.money}`, 300, 17, `data-t1-money="${s.id}"`) +
    (L === 3 ? col(s.amounts.map((c, k) => say(`Cost of ${s.costs[k]}: $${c}`, 300, 16)).join('') + row(say('Total costs: $', 140, 17) + bx(s.id + ':costs', s.c), 4), 2, 'align-items:flex-start') : say(`Cost of supplies: $${s.c}`, 300, 17)) +
    row(say('Profit: $', 90, 18) + bx(s.id + ':profit', s.p), 4), 6, 'align-items:flex-start'), `data-t1-stand="${s.id}"`, 'padding:8px 12px;flex:1 1 auto;justify-content:flex-start');
  const parts = [textTile('Two stands at our school fair', ['Profit is the money left after you pay the costs.', 'Profit = money in − costs'], 18, 'data-t1-def="1"'), row(st.map(card).join(''), 12, 'align-items:stretch')];
  const opts = rng.shuffle(st.map((s) => s.word));
  parts.push(white(col(row(say('Which stand made more profit?', 300, 18) + oneOf('more', opts, best.word, 16), 12, 'justify-content:space-between;width:100%') +
    (L >= 2 ? row(say('How much more profit did it make? $', 340, 18) + numBox(64, 40, `data-t1-blank="diff" data-dk-answer="${Math.abs(st[0].p - st[1].p)}"`), 8, 'justify-content:flex-start;width:100%') : ''), 6, 'width:100%'), 'data-t1-which="1"'));
  parts.push(frameTile([['Next time, a seller would make more of', 230], ['because', 540, '.']], 'data-t1-frame="why"', 40, true));
  if (L === 3) parts.push(frameTile([['If the costs went up, the profit would', 260, '.']], 'data-t1-frame="costs-up"', 40));
  return { html: grow(parts.join(''), 'gap:7px'), meta: { items: st.map((s) => `${s.id}:${s.money}-${s.c}`) } };
};

/* ================================================================ G3-795 how people live with the land (D2.Geo.4.3-5) */
MODES['t1-lands'] = function lands(d, rng) {
  const L = d.level, n = L === 1 ? 3 : 6;
  const ks = ['desert', 'arctic', 'rainforest'];
  // level 3 asks for THE card that changes the land: exactly one such card on its page
  const set = n === 3 ? ks.map((k) => rng.pick(B.LAND_CARDS.filter((x) => x.place === k))) : (() => { for (;;) { const x = balanced(rng, B.LAND_CARDS, (y) => y.place, ks, 6); if (L === 2 || x.filter((y) => y.way === 'change').length === 1) return x; } })();
  const cards = n === 3 ? fairOrder(rng, set, (x) => x.place) : set;
  const words = ks.map((k) => B.LANDS[k].word);
  const parts = [white(say('How do people’s ways of living (their culture) fit the land?', W - 40, 17, 'data-t1-culture="1"'), 'data-t1-tip="1"', 'padding:4px 14px'), keyTile(ks.map((k) => [B.LANDS[k].word, B.LANDS[k].means]), 'Places', 14)];
  const rows = cards.map((c, i) => itemRow(i + 1, c.id, say(c.text, L === 1 ? 390 : 290, L === 1 ? 17 : 16, `data-t1-card="${c.id}"`), oneOf(c.id, words, B.LANDS[c.place].word, L === 1 ? 14 : 13, '', L === 1 ? 'column' : 'row'), '', L === 1 ? 92 : 52));
  parts.push(rowsBox(rows, 5));
  if (L === 3) parts.push(frameTile([['Card', 60, 'shows people changing the land. They', 180, '.'], ['People use what their land gives them. For example,', 210], [W - 40, '.']], 'data-t1-frame="change"', 38));
  else if (L === 2) parts.push(frameTile([['Pick one card. It helps people live there because', 160], [W - 40, '.']], 'data-t1-frame="why"', 38));
  return { html: grow(parts.join(''), 'gap:6px'), meta: { items: cards.map((c) => c.id) } };
};

/* ================================================================ G3-796 why climates differ (D2.Geo.10.3-5) */
const D2R = Math.PI / 180;
function ne1(lon, lat) { const l = lon * D2R, p = lat * D2R, p2 = p * p, p4 = p2 * p2; return [l * (0.870700 - 0.131979 * p2 - 0.013791 * p4 + 0.003971 * p2 * p4 * p4 - 0.001529 * p4 * p4 * p4), p * (1.007226 + 0.015085 * p2 - 0.044475 * p2 * p4 + 0.028874 * p4 * p4 - 0.005916 * p2 * p4 * p4)]; }
/** the S2 world map's own projection (Natural Earth I, central meridian 0, 1000 units across, cropped at 84 N; batch-s2 build-geo.js) */
const worldXY = (lon, lat) => { const U = 500 / ne1(180, 0)[0], YTOP = ne1(0, 84)[1]; const [x, y] = ne1(lon, lat); return [500 + x * U, (YTOP - y) * U]; };
MODES['t1-climate'] = function climate(d, rng) {
  const L = d.level;
  const set = L === 1 ? [B.CLIMATES[0], B.CLIMATES[1]] : B.CLIMATES.slice();
  const letters = rng.shuffle('ABCD'.slice(0, set.length).split(''));
  const wmW = 640, wm = ART.worldMap(wmW, {}), k = wm.k;
  let marks = '';
  set.forEach((p, i) => { const [x, y] = worldXY(p.lon, p.lat).map((v) => v * k); marks += `<g data-t1-place="${p.id}" data-t1-letter="${letters[i]}"><circle cx="${f1(x)}" cy="${f1(y)}" r="4" fill="#E4574B" stroke="#3A3530" stroke-width="1.2" data-t1-dot="${p.id}"/><circle cx="${f1(x + 15)}" cy="${f1(y + (y < 26 ? 13 : -13))}" r="10" fill="#FFFFFF" stroke="#3A3530" stroke-width="1.4"/><text x="${f1(x + 15)}" y="${f1(y + (y < 26 ? 17.5 : -8.5))}" text-anchor="middle" font-family="Baloo 2" font-weight="700" font-size="13" fill="#3A3530">${letters[i]}</text></g>`; });
  const eq = worldXY(0, 0)[1] * k;
  marks += `<line x1="0" y1="${f1(eq)}" x2="${wmW}" y2="${f1(eq)}" stroke="#F2784B" stroke-width="1.4" stroke-dasharray="6 4"/><text x="6" y="${f1(eq - 4)}" font-family="Nunito" font-weight="800" font-size="11" fill="#3A3530">equator</text>`;
  const parts = [cream(scene(wm.svg + marks, wmW, wm.h, `0 0 ${wmW} ${f1(wm.h)}`, 'data-t1-art="world-climate"'), 'data-t1-map="1"', 'padding:4px;justify-content:center')];
  const byL = (p) => letters[set.indexOf(p)];
  if (L === 1) {
    parts.push(rowsBox(set.map((p, i) => itemRow(i + 1, p.id, say(`Place ${byL(p)} is near ${p.id === 'equator' ? 'the equator' : 'the North Pole'}. What is it like there?`, 330, 17, `data-t1-placeq="${p.id}"`), oneOf(p.id, ['warm all year', 'cold most of the year'], p.climate, 16, '', 'column'), '', 70)), 6));
    parts.push(frameTile([['Places near the equator are warm because', 260], [W - 40, '.']], 'data-t1-frame="why"', 40));
  } else {
    const reasons = rng.shuffle(set.slice());
    const rows = reasons.map((p, i) => itemRow(i + 1, p.id, say(p.reason, 400, 16, `data-t1-reason="${p.id}"`), row(say('Place', 52, 17) + numBox(48, 40, `data-t1-blank="letter" data-dk-answer="${byL(p)}"`), 4), '', 54));
    // the places by name: a child cannot know which dot is the mountain without them
    const named = set.slice().sort((p, q) => byL(p).localeCompare(byL(q))).map((p) => `${byL(p)}: ${p.name}`);
    parts.push(textTile('The places on the map', [named.slice(0, 2).join('  ·  '), named.slice(2).join('  ·  ')], 15, 'data-t1-tip="1"'), rowsBox(rows, 5));
    if (L === 3) parts.push(frameTile([['Mount Everest is nearer the equator than Greenland.'], ['It is cold because', 470, '.']], 'data-t1-frame="everest"', 38));
  }
  return { html: grow(parts.join(''), 'gap:6px'), meta: { items: set.map((p, i) => p.id + ':' + letters[i]) } };
};

/* ================================================================ the historical sources set (Riverton, a sample town) */
/** a source drawn as a card: its kind, its date, its lines (a diary in script-like italics, a newspaper with a headline) */
const sourceCard = (kind, head, date, lines, w, fs = 16, attrs = '') => box('dk-tile dk-tile--white', w, 'auto', col(row(`<span class="s3-q" data-dk-box style="font-size:17px">${esc(head)}</span>` + `<span class="s3-sm" data-dk-box style="width:auto;white-space:nowrap">${esc(date)}</span>`, 8, 'justify-content:space-between;width:100%') +
  lines.map((l, i) => say(l, w - 28, (kind === 'news' && i === 0) ? fs + 3 : fs, `data-t1-srcline="${i}"`, kind === 'diary' ? 'font-style:italic' : (kind === 'news' && i === 0) ? "font-family:'Baloo 2';letter-spacing:1px" : '')).join(''), 3, 'align-items:flex-start;width:100%'),
  `data-t1-source="${kind}"${attrs ? ' ' + attrs : ''}`, `padding:6px 12px;background:${kind === 'diary' ? '#FBF5E6' : kind === 'news' ? '#F4F2EC' : '#FFFFFF'};flex:1 1 0;justify-content:flex-start`);

/* G3-797 questions about people who made a change (D2.His.3.3-5; a record page) */
MODES['t1-changemaker'] = function changemaker(d, rng) {
  const L = d.level;
  const ppl = L === 1 ? [rng.pick(B.CHANGEMAKERS)] : rng.sample(B.CHANGEMAKERS, 2);
  const parts = [row(ppl.map((p) => sourceCard('card', cap(p.name), '', p.text, ppl.length === 1 ? W : (W - 10) / 2, 16, `data-t1-person="${p.id}"`)).join(''), 10, 'align-items:stretch')];
  if (L > 1) parts.push(white(row(say('I chose:', 80, 18) + recPicks(ppl.map((p) => p.name)), 10, 'justify-content:flex-start'), 'data-t1-chose="1"'));
  const fr = L === 1 ? [['What did', 260, 'change?'], ['How did', W - 140, '?'], ['Why did', W - 140, '?']] : [['What', W - 120, '?'], ['How', W - 110, '?'], ['Why', W - 110, '?']];
  parts.push(frameTile([{ head: 'My three questions' }, ...fr], 'data-t1-frame="questions"', L === 1 ? 50 : 44, true));
  if (L === 1) parts.push(white(row(q('Question words:', '', 'font-size:17px') + ['What', 'How', 'Why', 'change', 'start', 'build', 'help'].map((w0) => `<span class="g1-chip" data-dk-box>${w0}</span>`).join(''), 8, 'flex-wrap:wrap;justify-content:flex-start'), 'data-t1-bank="1"'));
  if (L >= 2) parts.push(frameTile([['A question about what stayed the same:', 290, '?']], 'data-t1-frame="same"', 42));
  if (L === 3) parts.push(white(col(say('Where could I find answers? Circle the ones I would try.', W - 40, 16) + recPicks(['a library book', 'a museum', 'a museum website', 'an old newspaper']), 4, 'align-items:flex-start'), 'data-t1-where="1"'));
  return { html: grow(parts.join(''), 'gap:7px'), meta: { record: 1, items: ppl.map((p) => p.id) } };
};

/* G3-798 two sources, one event (D2.His.10.3-5) */
MODES['t1-twosources'] = function twosources(d, rng) {
  const L = d.level, E = rng.pick(B.TWO_SOURCES), n = L === 1 ? 3 : 6;
  const ks = ['both', 'diary', 'news'];
  const facts = L === 1 ? fairOrder(rng, ks.map((k) => rng.pick(E.facts.filter((f) => f.in === k))), (f) => f.in) : balanced(rng, E.facts, (f) => f.in, ks, n);
  const words = { both: 'both', diary: 'only the diary', news: 'only the newspaper' };
  const parts = [row(sourceCard('diary', E.diary.head, E.diary.date, E.diary.text, (W - 10) / 2, 15) + sourceCard('news', E.news.head, E.news.date, E.news.text, (W - 10) / 2, 15), 10, 'align-items:stretch'),
    white(say('Which source says it? Circle one.', W - 40, 15), 'data-t1-tip="1"', 'padding:3px 14px')];
  parts.push(rowsBox(facts.map((f, i) => itemRow(i + 1, f.id, say(f.text, 330, 17, `data-t1-card="${f.id}"`), oneOf(f.id, ks.map((k) => words[k]), words[f.in], 14, '', 'row'), '', 44)), 4));
  if (L === 3) parts.push(frameTile([['The', 150, 'tells more about feelings because'], [W - 40, '.']], 'data-t1-frame="feelings"', 38));
  return { html: grow(parts.join(''), 'gap:6px'), meta: { e: E.id, items: [E.id, ...facts.map((f) => f.id)] } };
};

/* G3-799 who was it made for, and why? (D2.His.11.3-5) */
MODES['t1-audience'] = function audience(d, rng) {
  const L = d.level, n = 2, k0 = L === 1 ? 1 : 2;
  const set = rng.sample(B.AUDIENCE_SOURCES, n);
  // the wrong answers are plausible ones for the same source (never another source's answer)
  const others = (s, k) => rng.shuffle((k === 'audience' ? s.wrongAud : s.wrongPur).slice()).slice(0, k0);
  const cards = set.map((s, i) => {
    const aud = rng.shuffle([s.audience, ...others(s, 'audience')]), pur = rng.shuffle([s.purpose, ...others(s, 'purpose')]);
    const src = box('dk-tile dk-tile--white', 230, 'auto', col(`<span class="s3-sm" data-dk-box style="width:200px;text-align:center">A ${esc(s.kind)}, ${s.year}</span>` + s.lines.map((l, k) => say(l, 200, k === 0 ? 17 : 15, '', 'text-align:center' + (k === 0 ? ";font-family:'Baloo 2'" : ''))).join(''), 3), `data-t1-source="${s.id}"`, 'padding:6px 8px;background:#FBF5E6;border-color:#C9B27E');
    const ask = col(say('Who was it made for?', 360, 15) + oneOf(s.id + ':audience', aud, s.audience, 13, '', 'column') + say('Why was it made?', 360, 15) + oneOf(s.id + ':purpose', pur, s.purpose, 13, '', 'column') +
      (L === 3 ? frameLine(['The clue:', 290], 32) : ''), 3, 'align-items:flex-start');
    return box('dk-tile', W, 'auto', row(letterBadge(String(i + 1)) + src + ask, 10, 'align-items:center;width:100%;justify-content:flex-start'), `data-t1-row="${s.id}"`, 'padding:6px 10px;flex:1 1 auto');
  });
  const parts = [rowsBox(cards, 6)];
  return { html: grow(parts.join(''), 'gap:6px'), meta: { items: set.map((s) => s.id) } };
};

/* G3-800 questions from three sources (D2.His.12.3-5) */
MODES['t1-flood'] = function flood(d, rng) {
  const L = d.level, n = L === 1 ? 3 : 4;
  const srcW = (W - 20) / 3;
  const photo = box('dk-tile dk-tile--white', srcW, 'auto', col(`<span class="s3-q" data-dk-box style="font-size:16px">A photograph</span>` + scene(ART.floodPhoto(), srcW - 16, (srcW - 16) * 0.65, '0 0 200 130', 'data-t1-art="flood-photo"') + say('Main Street, March 26, 1913', srcW - 16, 13), 3), 'data-t1-source="photo"', 'padding:5px');
  const map = box('dk-tile dk-tile--white', srcW, 'auto', col(`<span class="s3-q" data-dk-box style="font-size:16px">A map</span>` + scene(ART.floodMap(), srcW - 16, (srcW - 16) * 0.65, '0 0 200 130', 'data-t1-art="flood-map"') + say('Riverton in the flood, 1913', srcW - 16, 13), 3), 'data-t1-source="map"', 'padding:5px');
  const letter = sourceCard('letter', B.FLOOD_LETTER.head, B.FLOOD_LETTER.date, B.FLOOD_LETTER.text, srcW, 13);
  const parts = [white(say('Riverton is a made-up town. Three sources tell about its flood in March 1913.', W - 40, 16), 'data-t1-intro="1"', 'padding:4px 14px'), row(photo + map + letter, 10, 'align-items:stretch')];
  const qs = balanced(rng, B.FLOOD_QUESTIONS, (x) => x.best, ['photo', 'map', 'letter'], n);
  const words = { photo: 'the photograph', map: 'the map', letter: 'the letter' };
  parts.push(rowsBox(qs.map((x, i) => itemRow(i + 1, x.id, say(x.q, 300, 17, `data-t1-card="${x.id}"`), oneOf(x.id, ['photo', 'map', 'letter'].map((k) => words[k]), words[x.best], 14), '', 44)), 4));
  if (L >= 2) parts.push(frameTile([['A question the sources raise together:', 250], [W - 40, '?']], 'data-t1-frame="together"', 38));
  if (L === 3) parts.push(frameTile([['A question none of them answers:', 300, '?'], ['I could look in', 470, '.']], 'data-t1-frame="none"', 38));
  return { html: grow(parts.join(''), 'gap:6px'), meta: { items: qs.map((x) => x.id) } };
};

/* G3-801 make a claim with evidence (D2.His.16.3-5) */
MODES['t1-claim'] = function claim(d, rng) {
  const L = d.level, C = B.CLAIMS[0], n = L === 1 ? 4 : 6;
  const ev = balanced(rng, C.evidence, (x) => (x.supports ? 'yes' : 'no'), ['yes', 'no'], n);
  const parts = [white(say('Riverton is a made-up town. The railroad reached it in 1870.', W - 40, 17), 'data-t1-intro="1"', 'padding:4px 14px')];
  if (L === 1) parts.push(white(row(q('Claim:') + say(C.claim, 480, 19, 'data-t1-claim="1"'), 10, 'justify-content:flex-start'), 'data-t1-claimbox="1"'));
  else { const opts = rng.shuffle([C.claim, C.other]); parts.push(white(col(say('Read the evidence. Circle the claim it supports.', W - 40, 16) + oneOf('claim', opts, C.claim, 16, '', 'column', 600), 4, 'align-items:flex-start'), 'data-t1-claimbox="1"')); }
  parts.push(rowsBox(ev.map((x, i) => itemRow(i + 1, x.id, say(x.text, 380, 16, `data-t1-card="${x.id}"`), oneOf(x.id, ['supports it', 'does not'], x.supports ? 'supports it' : 'does not', 14), '', 46)), 4));
  if (L >= 2) parts.push(frameTile([['Claim:', 560, '.'], ['Evidence 1:', 520, '.'], ['Evidence 2:', 520, '.']].concat(L === 3 ? [['Another source that could help:', 340, '.']] : []), 'data-t1-frame="claim"', 38));
  return { html: grow(parts.join(''), 'gap:6px'), meta: { items: ev.map((x) => x.id) } };
};

/* ================================================================ G2-758 how we sway each other (NHES 2.2.3) */
MODES['t1-sway'] = function sway(d, rng) {
  const L = d.level, n = L === 1 ? 3 : L === 2 ? 5 : 4;
  const ks = ['family', 'friends', 'ads'];
  const cards = n === 3 ? fairOrder(rng, ks.map((k) => rng.pick(B.INFLUENCE2.filter((x) => x.who === k))), (x) => x.who) : pickFair(rng, () => balanced(rng, B.INFLUENCE2, (x) => x.who, ks, n), (x) => [x.who, x.good]);
  const who = ks.map((k) => B.INFLUENCE2_WHO[k]);
  const rows = cards.map((c, i) => itemRow(i + 1, c.id, say(c.text, L === 1 ? 400 : 290, L === 1 ? 18 : 17, `data-t1-card="${c.id}"`),
    L === 1 ? oneOf(c.id, who, B.INFLUENCE2_WHO[c.who], 16, '', 'column') : row(oneOf(c.id, who, B.INFLUENCE2_WHO[c.who], 14, '', 'column') + oneOf(c.id + ':good', ['healthy', 'not healthy'], c.good ? 'healthy' : 'not healthy', 14, 'data-t1-good="1"', 'column'), 8), '', L === 1 ? 100 : 74));
  const parts = [white(say(L === 1 ? 'Who changes the choice? Circle one.' : 'Who changes the choice? Is the choice healthy? Circle.', W - 40, 17), 'data-t1-tip="1"', 'padding:4px 14px'), rowsBox(rows, 6)];
  if (L === 3) parts.push(frameTile([['I can be a good example for', 220, '.'], ['I can', 520, '.']], 'data-t1-frame="example"', 44));
  return { html: grow(parts.join(''), 'gap:7px'), meta: { items: cards.map((c) => c.id) } };
};

/* ================================================================ G2-759 steps to my goal (NHES 6.2.4) */
MODES['t1-goalsteps'] = function goalsteps(d, rng) {
  const L = d.level, Gl = rng.pick(B.GOALS2), n = L === 2 ? 6 : 4;
  const cards = balanced(rng, Gl.actions, (x) => (x.helps ? 'y' : 'n'), ['y', 'n'], n);
  const parts = [white(row(q('My goal:') + say(Gl.goal, 460, 21, 'data-t1-goal="1"'), 10, 'justify-content:flex-start'), 'data-t1-goalbox="1"', 'padding:8px 14px')];
  parts.push(rowsBox(cards.map((c, i) => itemRow(i + 1, c.id, say(c.text, 380, 19, `data-t1-card="${c.id}"`), oneOf(c.id, ['helps', 'does not help'], c.helps ? 'helps' : 'does not help', 17, '', 'column'), '', L === 1 ? 110 : 76)), 6));
  if (L === 2) parts.push(frameTile([{ head: 'Two steps I will take' }, ['1.', 580, '.'], ['2.', 580, '.']], 'data-t1-frame="steps"', 44, true));
  // level 3: a whole plan (steps, a helper, a way to check) - the goal-setting skill, not only sorting steps
  if (L === 3) parts.push(frameTile([{ head: 'My plan' }, ['Step 1:', 540, '.'], ['Step 2:', 540, '.'], ['Someone who can help me:', 380, '.'], ['I will check how I am doing by', 300, '.']], 'data-t1-frame="plan"', 44, true));
  return { html: grow(parts.join(''), 'gap:7px'), meta: { g: Gl.id, items: [Gl.id, ...cards.map((c) => c.id)] } };
};

/* ================================================================ G3 health: healthy body, healthy choices */
/* G3-802 my strengths and supports (NHES 1.5.1; a record page) */
MODES['t1-strengths'] = function strengths(d) {
  const L = d.level;
  const parts = [];
  if (L === 1) parts.push(white(col(q('My strengths: circle two.') + recPicks(B.STRENGTHS), 6, 'align-items:flex-start'), 'data-t1-strengths="1"', 'padding:8px 14px'));
  else parts.push(frameTile([{ head: 'My strengths' }, ['I am good at', 500, '.'], ['People say I am', 480, '.']], 'data-t1-frame="strengths"', 44));
  parts.push(frameTile([{ head: 'My supports' }, ['A grown-up at school who helps me:', 300, '.'], ['A place in our town that helps people stay healthy:', 160], [W - 40, '.']], 'data-t1-frame="supports"', 44));
  if (L === 1) parts.push(white(row(q('Places:', '', 'font-size:17px') + B.SUPPORT_PLACES.map((w0) => `<span class="g1-chip" data-dk-box>${w0}</span>`).join(''), 8, 'flex-wrap:wrap;justify-content:flex-start'), 'data-t1-bank="1"'));
  parts.push(frameTile([{ head: 'My plan' }, ['My strength', 330, 'helps me stay healthy'], ['because', 540, '.']], 'data-t1-frame="plan"', 44, true));
  if (L === 3) parts.push(frameTile([['When something is hard, I can use my strength to', 170], [W - 40, '.']], 'data-t1-frame="hard"', 44));
  return { html: grow(parts.join(''), 'gap:8px'), meta: { record: 1, items: [String(L)] } };
};

/* G3-803 the parts of wellness (NHES 1.5.2) */
MODES['t1-wellness'] = function wellness(d, rng) {
  const L = d.level, n = L === 1 ? 4 : 8;
  const ks = ['body', 'feelings', 'people', 'places'];
  const cards = n === 4 ? fairOrder(rng, ks.map((k) => rng.pick(B.WELLNESS_CARDS.filter((x) => x.part === k))), (x) => x.part) : balanced(rng, B.WELLNESS_CARDS, (x) => x.part, ks, 8);
  const words = ks.map((k) => B.WELLNESS[k].word);
  const parts = [keyTile(ks.map((k) => [B.WELLNESS[k].word, B.WELLNESS[k].means]), 'The parts of wellness', 14)];
  parts.push(rowsBox(cards.map((c, i) => itemRow(i + 1, c.id, say(c.text, 240, 16, `data-t1-card="${c.id}"`), oneOf(c.id, words, B.WELLNESS[c.part].word, 13), '', L === 1 ? 84 : 46)), 4));
  if (L === 3) parts.push(frameTile([['One thing I will do for my', 120, ':', 250, '.']], 'data-t1-frame="mine"', 40));
  return { html: grow(parts.join(''), 'gap:6px'), meta: { items: cards.map((c) => c.id) } };
};

/* G3-804 staying healthy with asthma or a food allergy (NHES 1.5.4) */
MODES['t1-condition'] = function condition(d, rng) {
  const L = d.level, Cn = rng.pick(B.CONDITIONS), n = L === 2 ? 6 : 4;
  const cards = balanced(rng, Cn.cards, (x) => (x.helps ? 'y' : 'n'), ['y', 'n'], n);
  const parts = [textTile(Cn.head, Cn.text, 17, `data-t1-condition="${Cn.id}"`)];
  parts.push(white(say(`Does it help ${Cn.who} stay healthy and safe? Circle.`, W - 40, 16), 'data-t1-tip="1"', 'padding:3px 14px'));
  parts.push(rowsBox(cards.map((c, i) => itemRow(i + 1, c.id, say(c.text, 380, 17, `data-t1-card="${c.id}"`), oneOf(c.id, ['helps', 'does not help'], c.helps ? 'helps' : 'does not help', 14), L === 3 ? frameLine(['Why:', 470], 32) : '', L === 3 ? 84 : 48)), 5));
  // level 3: the child also writes why each one helps or does not (more than level 2's sorting)
  if (L >= 2) parts.push(frameTile([[`A friend can help ${Cn.who} by`, 400, '.']], 'data-t1-frame="friend"', 40));
  if (L === 3) parts.push(frameTile([['Many people have health conditions.'], ['They stay healthy by', 440, '.']], 'data-t1-frame="many"', 40));
  return { html: grow(parts.join(''), 'gap:6px'), meta: { c: Cn.id, items: [Cn.id, ...cards.map((c) => c.id)] } };
};

/* G3-805 our surroundings and our health (NHES 1.5.6) */
MODES['t1-surround'] = function surround(d, rng) {
  const L = d.level, n = L === 1 ? 3 : 5;
  const set = rng.sample(B.SURROUNDINGS, n);
  const pairs = set.map((x) => ({ key: x.id, left: cap(x.thing), right: cap(x.effect) + '.' }));
  const m = matchPart(pairs, rng, { lw: 255, rw: 315, h: L === 1 ? 100 : 66, fs: L === 1 ? 19 : 17, heads: ['In our surroundings', 'How it affects health'] });
  const parts = [m.html];
  if (L >= 2) {
    const two = rng.sample(set, 2);
    parts.push(frameTile([{ head: 'What can a community do?' }, ...two.map((x) => [cap(x.thing) + ':', 560 - Math.round(x.thing.length * 8.6), '.'])], 'data-t1-frame="community"', 40));
  }
  if (L === 3) parts.push(frameTile([['One thing I can do for a healthy place:', 240, '.']], 'data-t1-frame="me"', 40));
  return { html: grow(parts.join(''), 'gap:8px'), meta: { items: set.map((x) => x.id) } };
};

/* G3-806 when to get health care (NHES 1.5.7) */
MODES['t1-care'] = function care(d, rng) {
  const L = d.level, n = L === 2 ? 9 : 6;
  const ks = ['home', 'see', '911'];
  const cards = balanced(rng, B.CARE, (x) => x.where, ks, n);
  const words = ks.map((k) => B.CARE_WHERE[k]);
  const parts = [white(col(say('Always tell a trusted grown-up when you are hurt or sick.', W - 40, 17, 'data-t1-rule="1"') + say('Then, what kind of care is needed? Circle one.', W - 40, 15), 2, 'align-items:flex-start'), 'data-t1-tip="1"', 'padding:5px 14px')];
  parts.push(rowsBox(cards.map((c, i) => itemRow(i + 1, c.id, say(cap(c.text), 300, 17, `data-t1-card="${c.id}"`), oneOf(c.id, words, B.CARE_WHERE[c.where], 14), '', L === 2 ? 46 : 60)), 4));
  if (L >= 2) parts.push(frameTile([['Kids get checkups even when they feel well because', 120], [W - 40, '.']], 'data-t1-frame="checkup"', 40));
  if (L === 3) parts.push(frameTile([['When I call 911, I tell them', 380, '.']], 'data-t1-frame="911"', 40));
  return { html: grow(parts.join(''), 'gap:6px'), meta: { items: cards.map((c) => c.id) } };
};

/* G3-807 handling influences (NHES 2.5.4): circle every good strategy */
MODES['t1-strategies'] = function strategies(d, rng) {
  const L = d.level, n = L === 2 ? 4 : 3;
  const set = rng.sample(B.STRATEGIES, n);
  // how many good ways a row holds (2 or 1): both counts on every page, so a child cannot circle "two of three" by habit
  const nGood = (() => { for (;;) { const x = set.map(() => (rng.next() < 0.5 ? 2 : 1)); if (new Set(x).size === 2) return x; } })();
  const rows = set.map((s, i) => {
    const goods = nGood[i] === 2 ? s.good : [rng.pick(s.good)];
    const opts = rng.shuffle(nGood[i] === 2 ? [...goods, s.bad] : [...goods, s.bad, s.bad2]);
    return itemRow(i + 1, s.id, say(s.influence, 250, 16, `data-t1-card="${s.id}"`), someOf(s.id, opts, goods, 14, 330), L === 3 ? frameLine(['What I would do:', 470], 32) : '', 60);
  });
  const parts = [white(say('Circle EVERY good way to handle each influence.', W - 40, 17), 'data-t1-tip="1"', 'padding:4px 14px'), rowsBox(rows, 5)];
  if (L === 2) parts.push(frameTile([['An influence I see a lot:', 380, '.'], ['What I can do:', 480, '.']], 'data-t1-frame="mine"', 38));
  return { html: grow(parts.join(''), 'gap:6px'), meta: { items: set.map((s) => s.id) } };
};

/* G3-808 can I trust this health claim? (NHES 3.5.3) */
MODES['t1-trust'] = function trust(d, rng) {
  const L = d.level, n = L === 1 ? 4 : 6;
  const cards = balanced(rng, B.CLAIMS_H, (x) => (x.trust ? 'y' : 'n'), ['y', 'n'], n);
  const parts = [white(col(say('Ask: Who says it? Do they know about health? Are they selling something?', W - 40, 16, 'data-t1-rule="1"') + say(L === 1 ? 'Circle: trust it, or check it with a trusted grown-up.' : 'Circle yes or no. Then circle: trust it, or check it.', W - 40, 15), 2, 'align-items:flex-start'), 'data-t1-tip="1"', 'padding:5px 14px')];
  parts.push(rowsBox(cards.map((c, i) => itemRow(i + 1, c.id, say(c.text, L === 1 ? 410 : 330, 16, `data-t1-card="${c.id}"`),
    L === 1 ? oneOf(c.id, ['trust it', 'check it'], c.trust ? 'trust it' : 'check it', 15, '', 'column') : row(col(say('Selling?', 70, 13) + oneOf(c.id + ':selling', ['yes', 'no'], c.selling ? 'yes' : 'no', 13, 'data-t1-selling="1"'), 2) + oneOf(c.id, ['trust it', 'check it'], c.trust ? 'trust it' : 'check it', 14, '', 'column'), 8), '', L === 1 ? 70 : 56)), 4));
  if (L === 3) parts.push(frameTile([['A health claim I have heard:', 340, '.'], ['I can check it by', 450, '.']], 'data-t1-frame="mine"', 38));
  return { html: grow(parts.join(''), 'gap:6px'), meta: { items: cards.map((c) => c.id) } };
};

/* G3-809 supports and barriers (NHES 6.5.4) */
MODES['t1-barriers'] = function barriers(d, rng) {
  const L = d.level, Gl = rng.pick(B.BARRIERS), n = L === 1 ? 4 : 6;
  const cards = balanced(rng, Gl.cards, (x) => x.kind, ['support', 'barrier'], n);
  const parts = [white(row(q('Goal:') + say(Gl.goal.replace('My goal: ', ''), 520, 19, 'data-t1-goal="1"'), 10, 'justify-content:flex-start'), 'data-t1-goalbox="1"', 'padding:6px 14px'),
    keyTile([['support', 'something that helps me reach my goal'], ['barrier', 'something that gets in the way']])];
  parts.push(rowsBox(cards.map((c, i) => itemRow(i + 1, c.id, say(cap(c.text), 390, 17, `data-t1-card="${c.id}"`), oneOf(c.id, ['support', 'barrier'], c.kind, 15), '', L === 1 ? 70 : 46)), 4));
  if (L >= 2) parts.push(frameTile([['A barrier:', 190, 'My way around it:', 190, '.']], 'data-t1-frame="around"', 40));
  if (L === 3) parts.push(frameTile([['Another barrier:', 160, 'My way around it:', 170, '.']], 'data-t1-frame="around2"', 40));
  return { html: grow(parts.join(''), 'gap:6px'), meta: { g: Gl.id, items: [Gl.id, ...cards.map((c) => c.id)] } };
};

/* G3-810 when should I speak up? (NHES 8.5.1) */
MODES['t1-speakup'] = function speakup(d, rng) {
  const L = d.level, n = L === 1 ? 4 : 6;
  const cards = balanced(rng, B.SPEAKUP, (x) => (x.speak ? 'y' : 'n'), ['y', 'n'], n);
  const parts = [white(say('Speaking up means telling someone who can help make things healthier or safer. Circle one for each.', W - 40, 16), 'data-t1-tip="1"', 'padding:5px 14px')];
  parts.push(rowsBox(cards.map((c, i) => itemRow(i + 1, c.id, say(c.text, 400, 17, `data-t1-card="${c.id}"`), oneOf(c.id, ['speak up', 'no need'], c.speak ? 'speak up' : 'no need', 15, '', 'column'), '', L === 1 ? 80 : 54)), 5));
  if (L >= 2) parts.push(frameTile([['For number', 60, ', I would speak to', 220, '.']], 'data-t1-frame="who"', 40));
  if (L === 3) parts.push(frameTile([['I would say:', 510, '.']], 'data-t1-frame="say"', 40));
  return { html: grow(parts.join(''), 'gap:6px'), meta: { items: cards.map((c) => c.id) } };
};

/* G3-811 teaming up to speak up (NHES 8.5.2) */
MODES['t1-team'] = function team(d, rng) {
  const L = d.level, n = L === 1 ? 3 : 4;
  const roles = rng.sample(B.ROLES, n);
  const pairs = roles.map((x) => ({ key: x.id, left: cap(x.role), right: cap(x.job) + '.' }));
  const m = matchPart(pairs, rng, { lw: 210, rw: 360, h: L === 1 ? 84 : 56, fs: 17, heads: ['Team job', 'What this teammate does'] });
  const parts = [white(say('A class team makes a health campaign to get more kids drinking water.', W - 40, 17), 'data-t1-intro="1"', 'padding:5px 14px'), m.html];
  if (L >= 2) {
    const ts = balanced(rng, B.TEAM_TRUTHS, (x) => (x.true ? 'y' : 'n'), ['y', 'n'], 4);
    parts.push(white(say('Is it true about working as a team?', W - 40, 16), 'data-t1-tip="1"', 'padding:3px 14px'), rowsBox(ts.map((x, i) => itemRow(i + 1, x.id, say(x.text, 430, 16, `data-t1-card="${x.id}"`), oneOf(x.id, ['true', 'not true'], x.true ? 'true' : 'not true', 14), '', 44)), 4));
  }
  if (L === 3) parts.push(frameTile([['My job on the team:', 170, 'I would', 200, '.']], 'data-t1-frame="job"', 40));
  return { html: grow(parts.join(''), 'gap:6px'), meta: { items: roles.map((x) => x.id) } };
};

/* G3-812 the advocacy toolkit and my health message (NHES 8.5.3, 8.5.4) */
MODES['t1-advocate'] = function advocate(d, rng) {
  const L = d.level, A = rng.pick(B.ADVOCACY);
  const skills = L === 1 ? ['message', 'reason', 'fact'] : ['message', 'reason', 'fact', 'audience', 'share'];
  const pairs = skills.map((k) => ({ key: k, left: cap(B.ADVOCACY_SKILLS[k]), right: '“' + A.ex[k].replace(/[.!]$/, '') + '”' }));
  const m = matchPart(pairs, rng, { lw: 200, rw: 370, h: L === 1 ? 64 : L === 2 ? 50 : 42, fs: 16, heads: ['Advocacy skill', `An example about ${A.topic}`] });
  const parts = [white(say('A reason tells why it matters. A fact is something you can count or check.', W - 40, 15), 'data-t1-tip="1"', 'padding:2px 14px'), m.html];
  const fr = [{ head: 'My health message' }, ['My message:', 500, '!'], ['My reason:', 520, '.'], ['A true fact:', 510, '.']];
  if (L === 2) fr.push(['Who I want to reach:', 430, '.'], ['How I will share it:', 440, '.']);
  parts.push(frameTile(fr, 'data-t1-frame="message"', L === 1 ? 46 : L === 2 ? 38 : 36));
  if (L === 1) parts.push(white(row(q('Ideas:', '', 'font-size:17px') + ['wash hands', 'drink water', 'sleep', 'play outside', 'eat fruit', 'wear a helmet'].map((w0) => `<span class="g1-chip" data-dk-box>${w0}</span>`).join(''), 8, 'flex-wrap:wrap;justify-content:flex-start'), 'data-t1-bank="1"'));
  if (L === 3) parts.push(labelledDraw(W, 232, 'my poster', 'data-dk-prompt="poster"', '', 16));
  return { html: grow(parts.join(''), 'gap:6px'), meta: { topic: A.id, items: [A.id, ...skills] } };
};

/* ================================================================ G3 health: safe, kind and ready to help */
/* G3-813 active listening (NHES 4.5.2) */
MODES['t1-listen'] = function listen(d, rng) {
  const L = d.level, n = L === 3 ? 4 : 6;
  const cards = balanced(rng, B.LISTENING, (x) => (x.listen ? 'y' : 'n'), ['y', 'n'], n);
  const parts = [white(say('An active listener shows the speaker they care. Circle one for each.', W - 40, 16), 'data-t1-tip="1"', 'padding:4px 14px'),
    rowsBox(cards.map((c, i) => itemRow(i + 1, c.id, say(c.text, 390, 17, `data-t1-card="${c.id}"`), oneOf(c.id, ['listening', 'not listening'], c.listen ? 'listening' : 'not listening', 15, '', 'column'), '', L === 1 ? 64 : 48)), 4)];
  if (L >= 2) parts.push(white(col(q('Role play: my partner checks each step I do.') + row(B.LISTEN_STEPS.map((s) => row(box('', 24, 24, '', 'data-t1-tick="1"', 'display:block;border:2.5px solid #3A3530;border-radius:4px') + say(s, 120, 14), 6)).join(''), 10, 'flex-wrap:wrap;justify-content:flex-start'), 4, 'align-items:flex-start'), 'data-t1-roleplay="1"'));
  if (L === 3) { const two = rng.sample(B.SAY_BACK, 2); parts.push(frameTile([{ head: 'Say it back in your own words.' }, ...two.flatMap((s) => [[`“${s}”`], ['You', 560, '.']])], 'data-t1-frame="sayback"', 36)); }
  return { html: grow(parts.join(''), 'gap:6px'), meta: { items: cards.map((c) => c.id) } };
};

/* G3-814 ask for help, offer help (NHES 4.5.3) */
MODES['t1-help'] = function help(d, rng) {
  const L = d.level, n = L === 1 ? 3 : 4;
  const set = balanced(rng, B.HELP, (x) => x.kind, ['ask', 'offer'], n);
  const pos = places(n, 2, rng);
  const rows = set.map((s, i) => { const opts = pos[i] === 0 ? [s.clear, s.unclear] : [s.unclear, s.clear]; return itemRow(i + 1, s.id, say(s.situation, 210, 16, `data-t1-card="${s.id}"`), oneOf(s.id, opts, s.clear, 14, '', 'column', 330), '', 70); });
  const parts = [white(say(L === 1 ? 'Circle the clear, kind thing to say.' : 'Circle the clear, kind thing to say. A clear ask says who, what and why.', W - 40, 16), 'data-t1-tip="1"', 'padding:4px 14px'), rowsBox(rows, 5)];
  if (L >= 2) parts.push(frameTile([['I need help with a cut. I would say:', 240], ['“', 580, '”']], 'data-t1-frame="ask"', 38));
  if (L === 3) parts.push(frameTile([['A classmate drops all her books. I would say:', 150], ['“', 580, '”']], 'data-t1-frame="offer"', 38));
  return { html: grow(parts.join(''), 'gap:6px'), meta: { items: set.map((s) => s.id) } };
};

/* G3-815 boundaries (NHES 4.5.4) */
MODES['t1-boundary'] = function boundary(d, rng) {
  const L = d.level, n = L === 1 ? 2 : 3;
  const set = rng.sample(B.BOUNDARY, n);
  const pos = places(n, 3, rng);
  const rows = set.map((s, i) => { const others = rng.shuffle([s.rude, s.silent]); const opts = others.slice(); opts.splice(pos[i], 0, s.clear); return itemRow(i + 1, s.id, say(s.situation, 220, 16, `data-t1-card="${s.id}"`), oneOf(s.id, opts, s.clear, 14, '', 'column', 300), '', 70); });
  const rs = rng.sample(B.RESPECT, L === 2 ? 2 : 1), rp = places(rs.length, 2, rng);
  const rrows = rs.map((s, i) => itemRow(n + i + 1, s.id, say(s.situation, 260, 16, `data-t1-card="${s.id}"`), oneOf(s.id, rp[i] === 0 ? [s.right, s.wrong] : [s.wrong, s.right], s.right, 14, '', 'column', 280), '', 60));
  const parts = [white(say('A boundary tells others what is okay with you. Circle the clear, kind way to set it.', W - 40, 16), 'data-t1-tip="1"', 'padding:4px 14px'), rowsBox(rows, 5),
    white(say('Respect a boundary. Circle what to do.', W - 40, 16), 'data-t1-tip2="1"', 'padding:3px 14px'), rowsBox(rrows, 5)];
  if (L >= 2) parts.push(frameTile([['A boundary of mine:', 470, '.']], 'data-t1-frame="mine"', 38));
  if (L === 3) parts.push(frameTile([['If someone does not respect my boundary, I can', 160], [W - 40, '.']], 'data-t1-frame="tell"', 38));
  return { html: grow(parts.join(''), 'gap:6px'), meta: { items: [...set, ...rs].map((s) => s.id) } };
};

/* G3-816 kind words, said and online (NHES 4.5.7) */
MODES['t1-kindwords'] = function kindwords(d, rng) {
  const L = d.level;
  const parts = [];
  if (L === 1) {
    const cards = balanced(rng, B.MESSAGES.filter((x) => !x.l3), (x) => (x.kind ? 'y' : 'n'), ['y', 'n'], 6);
    parts.push(white(say('Is the message kind or unkind? Circle.', W - 40, 17), 'data-t1-tip="1"', 'padding:4px 14px'), rowsBox(cards.map((c, i) => itemRow(i + 1, c.id, say((c.online ? 'Online: ' : 'Said: ') + '“' + c.text + '”', 430, 17, `data-t1-card="${c.id}"`), oneOf(c.id, ['kind', 'unkind'], c.kind ? 'kind' : 'unkind', 16, '', 'column'), '', 64)), 5));
    parts.push(frameTile([['A kind thing to say to a new classmate:', 230, '.']], 'data-t1-frame="new"', 42));
    return { html: grow(parts.join(''), 'gap:6px'), meta: { items: cards.map((c) => c.id) } };
  }
  const un = L === 2 ? rng.sample(B.MESSAGES.filter((x) => !x.kind && !x.l3), 3) : rng.shuffle(B.MESSAGES.filter((x) => x.l3));
  parts.push(white(say('Rewrite each unkind message so it is kind.', W - 40, 17), 'data-t1-tip="1"', 'padding:4px 14px'));
  parts.push(rowsBox(un.map((c, i) => itemRow(i + 1, c.id, say((c.online ? 'Online: ' : 'Said: ') + '“' + c.text + '”', 560, 17, `data-t1-card="${c.id}"`), '', frameLine(['Kind:', 560], 38), 78)), 5));
  const sad = rng.pick(B.SAD_FRIENDS);
  parts.push(frameTile([[sad], ['I could say:', 520, '.']], 'data-t1-frame="sad"', 40));
  if (L === 3) parts.push(frameTile([['Before I post online, I ask myself:', 280, '?']], 'data-t1-frame="post"', 40));
  return { html: grow(parts.join(''), 'gap:6px'), meta: { record: 1, items: [...un.map((c) => c.id), sad] } };
};

/* G3-817 quick choice or careful decision? (NHES 5.5.1) */
MODES['t1-quickcareful'] = function quickcareful(d, rng) {
  const L = d.level, n = L === 2 ? 6 : 4;
  const cards = balanced(rng, B.DECIDE_KIND, (x) => (x.careful ? 'y' : 'n'), ['y', 'n'], n);
  const parts = [keyTile([['quick choice', 'safe either way: just pick'], ['careful decision', 'health or safety is at stake: stop and think it through']], 'Key', 14),
    white(say('Not sure? Don’t touch it. Tell a trusted grown-up.', W - 40, 16), 'data-t1-tip="1"', 'padding:3px 14px'),
    rowsBox(cards.map((c, i) => itemRow(i + 1, c.id, say(c.text, 380, 17, `data-t1-card="${c.id}"`), oneOf(c.id, ['quick choice', 'careful decision'], c.careful ? 'careful decision' : 'quick choice', 15, '', 'column'), '', L === 1 ? 84 : 56)), 5)];
  if (L >= 2) parts.push(frameTile([['Number', 60, 'needs careful steps because', 260, '.']], 'data-t1-frame="why"', 40));
  if (L === 3) parts.push(frameTile([['The steps: stop, think of choices, think of results, choose, then', 60], [W - 40, '.']], 'data-t1-frame="steps"', 40));
  return { html: grow(parts.join(''), 'gap:6px'), meta: { items: cards.map((c) => c.id) } };
};

/* G3-818 decide alone or get help? (NHES 5.5.2) */
MODES['t1-alonehelp'] = function alonehelp(d, rng) {
  const L = d.level, n = L === 1 ? 4 : 6;
  const cards = balanced(rng, B.DECIDE_HELP, (x) => (x.help ? 'y' : 'n'), ['y', 'n'], n);
  const parts = [white(say('Can I make this health decision alone, or do I need a trusted grown-up? Circle.', W - 40, 16), 'data-t1-tip="1"', 'padding:4px 14px'),
    rowsBox(cards.map((c, i) => itemRow(i + 1, c.id, say(cap(c.text), 380, 17, `data-t1-card="${c.id}"`), oneOf(c.id, ['I can decide', 'ask a grown-up'], c.help ? 'ask a grown-up' : 'I can decide', 15, '', 'column'), '', L === 1 ? 84 : 56)), 5)];
  if (L >= 2) parts.push(frameTile([['A trusted grown-up at school I could ask:', 220, '.']], 'data-t1-frame="who"', 40));
  if (L === 3) parts.push(frameTile([['Number', 60, 'needs a grown-up because', 270, '.']], 'data-t1-frame="why"', 40));
  return { html: grow(parts.join(''), 'gap:6px'), meta: { items: cards.map((c) => c.id) } };
};

/* G3-819 options and outcomes (NHES 5.5.3) */
MODES['t1-outcomes'] = function outcomes(d, rng) {
  const L = d.level, k = L === 2 ? 2 : 1;
  const sits = rng.sample(B.OUTCOMES, k);
  const parts = [];
  sits.forEach((s) => {
    parts.push(textTile('', [s.situation], 18, `data-t1-situation="${s.id}"`, 'padding:4px 14px'));
    const pairs = s.options.map((o) => ({ key: o.id, left: o.option, right: o.outcome }));
    parts.push(matchPart(pairs, rng, { lw: 285, rw: 285, h: k === 2 ? 52 : 76, fs: 16, heads: ['If I choose to', 'What will likely happen'] }).html);
  });
  if (L === 1) parts.push(frameTile([['The best choice for me and for others:', 240, '.']], 'data-t1-frame="best"', 42));
  if (L === 3) parts.push(frameTile([['I would choose', 470, ','], ['because it is best for me and for others:', 200], [W - 40, '.'], ['Another choice I could add:', 380, '.']], 'data-t1-frame="choose"', 40));
  return { html: grow(parts.join(''), 'gap:6px'), meta: { items: sits.map((s) => s.id) } };
};

/* G3-820 looking back on a decision (NHES 5.5.5) */
MODES['t1-lookback'] = function lookback(d, rng) {
  const L = d.level, S = rng.pick(B.LOOK_BACK);
  const parts = [];
  if (L <= 2) {
    parts.push(textTile('A decision', S.story, 18, `data-t1-story="${S.id}"`));
    const who = S.id === 'leftout' ? 'Jayden' : 'Rosa';
    parts.push(frameTile([[`What happened to ${who}:`, 400, '.'], ['What happened to others:', 400, '.'], [`Would you choose what ${who} chose? Why?`, 230], [W - 40, '.']].concat(L === 1 ? [[`Next time, ${who} could also`, 400, '.']] : []), 'data-t1-frame="story"', 46, L === 1));
  }
  if (L >= 2) parts.push(frameTile([{ head: 'Looking back on my own decision' }, ['At school or at play, I decided to', 270, '.'], ['What happened to me:', 450, '.'], ['What happened to others:', 420, '.']], 'data-t1-frame="mine"', 46, true));
  if (L === 3) parts.push(white(row(say('Would I choose the same again?', 300, 17) + recPicks(['yes', 'no', 'not sure'], 17), 10, 'justify-content:flex-start'), 'data-t1-again="1"'),
    frameTile([['Why:', 560, '.'], ['What I learned:', 480, '.'], ['Next time I will', 500, '.']], 'data-t1-frame="learned"', 46, true));
  return { html: grow(parts.join(''), 'gap:7px'), meta: { record: 1, items: [S.id, String(L)] } };
};

/* ================================================================ the T1 page checks + the type */
/**
 * The T1 page checks (in page.evaluate), on top of the S3 chain. Each fails when it finds nothing to judge on a page that
 * must have it.
 *  - a circle-every group has at least one right and one not right;
 *  - the hundred-flats drawn are the number the row stamps; every figure counts the unit squares its area stamps; the
 *    split line falls after the stamped columns; the unit tile is the only 1 x 1 tile;
 *  - the world map's letters sit on their place's country;
 *  - a picture card shows the pictures its count stamps (the pizza rows);
 *  - every writing line of a frame is at least `minLine` px long; every pick's words stay inside it.
 */
function t1VerifyInPage(OPT) {
  const f = [];
  const R = document.querySelector('[data-dk]');
  if (!R) return ['no dk root'];
  const mode = R.dataset.dk;
  R.querySelectorAll('[data-t1-some]').forEach((g0) => { const a = [...g0.querySelectorAll('[data-dk-answer]')].map((e) => e.dataset.dkAnswer); if (!a.includes('right') || !a.includes('no')) f.push(`${g0.dataset.dkItem}: a circle-every group with ${a.filter((x) => x === 'right').length} right of ${a.length}`); });
  if (mode === 't1-hundreds') {
    const rows = [...R.querySelectorAll('[data-t1-hundreds]')];
    if (!rows.length) f.push('no hundreds rows (the flats check would measure nothing)');
    rows.forEach((r) => { const n = Number(r.dataset.t1Hundreds), fl = r.querySelectorAll('[data-lcs-block="hundred"]').length || [...r.querySelectorAll('svg[data-lcs-h]')].reduce((s0, e) => s0 + Number(e.dataset.lcsH), 0); if (fl !== n) f.push(`a row draws ${fl} flats but stamps ${n}`); });
  }
  if (mode === 't1-unitsq') {
    const figs = [...R.querySelectorAll('svg[data-t1-figure]')];
    if (!figs.length) f.push('no figures (the area check would measure nothing)');
    figs.forEach((s0) => { const n = s0.querySelectorAll('[data-t1-cell]').length, ans = s0.parentElement.querySelector('[data-t1-blank="area"]'); if (n !== Number(s0.dataset.t1Figure)) f.push(`a figure draws ${n} squares, stamps ${s0.dataset.t1Figure}`); if (!ans || Number(ans.dataset.dkAnswer) !== n) f.push(`a figure's area answer is not its ${n} squares`); });
    const tl = [...R.querySelectorAll('svg[data-t1-tilesize]')], u = R.querySelector('svg[data-t1-unitbar] line');
    const unit = u ? u.getBoundingClientRect().width : 0;
    if (!tl.length || !unit) f.push('no tiles or no unit bar (the unit-square check would measure nothing)');
    tl.forEach((s0) => { const r = s0.querySelector('rect').getBoundingClientRect(), one = Math.abs(r.width - unit) < 1.5 && Math.abs(r.height - unit) < 1.5, pk = s0.parentElement.querySelector('[data-t1-tilepick]'); if (one !== (pk && pk.dataset.dkAnswer === 'right')) f.push(`the tile ${s0.dataset.t1Tilesize} (${r.width.toFixed(1)} x ${r.height.toFixed(1)} px against a unit of ${unit.toFixed(1)}) is stamped ${pk && pk.dataset.dkAnswer}`); });
    const cv = [...R.querySelectorAll('svg[data-t1-covering]')];
    if (!cv.length) f.push('no coverings');
    cv.forEach((s0) => { const k = s0.dataset.t1Covering, tiles = [...s0.querySelectorAll('[data-t1-tile]')].map((e) => e.getBoundingClientRect()); const ov = tiles.some((a, i) => tiles.some((b, j) => j > i && Math.min(a.right, b.right) - Math.max(a.left, b.left) > 2 && Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > 2)); const out = s0.querySelector('rect').getBoundingClientRect(); const area = tiles.reduce((s1, t) => s1 + t.width * t.height, 0), full = (out.width - 4) * (out.height - 4); const gap = !ov && area < full * 0.9; if ((k === 'overlap') !== ov || (k === 'gap') !== gap || (k === 'right' && (ov || gap))) f.push(`the covering stamped ${k} draws ${ov ? 'an overlap' : gap ? 'a gap' : 'a full cover'}`); });
  }
  if (mode === 't1-split') {
    const rs = [...R.querySelectorAll('svg[data-t1-rect]')];
    if (!rs.length) f.push('no rectangles (the split check would measure nothing)');
    rs.forEach((s0) => { const [a, n] = s0.dataset.t1Rect.split('x').map(Number), cells = s0.querySelectorAll('[data-t1-cell]').length; if (cells !== a * n) f.push(`a ${a} x ${n} rectangle draws ${cells} squares`); const ln = s0.querySelector('[data-t1-splitline]'); if (ln) { const b = Number(s0.dataset.t1Split), first = s0.querySelector('[data-t1-cell]').getBoundingClientRect(), x = ln.getBoundingClientRect().left + ln.getBoundingClientRect().width / 2; if (Math.abs(x - (first.left + b * first.width)) > 2.5) f.push(`the split line is not after column ${b}`); } });
  }
  if (mode === 't1-climate') {
    const ps = [...R.querySelectorAll('[data-t1-place]')];
    if (!ps.length) f.push('no places on the map (the place check would measure nothing)');
    ps.forEach((p) => { const dt = p.querySelector('[data-t1-dot]'), c = OPT.country[p.dataset.t1Place], path0 = R.querySelector(`[data-s2-country="${c}"]`); if (!path0) { f.push(`the map has no ${c}`); return; } const r = dt.getBoundingClientRect(), pt = new DOMPoint(r.left + r.width / 2, r.top + r.height / 2).matrixTransform(path0.getScreenCTM().inverse()); if (!path0.isPointInFill(pt)) f.push(`the ${p.dataset.t1Place} dot is not on ${c}`); });
  }
  if (mode === 't1-specialize') R.querySelectorAll('[data-t1-pics]').forEach((e) => { const k = e.dataset.t1Pics, n = e.querySelectorAll('img').length, ans = R.querySelector(`[data-t1-blank="${k}"]`), said = (/Together they make (\d+)/.exec(R.textContent) || [])[1]; const want = ans ? ans.dataset.dkAnswer : k === 'way2' ? said : null; if (Number(want) !== n) f.push(`${k}: ${n} pictures drawn, the answer is ${want}`); });
  // every writing line of a frame long enough for a word; every pick's words inside it
  R.querySelectorAll('[data-dk-writerow]').forEach((e) => { const w = e.getBoundingClientRect().width; if (w < OPT.minLine) f.push(`a writing line of ${w.toFixed(0)} px (at least ${OPT.minLine})`); });
  R.querySelectorAll('.s3-pick').forEach((e) => { if (e.scrollWidth > e.clientWidth + 1 || e.scrollHeight > e.clientHeight + 1) f.push(`the words of "${e.textContent.slice(0, 30)}" run out of their ring`); });
  // a row's text never runs under its choices (the row's text box and choice group side by side, no overlap)
  R.querySelectorAll('[data-t1-row]').forEach((r) => { const t = r.querySelector('[data-t1-card], [data-t1-placeq], [data-t1-reason]'), ch = r.querySelector('[data-g1-one], [data-t1-some]'); if (!t || !ch) return; const a = t.getBoundingClientRect(), b = ch.getBoundingClientRect(); if (a.right > b.left + 0.5 && Math.min(a.bottom, b.bottom) > Math.max(a.top, b.top)) f.push(`row ${r.dataset.t1Row}: its words run under its choices`); });
  return f;
}
const T1_OPT = { minLine: 30, country: Object.fromEntries(B.CLIMATES.map((p) => [p.id, p.country])) };

function makeT1Type({ id, slug, mode, exerciseType, gradeBand, difficulty, i18n }) {
  if (!MODES[mode]) throw new Error('curr-en-t1: unknown mode ' + mode);
  const base = S3.makeS3Type({ id, slug, mode, exerciseType, difficulty, i18n });
  return {
    ...base,
    gradeBand,
    onlyLocales: ['en'],
    build(args, ctx) {
      if (String(args.locale || 'en').slice(0, 2) !== 'en') throw new Error(`${id}: the T1 pages are English (no ${args.locale} bank)`);
      const out = base.build.call(this, args, ctx);
      // a record page says so on its root (the S3 build reads meta.record)
      return out;
    },
    async verify(page) { return [].concat(await base.verify(page), await page.evaluate(t1VerifyInPage, T1_OPT)); },
  };
}

module.exports = { makeT1Type, MODES, t1VerifyInPage, T1_OPT, worldXY, fairOrder, balanced };
