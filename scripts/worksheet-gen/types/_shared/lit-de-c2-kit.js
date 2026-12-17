/**
 * lit-de-c2-kit.js — the page kit of Batch DE-LIT-C2 (German Deutsch Klasse 1-3 and Kita/Vorschule themes, Daily
 * Teaching System G5 C3, 2026-12-17), on top of the SU-1 kit (su-de-1-kit.js) and the DE-3c kit (lit-de-3c-kit.js),
 * both only imported. The root is data-dk="c3-lc-<mode>", so the DE-3c page check (keys, one right option, text fit,
 * extra pages) and the DK check (stack 620-740, collisions) run on these pages unchanged; lcVerifyInPage adds this
 * batch's floors.
 *
 * A page is built in a page context (start): every closed item gets a label (1a, 1b …, by part) and its key goes on
 * the teacher's page; every writing or drawing task records what counts; a text the teacher reads aloud goes on the
 * teacher's page under „Zum Vorlesen“. Stamps (never printed):
 *   data-c3-item / data-c3-key   a closed item and its answer
 *   data-c3-opt / data-c3-right  an option of a closed item
 *   data-lc-calc                 how the key was computed (the gate recomputes it with its own code)
 *   data-lc-open                 a task the child answers in its own way (the teacher page says what counts)
 * The last part of most pages is a flexible writing or drawing field (flex: 1), so every page fills its body.
 */
'use strict';
const S = require('./su-de-1-kit.js');

const K = S.K, T = S.T, W = S.W, esc = S.esc;
const CSS = S.CSS + `
.lc-t{font-family:'Nunito',sans-serif;font-weight:800;color:${T.ink};white-space:nowrap}
.lc-small{font-family:'Nunito',sans-serif;font-weight:700;font-size:14px;line-height:18px;color:#3A3530;white-space:nowrap}
.lc-ans{box-sizing:border-box;border:2px solid ${T.ink};border-radius:7px;background:#FFFFFF;flex-shrink:0}
.lc-tab{border-collapse:collapse;font-family:'Nunito',sans-serif;font-weight:800;color:${T.ink}}
.lc-tab td,.lc-tab th{border:2px solid ${T.ink};text-align:center;padding:0 4px}
.lc-tab th{background:${T.cream};font-family:'Baloo 2',cursive;font-weight:700;color:${T.teal}}
.lc-lines{box-sizing:border-box;border:2px solid #F5E9D2;border-radius:12px;background:#FFFFFF repeating-linear-gradient(to bottom,transparent 0,transparent 37px,#C8BFAE 37px,#C8BFAE 39px);background-origin:content-box;background-clip:content-box;padding:6px 14px 6px;position:relative}
.lc-lab{position:absolute;left:14px;top:4px;font-family:'Nunito',sans-serif;font-weight:700;font-size:13px;line-height:16px;color:#8A8276;background:#FFFFFF;padding:0 4px}
`;
let PG = null;
/** start a page: band K | G1 | G2 | G3 */
function start(level, band, rng) { PG = { lv: level, band, rng, sec: 0, letter: 0, keys: [], open: [], tasks: [], read: [] }; return PG; }
const big = () => (PG.band === 'K' || PG.band === 'G1');
const fs = () => (big() ? 17 : 16), lh = () => (big() ? 22 : 21);
/** a part of the page: its number and what to do */
function part(title) { PG.sec++; PG.letter = 0; PG.tasks.push(title); return S.part(PG.sec, title); }
const nextLab = () => { const i = PG.letter++, A = 'abcdefghijklmnopqrstuvwxyz'; return `${PG.sec || 1}${A[i % 26]}`; };
/** a text piece of a line (nowrap) */
const t = (s, size = null, style = '') => `<span class="lc-t" data-dk-box style="font-size:${size || fs()}px;line-height:${(size || fs()) + 5}px;${style}">${esc(s)}</span>`;
const small = (s) => `<span class="lc-small" data-dk-box>${esc(s)}</span>`;
/** a sentence that may wrap in a box of width w */
const sent = (s, w, attrs = '', size = null) => K.wrap(esc(s), w, size || fs(), size ? size + 5 : lh(), attrs);
/** an answer box: a closed item whose key is one value; calc = how the key was computed */
function ans(key, { w = null, h = null, calc = null, lab = null } = {}) {
  const L = lab || nextLab();
  const bw = w || Math.max(big() ? 46 : 42, String(key).length * 13 + 18), bh = h || (big() ? 38 : 34);
  PG.keys.push([L, String(key)]);
  return `<div data-c3-item="${L}" data-c3-key="${esc(key)}"${calc !== null ? ` data-lc-calc="${esc(calc)}"` : ''} style="display:inline-flex;flex-shrink:0"><div class="lc-ans" data-dk-box data-lc-box="1" style="width:${bw}px;height:${bh}px"></div></div>`;
}
/**
 * a closed item with options. opts: strings or { html, text } (a picture or a drawing as the option; text is its name
 * for the key); right: index; kind chip (circle it) | tick (tick box with the word) ; calc = the model the gate checks
 */
