/**
 * curr-en-t3-kit.js — the page kit of the English C3 batch T3 (Daily Teaching System, 2026-12-14; Common Core grades 2-3
 * literacy). Built by import on the T2 kit (curr-en-t2-kit.js: cards, reading boxes, tick options, chips, sort tables,
 * the teacher's page), which itself stands on the DE-3c kit (lit-de-3c-kit.js) and the SU-1 kit (su-de-1-kit.js); none
 * of these files is edited. Adds what grades 2-3 need: a text with numbered sentences, bold words, a fold-under strip, a
 * gap to write in, a label table with any number of columns, a small bar chart, and the in-page check t3VerifyInPage.
 * Every page here also runs dk-kinder's and DE-3c's in-page checks (the root is data-dk="c3-t3-<mode>").
 *
 * Marks (never printed): as in the T2 kit — data-c3-item + data-c3-key on every closed item, data-c3-opt +
 * data-c3-right on its options, data-c3-multi where several options are right, data-t2-record on an open part.
 */
'use strict';
const X = require('./curr-en-t2-kit.js');
const { K, S, A, T, C, W, IW, esc } = X;

const CSS = X.CSS + `
.t3-num{display:inline-block;font-family:'Baloo 2',cursive;font-weight:800;font-size:12px;line-height:12px;color:#FFFFFF;background:${T.teal};border-radius:8px;padding:2px 5px 1px;margin:0 3px 0 1px;vertical-align:2px}
.t3-b{font-weight:900;color:${T.ink};background:${T.tealSoft};border-radius:4px;padding:0 2px}
.t3-fold{box-sizing:border-box;border:2px dashed ${T.inkSoft};border-radius:10px;background:${T.cream};padding:6px 12px}
.t3-gap{display:inline-block;vertical-align:-14px;line-height:0}
.t3-bar{box-sizing:border-box;background:${T.tealSoft};border:2px solid ${T.teal};border-radius:4px}
.t3-verse{font-family:'Nunito',sans-serif;font-weight:700;color:${T.ink};white-space:nowrap}
`;

