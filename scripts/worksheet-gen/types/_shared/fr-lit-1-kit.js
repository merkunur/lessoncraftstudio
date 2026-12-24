/**
 * fr-lit-1-kit.js — the page kit of the French CP pages of Batch fr-lit-1 (Daily Teaching System, 2026-12-21), on top of
 * the SU-1 and DE-3c kits (su-de-1-kit.js, lit-de-3c-kit.js; both only imported). The root is data-dk="c3-frcp-<mode>",
 * so the DE-3c check (keys, one right option, text fit, extra pages) and the DK check (stack 620-740, collisions) run on
 * these pages; frVerifyInPage adds the CP floors.
 *
 * What is French here:
 *   - handwriting is cursive (unit fr-trad, the one of the published French cursive pages) on Seyès ruling: seyes()
 *   - letters that are not heard print grey, as in the French readers: word() / text(), from the frozen parses
 *   - the teacher's page (« Pour l’enseignant ») is written in French: teacher()
 *
 * Marks (never printed): data-c3-item / data-c3-key (a closed item and its answer), data-c3-opt / data-c3-right,
 * data-c3-multi (several right options, the key is their 1/0 string), data-fr-calc (how the key was computed),
 * data-fr-read="1" on every text the child reads alone (the gate proves that it can), data-lc-open on an open task.
 */
'use strict';
const S = require('./su-de-1-kit.js');
const CW = require('../../templates/components-b6/cursive-writing.js');
const { schoolRuling, seyesGeometry } = require('../../primitives/school-ruling.js');
const SC = require('../../data/literacy/fr-lit-1-scope.js');

const K = S.K, T = S.T, W = S.W, esc = S.esc;
const UNIT = 'fr-trad', FAM = CW.cwFamily(UNIT), GREY = '#767676';
const CSS = S.CSS + `
.fr-t{font-family:'Nunito',sans-serif;font-weight:800;font-variant-ligatures:none;color:${T.ink};white-space:nowrap}
.fr-p{font-family:'Nunito',sans-serif;font-weight:700;color:${T.ink};white-space:normal}
.fr-m{color:${GREY}}
.fr-snd{font-family:'Baloo 2',cursive;font-weight:700;color:${T.teal};white-space:nowrap}
.fr-chip{box-sizing:border-box;display:inline-flex;align-items:center;justify-content:center;border:2px solid ${T.teal};border-radius:999px;background:#FFFFFF;font-family:'Nunito',sans-serif;font-weight:800;color:${T.ink};white-space:nowrap;flex-shrink:0}
.fr-cell{box-sizing:border-box;display:inline-flex;align-items:center;justify-content:center;border:2px solid ${T.grid};border-radius:10px;background:#FFFFFF;font-family:'Nunito',sans-serif;font-weight:800;color:${T.ink};white-space:nowrap;flex-shrink:0}
.fr-cur{font-family:'${FAM}';font-weight:400;letter-spacing:0}
.fr-ans{box-sizing:border-box;border:2px solid ${T.ink};border-radius:7px;background:#FFFFFF;flex-shrink:0}
.fr-syl{border-radius:7px;border-color:${T.ink}}
.fr-small{font-family:'Nunito',sans-serif;font-weight:700;font-size:14px;line-height:18px;color:#3A3530}
`;

/* ------------------------------------------------------------------ silent letters */
let LEX = null;
/** word → parse, frozen (data/literacy/fr-lit-1-lexique.json, written by the batch's script from the readers' parser) */
const lex = () => (LEX = LEX || require('../../data/literacy/fr-lit-1-lexique.json'));
const parseOf = (w) => lex()[String(w).toLowerCase()] || null;
/** one word, its silent letters grey */
function muted(w) {
  const p = parseOf(w); if (!p) return esc(w);
  const at = SC.muteOf(p); if (!at.length) return esc(w);
  let out = '', run = '';
  [...w].forEach((c, k) => { if (at.includes(k)) run += c; else { if (run) { out += `<span class="fr-m">${esc(run)}</span>`; run = ''; } out += esc(c); } });
  return out + (run ? `<span class="fr-m">${esc(run)}</span>` : '');
}
/** a text whose silent letters print grey */
const mutedText = (s) => String(s).split(/([\p{L}]+’?)/u).map((x) => (/^[\p{L}]+$/u.test(x) ? muted(x) : /^\s+[.,!?;:»]/.test(x) ? `<span style="white-space:pre">${esc(x.replace(/^\s+/, ' '))}</span>` : esc(x))).join('');

