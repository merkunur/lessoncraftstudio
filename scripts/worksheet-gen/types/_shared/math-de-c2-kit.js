/**
 * math-de-c2-kit.js — the page kit of Batch DE-MATH-C2 (German Mathematik, Vorschule and Klasse 1-3, 2026-12-17), on top
 * of the SU-1 kit (su-de-1-kit.js) and the DE-3c kit (lit-de-3c-kit.js), both only imported. The root is
 * data-dk="c3-mc-<mode>", so the DE-3c page check (keys, one right option, text fit, extra pages) and the DK check (stack
 * 620-740, collisions, boxes in their cards) run on these pages unchanged; mcVerifyInPage adds this batch's floors.
 *
 * A page is built in a page context (start): every closed item gets a label (1a, 1b …, by part) and its key goes on the
 * teacher's page by itself; every writing or drawing task records what counts. Stamps (never printed):
 *   data-c3-item / data-c3-key   a closed item and its answer (an answer box or a group of options)
 *   data-c3-opt / data-c3-right  an option of a closed item
 *   data-mc-calc                 how the key was computed (an expression, or a model the gate recomputes)
 *   data-mc-open                 a task the child answers in its own way (the teacher page says what counts)
 */
'use strict';
const S = require('./su-de-1-kit.js');

const K = S.K, T = S.T, W = S.W, esc = S.esc;
const CSS = S.CSS + `
.mc-t{font-family:'Nunito',sans-serif;font-weight:800;color:${T.ink};white-space:nowrap}
.mc-eq{font-family:'Nunito',sans-serif;font-weight:800;color:${T.ink};white-space:nowrap;font-size:20px;line-height:26px}
.mc-small{font-family:'Nunito',sans-serif;font-weight:700;font-size:14px;line-height:18px;color:#5E574D;white-space:nowrap}
.mc-ans{box-sizing:border-box;border:2px solid ${T.ink};border-radius:7px;background:#FFFFFF;flex-shrink:0}
.mc-tab{border-collapse:collapse;font-family:'Nunito',sans-serif;font-weight:800;color:${T.ink}}
.mc-tab td,.mc-tab th{border:2px solid ${T.ink};text-align:center;padding:0}
.mc-tab th{background:${T.cream};font-family:'Baloo 2',cursive;font-weight:700;color:${T.teal}}
`;
let PG = null;
/** start a page: band K | G1 | G2 | G3 */
function start(level, band, rng) { PG = { lv: level, band, rng, sec: 0, letter: 0, keys: [], open: [], tasks: [] }; return PG; }
const big = () => (PG.band === 'K' || PG.band === 'G1');
const fs = () => (big() ? 17 : 16), lh = () => (big() ? 22 : 21);
/** a part of the page: its number and what to do */
function part(title) { PG.sec++; PG.letter = 0; PG.tasks.push(title); return S.part(PG.sec, title); }
const nextLab = () => { const i = PG.letter++, A = 'abcdefghijklmnopqrstuvwxyz'; return `${PG.sec || 1}${i < 26 ? A[i] : A[Math.floor(i / 26) - 1] + A[i % 26]}`; };
/** a text piece of a line (nowrap) */
const t = (s, size = null, style = '') => `<span class="mc-t" data-dk-box style="font-size:${size || fs()}px;line-height:${(size || fs()) + 5}px;${style}">${esc(s)}</span>`;
const eq = (s, size = 20) => `<span class="mc-eq" data-dk-box style="font-size:${size}px;line-height:${size + 6}px">${esc(s)}</span>`;
const small = (s) => `<span class="mc-small" data-dk-box>${esc(s)}</span>`;
/** a sentence that may wrap in a box of width w */
const sent = (s, w, attrs = '') => K.wrap(esc(s), w, fs(), lh(), attrs);
/** a row of pieces (strings become text pieces) */
const ln = (parts, gap = 6, extra = '') => `<div style="display:flex;align-items:center;flex-wrap:wrap;gap:${gap}px;${extra}">${parts.map((p) => (typeof p === 'string' && !p.startsWith('<') ? t(p) : p)).join('')}</div>`;
/** an answer box: a closed item whose key is one value; calc = how the key was computed */
function ans(key, { w = null, h = null, calc = null, lab = null, label = null, unit = null } = {}) {
  if (unit) label = '\u0001' + unit; // a unit stands after the number in the Lösung ("70 Äpfel")
  const L = lab || nextLab();
  const bw = w || Math.max(big() ? 46 : 42, String(key).length * 13 + 18), bh = h || (big() ? 38 : 34);
  PG.keys.push([L, String(key), label, calc && /^dig:/.test(calc) ? calc.split(':')[1] : null]);
  return `<div data-c3-item="${L}" data-c3-key="${esc(key)}"${calc !== null ? ` data-mc-calc="${esc(calc)}"` : ''} style="display:inline-flex;flex-shrink:0"><div class="mc-ans" data-dk-box data-mc-box="1" style="width:${bw}px;height:${bh}px"></div></div>`;
}
/** a closed item with options. opts: strings or { html, text }; right: index; kind chip (circle it) | tick (tick box) */
function pick(opts, right, { kind = 'chip', calc = null, gap = 10, lab = null, vertical = false, wrap = '', optRow = false } = {}) {
  const L = lab || nextLab();
  const text = (o) => (typeof o === 'string' ? o : o.text);
  PG.keys.push([L, text(opts[right])]);
  const one = (o, i) => {
    if (typeof o !== 'string') { const tk = K.opt('', i === right, '', big() ? 26 : 22).replace(/data-c3-opt=""/, `data-c3-opt="${esc(o.text)}"`); return optRow ? `<div style="display:flex;align-items:center;gap:10px">${tk}${o.html}</div>` : `<div style="display:flex;flex-direction:column;align-items:center;gap:4px">${o.html}${tk}</div>`; }
    return kind === 'chip' ? K.chip(o, i === right) : K.opt(o, i === right, '', big() ? 26 : 22);
  };
  return `<div data-c3-item="${L}" data-c3-key="${esc(text(opts[right]))}"${calc !== null ? ` data-mc-calc="${esc(calc)}"` : ''} style="display:flex;${vertical ? 'flex-direction:column;align-items:flex-start' : 'align-items:center;flex-wrap:wrap'};gap:${gap}px;${wrap}">${opts.map(one).join('')}</div>`;
}
/** a writing task: n writing rows of width w; counts = what counts (for the teacher page) */
function write(n, w, counts, h = null) { if (counts) PG.open.push(counts); return `<div data-mc-open="1" style="display:flex">${K.writeRows(n, w, h || (big() ? 44 : 40), 4)}</div>`; }
/** a drawing task */
function draw(w, h, label, counts) { if (counts) PG.open.push(counts); return `<div data-mc-open="1" style="display:flex">${K.drawBox(w, h, label)}</div>`; }
/** a figure (svg string) in a marked box */
const fig = (s, attrs = '') => `<div data-dk-box style="line-height:0;flex-shrink:0"${attrs ? ' ' + attrs : ''}>${s}</div>`;
/** a library picture */
const pic = (p, size) => K.picBox(p, size);
/** a card of the page width */
const card = (inner, h, style = '', attrs = '') => K.card(inner, W, h, attrs, `display:flex;align-items:center;gap:12px;padding:0 14px;${style}`);
const cardAuto = (inner, style = '', attrs = '') => `<div class="l2-card" data-dk-box${attrs ? ' ' + attrs : ''} style="width:${W}px;box-sizing:border-box;padding:10px 14px;display:flex;flex-direction:column;gap:8px;${style}">${inner}</div>`;
/** a note for the teacher page (not a key) */
const note = (s) => { PG.open.push(s); };
/** n right-option positions (0..m-1) for the items of a page, never all alike, never a simple run */
function positions(rng, n, m) {
  for (let k = 0; k < 400; k++) {
    // balanced: every place comes up about equally often on one page (never mostly the first place)
    const p = rng.shuffle(Array.from({ length: Math.ceil(n / m) * m }, (_, i) => i % m)).slice(0, n);
    if (n >= 3 && new Set(p).size < Math.min(m, 2)) continue;
    if (n >= 4 && p.every((x, i) => !i || x === (p[i - 1] + 1) % m)) continue;
    if (n >= 4 && p.every((x, i) => !i || x === (p[i - 1] + m - 1) % m)) continue;
    if (n >= 3 && p.every((x, i) => i < 2 || x === p[i - 2]) && p[0] !== p[1]) continue;
    return p;
  }
  return Array.from({ length: n }, (_, i) => (i * 2 + 1) % m);
}
/** numeric options in rising order with the right one at place pos: distractors from cands (never the right value) */
function numOpts(rng, right, cands, n, pos) {
  const lo = cands.filter((x) => x < right), hi = cands.filter((x) => x > right);
  // the asked place when the candidates allow it, else a place they allow, chosen at random
  const feas = Array.from({ length: n }, (_, p) => p).filter((p) => lo.length >= p && hi.length >= n - 1 - p);
  if (!feas.length) return null;
  const at = feas.includes(pos) ? pos : rng.pick(feas), nl = at, nh = n - 1 - at;
  const L = rng.shuffle(lo.slice()).slice(0, nl), H = rng.shuffle(hi.slice()).slice(0, nh);
  const all = L.concat([right], H).sort((a, b) => a - b);
  return { opts: all, right: all.indexOf(right) };
}
/** a table: rows of cells (strings, or html when starting with '<'); head = first row is a head */
function table(rows, { colW = [], rowH = 36, head = true, size = 16 } = {}) {
  const cell = (c, i, j) => { const isH = head && i === 0; const tag = isH ? 'th' : 'td'; const w = colW[j] ? `width:${colW[j]}px;` : ''; const inner = typeof c === 'string' && !c.startsWith('<') ? esc(c) : c; return `<${tag} style="${w}height:${rowH}px;font-size:${size}px">${inner}</${tag}>`; };
  return `<table class="mc-tab" data-dk-box>${rows.map((r, i) => `<tr>${r.map((c, j) => cell(c, i, j)).join('')}</tr>`).join('')}</table>`;
}
/** the teacher's page: what the page teaches, the Lösung (every key by part), what counts, a hint */
function teacher(title, aim, hint = '') {
  const byPart = {};
  for (let i = 0; i < PG.keys.length; i++) {
    const [L, k, label, grp] = PG.keys[i], p = L.replace(/[a-z]+$/, ''), list = (byPart[p] = byPart[p] || []);
    if (grp) { let j = i; while (j + 1 < PG.keys.length && PG.keys[j + 1][3] === grp && PG.keys[j + 1][0].replace(/[a-z]+$/, '') === p) j++;
      const digits = PG.keys.slice(i, j + 1).map((x) => x[1]).join(''), expr = grp.replace(/\*/g, ' · ').replace(/\+/g, ' + ').replace(/-/g, ' − ');
      list.push(`${L.replace(/^\d+/, '')})–${PG.keys[j][0].replace(/^\d+/, '')}) ${expr} = ${digits}`); i = j; continue; }
    list.push(label && label[0] === '\u0001' ? `${L.replace(/^\d+/, '')}) ${k} ${label.slice(1)}` : `${L.replace(/^\d+/, '')}) ${label ? label + ' ' : ''}${k}`);
  }
  const keyText = Object.entries(byPart).map(([p, ks]) => `Aufgabe ${p}: ${ks.join(' · ')}`).join('\n');
  const parts = [{ label: 'Worum es geht', text: aim }];
  if (PG.keys.length) parts.push({ label: 'Lösung', text: keyText, pre: true, small: PG.keys.length > 24 });
  if (PG.open.length) parts.push({ label: 'Was zählt', text: PG.open.join(' '), small: true });
  if (hint) parts.push({ label: 'Tipp', text: hint, small: true });
  return [K.teacherPage(title, parts)];
}