function pick(opts, right, { kind = 'chip', calc = null, gap = 10, lab = null, vertical = false, wrap = '', optRow = false, keyText = null } = {}) {
  const L = lab || nextLab();
  const text = (o) => (typeof o === 'string' ? o : o.text);
  PG.keys.push([L, keyText || text(opts[right])]);
  const one = (o, i) => {
    if (typeof o !== 'string') { const tk = K.opt('', i === right, '', big() ? 26 : 22).replace(/data-c3-opt=""/, `data-c3-opt="${esc(o.text)}"`); return optRow ? `<div style="display:flex;align-items:center;gap:8px">${tk}${o.html}</div>` : `<div style="display:flex;flex-direction:column;align-items:center;gap:4px">${o.html}${tk}</div>`; }
    return kind === 'chip' ? K.chip(o, i === right) : K.opt(o, i === right, '', big() ? 26 : 22);
  };
  return `<div data-c3-item="${L}" data-c3-key="${esc(text(opts[right]))}"${calc !== null ? ` data-lc-calc="${esc(calc)}"` : ''} style="display:flex;${vertical ? 'flex-direction:column;align-items:flex-start' : 'align-items:center;flex-wrap:wrap'};gap:${gap}px;${wrap}">${opts.map(one).join('')}</div>`;
}
/** n right-option places (0..m-1) for the items of a page: balanced, never all alike, never a simple run */
function positions(rng, n, m) {
  for (let k = 0; k < 400; k++) {
    const p = rng.shuffle(Array.from({ length: Math.ceil(n / m) * m }, (_, i) => i % m)).slice(0, n);
    if (n >= 3 && new Set(p).size < Math.min(m, 2)) continue;
    if (n >= 4 && p.every((x, i) => !i || x === (p[i - 1] + 1) % m)) continue;
    if (n >= 4 && p.every((x, i) => !i || x === (p[i - 1] + m - 1) % m)) continue;
    if (n >= 3 && p.every((x, i) => i < 2 || x === p[i - 2]) && p[0] !== p[1]) continue;
    return p;
  }
  return Array.from({ length: n }, (_, i) => (i * 2 + 1) % m);
}
/** the options of one item: the right one at place pos, the wrong ones shuffled around it */
function place(rng, right, wrongs, pos) { const w = rng.shuffle(wrongs.slice()); w.splice(pos, 0, right); return { opts: w, right: pos }; }
/** a writing task: n writing rows of width w; counts = what counts (for the teacher page) */
function write(n, w, counts, h = null) { if (counts) PG.open.push(counts); return `<div data-lc-open="1" style="display:flex">${K.writeRows(n, w, h || (big() ? 44 : 40), 4)}</div>`; }
/** a drawing task of a fixed size */
function draw(w, h, label, counts) { if (counts) PG.open.push(counts); return `<div data-lc-open="1" style="display:flex">${K.drawBox(w, h, label)}</div>`; }
/** the flexible last field of a page: lined (to write) or blank (to draw); it grows to the bottom of the body */
function fill(kind, label, counts, minH = 80) {
  if (counts) PG.open.push(counts);
  if (kind === 'draw') return `<div data-lc-open="1" data-lc-fill="1" style="display:flex;flex:1 1 auto;min-height:${minH}px">${K.drawBox(W, minH, label, '', 'flex:1 1 auto')}</div>`;
  // a lined field keeps as many writing lines as its task asks for sentences (fix round 2026-12-17: "Schreib zwei Sätze"
  // had one line); the in-page check measures it (data-lc-lines)
  const ask = `${label || ''} ${PG.tasks[PG.tasks.length - 1] || ''}`;
  const need = /\b(drei|3) Sätze\b/i.test(ask) ? 3 : /\b(zwei|2) Sätze\b|\bSatz[^.]*\bund einen\b|einen über gestern, einen über jetzt/i.test(ask) ? 2 : 1;
  const h = need === 1 ? minH : Math.max(minH, (need + (label ? 1 : 0)) * 39 + 16); // a label sits on the first line; one sentence keeps the field it had
  return `<div data-lc-open="1" data-lc-fill="1" data-lc-lines="${need}" class="lc-lines" data-dk-box style="width:${W}px;flex:1 1 auto;min-height:${h}px">${label ? `<span class="lc-lab">${esc(label)}</span>` : ''}</div>`;
}
/** drawings in code a bank may name as 'svg:<key>': the SU-1 kit's (su-de-1-kit.js SVG, e.g. the Ampel) and this
 *  batch's own (lit-de-c2-art.js registers them with addSvg) */