/* ------------------------------------------------------------------ the page */
let PG = null;
function start(level, rng, o = {}) { S.startPage(o.variant || 1); PG = { lv: level, rng, v: Number(o.variant) || 1, sec: 0, letter: 0, row: null, keys: [], open: [], read: [], printed: [], mute: !!o.mute, sign: !!o.sign, signs: 0, names: [], sounds: '' }; return PG; }
const part = (title) => { PG.sec++; PG.letter = 0; PG.row = null; return S.part(PG.sec, title); };
const nextLab = () => { const i = PG.letter++, A = 'abcdefghijklmnopqrstuvwxyz'; return `${PG.sec || 1}${A[i % 26]}`; };
const pushKey = (lab, k) => { PG.keys.push([lab, String(k), PG.row === null ? '' : rowName(PG.row)]); };
/* ------------------------------------------------------------------ the rows: a letter, or a sign a child can find without reading
 * (start({ sign: true }), the pages the teacher reads aloud): « Regarde la ligne du carré. » The signs say nothing about the answer. */
const SIGN = ['rond', 'carré', 'triangle', 'étoile', 'losange', 'lune', 'goutte', 'flèche', 'cœur', 'croix'];
const SHAPE = ['<circle cx="10" cy="10" r="7.5"/>', '<rect x="3" y="3" width="14" height="14" rx="1.5"/>', '<path d="M10 2.5 L18 17 L2 17 Z"/>', '<path d="M10 1.5 L12.5 7.3 L18.8 7.8 L14 11.9 L15.5 18.1 L10 14.8 L4.5 18.1 L6 11.9 L1.2 7.8 L7.5 7.3 Z"/>', '<path d="M10 1.5 L17 10 L10 18.5 L3 10 Z"/>',
  '<path d="M13.5 2 A8.4 8.4 0 1 0 17.6 14.6 A7.2 7.2 0 0 1 13.5 2 Z"/>', '<path d="M10 1.5 C13.5 7 16 9.6 16 12.7 A6 6 0 0 1 4 12.7 C4 9.6 6.5 7 10 1.5 Z"/>', '<path d="M2 7.5 H10.5 V3 L18.5 10 L10.5 17 V12.5 H2 Z"/>', '<path d="M10 17.5 C2 11.5 1.5 8.5 1.5 6.8 A4.3 4.3 0 0 1 10 5.4 A4.3 4.3 0 0 1 18.5 6.8 C18.5 8.5 18 11.5 10 17.5 Z"/>', '<path d="M7.3 2.5 H12.7 V7.3 H17.5 V12.7 H12.7 V17.5 H7.3 V12.7 H2.5 V7.3 H7.3 Z"/>'];