/** a text with numbered sentences (the child names a sentence by its number); bold words with **word** */
const bold = (s) => esc(s).replace(/\*\*([^*]+)\*\*/g, '<b class="t3-b">$1</b>');
function numberedText({ title, sents, size = 17, lh = 26, w = W, pic = null, picSize = 110, attrs = '' }) {
  const tw = w - 32 - (pic ? picSize + 14 : 0);
  const body = `<div class="t2-read" data-dk-box data-t2-line="0" data-t3-para="1" style="width:${tw}px;font-size:${size}px;line-height:${lh}px">${sents.map((s, i) => `<span class="t3-num">${i + 1}</span>${bold(s)}`).join(' ')}</div>`;
  return K.card(`<div style="display:flex;flex-direction:column;gap:3px">${title ? `<span class="t2-title" data-dk-box data-t2-texttitle="1" style="font-size:${size + 4}px;line-height:${size + 9}px">${esc(title)}</span>` : ''}${body}</div>${pic ? X.picture(pic, picSize) : ''}`,
    w, 'auto', `data-t2-text="1"${attrs ? ' ' + attrs : ''}`, 'display:flex;align-items:center;justify-content:space-between;gap:14px;padding:8px 14px;');
}
/** a plain paragraph (bold words with **word**) */
function paraText({ title, text, size = 17, lh = 26, w = W, pic = null, picSize = 110, attrs = '' }) {
  const tw = w - 32 - (pic ? picSize + 14 : 0);
  return K.card(`<div style="display:flex;flex-direction:column;gap:3px">${title ? `<span class="t2-title" data-dk-box data-t2-texttitle="1" style="font-size:${size + 4}px;line-height:${size + 9}px">${esc(title)}</span>` : ''}<div class="t2-read" data-dk-box data-t2-line="0" data-t3-para="1" style="width:${tw}px;font-size:${size}px;line-height:${lh}px">${[].concat(text).map(bold).join('<br>')}</div></div>${pic ? X.picture(pic, picSize) : ''}`,
    w, 'auto', `data-t2-text="1"${attrs ? ' ' + attrs : ''}`, 'display:flex;align-items:center;justify-content:space-between;gap:14px;padding:8px 14px;');
}
/** a poem: each verse on one line (checked: a verse never wraps) */
function poemBox({ title, lines, size = 18, lh = 25, w = W }) {
  return K.card(`<div style="display:flex;flex-direction:column;gap:1px"><span class="t2-title" data-dk-box data-t2-texttitle="1" style="font-size:${size + 4}px;line-height:${size + 9}px">${esc(title)}</span>${lines.map((l, i) => `<div style="display:flex;align-items:center;gap:8px"><span class="t3-num" data-dk-box style="flex-shrink:0">${i + 1}</span><span class="t3-verse" data-dk-box data-c3-verse="1" style="font-size:${size}px;line-height:${lh}px">${esc(l)}</span></div>`).join('')}</div>`,
    w, 'auto', 'data-t2-text="1"', 'display:flex;padding:8px 14px;');
}
/** a gap to write in, inside a sentence (key = the word that goes in) */
const gapItem = (id, key, w = 130, h = 40) => `<span class="t3-gap" data-c3-item="${esc(id)}" data-c3-key="${esc(key)}">${K.writeRow(w, h)}</span>`;
/** a closed item written on a writing row of its own, or on n rows when the answer is a sentence (key = the answer) */
const writeItem = (id, key, w = IW, h = 42, n = 1) => `<div data-c3-item="${esc(id)}" data-c3-key="${esc(key)}" style="line-height:0;flex-shrink:0${n > 1 ? ';display:flex;flex-direction:column;gap:4px' : ''}">${Array.from({ length: n }, () => K.writeRow(w, h)).join('')}</div>`;
/** a sentence line (wraps, measured) */
const line = (html, w, size = 17, attrs = '') => `<span class="t2-read" data-dk-box data-t2-line="1"${attrs ? ' ' + attrs : ''} style="width:${w}px;font-size:${size}px;line-height:${size + 7}px;display:inline-block">${html}</span>`;
/** a table: each row a sentence and a tick box under each column label (one right). rows: [{ text, key (index) }] */
const labelTable = (cols, rows, o = {}) => S.sortTable({ cols, rows, colW: o.colW || 112, rowH: o.rowH || 50, gap: o.gap || 6, headH: o.headH || 40, id: o.id || 'r' });
/** a strip folded under before the work and opened to check (the glossary): no item, no key */
function foldStrip(title, rows, w = W) {
  return `<div class="t3-fold" data-dk-box data-t2-record="1" data-t3-fold="1" style="width:${w}px">${K.small('✂ ' + title, '', 'font-size:14px;font-weight:800')}<div style="display:flex;flex-wrap:wrap;gap:2px 14px;margin-top:3px">${rows.map(([a, b]) => `<div class="c3-wrap" data-dk-box style="width:${rows.length >= 4 ? Math.floor((w - 42) / 2) : w - 28}px;font-size:15px;line-height:19px"><b>${esc(a)}</b>: ${esc(b)}</div>`).join('')}</div></div>`;
}
/** a bar chart (title, rows [label, value], unit); the bars are drawn, the numbers printed at their ends */
function barChart(title, rows, unit, w = W) {
  const max = Math.max(...rows.map((r) => r[1])), lw = 90, bw = w - 32 - lw - 60;
  return K.card(`<div style="display:flex;flex-direction:column;gap:3px;width:100%"><span class="t2-title" data-dk-box style="font-size:20px;line-height:26px">${esc(title)}</span>` +
    rows.map(([l, v]) => `<div style="display:flex;align-items:center;gap:8px"><span class="t2-word" data-dk-box style="width:${lw}px;font-size:16px">${esc(l)}</span><div class="t3-bar" data-dk-box data-t3-bar="${v}" style="width:${Math.round((bw * v) / max)}px;height:20px"></div><span class="t2-word" data-dk-box style="font-size:16px">${v}</span></div>`).join('') +
    `<span class="l2-small" data-dk-box style="font-size:13px">Each number is a count of ${esc(unit)}.</span></div>`, w, 'auto', 'data-t3-chart="1"', 'display:flex;padding:8px 14px;');
}