const OWN_SVG = {};
const addSvg = (key, fn) => { OWN_SVG[key] = fn; };
/** a picture: 'theme/noun' (library), '@noun' (an accepted page drawing), 'slot:<key>:<Wort>' (a drawing still to make),
 *  'svg:<key>' (a drawing in code) */
function fig(spec, size) {
  if (spec.startsWith('@')) return S.fig({ art: spec.slice(1) }, size);
  if (spec.startsWith('slot:')) { const [, key, de] = spec.split(':'); return S.fig({ slot: key, de }, size); }
  if (spec.startsWith('svg:')) {
    const key = spec.slice(4);
    // the SU-1 kit's drawings run a little larger than the size they are given (the Ampel: 61x64 at 56): drawn at 80 %
    const draw = S.SVG[key] ? () => S.SVG[key](Math.round(size * 0.8)) : OWN_SVG[key] ? () => OWN_SVG[key](size) : null;
    if (!draw) throw new Error('lit-de-c2: no drawing in code named ' + key);
    return `<div data-dk-box data-lc-svg="${esc(key)}" style="line-height:0;flex-shrink:0;width:${size}px;height:${size}px;display:flex;align-items:center;justify-content:center">${draw()}</div>`;
  }
  return S.fig({ pic: spec }, size);
}
/** a face drawn in code: kind happy | sad (the Kita's „ja“ / „nein“ without words) */
function face(kind, size = 34) {
  const m = kind === 'happy' ? `M${size * 0.3} ${size * 0.6} Q${size / 2} ${size * 0.8} ${size * 0.7} ${size * 0.6}` : kind === 'mid' ? `M${size * 0.32} ${size * 0.68} L${size * 0.68} ${size * 0.68}` : `M${size * 0.3} ${size * 0.74} Q${size / 2} ${size * 0.55} ${size * 0.7} ${size * 0.74}`;
  const col = kind === 'happy' ? '#4E8A3C' : kind === 'mid' ? '#E0A800' : '#C0392B';
  return `<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" data-c3-icon="face-${kind}"><circle cx="${size / 2}" cy="${size / 2}" r="${size / 2 - 2}" fill="#FBF3E4" stroke="${col}" stroke-width="2.5"/><circle cx="${size * 0.36}" cy="${size * 0.4}" r="${size * 0.06}" fill="${T.ink}"/><circle cx="${size * 0.64}" cy="${size * 0.4}" r="${size * 0.06}" fill="${T.ink}"/><path d="${m}" fill="none" stroke="${T.ink}" stroke-width="2.5" stroke-linecap="round"/></svg>`;
}
/** a card of the page width */
const card = (inner, h, style = '', attrs = '') => K.card(inner, W, h, attrs, `display:flex;align-items:center;gap:12px;padding:0 14px;${style}`);
const cardAuto = (inner, style = '', attrs = '') => `<div class="l2-card" data-dk-box${attrs ? ' ' + attrs : ''} style="width:${W}px;box-sizing:border-box;padding:8px 14px;display:flex;flex-direction:column;gap:6px;${style}">${inner}</div>`;
/** a note for the teacher page (not a key) */
const note = (s) => { PG.open.push(s); };
/** a text the teacher reads aloud (on the teacher page, in reading size) */
const readAloud = (label, s) => { PG.read.push({ label, text: s }); };
/** a try that may be thrown away: snap() before it, back(s) undoes its letter, key, what-counts and read-aloud entries */
const snap = () => ({ letter: PG.letter, keys: PG.keys.length, open: PG.open.length, read: PG.read.length });
const back = (s) => { PG.letter = s.letter; PG.keys.length = s.keys; PG.open.length = s.open; PG.read.length = s.read; };
/** a table: rows of cells (strings, or html when starting with '<') */
function table(rows, { colW = [], rowH = 34, head = true, size = 16 } = {}) {
  const cell = (c, i, j) => { const isH = head && i === 0; const tag = isH ? 'th' : 'td'; const w = colW[j] ? `width:${colW[j]}px;` : ''; const inner = typeof c === 'string' && !c.startsWith('<') ? esc(c) : c; return `<${tag} style="${w}height:${rowH}px;font-size:${size}px">${inner}</${tag}>`; };
  return `<table class="lc-tab" data-dk-box>${rows.map((r, i) => `<tr>${r.map((c, j) => cell(c, i, j)).join('')}</tr>`).join('')}</table>`;
}
/** the teacher's page: what the page teaches, texts to read aloud, the Lösung (every key by part), what counts, a hint */
function teacher(title, aim, hint = '') {
  const byPart = {};
  for (const [L, k] of PG.keys) { const p = L.replace(/[a-z]+$/, ''); (byPart[p] = byPart[p] || []).push(`${L.replace(/^\d+/, '')}) ${k}`); }
  const keyText = Object.entries(byPart).map(([p, ks]) => `Aufgabe ${p}: ${ks.join(' · ')}`).join('\n');
  const parts = [{ label: 'Worum es geht', text: aim }];
  for (const r of PG.read) parts.push({ label: r.label, text: r.text, read: true, pre: true });
  if (PG.keys.length) parts.push({ label: 'Lösung', text: keyText, pre: true, small: PG.keys.length > 20 });
  if (PG.open.length) parts.push({ label: 'Was zählt', text: PG.open.join(' '), small: true });
  if (hint) parts.push({ label: 'Tipp', text: hint, small: true });
  return [K.teacherPage(title, parts)];
}

