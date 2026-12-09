/**
 * kit-sv-3a.js — the layout kit of Batch SV-3a (Daily Teaching System Stage F-3, 2026-12-09), Swedish årskurs 3:
 * reading stories with fluency and between the lines, feelings and messages, a reading log, the future tense, word
 * classes, writing a story (openings, setting, linking words, dialogue, planning, revising, response), folk tales,
 * tales from other countries, writing a tale, Norse myths, poems, two authors and comics. Shared by the four factories
 * lasa-sv-3a.js, ord-sv-3a.js, skriva-sv-3a.js and saga-sv-3a.js. Built on the SV-A / SV-B kits (sv-a-kit.js school
 * print, sv-b-kit.js labels, rows, cards and page check), the children of sv-b-art.js and the Batch K page frame
 * (dk-kinder.js); none of them is edited, and nothing of Batch SV-2a or SV-2b is used (their files change in parallel).
 *
 *   storyPages       a text in school print laid out on pages of its own (each paragraph on a new line; a replik, a
 *                    paragraph that begins with "– ", gets a drawn dash: school print has no dash glyph), paged by the
 *                    measured height of its lines
 *   para             one paragraph in school print (a replik with its dash), wrapping in a width
 *   dash             the drawn pratminus (data-s3a-dash)
 *   pic              a library colour picture of a bank word (data/literacy/sv-3a.js PICS), stamped data-svb-pic and
 *                    data-s3a-src
 *   gapBox           a box for ONE thing the child writes: stamped data-s3a-gap with the answer (a key, never printed);
 *                    every gap box of a page has one size
 *   signs            the house-colour signs of the batch (the magnifier and the thought bubble, the parts of a story, the
 *                    story map, the tools of revising, the senses, the traits of a folk tale, the kinds of openings)
 *   makeType         the type of a page family; s3aVerifyInPage the batch's own page check, run with the Batch K and SV-B
 *                    checks
 * Nothing here reads a picture or the cache while the module loads (pictures resolve at build time).
 */
'use strict';
const TOK = require('../../primitives/_tokens.js');
const SVB = require('./sv-b-kit.js');
const SVA = SVB.SVA;
const B = require('../../data/literacy/sv-3a.js');

const T = TOK.color, C = TOK.codeColors;
const W = 675;
const { esc, f1, label, read, readLine, row, col, card, tickBox, colorBox, drawBox, glueBox, cutPiece, writeRows, starterRow, art, teacher, fitCap } = SVB;
const src = (p) => { const i = p.indexOf('/'); return require('../../image-cache/resolve.js').fileUri(p.slice(0, i), p.slice(i + 1)); };

const CSS = `
.s3a-gap{box-sizing:border-box;display:inline-block;border:2.5px dashed ${T.coral};border-radius:7px;background:#FFFFFF;flex-shrink:0}
.s3a-soft{box-sizing:border-box;background:${T.cream};border:2px solid #F0E4CB;border-radius:14px}
.s3a-pill{box-sizing:border-box;display:inline-flex;align-items:center;justify-content:center;border:2px solid ${T.grid};border-radius:999px;background:#FFFFFF;padding:3px 12px;flex-shrink:0}
.s3a-panel{box-sizing:border-box;background:#FFFFFF;border:2.5px solid ${T.ink};border-radius:6px;position:relative;display:flex;flex-direction:column;align-items:center;justify-content:space-between;padding:6px;flex-shrink:0}
`;
/** the colours of a colouring key: the house code colours */
const KEY = { blå: C.codeBlue, röd: C.codeRed, grön: C.codeGreen, gul: C.codeYellow, lila: C.codePurple, orange: C.codeOrange };

/* ================================================================ small layout helpers */
const head = (t, size = 17) => label(t, size, { head: true });
const soft = (inner, extra = '', attrs = '') => `<div class="s3a-soft" data-dk-box${attrs ? ' ' + attrs : ''} style="width:${W}px;padding:8px 12px;display:flex;flex-direction:column;align-items:center;gap:6px;${extra}">${inner}</div>`;
const facit = (t) => ({ b: 'Facit:', t, off: true });
/** the text of a copy follows the copy's number (copy 1 and copy 2 never print the same text) */
const vpick = (arr, c) => arr[(Math.max(1, Number(c && c.variant) || 1) - 1) % arr.length];
const tickLabel = (t, attrs = '', size = 15) => `<div${attrs ? ' ' + attrs : ''} style="display:flex;align-items:center;gap:6px;flex-shrink:0">${tickBox(28)}${label(t, size)}</div>`;
/** the width a text takes when its words are drawn one by one with a gap (as readLine draws them) */
const wordW = new Map();
const wW = (w, capH) => { const k = w + '@' + capH; if (!wordW.has(k)) wordW.set(k, SVA.textSvg(w, { capH }).w); return wordW.get(k); };
const lineW = (text, capH, space) => { const ws = String(text).split(/\s+/).filter(Boolean); const sp = space == null ? Math.round(capH * 0.75) : space; return ws.reduce((a, x) => a + wW(x, capH), 0) + sp * (ws.length - 1); };
/** how many lines a text takes in a width (greedy, as a flex row wraps) */
function linesOf(text, capH, maxW, space) {
  const ws = String(text).split(/\s+/).filter(Boolean); const sp = space == null ? Math.round(capH * 0.75) : space;
  let n = 1, cur = 0;
  for (const w of ws) { const x = wW(w, capH); if (cur && cur + sp + x > maxW) { n++; cur = x; } else cur += (cur ? sp : 0) + x; }
  return n;
}
/** the height of one printed line of school print (textSvg: 90 glyph units tall) */
const lineH = (capH) => (90 / 68) * capH;