const ABC = 'abcdefghijkl';
const rowName = (i) => (PG.sign ? SIGN[i] : ABC[i]);
const shape = (i, s = 18) => { PG.signs = Math.max(PG.signs, i + 1); return `<svg data-fr-sign="${SIGN[i]}" width="${s}" height="${s}" viewBox="0 0 20 20" fill="${T.teal}" style="display:block">${SHAPE[i]}</svg>`; };
/** the mark in front of row i; every key pushed after it belongs to this row */
const num = (i) => { PG.row = i; return PG.sign ? `<span data-dk-box style="width:18px;flex-shrink:0;line-height:0">${shape(i)}</span>` : `<span class="fr-t" data-dk-box style="font-size:16px;line-height:20px;color:${T.teal};width:14px">${ABC[i]}</span>`; };
/** the same mark in the margin of a writing block */
const mark = (i) => (PG.sign ? `<span style="display:inline-block;line-height:0;padding-top:1px">${shape(i)}</span>` : ABC[i]);
/** what the teacher says, row by row */
const rows = (list, sep = ' · ') => list.map((s, i) => (PG.sign ? `${rowName(i)} : ${s}` : `${ABC[i]}) ${s}`)).join(sep);
const render = (s) => (PG && PG.mute ? mutedText(s) : esc(s));
/** a text piece of one line; read = the child reads it alone */
const t = (s, size = 20, o = {}) => (PG && PG.printed.push(String(s)), 0) || `<span class="fr-t" data-dk-box${o.read === false ? '' : ' data-fr-read="1"'}${o.attrs ? ' ' + o.attrs : ''} style="font-size:${size}px;line-height:${Math.round(size * 1.25)}px;${o.style || ''}">${o.html || render(s)}</span>`;
/** a text that may wrap in a box of width w */
const p = (s, w, size = 19, o = {}) => (PG && PG.printed.push(String(s)), 0) || `<div class="fr-p" data-dk-box data-c3-fit="1"${o.read === false ? '' : ' data-fr-read="1"'}${o.attrs ? ' ' + o.attrs : ''} style="width:${w}px;font-size:${size}px;line-height:${o.lh || Math.round(size * 1.4)}px;${o.style || ''}">${o.html || render(s)}</div>`;
const small = (s, w = null) => `<div class="fr-small" data-dk-box style="${w ? `width:${w}px` : 'white-space:nowrap'}">${esc(s)}</div>`;
/** a sound on the child's page: its letters, never brackets (the sign of the alphabet phonétique stands on the teacher's page) */
const snd = (s, size = 20) => `<span class="fr-snd" data-dk-box style="font-size:${size}px;line-height:${size + 6}px">« ${esc(s)} »</span>`;
const row = (inner, gap = 10, style = '') => `<div style="display:flex;align-items:center;gap:${gap}px;${style}">${inner}</div>`;
const between = (inner, style = '') => `<div style="display:flex;justify-content:space-between;align-items:center;width:${W}px;${style}">${inner}</div>`;
const col = (inner, gap = 8, style = '') => `<div style="display:flex;flex-direction:column;gap:${gap}px;${style}">${inner}</div>`;
const card = (inner, w, h, style = '', attrs = '') => K.card(inner, w, h, attrs, `display:flex;align-items:center;${style}`);
const cream = (inner, w, h, style = '', attrs = '') => K.card(inner, w, h, attrs, `display:flex;align-items:center;${style}`, 'l2-card l2-cream');

/** a picture: 'theme/noun', 'art:<noun>' = a page drawing of the theme sachunterricht, or 'slot:<key>:<mot>' = a drawing still to
 *  make (a red frame the gate lists) */
function fig(spec, size) {
  if (spec.startsWith('art:')) return S.fig({ art: spec.slice(4) }, size);
  if (!spec.startsWith('slot:')) return K.picBox(spec, size);
  const [, key, fr] = spec.split(':');
  return `<div class="s1-slot" data-dk-box data-s1-slot="${esc(key)}" lang="fr" style="width:${size}px;height:${size}px;font-size:${size < 80 ? 9 : 11}px;line-height:1.15;overflow-wrap:anywhere">Dessin à venir : ${esc(fr)}</div>`;
}

/* ------------------------------------------------------------------ closed items */
/** options: strings or { html, text }; right = index. kind chip (circle) | tick; read:false = said by the teacher */
function pick(opts, right, o = {}) {
  const L = o.lab || nextLab(), fs = o.fs || 18, h = o.h || Math.round(fs * 1.9);
  const text = (x) => (typeof x === 'string' ? x : x.text);
  pushKey(L, o.keyText || text(opts[right]));
  opts.forEach((x) => PG.printed.push(text(x)));
  const rd = o.read === false ? '' : ' data-fr-read="1"';
  const one = (x, i) => {
    const inner = typeof x === 'string' ? `<span${rd}>${render(x)}</span>` : x.html;
    const st = `data-c3-opt="${esc(text(x))}" data-c3-right="${i === right ? 1 : 0}"`;
    if (o.kind === 'tick') return `<span class="c3-opt" data-dk-box ${st} style="gap:8px">${K.L2A.tickBox(24)}<span class="fr-t" style="font-size:${fs}px;line-height:${fs + 6}px">${inner}</span></span>`;
    return `<span class="fr-chip" data-dk-box ${st} style="height:${h}px;min-width:${o.minW || 44}px;padding:0 ${o.pad === undefined ? 12 : o.pad}px;font-size:${fs}px;line-height:${fs + 4}px">${inner}</span>`;
  };
  return `<div data-c3-item="${L}" data-c3-key="${esc(text(opts[right]))}"${o.calc !== undefined ? ` data-fr-calc="${esc(o.calc)}"` : ''} style="display:flex;${o.vertical ? 'flex-direction:column;align-items:flex-start' : 'align-items:center'};gap:${o.gap === undefined ? 8 : o.gap}px${o.style ? ';' + o.style : ''}">${opts.map(one).join('')}</div>`;
}
/** several right cells: cells = [{ html, text, right }] */
function multi(cells, o = {}) {
  const L = o.lab || nextLab(), h = o.h || 38;
  pushKey(L, o.keyText || cells.filter((c) => c.right).map((c) => c.text).join(', '));
  return `<div data-c3-item="${L}" data-c3-multi="1" data-c3-key="${cells.map((c) => (c.right ? 1 : 0)).join('')}"${o.calc !== undefined ? ` data-fr-calc="${esc(o.calc)}"` : ''} style="display:flex;align-items:center;${o.wrap ? 'flex-wrap:wrap;' : ''}justify-content:${o.justify || 'space-between'};gap:${o.gap || 6}px;${o.style || ''}">${cells.map((c) => `<span class="${o.cls || 'fr-cell'}" data-dk-box data-c3-opt="${esc(c.text)}" data-c3-right="${c.right ? 1 : 0}" style="height:${h}px;min-width:${o.minW || h}px;padding:0 ${o.pad === undefined ? 6 : o.pad}px;font-size:${o.fs || 20}px;${c.style || ''}">${c.html || render(c.text)}</span>`).join('')}</div>`;
}
/** an answer box whose key is one value */
function ans(key, o = {}) {
  const L = o.lab || nextLab(); pushKey(L, o.keyText || key);
  return `<div data-c3-item="${L}" data-c3-key="${esc(key)}"${o.calc !== undefined ? ` data-fr-calc="${esc(o.calc)}"` : ''} style="display:inline-flex;flex-shrink:0"><div class="fr-ans" data-dk-box data-fr-box="1" style="width:${o.w || 44}px;height:${o.h || 38}px"></div></div>`;
}
/** n places of the right option among m: balanced, never one place all through, never a simple run; the first place moves on
 *  from copy to copy, so two copies of a level never have the same order of answers */