/* ================================================================ the in-page check (this batch's floors) */
function lcVerifyInPage() {
  const f = [];
  const R = document.querySelector('[data-dk^="c3-lc-"]');
  if (!R) return ['no lit-de-c2 root'];
  const band = R.dataset.lcBand;
  const small = band === 'K' || band === 'G1';
  const rect = (e) => e.getBoundingClientRect();
  const floor = band === 'K' ? 48 : band === 'G1' ? 40 : 30;
  R.querySelectorAll('img').forEach((im) => { if (rect(im).width < floor) f.push(`a picture ${Math.round(rect(im).width)} px wide (${band}: ${floor} or more)`); if (!im.complete || !im.naturalWidth) f.push('a picture did not load'); });
  R.querySelectorAll('.lc-t, .c3-optw, .c3-chip, .c3-wrap').forEach((e) => { if (parseFloat(getComputedStyle(e).fontSize) < (small ? 14 : 13)) f.push(`a word below ${small ? 14 : 13} px: "${e.textContent.slice(0, 30)}"`); });
  R.querySelectorAll('[data-lc-box]').forEach((b) => { const r = rect(b); if (r.height < (small ? 30 : 26) || r.width < 26) f.push('an answer box too small'); });
  R.querySelectorAll('.c3-opt svg').forEach((s) => { if (rect(s).width < (small ? 22 : 20)) f.push('a tick box too small'); });
  R.querySelectorAll('.lc-t, .lc-small').forEach((s) => { const b = s.parentElement.closest('[data-dk-box]') || R; const r = rect(s), u = rect(b); if (r.right > u.right + 1 || r.left < u.left - 1 || s.scrollWidth > s.clientWidth + 1) f.push(`a text runs out of its box: "${s.textContent.slice(0, 40)}"`); });
  R.querySelectorAll('table.lc-tab').forEach((tb) => { const up = tb.parentElement.closest('[data-dk-box]') || R; if (rect(tb).right > rect(up).right + 1) f.push('a table runs out of its box'); });
  // a flexible field keeps room to write or draw (at least 70 px)
  R.querySelectorAll('[data-lc-lines]').forEach((e) => { const l = Number(e.dataset.lcLines) || 1, n = l === 1 ? 1 : l + (e.querySelector('.lc-lab') ? 1 : 0); if (rect(e).height < n * 39 + 12) f.push('a writing field with fewer lines than the ' + n + ' sentences it asks for'); });
  R.querySelectorAll('[data-lc-fill]').forEach((e) => { if (rect(e).height < 70) f.push(`a writing / drawing field only ${Math.round(rect(e).height)} px tall`); });
  // a card's content stays inside the card
  R.querySelectorAll('.l2-card').forEach((c) => { const u = rect(c); c.querySelectorAll('[data-dk-box]').forEach((e) => { const r = rect(e); if (r.width > 1 && (r.bottom > u.bottom + 1 || r.right > u.right + 1)) f.push(`a box runs out of its card: "${(e.textContent || '').slice(0, 30)}"`); }); });
  // Vorschule: no Rechenzeichen on the child's page
  if (band === 'K') { const txt = R.textContent; if (/[+−=×·]/.test(txt)) f.push('a Rechenzeichen on a Vorschule page'); }
  R.querySelectorAll('[data-lc-calc]').forEach((e) => { if (!e.dataset.c3Key) f.push('a computed item without a key'); });
  return f;
}

module.exports = { addSvg, snap, back, S, K, T, W, esc, CSS, start, part, t, small, sent, ans, pick, positions, place, write, draw, fill, fig, face, card, cardAuto, note, readAloud, table, teacher, lcVerifyInPage, page: () => PG, big, mix: S.mix };