/* ================================================================ the dash and paragraphs */
/** the pratminus: a short bar on the middle of the x-height, drawn (school print has no dash) */
const dash = (capH) => { const w = Math.round(capH * 0.9), h = lineH(capH); return `<div data-dk-box data-s3a-dash="1" style="line-height:0;flex-shrink:0">${svg(w, h, `<path d="M ${f1(w * 0.12)} ${f1(h * (48 / 90))} L ${f1(w * 0.88)} ${f1(h * (48 / 90))}" stroke="${T.ink}" stroke-width="${f1(capH * 0.2)}" stroke-linecap="round"/>`)}</div>`; };
const isReplik = (p) => /^–\s/.test(p);
const replikText = (p) => p.replace(/^–\s*/, '');
/** one paragraph in school print, wrapping in maxW; a replik gets its dash and is stamped data-s3a-replik */
function para(p, capH, maxW, o = {}) {
  const rowGap = o.rowGap == null ? Math.round(capH * 0.55) : o.rowGap;
  if (isReplik(p)) {
    const dw = Math.round(capH * 0.9) + 8;
    return `<div data-s3a-replik="${esc(replikText(p))}" style="display:flex;align-items:flex-start;gap:8px;flex-shrink:0;width:${maxW}px">${dash(capH)}${readLine(replikText(p), capH, { maxW: maxW - dw, rowGap, attrs: o.attrs })}</div>`;
  }
  return `<div data-s3a-para="1" style="flex-shrink:0;width:${maxW}px">${readLine(p, capH, { maxW, rowGap, attrs: o.attrs })}</div>`;
}
const paraH = (p, capH, maxW, rowGap) => { const g = rowGap == null ? Math.round(capH * 0.55) : rowGap; const n = linesOf(isReplik(p) ? replikText(p) : p, capH, isReplik(p) ? maxW - Math.round(capH * 0.9) - 8 : maxW); return n * lineH(capH) + (n - 1) * g; };
/** the room a page of its own gives a text (the extra page body, measured: 960 px tall in the A4 frame, title included) */
const PAGE_ROOM = 860;
/**
 * A text on pages of its own: the title (and a picture) on the first page, then the paragraphs, paged by their measured
 * height. o.capH (default 18), o.pic (a bank word), o.attrs (on each page's root), o.title (the page title).
 * Returns [{ title, bodyHtml }].
 */
function storyPages(title, paras, o = {}) {
  const capH = o.capH || 18, maxW = W - 10, gap = o.gap || 10;
  const head0 = `<div style="display:flex;align-items:center;gap:14px;flex-shrink:0">${o.pic ? picBox(o.pic, 60) : ''}${readLine(title, 26)}</div>`;
  const pages = []; let cur = [], h = lineH(26) + 14 + (o.pic ? 20 : 0);
  for (const p of paras) {
    const ph = paraH(p, capH, maxW);
    if (cur.length && h + gap + ph > PAGE_ROOM) { pages.push(cur); cur = []; h = 0; }
    cur.push(p); h += (cur.length > 1 || pages.length === 0 ? gap : 0) + ph;
  }
  if (cur.length) pages.push(cur);
  return pages.map((ps, i) => ({
    title: o.title ? o.title + (pages.length > 1 ? ` (${i + 1} av ${pages.length})` : '') : 'Texten' + (pages.length > 1 ? ` (${i + 1} av ${pages.length})` : ''),
    bodyHtml: `<style>${SVA.CSS}${CSS}</style><div data-s3a-story="${esc(title)}" data-s3a-part="${i + 1}"${o.attrs ? ' ' + o.attrs : ''} style="display:flex;flex-direction:column;align-items:flex-start;gap:${gap}px;width:${W}px;padding-top:4px">${i === 0 ? head0 : ''}${ps.map((p) => para(p, capH, maxW)).join('')}</div>`,
  }));
}