function positions(rng, n, m) {
  const first = (PG.v + PG.sec) % m;
  for (let k = 0; k < 400; k++) {
    const q = rng.shuffle(Array.from({ length: Math.ceil(n / m) * m }, (_, i) => i % m)).slice(0, n);
    if (k < 300 && q[0] !== first) continue;
    if (n >= 3 && new Set(q).size < 2) continue;
    if (n >= 4 && (q.every((x, i) => !i || x === (q[i - 1] + 1) % m) || q.every((x, i) => !i || x === (q[i - 1] + m - 1) % m))) continue;
    if (n >= 4 && K.patterned(q.map((x) => x === q[0]))) continue;
    return q;
  }
  return Array.from({ length: n }, (_, i) => (i * 2 + (i > 2 ? 1 : 0)) % m);
}
/** right and wrong mixed without a pattern; the kind that comes first changes from copy to copy */
function unpat(rng, list, f) {
  const one = list.filter((x) => f(x)), two = list.filter((x) => !f(x)), few = one.length === 1 ? one : two.length === 1 ? two : null;
  if (few && list.length > 2) { const o = rng.shuffle(few === one ? two : one); o.splice((PG.v + PG.sec) % list.length, 0, few[0]); return o; }
  const want = (PG.v + PG.sec) % 2 === 0; let out = null;
  for (let k = 0; k < 40; k++) { out = K.shuffleUnpatterned(rng, list, f); if (!!f(out[0]) === want) return out; }
  return out;
}
const place = (rng, right, wrongs, pos) => { const w = rng.shuffle(wrongs.slice()); w.splice(pos, 0, right); return { opts: w, right: pos }; };

/* ------------------------------------------------------------------ writing: cursive on Seyès */
/**
 * n writing lines of a French exercise book, i = the small interline (16 for a first grapheme, 12-13 for sentences).
 * items: [{ line, text, role: 'model' | 'trace', x, w?, align? }] printed in cursive on the writing lines; labels:
 * [{ line, html, x }] small marks in the margin. A closed block is (4n + 1) i tall.
 */