/* ================================================================ the in-page check (this batch's floors) */
function mcVerifyInPage() {
  const f = [];
  const R = document.querySelector('[data-dk^="c3-mc-"]');
  if (!R) return ['no math-de-c2 root'];
  const band = R.dataset.mcBand;
  const small = band === 'K' || band === 'G1';
  const rect = (e) => e.getBoundingClientRect();
  const floor = band === 'K' ? 44 : band === 'G1' ? 34 : 30;
  R.querySelectorAll('img').forEach((im) => { if (rect(im).width < floor) f.push(`a picture ${Math.round(rect(im).width)} px wide (${band}: ${floor} or more)`); });
  R.querySelectorAll('svg image').forEach((im) => { const r = rect(im); if (r.width < (small ? 36 : 28)) f.push(`a picture in a drawing ${Math.round(r.width)} px wide`); });
  R.querySelectorAll('.mc-t, .mc-eq, .c3-optw, .c3-chip, .c3-wrap').forEach((e) => { if (parseFloat(getComputedStyle(e).fontSize) < (small ? 14 : 13)) f.push(`a word below ${small ? 14 : 13} px: "${e.textContent.slice(0, 30)}"`); });
  R.querySelectorAll('[data-mc-box]').forEach((b) => { const r = rect(b); if (r.height < (small ? 30 : 26) || r.width < 26) f.push('an answer box too small'); });
  R.querySelectorAll('.c3-opt svg').forEach((s) => { if (rect(s).width < (small ? 22 : 20)) f.push('a tick box too small'); });
  // a one-line text stays inside the card that holds it
  R.querySelectorAll('.mc-t, .mc-eq, .mc-small').forEach((s) => { const b = s.parentElement.closest('[data-dk-box]') || R; const r = rect(s), u = rect(b); if (r.right > u.right + 1 || r.left < u.left - 1 || s.scrollWidth > s.clientWidth + 1) f.push(`a text runs out of its box: "${s.textContent.slice(0, 40)}"`); });
  // tables: inside the page width
  R.querySelectorAll('table.mc-tab').forEach((tb) => { const up = tb.parentElement.closest('[data-dk-box]') || R; if (rect(tb).right > rect(up).right + 1) f.push('a table runs out of its box'); });
  // Vorschule: no Rechenzeichen anywhere on the child's page
  if (band === 'K') { const txt = R.textContent; if (/[+−=×·]/.test(txt)) f.push('a Rechenzeichen on a Vorschule page'); }
  // every computed item carries its key
  R.querySelectorAll('[data-mc-calc]').forEach((e) => { if (!e.dataset.c3Key) f.push('a computed item without a key'); });
  return f;
}

module.exports = { S, K, T, W, esc, CSS, start, part, t, eq, small, sent, ln, ans, pick, write, draw, fig, pic, card, cardAuto, note, positions, numOpts, table, teacher, mcVerifyInPage, page: () => PG, big };