/* ================================================================ pictures */
function picPath(word) {
  const p = B.PICS[word];
  if (!p) throw new Error(`sv-3a: no picture for "${word}"`);
  return p;
}
const pic = (word, px, attrs = '', style = '') => `<img class="ws-icon" data-svb-pic="${esc(word)}" data-s3a-src="${esc(picPath(word))}"${attrs ? ' ' + attrs : ''} src="${src(picPath(word))}" alt="" style="width:${px}px;height:${px}px;display:block;object-fit:contain;flex-shrink:0;${style}">`;
const picBox = (word, px, attrs = '') => `<div data-dk-box style="line-height:0;flex-shrink:0">${pic(word, px, attrs)}</div>`;

/* ================================================================ boxes and pills */
const gapBox = (w, h, answer, attrs = '') => `<span class="s3a-gap" data-dk-box data-s3a-gap="${esc(answer)}"${attrs ? ' ' + attrs : ''} style="width:${w}px;height:${h}px"></span>`;
/** a word in school print in a pill (a word of a bank: the child copies or rings it) */
const pill = (text, capH, attrs = '') => `<div class="s3a-pill" data-dk-box data-s3a-pill="${esc(text)}"${attrs ? ' ' + attrs : ''}>${readLine(text, capH, { space: Math.round(capH * 0.6) })}</div>`;
/** an option to ring or tick (one of a closed group), stamped data-svb-answer */
const option = (text, capH, right, attrs = '', maxW) => `<div class="s3a-pill" data-dk-box data-svb-answer="${right ? 'right' : 'wrong'}" data-s3a-opt="${esc(text)}"${attrs ? ' ' + attrs : ''}>${readLine(text, capH, { space: Math.round(capH * 0.6), maxW })}</div>`;
/** a label and a writing line beside it */
const labelRow = (t, w, size = 15, rowH = 48, attrs = '') => `<div${attrs ? ' ' + attrs : ''} style="display:flex;align-items:flex-end;gap:8px;flex-shrink:0">${label(t, size, { color: T.teal })}${writeRows(1, w, rowH)}</div>`;
/** a write row after a drawn dash (a replik to write) */
const dashRow = (w, rowH = 48, capH = 22, attrs = '') => `<div data-s3a-dashrow="1"${attrs ? ' ' + attrs : ''} style="display:flex;align-items:flex-end;gap:6px;flex-shrink:0">${dash(capH)}${writeRows(1, w - Math.round(capH * 0.9) - 6, rowH)}</div>`;