function seyes(n, o = {}) {
  const i = o.i || 16, w = o.w || W, mX = o.margin || 44, H = (4 * n + 1) * i;
  const g = seyesGeometry({ unit: UNIT, i, rows: n, last: true, tail: 2 }); g.height = H;
  const inner = (o.items || []).map((x) => CW.cwText({ unit: UNIT, text: x.text, fs: g.fs, yB: g.baselines[x.line], left: x.x === undefined ? mX + 12 : x.x, width: x.w, align: x.align || 'left', role: x.role || 'model' })).join('');
  const labs = (o.labels || []).map((x) => `<span class="fr-t" style="position:absolute;left:${x.x === undefined ? 8 : x.x}px;top:${Math.round(g.baselines[x.line] - 20)}px;width:${mX - 12}px;text-align:center;font-size:17px;line-height:21px;color:${T.teal}">${x.html}</span>`).join('');
  if (o.counts) PG.open.push(o.counts);
  return `<div data-dk-box${o.open === false ? '' : ' data-lc-open="1"'} data-fr-seyes="${n}" data-fr-i="${i}" style="position:relative;width:${w}px;height:${H}px;overflow:hidden;background:#FFFFFF;border-radius:4px">${schoolRuling({ kind: 'seyes', w, geom: g, marginX: mX })}${inner}${labs}</div>`;
}
const fontFace = () => CW.cwFontFace(UNIT);
/** a word or a group in the cursive hand, in a line of text (never one of the writing rows) */
const cur = (s, size = 24) => `<span class="fr-cur" style="font-size:${size}px;line-height:${Math.round(size * 1.7)}px;white-space:nowrap">${esc(s)}</span>`;
/** the width a cursive text needs at interline i (generous: 0.62 em a letter) */
const curW = (s, i) => Math.ceil((String(s).length + 0.6 * (String(s).match(/[mw]/g) || []).length) * (i / 0.5313) * 0.56 + 6);

/* ------------------------------------------------------------------ the teacher's page */
const note = (s) => { PG.open.push(s); };
const readAloud = (label, s) => { PG.read.push({ label, text: s }); };
/** the names of the pictures of the current exercise, for the teacher (rows: a list per row) */
const names = (list) => { PG.names.push([PG.sec, list]); };
const sounds = (s) => { PG.sounds = s; };
const snap = () => ({ letter: PG.letter, sec: PG.sec, keys: PG.keys.length, open: PG.open.length, read: PG.read.length, names: PG.names.length });
const back = (s) => { PG.letter = s.letter; PG.sec = s.sec; PG.keys.length = s.keys; PG.open.length = s.open; PG.read.length = s.read; PG.names.length = s.names; };
function teacher(title, aim, hint = '') {
  const byPart = {};
  for (const [L, k, r] of PG.keys) { const q = L.replace(/[a-z]+$/, ''), l = (byPart[q] = byPart[q] || []), z = l[l.length - 1]; if (r && z && z.r === r) z.k.push(k); else l.push({ r, k: [k] }); }
  const keyText = Object.entries(byPart).map(([q, l]) => `Exercice ${q} : ${l.map((x) => `${x.r ? x.r + (PG.sign ? ' : ' : ') ') : ''}${x.k.join(', ').replace(/\.?, ligne /g, ' : ligne ')}`).join(' · ')}`).join('\n');
  const parts = [{ label: 'Ce que la page apprend', text: aim }];
  if (PG.sign && PG.signs > 1) parts.push({ label: 'Pour montrer la ligne', text: `Chaque ligne a son signe : ${SIGN.slice(0, PG.signs).join(', ')}. On dit : « Regarde la ligne du ${SIGN[0]}. »`, small: true });
  if (PG.sounds) parts.push({ label: 'Les sons de la page', text: PG.sounds, small: true });
  if (PG.names.length) parts.push({ label: 'Noms des images', text: 'Nommer les images avec les élèves avant de commencer.\n' + PG.names.map(([q, l]) => `Exercice ${q} : ${typeof l === 'string' ? l : l.join(', ')}`).join('\n'), pre: true, small: true });
  for (const r of PG.read) parts.push({ label: r.label, text: r.text, read: true, pre: true });
  if (PG.keys.length) parts.push({ label: 'Corrigé', text: keyText, pre: true, small: PG.keys.length > 18 });
  if (PG.open.length) parts.push({ label: 'Ce qui compte', text: [...new Set(PG.open)].join(' '), small: true });
  if (hint) parts.push({ label: 'Conseil', text: hint, small: true });
  const pg = K.teacherPage(title, parts);
  return [{ title: 'Pour l’enseignant : ' + title, bodyHtml: pg.bodyHtml }];
}

/** the root of a page */
const root = (mode, inner, gap = 10, minH = 0) => `<div class="dk-root" data-ws-content data-dk="c3-frcp-${mode}" data-lc-band="G1" lang="fr" style="display:flex;flex-direction:column;gap:${gap}px;width:${W}px${minH ? `;min-height:${minH}px` : ''}">${fontFace()}<style>${CSS}</style>${inner}</div>`;

