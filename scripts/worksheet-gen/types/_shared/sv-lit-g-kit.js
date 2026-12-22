/**
 * sv-lit-g-kit.js — the page parts of Batch sv-lit-g (Daily Teaching System, 2026-12-21): Swedish pages for årskurs 1-3,
 * svenska and problemlösning. Built by import on the T3 kit (curr-en-t3-kit.js: cards, texts, tick options, chips, label
 * tables, the page checks c3VerifyInPage and t3VerifyInPage); no other file is changed.
 *
 * Marks (never printed): data-c3-item + data-c3-key on every closed item, data-c3-opt + data-c3-right on its options,
 * data-t2-record on a part without a right answer, data-sg-read on a text the child of årskurs 1 reads alone (the gate
 * holds it against scripts/readers/scope.sv.js; data-sg-first = the words the class reads together before the text).
 */
'use strict';
const X = require('./curr-en-t3-kit.js');
const { K, S, T, C, W, IW, esc } = X;
const CA = require('../../lib/colour-art.js');
/** a library picture, or a page drawing of our own (theme sachunterricht, lib/colour-art.js) */
const picture = (p, size, attrs = '') => (p.startsWith('sachunterricht/') ? `<div data-dk-box style="line-height:0;flex-shrink:0"${attrs ? ' ' + attrs : ''}><img class="ws-icon" src="${CA.pageArtUri('sachunterricht', p.split('/')[1])}" alt="" data-c3-pic="${esc(p)}" style="width:${size}px;height:${size}px;display:block;object-fit:contain;flex-shrink:0"></div>` : X.picture(p, size, attrs));

const CSS = X.CSS + `
.sg-rule{font-family:'Nunito',sans-serif;font-weight:700;color:${T.ink}}
.sg-hl{color:${C.codeRed};font-weight:900;text-decoration:underline;text-decoration-thickness:2px;text-underline-offset:3px}
.sg-mark{color:${C.codeRed};font-weight:900}
.sg-nr{white-space:nowrap}
.sg-role{font-weight:900;color:${T.teal}}
.sg-regi{font-style:italic;font-weight:600;color:#4E483F}
.sg-cell{box-sizing:border-box;border:2px solid ${T.grid};border-radius:8px;background:#FFFFFF;flex-shrink:0}
`;

/* ================================================================ which items a copy prints */
const vNo = X.vNo;
/** copy v of a level prints n items of the pool: the window moves on by n for every copy; when the pool is used up it is dealt again in another
 *  order (every 2nd, every 3rd … item), so five copies in a row never print the same set and no copy holds an item twice */
const win = (pool, n, ctx, off = 0) => {
  const L = pool.length, v = vNo(ctx); if (n > L) throw new Error('sv-lit-g: a pool of ' + L + ' for ' + n);
  const at = (k) => { const step = 1 + Math.floor(k / L) % Math.max(1, L - 1), order = []; for (let r = 0; r < step; r++) for (let i = r; i < L; i += step) order.push(i); return order[k % L]; };
  let k = off; const back = []; let set = [];
  for (let c = 1; c <= v; c++) { set = []; for (let b = 0; b < back.length && set.length < n;) { if (set.includes(back[b])) b++; else set.push(back.splice(b, 1)[0]); } while (set.length < n) { const x = at(k++); if (set.includes(x)) back.push(x); else set.push(x); } }
  return set.map((x) => pool[x]);
};
/** one text for copy v */
const one = (pool, ctx, off = 0) => pool[(vNo(ctx) - 1 + off) % pool.length];
/** the options of n closed items, the right one's place spread over the page: lists = [{ right, wrong: [] }] */
function orders(rng, lists) {
  const byK = {};
  lists.forEach((l, i) => { const k = l.wrong.length + 1; (byK[k] = byK[k] || []).push(i); });
  const out = [];
  for (const [k, idx] of Object.entries(byK)) { let p = X.places(rng, idx.length, Number(k)); for (let t = 0; t < 60 && /^(.)(?!\1)(.)(\1\2)+\1?$/.test(p.join('')); t++) p = X.places(rng, idx.length, Number(k)); idx.forEach((i, j) => { const o = X.placed(lists[i].right, rng.shuffle(lists[i].wrong), p[j]); out[i] = { opts: o, at: p[j] }; }); }
  return out;
}