/* ================================================================ signs (house colours only) */
const svg = (w, h, body, attrs = '') => `<svg xmlns="http://www.w3.org/2000/svg" width="${f1(w)}" height="${f1(h)}" viewBox="0 0 ${f1(w)} ${f1(h)}" style="display:block;overflow:visible"${attrs ? ' ' + attrs : ''}>${body}</svg>`;
const S = (px, body, name) => svg(px, px, `<g transform="scale(${f1(px / 100)})">${body}</g>`, `data-s3a-sign="${name}"`);
const ink = `stroke="${T.ink}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"`;
/** a magnifier: the answer stands in the text */
const magnifier = (px = 34) => S(px, `<circle cx="42" cy="42" r="28" fill="${T.tealSoft}" ${ink}/><path d="M 62 62 L 88 88" stroke="${T.ink}" stroke-width="10" stroke-linecap="round"/>`, 'lupp');
/** a thought bubble: the answer is between the lines (think for yourself) */
const thought = (px = 34) => S(px, `<path d="M 30 62 C 10 62 8 36 26 32 C 26 14 52 10 58 22 C 70 10 94 22 86 40 C 98 50 88 68 72 64 C 64 74 42 74 30 62 Z" fill="#FFFFFF" ${ink}/><circle cx="22" cy="78" r="6" fill="#FFFFFF" ${ink}/><circle cx="10" cy="92" r="3.5" fill="#FFFFFF" ${ink}/>`, 'tanke');
/** the three parts of a story (a rising sun, a lightning bolt, the moon) */
function partSign(kind, px = 34) {
  if (kind === 'inledning') {
    let rays = ''; for (let k = 0; k < 5; k++) { const a = Math.PI * (0.1 + 0.2 * k); rays += `<path d="M ${f1(50 + Math.cos(a) * 30)} ${f1(66 - Math.sin(a) * 30)} L ${f1(50 + Math.cos(a) * 44)} ${f1(66 - Math.sin(a) * 44)}" stroke="${C.codeYellow}" stroke-width="7" stroke-linecap="round"/>`; }
    return S(px, `${rays}<path d="M 28 66 A 22 22 0 0 1 72 66 Z" fill="${C.codeYellow}" ${ink}/><path d="M 6 68 L 94 68" stroke="${T.teal}" stroke-width="7" stroke-linecap="round"/>`, 'inledning');
  }
  if (kind === 'handelse') return S(px, `<path d="M 58 6 L 26 54 L 48 54 L 38 94 L 76 40 L 53 40 Z" fill="${T.coral}" ${ink}/>`, 'handelse');
  return S(px, `<path d="M 56 12 A 36 36 0 1 0 88 66 A 30 30 0 1 1 56 12 Z" fill="${C.codePurple}" ${ink}/><circle cx="80" cy="20" r="6" fill="${C.codeYellow}"/>`, 'avslutning');
}
/** the story map: a person, a pin, a warning triangle, a key, a finish flag */
function mapSign(kind, px = 34) {
  if (kind === 'personer') return S(px, `<circle cx="50" cy="30" r="18" fill="${T.coralSoft}" ${ink}/><path d="M 16 94 Q 16 52 50 52 Q 84 52 84 94 Z" fill="${T.teal}" ${ink}/>`, 'personer');
  if (kind === 'miljo') return S(px, `<path d="M 50 94 C 20 60 16 46 16 38 A 34 34 0 0 1 84 38 C 84 46 80 60 50 94 Z" fill="${T.coral}" ${ink}/><circle cx="50" cy="38" r="13" fill="#FFFFFF" ${ink}/>`, 'miljo');
  if (kind === 'problem') return S(px, `<path d="M 50 8 L 94 88 L 6 88 Z" fill="${C.codeYellow}" ${ink}/><path d="M 50 36 L 50 60" stroke="${T.ink}" stroke-width="9" stroke-linecap="round"/><circle cx="50" cy="74" r="5" fill="${T.ink}"/>`, 'problem');
  if (kind === 'losning') return S(px, `<circle cx="30" cy="36" r="20" fill="${C.codeYellow}" ${ink}/><circle cx="30" cy="36" r="7" fill="#FFFFFF" ${ink}/><path d="M 44 50 L 88 88 M 70 72 L 60 82 M 80 80 L 72 90" stroke="${T.ink}" stroke-width="8" stroke-linecap="round"/>`, 'losning');
  let sq = ''; for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) if ((r + c) % 2 === 0) sq += `<rect x="${30 + c * 14}" y="${10 + r * 12}" width="14" height="12" fill="${T.ink}"/>`;
  return S(px, `<path d="M 24 6 L 24 94" stroke="${T.ink}" stroke-width="7" stroke-linecap="round"/><rect x="30" y="10" width="56" height="36" fill="#FFFFFF" stroke="${T.ink}" stroke-width="3"/>${sq}`, 'slut');
}
/** a five-point star (something good) */
function starSign(px = 34, fill = C.codeYellow) {
  const pts = []; for (let k = 0; k < 10; k++) { const r = k % 2 ? 20 : 46, a = -Math.PI / 2 + k * Math.PI / 5; pts.push(`${f1(50 + Math.cos(a) * r)},${f1(53 + Math.sin(a) * r)}`); }
  return S(px, `<polygon points="${pts.join(' ')}" fill="${fill}" ${ink}/>`, 'stjarna');
}
/** a magic wand (a wish; magic) */
const wandSign = (px = 34, name = 'onskan') => S(px, `<path d="M 12 88 L 60 40" stroke="${T.ink}" stroke-width="9" stroke-linecap="round"/><polygon points="70,8 76,26 94,28 80,40 84,58 70,48 56,58 60,40 46,28 64,26" fill="${C.codeYellow}" ${ink}/>`, name);
/** the tools of revising: an arrow down into the line (lägg till), an eraser (ta bort), two arrows (byt ord) */
function toolSign(kind, px = 34) {
  if (kind === 'till') return S(px, `<path d="M 50 8 L 50 60" stroke="${C.codeGreen}" stroke-width="12" stroke-linecap="round"/><path d="M 26 44 L 50 72 L 74 44" fill="none" stroke="${C.codeGreen}" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/><path d="M 10 90 L 90 90" stroke="${T.ink}" stroke-width="6" stroke-linecap="round"/>`, 'till');
  if (kind === 'bort') return S(px, `<g transform="rotate(-30 50 50)"><rect x="14" y="34" width="72" height="34" rx="6" fill="${C.codePink}" ${ink}/><rect x="14" y="34" width="26" height="34" rx="6" fill="#FFFFFF" ${ink}/></g>`, 'bort');
  return S(px, `<path d="M 14 34 L 80 34" stroke="${C.codeBlue}" stroke-width="10" stroke-linecap="round"/><path d="M 64 18 L 84 34 L 64 50" fill="none" stroke="${C.codeBlue}" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/><path d="M 86 68 L 20 68" stroke="${C.codeOrange}" stroke-width="10" stroke-linecap="round"/><path d="M 36 52 L 16 68 L 36 84" fill="none" stroke="${C.codeOrange}" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>`, 'byt');
}
/** the senses: an eye (ser), an ear (hör), a hand (känner), a nose (luktar) */
function senseSign(kind, px = 34) {
  if (kind === 'ser') return S(px, `<path d="M 6 50 Q 50 10 94 50 Q 50 90 6 50 Z" fill="#FFFFFF" ${ink}/><circle cx="50" cy="50" r="17" fill="${C.codeBlue}"/><circle cx="50" cy="50" r="7" fill="${T.ink}"/>`, 'ser');
  if (kind === 'hor') return S(px, `<path d="M 46 30 C 46 8 92 6 92 38 C 92 54 78 60 74 70 C 70 82 68 92 56 92 C 46 92 42 84 44 78" fill="${T.coralSoft}" ${ink}/><path d="M 58 40 C 60 28 78 30 76 42 C 75 50 66 52 66 62" fill="none" ${ink}/><path d="M 26 40 Q 32 52 26 64 M 12 30 Q 24 52 12 74" fill="none" stroke="${T.teal}" stroke-width="6" stroke-linecap="round"/>`, 'hor');
  if (kind === 'kanner') return S(px, `<path d="M 34 92 L 34 50 L 26 38 C 22 32 30 26 35 32 L 40 40 L 40 14 C 40 8 50 8 50 14 L 50 38 L 52 10 C 52 4 62 4 62 10 L 62 40 L 66 16 C 66 10 76 10 75 16 L 72 44 L 76 30 C 78 24 87 26 85 33 L 78 62 C 76 74 70 80 66 92 Z" fill="${T.coralSoft}" ${ink}/>`, 'kanner');
  return S(px, `<path d="M 52 10 C 46 34 30 54 30 66 C 30 80 44 86 52 80 C 58 88 74 82 72 68 C 70 60 62 56 60 40" fill="${T.coralSoft}" ${ink}/><circle cx="44" cy="70" r="4" fill="${T.ink}"/><circle cx="60" cy="72" r="4" fill="${T.ink}"/>`, 'luktar');
}
/** the kinds of an opening: a house under a moon (miljö), sound arcs (ljud), a question mark (fråga), a person (person) */
function openSign(kind, px = 34) {
  if (kind === 'miljö') return S(px, `<path d="M 16 92 L 16 52 L 50 24 L 84 52 L 84 92 Z" fill="${C.codeOrange}" ${ink}/><rect x="40" y="62" width="20" height="30" fill="#FFFFFF" ${ink}/><path d="M 74 6 A 14 14 0 1 0 90 24 A 11 11 0 1 1 74 6 Z" fill="${C.codeYellow}" stroke="${T.ink}" stroke-width="3"/>`, 'miljö');
  if (kind === 'ljud') return S(px, `<path d="M 8 38 L 28 38 L 50 18 L 50 82 L 28 62 L 8 62 Z" fill="${C.codePurple}" ${ink}/><path d="M 64 34 Q 74 50 64 66 M 76 22 Q 94 50 76 78" fill="none" stroke="${T.teal}" stroke-width="7" stroke-linecap="round"/>`, 'ljud');
  if (kind === 'fråga') return S(px, `<circle cx="50" cy="50" r="44" fill="${T.tealSoft}" stroke="${T.teal}" stroke-width="5"/><path d="M 36 38 Q 36 20 52 20 Q 68 20 66 38 Q 64 48 52 54 L 52 64" fill="none" stroke="${T.teal}" stroke-width="9" stroke-linecap="round"/><circle cx="52" cy="78" r="5.5" fill="${T.teal}"/>`, 'fråga');
  return mapSign('personer', px).replace('data-s3a-sign="personer"', 'data-s3a-sign="person"');
}
/** the traits of a folk tale: an open book (Det var en gång), three dots (tre), a heart and a bolt (gott och ont), a wand
 * (trolldom), a heart with a crown (lyckligt slut) */