/* ------------------------------------------------------------------ the in-page check (CP floors) */
function frVerifyInPage() {
  const f = [];
  const R = document.querySelector('[data-dk^="c3-frcp-"]'); if (!R) return ['no fr-lit-1 root'];
  const rect = (e) => e.getBoundingClientRect();
  R.querySelectorAll('img').forEach((im) => { if (rect(im).width < 40) f.push(`a picture ${Math.round(rect(im).width)} px wide (CP: 40 or more)`); });
  R.querySelectorAll('.fr-t, .fr-p, .fr-chip, .fr-cell').forEach((e) => { if (parseFloat(getComputedStyle(e).fontSize) < 15) f.push(`a word below 15 px: "${e.textContent.slice(0, 30)}"`); });
  R.querySelectorAll('.fr-t, .fr-chip, .fr-cell, .fr-snd').forEach((s) => {
    if (s.scrollWidth > s.clientWidth + 1 && getComputedStyle(s).display !== 'inline') f.push(`a word runs out of its box: "${s.textContent.slice(0, 40)}"`);
    const b = s.parentElement.closest('[data-dk-box]') || R, r = rect(s), u = rect(b); if (r.right > u.right + 1 || r.left < u.left - 1) f.push(`a line is cut off: "${s.textContent.slice(0, 40)}"`);
  });
  R.querySelectorAll('.fr-chip, .fr-cell').forEach((e) => { if (rect(e).height < 30) f.push('a chip below 30 px'); });
  R.querySelectorAll('[data-fr-box]').forEach((e) => { if (rect(e).height < 30 || rect(e).width < 26) f.push('an answer box too small'); });
  // the cursive: loaded, on its line, inside its block, two texts of a line never touching
  R.querySelectorAll('[data-fr-seyes]').forEach((b) => {
    const u = rect(b), its = [...b.querySelectorAll('[data-lcs-cursive]')].map((e) => { const q = document.createRange(); q.selectNodeContents(e); return { e, r: q.getBoundingClientRect() }; });
    its.forEach((x, k) => { if (x.r.right > u.right - 3) f.push(`the cursive "${x.e.textContent}" runs out of its lines`); its.slice(k + 1).forEach((y) => { if (x.e.dataset.lcsYb === y.e.dataset.lcsYb && Math.min(x.r.right, y.r.right) - Math.max(x.r.left, y.r.left) > 0) f.push(`two cursive texts touch: "${x.e.textContent}" / "${y.e.textContent}"`); }); });
  });
  if (R.querySelector('.fr-cur, [data-lcs-cursive]') && !document.fonts.check("20px 'LCS Cursive fr-trad'")) f.push('the French cursive font did not load');
  R.querySelectorAll('.l2-card').forEach((c) => { const u = rect(c); c.querySelectorAll('[data-dk-box]').forEach((e) => { const r = rect(e); if (r.width > 1 && (r.bottom > u.bottom + 1 || r.right > u.right + 1)) f.push(`a box runs out of its card: "${e.textContent.slice(0, 30)}"`); }); });
  if (/\b(Zeichnung|Aufgabe|Lösung|Lehrkraft)\b/.test(document.body.textContent)) f.push('a German word on a French page');
  return f;
}
async function verifyAll(page) {
  const { dkVerifyInPage } = require('./dk-kinder.js');
  return [].concat(await page.evaluate(dkVerifyInPage), await page.evaluate(K.c3VerifyInPage), await page.evaluate(frVerifyInPage));
}
/** the first k of a shuffle that a copy prints: consecutive copies walk through the pool, so five copies differ; step = how far
 *  the next copy starts (the largest k of any copy, when k changes from copy to copy) */
function window(pool, k, variant, salt = 0, step = k) {
  const n = pool.length; if (n <= k) return pool.slice();
  const q = ((Number(variant) || 1) - 1) * step, at = (q + Math.floor(q / n) + salt) % n; return Array.from({ length: k }, (_, j) => pool[(at + j) % n]);
}

module.exports = { S, K, T, W, esc, UNIT, GREY, CSS, lex, parseOf, muted, mutedText, num, mark, rows, rowName, SIGN, unpat, start, part, nextLab, pushKey, t, p, small, snd, row, between, col, card, cream, fig, pick, multi, ans, positions, place, seyes, cur, curW, fontFace, note, readAloud, names, sounds, snap, back, teacher, root, frVerifyInPage, verifyAll, window, page: () => PG };