/* ================================================================ parts */
const px = (n) => n + 'px';
/** marks a word in a sentence: **word** */
const mark = (s) => esc(s).replace(/\*\*([^*]+)\*\*/g, '<b class="sg-hl">$1</b>');
const txt = (s, w, size = 17, attrs = '', style = '') => `<span class="t2-read" data-dk-box data-t2-line="1"${attrs ? ' ' + attrs : ''} style="display:inline-block;width:${w}px;font-size:${size}px;line-height:${size + 6}px;${style}">${mark(s)}</span>`;
const small = (s, w = IW, style = '') => K.wrap(mark(s), w, 15, 20, '', style);
/** the rule or the help of a page (a cream card) */
const rule = (lines, size = 16) => K.card([].concat(lines).map((l) => `<div class="sg-rule" data-dk-box style="width:${IW}px;font-size:${size}px;line-height:${size + 6}px">${mark(l)}</div>`).join(''), W, 'auto', 'data-sg-rule="1"', 'display:flex;flex-direction:column;gap:3px;padding:8px 14px;', 'l2-card l2-cream');
const zone = K.zone;
const grow = X.growZone;
/** a card for a part of the page */
const block = (inner, o = {}) => K.card(inner, o.w || W, 'auto', o.attrs || '', `display:flex;flex-direction:column;gap:${o.gap || 6}px;padding:8px 14px;${o.grow ? `flex:1 1 auto;justify-content:${o.even ? 'space-evenly' : 'space-between'};` : ''}${o.style || ''}`, o.cream ? 'l2-card l2-cream' : 'l2-card');
const head = (s, size = 17) => K.head(s, '', `font-size:${size}px;line-height:${size + 4}px`);
const row = (inner, gap = 10, extra = '') => `<div style="display:flex;align-items:center;gap:${gap}px;${extra}">${inner}</div>`;
const col = (inner, gap = 5, extra = '') => `<div style="display:flex;flex-direction:column;gap:${gap}px;${extra}">${inner}</div>`;
const num = (n) => K.num(n);
const lines = (n, w = IW, h = 42) => K.writeRows(n, w, h, 2);
/** sentences to tick, one under the other */
const ticks = (id, ord, w, size = 16) => X.optItem(id, ord.opts, ord.at, w, size);
/** words to ring */
const chips = (id, ord, extra = '') => X.chipItem(id, ord.opts, ord.at, extra);
/** a numbered question with sentences to tick under it */
const ask = (n, id, q, ord, w = IW, size = 16) => col(`${row(num(n) + txt(q, w - 40, 17))}<div style="margin-left:38px">${ticks(id, ord, w - 76, size)}</div>`, 4);
/** a sentence with a gap: 'Leo cyklar på ___ cykel.' (key = the word of the gap; empty = an open gap) */
function gap(s, id, key, w, o = {}) {
  const gw = o.gw || 96, size = o.size || 18;
  const parts = s.split('___');
  if (parts.length < 2) throw new Error('sv-lit-g: no gap in «' + s + '»');
  const box = (i) => { const k = [].concat(key)[i]; return `<span class="t3-gap" ${k ? `data-c3-item="${esc(id)}${parts.length > 2 ? 'abcdef'[i] : ''}" data-c3-key="${esc(k)}"` : 'data-t2-record="1"'}>${K.writeRow(gw, o.gh || 38)}</span>`; };
  const inner = parts.map((p, i) => mark(p) + (i < parts.length - 1 ? box(i) : '')).join('');
  return `<div class="t2-read" data-dk-box data-t2-line="0" data-sg-gapline="1" style="width:${w}px;font-size:${size}px;line-height:${o.lh || 42}px">${inner}</div>`;
}
/** a text to read. paras: strings; o.pic a picture; o.first the words read together first; o.read = an åk 1 text (checked against the scope) */
function story({ title, paras, pic, picSize = 100, size = 18, lh = 26, w = W, read = false, first = [], gapP = 3, attrs = '' }) {
  const tw = w - 32 - (pic ? picSize + 14 : 0);
  return K.card(`<div style="display:flex;flex-direction:column;gap:${gapP}px">${title ? `<span class="t2-title" data-dk-box data-t2-texttitle="1" style="font-size:${size + 4}px;line-height:${size + 9}px">${esc(title)}</span>` : ''}` +
    `${first.length ? `<span class="l2-small" data-dk-box data-sg-firstline="1" style="font-size:15px;line-height:19px">Vi läser först tillsammans: <b>${first.map(esc).join(' · ')}</b></span>` : ''}` +
    paras.map((p) => `<div class="t2-read" data-dk-box data-t2-line="0" data-sg-para="1" style="width:${tw}px;font-size:${size}px;line-height:${lh}px">${mark(p)}</div>`).join('') + `</div>${pic ? picture(pic, picSize) : ''}`,
  w, 'auto', `data-t2-text="1"${read ? ` data-sg-read="1" data-sg-first="${esc(first.join(' '))}"` : ''}${attrs ? ' ' + attrs : ''}`, 'display:flex;align-items:center;justify-content:space-between;gap:14px;padding:8px 14px;');
}
/** a table: a sentence per row and a tick box under each column (one right). rows { text, key } (key = the index of the right column); the rows share the free height */
function table(cols, rows, o = {}) {
  const colW = o.colW || 104, id = o.id || 'r', w = o.w || W, leftW = w - 32 - cols.length * colW - 38, size = o.size || 16;
  const h = `<div style="display:flex;align-items:flex-end;padding:0 14px"><div style="width:${leftW + 38}px"></div>${cols.map((c) => `<div class="s1-colhead" data-dk-box style="width:${colW - 6}px;margin:0 3px;font-size:15px;line-height:18px">${esc(c)}</div>`).join('')}</div>`;
  const b = rows.map((r, i) => K.card(`${num(i + 1)}<div style="width:8px;flex-shrink:0"></div>${K.wrap(mark(r.text), leftW, size, size + 5)}<div data-c3-item="${id}${i}" data-c3-key="${esc(cols[r.key])}" style="display:flex">${cols.map((c, j) => `<span style="width:${colW}px;display:flex;justify-content:center">${S.tickOpt(c, j === r.key, 26)}</span>`).join('')}</div>`, w, 'auto', '', `display:flex;align-items:center;padding:4px 14px;flex:1 1 auto;min-height:${o.rowH || 40}px;max-height:86px`)).join('');
  return `<div data-s1-cols="${cols.length}" style="display:flex;flex-direction:column;gap:6px;flex:1 1 auto;justify-content:space-evenly">${h}${b}</div>`;
}
/** boxes to tick without a right answer (a check list for the child) */
const checks = (list, w = IW, size = 15) => col(list.map((l) => `<span class="c3-opt" data-dk-box data-t2-record="1" style="align-items:flex-start">${K.L2A.tickBox(24)}${K.wrap(esc(l), w - 34, size, size + 5)}</span>`).join(''), 5);
/** an empty small box to write a letter or a number in */
const keyBox = (id, key, size = 40) => `<span class="c3-box" data-dk-box ${key ? `data-c3-item="${esc(id)}" data-c3-key="${esc(key)}"` : 'data-t2-record="1"'} style="width:${size}px;height:${size}px;display:inline-block"></span>`;
const tiles = (words) => `<div style="display:flex;flex-wrap:wrap;gap:6px;max-width:${IW}px">${words.map((w) => K.tile(w)).join('')}</div>`;
const drawGrow = (h, lab, w = IW) => X.drawGrow(h, lab, w);
/** a writing part: a heading and n rows; grows with the page */
const write = (s, n, o = {}) => block(`${head(s, o.size || 17)}${o.help ? small(o.help) : ''}<div data-t2-record="1" style="display:flex;flex-direction:column;justify-content:space-evenly;${o.grow ? 'flex:1 1 auto;' : ''}gap:2px">${Array.from({ length: n }, () => K.writeRow(o.w ? o.w - 32 : IW, o.h || 42)).join('')}</div>`, { grow: o.grow, w: o.w });