function traitSign(kind, px = 34) {
  if (kind === 'gang') return S(px, `<path d="M 6 22 L 48 30 L 48 90 L 6 82 Z M 52 30 L 94 22 L 94 82 L 52 90 Z" fill="#FFFFFF" ${ink}/><path d="M 14 42 L 40 46 M 14 56 L 40 60 M 60 46 L 86 42 M 60 60 L 86 56" stroke="${T.teal}" stroke-width="4" stroke-linecap="round"/>`, 'gang');
  if (kind === 'tre') return S(px, [22, 50, 78].map((x) => `<circle cx="${x}" cy="54" r="13" fill="${T.coral}" ${ink}/>`).join(''), 'tre');
  if (kind === 'gottont') return S(px, `<path d="M 30 80 C 6 62 4 40 18 32 C 28 26 32 34 30 40 C 30 34 34 26 44 32 C 56 40 52 62 30 80 Z" fill="${T.coral}" ${ink}/><path d="M 76 10 L 58 50 L 72 50 L 64 90 L 92 42 L 78 42 Z" fill="${T.ink}"/>`, 'gottont');
  if (kind === 'trolldom') return wandSign(px, 'trolldom');
  return S(px, `<path d="M 50 92 C 14 66 8 42 24 32 C 38 24 48 34 50 42 C 52 34 62 24 76 32 C 92 42 86 66 50 92 Z" fill="${C.codePink}" ${ink}/><path d="M 30 22 L 36 6 L 44 16 L 50 4 L 56 16 L 64 6 L 70 22 Z" fill="${C.codeYellow}" ${ink}/>`, 'slut');
}
/** the signs of reading aloud: a reading arc (flyt), a full stop (paus vid punkt), a mouth that speaks (inlevelse) */
function voiceSign(kind, px = 34) {
  if (kind === 'flyt') return S(px, `<path d="M 10 40 L 90 40" stroke="${T.ink}" stroke-width="6" stroke-linecap="round" stroke-dasharray="1 14"/><path d="M 10 60 Q 50 92 90 60" fill="none" stroke="${T.coral}" stroke-width="8" stroke-linecap="round"/>`, 'flyt');
  if (kind === 'paus') return S(px, `<circle cx="50" cy="56" r="16" fill="${T.ink}"/>`, 'paus');
  return S(px, `<path d="M 8 50 Q 32 22 56 50 Q 32 80 8 50 Z" fill="${C.codePink}" ${ink}/><path d="M 66 36 Q 74 50 66 64 M 78 26 Q 92 50 78 74" fill="none" stroke="${T.teal}" stroke-width="7" stroke-linecap="round"/>`, 'inlevelse');
}
/** a speech bubble, a thought bubble or a sound burst around school-print text (kind speech | thought | sound | whisper |
 * shout), w x h, the tail to the lower left; the text inside is html */