/* ================================================================ the in-page check */
function t3VerifyInPage() {
  const f = [];
  const R = document.querySelector('[data-dk^="c3-t3-"]');
  if (!R) return ['no curr-en-t3 root'];
  const rect = (e) => e.getBoundingClientRect();
  // pictures a seven- or eight-year-old names: 56 px or more (a picture of three, each 28 or more)
  R.querySelectorAll('img').forEach((im) => { const w = rect(im).width; const many = im.closest('[data-t2-many]'); if (w < (many ? 28 : 56)) f.push(`a picture ${Math.round(w)} px wide (56 or more)`); });
  // words a child reads or ticks: 14 px or more; a reading text 16 px or more
  R.querySelectorAll('.t2-word, .c3-optw, .c3-chip, .t2-ask, .s1-word, .c3-wrap').forEach((e) => { if (parseFloat(getComputedStyle(e).fontSize) < 14) f.push(`a word below 14 px: "${e.textContent.slice(0, 30)}"`); });
  R.querySelectorAll('.t2-read, .t3-verse').forEach((e) => { if (parseFloat(getComputedStyle(e).fontSize) < 16) f.push(`a reading line below 16 px: "${e.textContent.slice(0, 30)}"`); });
  // a tick box 22 px or more; a writing row 34 px or more (a child of seven writes in it)
  R.querySelectorAll('.c3-opt svg').forEach((s) => { if (rect(s).width < 22) f.push('a tick box below 22 px'); });
  R.querySelectorAll('[data-dk-writerow]').forEach((s) => { if (rect(s).height < 34) f.push(`a writing row ${Math.round(rect(s).height)} px tall (34 or more)`); });
  // a sentence line never runs over four lines (a paragraph is exempt)
  R.querySelectorAll('[data-t2-line="1"]').forEach((e) => { const lh = parseFloat(getComputedStyle(e).lineHeight) || 24; if (rect(e).height > lh * 4.2) f.push(`a sentence runs over four lines: "${e.textContent.slice(0, 30)}"`); });
  // a closed item has at least two options and no option twice
  R.querySelectorAll('[data-c3-item]').forEach((it) => { const o = [...it.querySelectorAll('[data-c3-opt]')].map((x) => x.dataset.c3Opt); if (o.length && o.length < 2) f.push(`${it.dataset.c3Item}: one option only`); if (new Set(o).size !== o.length) f.push(`${it.dataset.c3Item}: an option twice`); });
  // a record part carries no key; a fold strip carries no item
  R.querySelectorAll('[data-t2-record] [data-c3-right], [data-t2-record][data-c3-right]').forEach(() => f.push('a record part carries a right answer'));
  R.querySelectorAll('[data-t3-fold] [data-c3-item]').forEach(() => f.push('an item inside the fold strip'));
  // a bar of the chart is as long as its number says (the longest bar = the largest number)
  const bars = [...R.querySelectorAll('[data-t3-bar]')];
  if (bars.length) { const k = Math.max(...bars.map((b) => rect(b).width / Number(b.dataset.t3Bar))); bars.forEach((b) => { if (Math.abs(rect(b).width - k * Number(b.dataset.t3Bar)) > 3) f.push(`a bar does not match its number (${b.dataset.t3Bar})`); }); }
  return f;
}

module.exports = Object.assign({}, X, { CSS, bold, numberedText, paraText, poemBox, gapItem, writeItem, line, labelTable, foldStrip, barChart, t3VerifyInPage });