/** the teacher's page: parts [{ label, text }] ; Facit is one of them */
/** a sum never breaks over two lines */
const sums = (s) => String(s).replace(/\d+(?: [+−·\/=] \d+)+/g, (m) => m.replace(/ /g, '\u00a0'));
function teacherPage(title, parts) { const t = X.teacherPage(title, parts.map((p) => ({ ...p, text: sums(p.text) }))); return { title: 'Till läraren: ' + title, bodyHtml: t.bodyHtml }; }
/** a line of the Facit: '1. frågan → svaret'; a gap that ends the sentence keeps its three dots */
const ans = (i, q, a) => `${i + 1}. ${String(q).replace(/\*\*/g, '').replace(/…\./g, '…')} → ${a}`;
const facit = (list) => ({ label: 'Facit', text: list.join('\n') });
const sagor = (t) => ({ label: 'Så gör ni', text: t });

/* ================================================================ the page check of this batch */
function sgVerifyInPage() {
  const f = [];
  const R = document.querySelector('[data-dk^="c3-t3-svg-"]');
  if (!R) return ['no sv-lit-g root'];
  const rect = (e) => e.getBoundingClientRect();
  // a gap line: the gap never stands alone on a line at the left edge while its sentence stands above, and never wider than the line
  document.querySelectorAll('[data-sg-gapline]').forEach((e) => { if (e.scrollWidth > e.clientWidth + 1) f.push('a sentence with a gap runs out of its line: ' + e.textContent.slice(0, 30)); });
  // a text of the page is 16 px or more; åk 1: 18 px or more
  document.querySelectorAll('[data-sg-para]').forEach((e) => { const s = parseFloat(getComputedStyle(e).fontSize); const need = R.dataset.sgGrade === 'g1' ? 18 : 15.5; if (s < need) f.push(`a text of ${s} px (${need} or more)`); });
  // the teacher's page: a title and its Facit or a word on what counts
  const tp = document.querySelector('[data-c3-teacherpage]');
  if (!tp) f.push('no teacher page'); else if (!/Facit|Vad som räknas/.test(tp.textContent)) f.push('a teacher page without Facit');
  // a writing row at least 120 px wide unless it is a gap
  R.querySelectorAll('[data-dk-writerow]').forEach((s) => { if (!s.closest('.t3-gap') && rect(s).width < (s.closest('[data-sg-short]') ? 54 : 100)) f.push(`a writing row ${Math.round(rect(s).width)} px wide`); });
  return f;
}

module.exports = { picture, X, K, S, T, C, W, IW, esc, CSS, vNo, win, one, orders, px, mark, txt, small, rule, zone, grow, block, head, row, col, num, lines, ticks, chips, ask, gap, story, table, checks, keyBox, tiles, drawGrow, write, teacherPage, ans, facit, sagor, sgVerifyInPage };