function bubble(kind, w, h, inner, attrs = '') {
  let shape;
  if (kind === 'thought') shape = `<ellipse cx="${f1(w / 2)}" cy="${f1(h * 0.42)}" rx="${f1(w / 2 - 3)}" ry="${f1(h * 0.42 - 3)}" fill="#FFFFFF" stroke="${T.ink}" stroke-width="2.4"/><circle cx="${f1(w * 0.2)}" cy="${f1(h * 0.88)}" r="${f1(h * 0.06)}" fill="#FFFFFF" stroke="${T.ink}" stroke-width="2"/><circle cx="${f1(w * 0.12)}" cy="${f1(h * 0.97)}" r="${f1(h * 0.035)}" fill="#FFFFFF" stroke="${T.ink}" stroke-width="2"/>`;
  else if (kind === 'sound') { const pts = []; for (let k = 0; k < 24; k++) { const a = k * Math.PI / 12, r = k % 2 ? 0.78 : 1; pts.push(`${f1(w / 2 + Math.cos(a) * (w / 2 - 2) * r)},${f1(h / 2 + Math.sin(a) * (h / 2 - 2) * r)}`); } shape = `<polygon points="${pts.join(' ')}" fill="${C.codeYellow}" stroke="${T.ink}" stroke-width="2.4" stroke-linejoin="round"/>`; }
  else shape = `<rect x="2" y="2" width="${f1(w - 4)}" height="${f1(h * 0.8 - 2)}" rx="${f1(h * 0.3)}" fill="#FFFFFF" stroke="${T.ink}" stroke-width="${kind === 'shout' ? 4 : 2.4}"${kind === 'whisper' ? ' stroke-dasharray="7 5"' : ''}/><path d="M ${f1(w * 0.2)} ${f1(h * 0.8 - 2)} L ${f1(w * 0.14)} ${f1(h - 1)} L ${f1(w * 0.34)} ${f1(h * 0.8 - 2)}" fill="#FFFFFF" stroke="${T.ink}" stroke-width="${kind === 'shout' ? 4 : 2.4}" stroke-linejoin="round"${kind === 'whisper' ? ' stroke-dasharray="7 5"' : ''}/><path d="M ${f1(w * 0.2 + 2)} ${f1(h * 0.8 - 2)} L ${f1(w * 0.34 - 2)} ${f1(h * 0.8 - 2)}" stroke="#FFFFFF" stroke-width="5"/>`;
  const shout = kind === 'shout' ? `<path d="M ${f1(w - 2)} 6 L ${f1(w + 8)} -2 M ${f1(w + 2)} ${f1(h * 0.3)} L ${f1(w + 12)} ${f1(h * 0.3)} M ${f1(w - 2)} ${f1(h * 0.56)} L ${f1(w + 8)} ${f1(h * 0.64)}" stroke="${T.coral}" stroke-width="3" stroke-linecap="round"/>` : '';
  const pad = kind === 'thought' || kind === 'sound' ? `top:${f1(h * 0.1)}px;height:${f1(h * 0.64)}px` : `top:4px;height:${f1(h * 0.8 - 8)}px`;
  return `<div data-dk-box data-s3a-bubble="${kind}"${attrs ? ' ' + attrs : ''} style="position:relative;width:${w}px;height:${h}px;flex-shrink:0">${svg(w, h, shape + shout, 'style="position:absolute;left:0;top:0;display:block;overflow:visible"')}<div style="position:absolute;left:${f1(w * 0.12)}px;width:${f1(w * 0.76)}px;${pad};display:flex;align-items:center;justify-content:center">${inner}</div></div>`;
}

/* ================================================================ the page check (run in the rendered page) */
function s3aVerifyInPage() {
  const f = [];
  const R = document.querySelector('[data-dk="sv-3a"]');
  if (!R) return ['no sv-3a root'];
  // gap boxes: big enough for a hand, one size on the page (the size never tells the answer)
  const gaps = [...R.querySelectorAll('[data-s3a-gap]')];
  const sizes = new Set(gaps.map((g) => { const r = g.getBoundingClientRect(); return Math.round(r.width) + 'x' + Math.round(r.height); }));
  gaps.forEach((g) => { const r = g.getBoundingClientRect(); if (r.width < 39.5 || r.height < 39.5) f.push(`a gap box ${Math.round(r.width)}x${Math.round(r.height)} px (at least 40 x 40)`); });
  if (sizes.size > 1) f.push(`gap boxes of ${sizes.size} sizes (${[...sizes].join(', ')})`);
  // a replik starts with its dash, on the first line of the replik
  document.querySelectorAll('[data-s3a-replik]').forEach((r) => { const d = r.querySelector('[data-s3a-dash]'); const w = r.querySelector('[data-sv-read], [data-sv-sentence]:not([style*="contents"])'); if (!d || !w) { f.push('a replik without its dash'); return; } const a = d.getBoundingClientRect(), b = w.getBoundingClientRect(); if (a.right > b.left + 0.5 || Math.abs(a.top - b.top) > 3) f.push('a replik dash is not before the first word'); });
  // text inside a bubble stays inside the bubble
  document.querySelectorAll('[data-s3a-bubble]').forEach((bb) => { const r = bb.getBoundingClientRect(); bb.querySelectorAll('[data-sv-read], [data-svb-write]').forEach((e) => { const q = e.getBoundingClientRect(); if (q.left < r.left - 0.5 || q.right > r.right + 0.5 || q.top < r.top - 0.5 || q.bottom > r.bottom + 0.5) f.push('a word runs out of its bubble'); }); });
  // a glue box takes every piece cut for it
  const pieces = [...document.querySelectorAll('[data-s3a-piece]')].map((p) => p.getBoundingClientRect());
  if (pieces.length) R.querySelectorAll('[data-s3a-glue]').forEach((g) => { const r = g.getBoundingClientRect(); const need = Number(g.dataset.s3aGlue) || 1; const ph = Math.max(...pieces.map((p) => p.height)), pw = Math.max(...pieces.map((p) => p.width)); if (pw > r.width + 0.5 || ph * need > r.height + 0.5) f.push(`a glue box ${Math.round(r.width)}x${Math.round(r.height)} px is too small for ${need} piece(s) ${Math.round(pw)}x${Math.round(ph)} px`); });
  // a strip to cut out keeps its text 3 px inside its cut line
  document.querySelectorAll('[data-s3a-piece]').forEach((p) => { const r = p.getBoundingClientRect(); p.querySelectorAll('[data-sv-read]').forEach((e) => { const q = e.getBoundingClientRect(); if (q.left < r.left + 3 || q.right > r.right - 3 || q.top < r.top + 3 || q.bottom > r.bottom - 3) f.push('a strip to cut out: its text runs onto the cut line'); }); });
  // the extra pages: everything inside its page body, printed words big enough, nothing off the page
  document.querySelectorAll('[data-lcs-extra-page]').forEach((pg, i) => {
    const body = pg.querySelector('.ws-body').getBoundingClientRect(), foot = pg.querySelector('.ws-foot').getBoundingClientRect();
    let low = 0; pg.querySelectorAll('.ws-body *').forEach((e) => { const r = e.getBoundingClientRect(); if (r.width > 0 && r.height > 0) low = Math.max(low, r.bottom); });
    if (low > foot.top + 0.5 || low > body.bottom + 0.5) f.push(`extra page ${i + 1}: the content runs ${Math.round(low - Math.min(foot.top, body.bottom))} px past its body`);
    pg.querySelectorAll('[data-sv-read]').forEach((e) => { const r = e.getBoundingClientRect(); if (r.height < 19.5) f.push(`extra page ${i + 1}: a printed word only ${Math.round(r.height)} px high`); });
    const pr = pg.getBoundingClientRect();
    pg.querySelectorAll('[data-sv-read], [data-sv-sentence], img').forEach((e) => { const r = e.getBoundingClientRect(); if (r.width && (r.right > pr.right + 0.5 || r.left < pr.left - 0.5)) f.push(`extra page ${i + 1}: a word or picture runs off the page`); });
    pg.querySelectorAll('[data-svb-write]').forEach((e) => { const r = e.getBoundingClientRect(); if (r.height < 45.5) f.push(`extra page ${i + 1}: a writing row ${Math.round(r.height)} px high`); });
  });
  // every printed word of the child's part fits the page width
  const pg = document.querySelector('.ws-page').getBoundingClientRect();
  R.querySelectorAll('[data-sv-read]').forEach((e) => { const r = e.getBoundingClientRect(); if (r.right > pg.right + 0.5 || r.left < pg.left - 0.5) f.push('a printed word runs off the page'); });
  return f;
}

/* ================================================================ the type */
/**
 * The type of a page family: PAGES[mode](level, rng, ctx) returns { html, teach, meta, pages? } (pages: extra child pages
 * — a story, cards to cut out, a writing page — printed after the child's page, each { title, bodyHtml }). The root is a
 * dk-root (dk-kinder.js: the stack, the empty bands, every collision); the SV-B check and this batch's own check run on it.
 */
function makeType(PAGES, { id, slug, mode, i18n, exerciseType, printTitle }) {
  const stage = B.STAGE[id];
  if (stage === undefined) throw new Error('sv-3a: no stage for ' + id);
  if (!PAGES[mode]) throw new Error('sv-3a: no page mode ' + mode);
  return {
    id, slug, gradeBand: 'G3', assetClass: 'icon-placement', exerciseType,
    themeAxis: { applicable: false },
    onlyLocales: ['sv'],
    difficulty: { 1: {}, 2: {}, 3: {} },
    i18n,
    ...(printTitle ? { printTitle } : {}),
    s3aStage: stage, s3aMode: mode,
    build({ difficulty: lv, locale }, ctx) {
      const L = String(locale || 'en').slice(0, 2);
      if (L !== 'sv') throw new Error(`${id}: printed in Swedish only (no ${locale} page; the type teaches a Swedish lesson)`);
      const level = Number(lv) || 2;
      const DK = require('./dk-kinder.js');
      const r = PAGES[mode](level, ctx.rng, { id, variant: ctx.variant, stage });
      const sp = SVA.splitTeach(r.teach || []);
      const tasks = [...r.html.matchAll(/data-s3a-item="([^"]*)"/g)].map((m) => m[1]);
      const extra = [...(r.pages || []), ...(sp.off.length ? [SVA.teacherPage(sp.off)] : [])];
      const strip = r.pages && r.pages.length && sp.off.length
        ? sp.strip.map((l) => (l && l.b === 'Nästa sida, Till läraren,' ? { b: 'Sista sidan, Till läraren,', t: l.t } : l)) : sp.strip;
      return {
        bodyHtml: `<style>${DK.CSS}${SVA.CSS}${SVB.CSS}${CSS}</style><div class="dk-root" data-ws-content data-dk="sv-3a" data-s3a-type="${id}" data-s3a-mode="${mode}" data-svb-grade="3" data-s3a-stage="${stage}" data-s3a-level="${level}"${r.rootAttrs ? ' ' + r.rootAttrs : ''} style="justify-content:space-between;gap:8px"><div data-s3a-child="1" style="flex:1 1 auto;min-height:0;display:flex;flex-direction:column;justify-content:space-between;align-items:center;gap:8px">${r.html}</div>${strip.length ? teacher(strip) : ''}</div>`,
        ...(extra.length ? { extraPages: extra } : {}),
        meta: { mode, ...r.meta, tasks },
      };
    },
    levelSetWords(meta) { return [].concat(meta.words || [], meta.tasks || []).map(String); },
    async verify(page) { const DK = require('./dk-kinder.js'); return [].concat(await page.evaluate(DK.dkVerifyInPage), await page.evaluate(SVB.svbVerifyInPage), await page.evaluate(s3aVerifyInPage)); },
  };
}

module.exports = {
  CSS, KEY, W, T, C, esc, f1, B, SVA, SVB, src, picPath, pic, picBox, svg, gapBox, pill, option, labelRow, dashRow, head, soft, facit, vpick, tickLabel, lineW, linesOf, lineH,
  dash, para, paraH, isReplik, replikText, storyPages, PAGE_ROOM,
  magnifier, thought, partSign, mapSign, starSign, wandSign, toolSign, senseSign, openSign, traitSign, voiceSign, bubble,
  label, read, readLine, row, col, card, tickBox, colorBox, drawBox, glueBox, cutPiece, writeRows, starterRow, art, teacher, fitCap, s3aVerifyInPage, makeType,
};
