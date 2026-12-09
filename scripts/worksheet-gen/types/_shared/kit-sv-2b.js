/**
 * kit-sv-2b.js — the layout kit of Batch SV-2b (Daily Teaching System Stage F-3, 2026-12-09), Swedish årskurs 2: end
 * marks and capitals in names, talking and listening, the parts of a story, describing a person, planning, writing and
 * improving a story, fact books, fact texts in paragraphs, reading and writing an instruction. Shared by the four
 * factories sprak-sv-2b.js (end marks, names, spoken and written), tala-sv-2b.js (talking and listening), berattelse-sv-2b.js
 * (stories) and fakta-sv-2b.js (fact texts and instructions). Built on the SV-A / SV-B kits (sv-a-kit.js school print,
 * sv-b-kit.js labels, rows, cards and page check) and the Batch K page frame (dk-kinder.js); none of them is edited, and
 * nothing of Batch SV-2a is used (its files change in parallel).
 *
 *   pic              a library colour picture of a bank word (data/literacy/sv-2b.js PICS), stamped data-svb-pic (the
 *                    SV-B page check: loaded, at least 44 px) and data-s2b-src (the gate reads the picture's path)
 *   gapBox           a box for ONE thing the child writes (an end mark, a page number, a step number): stamped
 *                    data-s2b-gap with the answer (a key, never printed); every gap box of a page has one size
 *   signs            the house-colour signs of the batch: the three parts of a story (a rising sun, a lightning bolt, the
 *                    moon), the star and the question mark of a comment, the bulb of what I learned, the eye, the mouth
 *                    and the picture of a presentation, the speech bubble of a talk mat, the wand of a wish
 *   makeType         the type of a page family; s2bVerifyInPage the batch's own page check (gap boxes, glue boxes that
 *                    hold their pieces, the extra pages fit their body, every printed word inside the page), run with
 *                    the Batch K and SV-B checks
 * Nothing here reads a picture or the cache while the module loads (pictures resolve at build time).
 */
'use strict';
const TOK = require('../../primitives/_tokens.js');
const SVB = require('./sv-b-kit.js');
const SVA = SVB.SVA;
const B = require('../../data/literacy/sv-2b.js');

const T = TOK.color, C = TOK.codeColors;
const W = 675;
const { esc, f1, label, read, readLine: svbReadLine, row, col, card, tickBox, drawBox, glueBox, cutPiece, writeRows, starterRow, art, teacher, fitCap } = SVB;
const src = (p) => { const i = p.indexOf('/'); return require('../../image-cache/resolve.js').fileUri(p.slice(0, i), p.slice(i + 1)); };

const CSS = `
.s2b-gap{box-sizing:border-box;display:inline-block;border:2.5px dashed ${T.coral};border-radius:7px;background:#FFFFFF;flex-shrink:0}
.s2b-soft{box-sizing:border-box;background:${T.cream};border:2px solid #F0E4CB;border-radius:14px}
.s2b-pill{box-sizing:border-box;display:inline-flex;align-items:center;justify-content:center;border:2px solid ${T.grid};border-radius:999px;background:#FFFFFF;padding:3px 12px;flex-shrink:0}
.s2b-num{display:block;font-family:'Baloo 2',cursive;font-weight:700;color:${T.teal};line-height:1;flex-shrink:0}
.s2b-bubble{box-sizing:border-box;display:flex;align-items:center;justify-content:center;background:#FFFFFF;border:2.5px solid ${T.teal};border-radius:22px;padding:6px 12px;flex-shrink:0;position:relative}
`;

/* ================================================================ small layout helpers */
const head = (t, size = 17) => label(t, size, { head: true });
const soft = (inner, extra = '', attrs = '') => `<div class="s2b-soft" data-dk-box${attrs ? ' ' + attrs : ''} style="width:${W}px;padding:8px 12px;display:flex;flex-direction:column;align-items:center;gap:6px;${extra}">${inner}</div>`;
const facit = (t) => ({ b: 'Facit:', t, off: true });
/** the text of a copy follows the copy's number (copy 1 and copy 2 never print the same text) */
const vpick = (arr, c) => arr[(Math.max(1, Number(c && c.variant) || 1) - 1) % arr.length];
const tickLabel = (t, attrs = '', size = 15) => `<div${attrs ? ' ' + attrs : ''} style="display:flex;align-items:center;gap:6px;flex-shrink:0">${tickBox(28)}${label(t, size)}</div>`;
/** the width a text takes when its words are drawn one by one with a gap (as readLine draws them) */
const lineW = (text, capH, space) => { const ws = String(text).split(/\s+/).filter(Boolean); const sp = space == null ? Math.round(capH * 0.75) : space; return ws.reduce((a, x) => a + SVA.textSvg(x, { capH }).w, 0) + sp * (ws.length - 1); };

/* ================================================================ the batch's own line of school print */
/**
 * readLine as the SV-B kit draws it, with three things the school print has no strokes for and that this batch prints:
 *   «–»  the dash that opens a line of speech (a dialogue dash, drawn as a mark: a long line at the middle of the x-height)
 *   «…»  the dots after a sentence frame that the child finishes (three dots on the baseline)
 *   «Oj» the j of the school print tucks its hook under a capital O, so «Oj» reads as «Qj» on paper: the letters after
 *        the O stand OJ_GAP units further right (the strokes themselves are the same, only their place moves)
 * The line is stamped data-sv-sentence with the whole text; every word is still a data-sv-read box of its own strokes.
 */
const OJ_GAP = 18;
function kernOj(html) {
  return html.replace(/(<div data-dk-box data-sv-read="Oj"[^>]*>)<svg([^>]*?)width="([\d.]+)"([^>]*?)viewBox="0 ([\d.-]+) ([\d.]+) ([\d.]+)"([^>]*)>([\s\S]*?)<\/svg>/g,
    (m, open, a1, w, a2, top, vw, vh, a3, body) => {
      const s = Number(w) / Number(vw);
      let k = 0;
      const nb = body.replace(/<g transform="translate\(([\d.-]+) 0\)">/g, (g, x) => (k++ ? `<g transform="translate(${f1(Number(x) + OJ_GAP)} 0)">` : g));
      return `${open}<svg${a1}width="${f1(Number(w) + OJ_GAP * s)}"${a2}viewBox="0 ${top} ${f1(Number(vw) + OJ_GAP)} ${vh}"${a3}>${nb}</svg>`;
    });
}
/** a mark drawn at the size of the school print: 'dash' (–) or 'dots' (…) */
function printMark(kind, capH) {
  const sc = capH / 68, H = 90 * sc;
  const w = kind === 'dash' ? 46 : 52;
  const body = kind === 'dash'
    ? `<path d="M 6 64 L 40 64" fill="none" stroke="${T.ink}" stroke-width="${f1(3.2 / sc)}" stroke-linecap="round"/>`
    : [8, 26, 44].map((x) => `<circle cx="${x}" cy="82" r="${f1(2.6 / sc)}" fill="${T.ink}"/>`).join('');
  return `<div data-dk-box data-s2b-mark="${kind}" style="line-height:0;flex-shrink:0"><svg xmlns="http://www.w3.org/2000/svg" width="${f1(w * sc)}" height="${f1(H)}" viewBox="0 10 ${w} 90" style="display:block;overflow:visible">${body}</svg></div>`;
}
const MARKS_RE = /^(–|…)$/;
function readLine(text, capH, o = {}) {
  const words = String(text).split(/\s+/).filter(Boolean);
  if (!words.some((w) => MARKS_RE.test(w))) return kernOj(svbReadLine(text, capH, o));
  // runs of words between the marks: each run drawn by the SV-B kit into the flow of one line (o.contents), unstamped
  const parts = []; let run = [];
  const flush = () => { if (run.length) parts.push(kernOj(svbReadLine(run.join(' '), capH, { ...o, attrs: undefined, contents: true })).replace(/^<div data-sv-sentence="[^"]*"/, '<div')); run = []; };
  for (const w of words) { if (MARKS_RE.test(w)) { flush(); parts.push(printMark(w === '–' ? 'dash' : 'dots', capH)); } else run.push(w); }
  flush();
  const space = o.space || Math.round(capH * 0.75);
  return `<div data-sv-sentence="${esc(words.join(' '))}"${o.attrs ? ' ' + o.attrs : ''} style="display:flex;flex-wrap:wrap;align-items:flex-end;column-gap:${space}px;row-gap:${o.rowGap || 6}px;${o.maxW ? 'max-width:' + o.maxW + 'px;' : ''}${o.justify ? 'justify-content:' + o.justify + ';' : ''}">${parts.join('')}</div>`;
}

/* ================================================================ pictures */
function picPath(word) {
  const p = B.PICS[word];
  if (!p) throw new Error(`sv-2b: no picture for "${word}"`);
  return p;
}
const pic = (word, px, attrs = '', style = '') => `<img class="ws-icon" data-svb-pic="${esc(word)}" data-s2b-src="${esc(picPath(word))}"${attrs ? ' ' + attrs : ''} src="${src(picPath(word))}" alt="" style="width:${px}px;height:${px}px;display:block;object-fit:contain;flex-shrink:0;${style}">`;
const picBox = (word, px, attrs = '') => `<div data-dk-box style="line-height:0;flex-shrink:0">${pic(word, px, attrs)}</div>`;

/* ================================================================ boxes and pills */
const gapBox = (w, h, answer, attrs = '') => `<span class="s2b-gap" data-dk-box data-s2b-gap="${esc(answer)}"${attrs ? ' ' + attrs : ''} style="width:${w}px;height:${h}px"></span>`;
const num = (n, size = 18) => `<span class="s2b-num" data-dk-box data-svb-label="${n}" style="font-size:${size}px">${n}</span>`;
/** a word in school print in a pill (a word of a bank: the child copies or rings it) */
const pill = (text, capH, attrs = '') => `<div class="s2b-pill" data-dk-box data-s2b-pill="${esc(text)}"${attrs ? ' ' + attrs : ''}>${SVA.readWord(text, { capH, kind: 'read' }).html}</div>`;
/** an option to ring (one of a closed group), stamped data-svb-answer */
const option = (text, capH, right, attrs = '') => `<div class="s2b-pill" data-dk-box data-svb-answer="${right ? 'right' : 'wrong'}" data-s2b-opt="${esc(text)}"${attrs ? ' ' + attrs : ''}>${SVA.readWord(text, { capH, kind: 'read' }).html}</div>`;
/** a label and a writing line beside it */
const labelRow = (t, w, size = 15, rowH = 48, attrs = '') => `<div${attrs ? ' ' + attrs : ''} style="display:flex;align-items:flex-end;gap:8px;flex-shrink:0">${label(t, size, { color: T.teal })}${writeRows(1, w, rowH)}</div>`;

/* ================================================================ signs (house colours only) */
const svg = (w, h, body, attrs = '') => `<svg xmlns="http://www.w3.org/2000/svg" width="${f1(w)}" height="${f1(h)}" viewBox="0 0 ${f1(w)} ${f1(h)}" style="display:block;overflow:visible"${attrs ? ' ' + attrs : ''}>${body}</svg>`;
/** the three parts of a story: a sun rising over the line (inledning: the day begins), a lightning bolt (händelse:
 * something happens), the moon and a star (avslutning: the day is over) */
function partSign(kind, px = 34) {
  const s = px;
  if (kind === 'inledning') {
    let rays = ''; for (let k = 0; k < 5; k++) { const a = Math.PI * (0.1 + 0.2 * k); rays += `<path d="M ${f1(s / 2 + Math.cos(a) * s * 0.3)} ${f1(s * 0.66 - Math.sin(a) * s * 0.3)} L ${f1(s / 2 + Math.cos(a) * s * 0.44)} ${f1(s * 0.66 - Math.sin(a) * s * 0.44)}" stroke="${C.codeYellow}" stroke-width="${f1(s * 0.07)}" stroke-linecap="round"/>`; }
    return svg(s, s, `${rays}<path d="M ${f1(s * 0.28)} ${f1(s * 0.66)} A ${f1(s * 0.22)} ${f1(s * 0.22)} 0 0 1 ${f1(s * 0.72)} ${f1(s * 0.66)} Z" fill="${C.codeYellow}" stroke="${T.ink}" stroke-width="1.6"/><path d="M ${f1(s * 0.06)} ${f1(s * 0.68)} L ${f1(s * 0.94)} ${f1(s * 0.68)}" stroke="${T.teal}" stroke-width="${f1(s * 0.07)}" stroke-linecap="round"/>`, 'data-s2b-sign="inledning"');
  }
  if (kind === 'handelse' || kind === 'problem' || kind === 'losning') {
    return svg(s, s, `<path d="M ${f1(s * 0.58)} ${f1(s * 0.06)} L ${f1(s * 0.26)} ${f1(s * 0.54)} L ${f1(s * 0.48)} ${f1(s * 0.54)} L ${f1(s * 0.38)} ${f1(s * 0.94)} L ${f1(s * 0.76)} ${f1(s * 0.4)} L ${f1(s * 0.53)} ${f1(s * 0.4)} Z" fill="${T.coral}" stroke="${T.ink}" stroke-width="1.6" stroke-linejoin="round"/>`, `data-s2b-sign="${kind}"`);
  }
  // avslutning: a crescent moon and a small star
  return svg(s, s, `<path d="M ${f1(s * 0.56)} ${f1(s * 0.12)} A ${f1(s * 0.36)} ${f1(s * 0.36)} 0 1 0 ${f1(s * 0.88)} ${f1(s * 0.66)} A ${f1(s * 0.3)} ${f1(s * 0.3)} 0 1 1 ${f1(s * 0.56)} ${f1(s * 0.12)} Z" fill="${C.codePurple}" stroke="${T.ink}" stroke-width="1.6"/><circle cx="${f1(s * 0.8)}" cy="${f1(s * 0.2)}" r="${f1(s * 0.06)}" fill="${C.codeYellow}"/>`, 'data-s2b-sign="avslutning"');
}
/** a five-point star (something good) */
function starSign(px = 34, fill = C.codeYellow) {
  const pts = []; for (let k = 0; k < 10; k++) { const r = k % 2 ? px * 0.2 : px * 0.46, a = -Math.PI / 2 + k * Math.PI / 5; pts.push(`${f1(px / 2 + Math.cos(a) * r)},${f1(px * 0.53 + Math.sin(a) * r)}`); }
  return svg(px, px, `<polygon points="${pts.join(' ')}" fill="${fill}" stroke="${T.ink}" stroke-width="1.6" stroke-linejoin="round"/>`, 'data-s2b-sign="stjarna"');
}
/** a question mark in a round sign (a question) */
function askSign(px = 34) {
  return svg(px, px, `<circle cx="${f1(px / 2)}" cy="${f1(px / 2)}" r="${f1(px * 0.45)}" fill="${T.tealSoft}" stroke="${T.teal}" stroke-width="2"/><path d="M ${f1(px * 0.36)} ${f1(px * 0.38)} Q ${f1(px * 0.36)} ${f1(px * 0.2)} ${f1(px * 0.52)} ${f1(px * 0.2)} Q ${f1(px * 0.68)} ${f1(px * 0.2)} ${f1(px * 0.66)} ${f1(px * 0.38)} Q ${f1(px * 0.64)} ${f1(px * 0.48)} ${f1(px * 0.52)} ${f1(px * 0.54)} L ${f1(px * 0.52)} ${f1(px * 0.64)}" fill="none" stroke="${T.teal}" stroke-width="${f1(px * 0.09)}" stroke-linecap="round"/><circle cx="${f1(px * 0.52)}" cy="${f1(px * 0.78)}" r="${f1(px * 0.055)}" fill="${T.teal}"/>`, 'data-s2b-sign="fraga"');
}
/** a light bulb (what I learned) */
function bulbSign(px = 34) {
  return svg(px, px, `<path d="M ${f1(px * 0.5)} ${f1(px * 0.08)} A ${f1(px * 0.27)} ${f1(px * 0.27)} 0 0 1 ${f1(px * 0.66)} ${f1(px * 0.58)} L ${f1(px * 0.64)} ${f1(px * 0.7)} L ${f1(px * 0.36)} ${f1(px * 0.7)} L ${f1(px * 0.34)} ${f1(px * 0.58)} A ${f1(px * 0.27)} ${f1(px * 0.27)} 0 0 1 ${f1(px * 0.5)} ${f1(px * 0.08)} Z" fill="${C.codeYellow}" stroke="${T.ink}" stroke-width="1.6"/><rect x="${f1(px * 0.37)}" y="${f1(px * 0.72)}" width="${f1(px * 0.26)}" height="${f1(px * 0.16)}" rx="2" fill="${T.grid}" stroke="${T.ink}" stroke-width="1.4"/>`, 'data-s2b-sign="lardom"');
}
/** an eye (look at the class) */
function eyeSign(px = 34) {
  return svg(px, px, `<path d="M ${f1(px * 0.06)} ${f1(px * 0.5)} Q ${f1(px * 0.5)} ${f1(px * 0.1)} ${f1(px * 0.94)} ${f1(px * 0.5)} Q ${f1(px * 0.5)} ${f1(px * 0.9)} ${f1(px * 0.06)} ${f1(px * 0.5)} Z" fill="#FFFFFF" stroke="${T.ink}" stroke-width="1.8"/><circle cx="${f1(px / 2)}" cy="${f1(px / 2)}" r="${f1(px * 0.17)}" fill="${C.codeBlue}"/><circle cx="${f1(px / 2)}" cy="${f1(px / 2)}" r="${f1(px * 0.07)}" fill="${T.ink}"/>`, 'data-s2b-sign="oga"');
}
/** a mouth with sound arcs (speak clearly) */
function speakSign(px = 34) {
  return svg(px, px, `<path d="M ${f1(px * 0.08)} ${f1(px * 0.5)} Q ${f1(px * 0.32)} ${f1(px * 0.22)} ${f1(px * 0.56)} ${f1(px * 0.5)} Q ${f1(px * 0.32)} ${f1(px * 0.8)} ${f1(px * 0.08)} ${f1(px * 0.5)} Z" fill="${C.codePink}" stroke="${T.ink}" stroke-width="1.6"/><path d="M ${f1(px * 0.66)} ${f1(px * 0.36)} Q ${f1(px * 0.74)} ${f1(px * 0.5)} ${f1(px * 0.66)} ${f1(px * 0.64)} M ${f1(px * 0.78)} ${f1(px * 0.26)} Q ${f1(px * 0.92)} ${f1(px * 0.5)} ${f1(px * 0.78)} ${f1(px * 0.74)}" fill="none" stroke="${T.teal}" stroke-width="${f1(px * 0.07)}" stroke-linecap="round"/>`, 'data-s2b-sign="tala"');
}
/** a picture held up (show the picture) */
function showSign(px = 34) {
  return svg(px, px, `<rect x="${f1(px * 0.12)}" y="${f1(px * 0.1)}" width="${f1(px * 0.76)}" height="${f1(px * 0.58)}" rx="3" fill="#FFFFFF" stroke="${T.ink}" stroke-width="1.8"/><path d="M ${f1(px * 0.18)} ${f1(px * 0.6)} L ${f1(px * 0.4)} ${f1(px * 0.34)} L ${f1(px * 0.54)} ${f1(px * 0.5)} L ${f1(px * 0.64)} ${f1(px * 0.42)} L ${f1(px * 0.82)} ${f1(px * 0.6)} Z" fill="${C.codeGreen}"/><circle cx="${f1(px * 0.7)}" cy="${f1(px * 0.24)}" r="${f1(px * 0.06)}" fill="${C.codeYellow}"/><path d="M ${f1(px * 0.5)} ${f1(px * 0.68)} L ${f1(px * 0.5)} ${f1(px * 0.94)}" stroke="${T.ink}" stroke-width="${f1(px * 0.08)}" stroke-linecap="round"/>`, 'data-s2b-sign="bild"');
}
/** a magic wand (a wish) */
function wandSign(px = 34) {
  return svg(px, px, `<path d="M ${f1(px * 0.12)} ${f1(px * 0.88)} L ${f1(px * 0.62)} ${f1(px * 0.38)}" stroke="${T.ink}" stroke-width="${f1(px * 0.09)}" stroke-linecap="round"/>` + starSign(px * 0.52).replace('<svg', `<svg x="${f1(px * 0.46)}" y="${f1(px * 0.02)}"`), 'data-s2b-sign="onskan"');
}
/** a person (who), a pin (where), a warning triangle (the problem), a key (the solution), a flag (the end) — the story map */
function mapSign(kind, px = 34) {
  if (kind === 'vem') return svg(px, px, `<circle cx="${f1(px / 2)}" cy="${f1(px * 0.3)}" r="${f1(px * 0.18)}" fill="${T.coralSoft}" stroke="${T.ink}" stroke-width="1.6"/><path d="M ${f1(px * 0.16)} ${f1(px * 0.94)} Q ${f1(px * 0.16)} ${f1(px * 0.52)} ${f1(px / 2)} ${f1(px * 0.52)} Q ${f1(px * 0.84)} ${f1(px * 0.52)} ${f1(px * 0.84)} ${f1(px * 0.94)} Z" fill="${T.teal}" stroke="${T.ink}" stroke-width="1.6"/>`, 'data-s2b-sign="vem"');
  if (kind === 'var') return svg(px, px, `<path d="M ${f1(px / 2)} ${f1(px * 0.94)} C ${f1(px * 0.2)} ${f1(px * 0.6)} ${f1(px * 0.16)} ${f1(px * 0.46)} ${f1(px * 0.16)} ${f1(px * 0.38)} A ${f1(px * 0.34)} ${f1(px * 0.34)} 0 0 1 ${f1(px * 0.84)} ${f1(px * 0.38)} C ${f1(px * 0.84)} ${f1(px * 0.46)} ${f1(px * 0.8)} ${f1(px * 0.6)} ${f1(px / 2)} ${f1(px * 0.94)} Z" fill="${T.coral}" stroke="${T.ink}" stroke-width="1.6"/><circle cx="${f1(px / 2)}" cy="${f1(px * 0.38)}" r="${f1(px * 0.13)}" fill="#FFFFFF" stroke="${T.ink}" stroke-width="1.4"/>`, 'data-s2b-sign="var"');
  if (kind === 'problem') return svg(px, px, `<path d="M ${f1(px / 2)} ${f1(px * 0.08)} L ${f1(px * 0.94)} ${f1(px * 0.88)} L ${f1(px * 0.06)} ${f1(px * 0.88)} Z" fill="${C.codeYellow}" stroke="${T.ink}" stroke-width="1.8" stroke-linejoin="round"/><path d="M ${f1(px / 2)} ${f1(px * 0.36)} L ${f1(px / 2)} ${f1(px * 0.6)}" stroke="${T.ink}" stroke-width="${f1(px * 0.09)}" stroke-linecap="round"/><circle cx="${f1(px / 2)}" cy="${f1(px * 0.74)}" r="${f1(px * 0.05)}" fill="${T.ink}"/>`, 'data-s2b-sign="problem"');
  if (kind === 'losning') return svg(px, px, `<circle cx="${f1(px * 0.3)}" cy="${f1(px * 0.36)}" r="${f1(px * 0.2)}" fill="${C.codeYellow}" stroke="${T.ink}" stroke-width="1.6"/><circle cx="${f1(px * 0.3)}" cy="${f1(px * 0.36)}" r="${f1(px * 0.07)}" fill="#FFFFFF" stroke="${T.ink}" stroke-width="1.2"/><path d="M ${f1(px * 0.44)} ${f1(px * 0.5)} L ${f1(px * 0.88)} ${f1(px * 0.88)} M ${f1(px * 0.7)} ${f1(px * 0.72)} L ${f1(px * 0.6)} ${f1(px * 0.82)} M ${f1(px * 0.8)} ${f1(px * 0.8)} L ${f1(px * 0.72)} ${f1(px * 0.9)}" stroke="${T.ink}" stroke-width="${f1(px * 0.08)}" stroke-linecap="round"/>`, 'data-s2b-sign="losning"');
  // slut: a finish flag
  let sq = ''; for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) if ((r + c) % 2 === 0) sq += `<rect x="${f1(px * (0.3 + c * 0.14))}" y="${f1(px * (0.1 + r * 0.12))}" width="${f1(px * 0.14)}" height="${f1(px * 0.12)}" fill="${T.ink}"/>`;
  return svg(px, px, `<path d="M ${f1(px * 0.24)} ${f1(px * 0.06)} L ${f1(px * 0.24)} ${f1(px * 0.94)}" stroke="${T.ink}" stroke-width="${f1(px * 0.07)}" stroke-linecap="round"/><rect x="${f1(px * 0.3)}" y="${f1(px * 0.1)}" width="${f1(px * 0.56)}" height="${f1(px * 0.36)}" fill="#FFFFFF" stroke="${T.ink}" stroke-width="1.4"/>${sq}`, 'data-s2b-sign="slut"');
}
/** a clock face (när) */
function clockSign(px = 34) {
  return svg(px, px, `<circle cx="${f1(px / 2)}" cy="${f1(px / 2)}" r="${f1(px * 0.43)}" fill="#FFFFFF" stroke="${T.ink}" stroke-width="2"/><path d="M ${f1(px / 2)} ${f1(px / 2)} L ${f1(px / 2)} ${f1(px * 0.24)} M ${f1(px / 2)} ${f1(px / 2)} L ${f1(px * 0.7)} ${f1(px * 0.58)}" stroke="${T.teal}" stroke-width="${f1(px * 0.08)}" stroke-linecap="round"/>`, 'data-s2b-sign="nar"');
}
/** a speech bubble shape around school-print text (the tail points down-left) */
function bubble(innerHtml, attrs = '', style = '') {
  return `<div class="s2b-bubble" data-dk-box${attrs ? ' ' + attrs : ''} style="${style}">${innerHtml}${art(svg(22, 16, `<path d="M 2 0 L 20 0 L 4 15 Z" fill="#FFFFFF" stroke="${T.teal}" stroke-width="2.5" stroke-linejoin="round"/><path d="M 0 0 L 22 0" stroke="#FFFFFF" stroke-width="4"/>`), 'data-dk-overhang style="position:absolute;left:22px;bottom:-14px;line-height:0"')}</div>`;
}

/* ================================================================ the page check (run in the rendered page) */
function s2bVerifyInPage() {
  const f = [];
  const R = document.querySelector('[data-dk="sv-2b"]');
  if (!R) return ['no sv-2b root'];
  // gap boxes: big enough for a hand, one size on the page (the size never tells the answer)
  const gaps = [...R.querySelectorAll('[data-s2b-gap]')];
  const sizes = new Set(gaps.map((g) => { const r = g.getBoundingClientRect(); return Math.round(r.width) + 'x' + Math.round(r.height); }));
  gaps.forEach((g) => { const r = g.getBoundingClientRect(); if (r.width < 39.5 || r.height < 43.5) f.push(`a gap box ${Math.round(r.width)}x${Math.round(r.height)} px (at least 40 x 44)`); });
  if (sizes.size > 1) f.push(`gap boxes of ${sizes.size} sizes (${[...sizes].join(', ')})`);
  // a glue box takes every piece cut for it (the pieces are on the extra page; the boxes on the child's page)
  const pieces = [...document.querySelectorAll('[data-s2b-piece]')].map((p) => p.getBoundingClientRect());
  if (pieces.length) R.querySelectorAll('[data-s2b-glue]').forEach((g) => { const r = g.getBoundingClientRect(); pieces.forEach((p) => { if (p.width > r.width + 0.5 || p.height > r.height + 0.5) f.push(`a glue box ${Math.round(r.width)}x${Math.round(r.height)} px is smaller than a piece ${Math.round(p.width)}x${Math.round(p.height)} px`); }); });
  // the story pages, the fact book and the teacher's page: everything inside its page body
  document.querySelectorAll('[data-lcs-extra-page]').forEach((pg, i) => {
    const body = pg.querySelector('.ws-body').getBoundingClientRect(), foot = pg.querySelector('.ws-foot').getBoundingClientRect();
    let low = 0; pg.querySelectorAll('.ws-body *').forEach((e) => { const r = e.getBoundingClientRect(); if (r.width > 0 && r.height > 0) low = Math.max(low, r.bottom); });
    if (low > foot.top + 0.5 || low > body.bottom + 0.5) f.push(`extra page ${i + 1}: the content runs ${Math.round(low - Math.min(foot.top, body.bottom))} px past its body`);
    pg.querySelectorAll('[data-sv-read]').forEach((e) => { const r = e.getBoundingClientRect(); if (r.height < 19.5) f.push(`extra page ${i + 1}: a printed word only ${Math.round(r.height)} px high`); });
    const pr = pg.querySelector('.ws-page') ? pg.querySelector('.ws-page').getBoundingClientRect() : pg.getBoundingClientRect();
    pg.querySelectorAll('[data-sv-read], [data-sv-sentence], img').forEach((e) => { const r = e.getBoundingClientRect(); if (r.width && (r.right > pr.right + 0.5 || r.left < pr.left - 0.5)) f.push(`extra page ${i + 1}: a word or picture runs off the page`); });
  });
  // every printed word of the child's part fits the page width
  const pg = document.querySelector('.ws-page').getBoundingClientRect();
  R.querySelectorAll('[data-sv-read]').forEach((e) => { const r = e.getBoundingClientRect(); if (r.right > pg.right + 0.5 || r.left < pg.left - 0.5) f.push('a printed word runs off the page'); });
  return f;
}

/* ================================================================ the type */
/**
 * The type of a page family: PAGES[mode](level, rng, ctx) returns { html, teach, meta, pages? } (pages: extra child pages
 * — a story to cut apart, a fact book — printed after the child's page, each { title, bodyHtml }). The root is a dk-root
 * (dk-kinder.js: the stack, the empty bands, every collision); the SV-B check and this batch's own check run on it.
 */
function makeType(PAGES, { id, slug, mode, i18n, exerciseType }) {
  const stage = B.STAGE[id];
  if (stage === undefined) throw new Error('sv-2b: no stage for ' + id);
  if (!PAGES[mode]) throw new Error('sv-2b: no page mode ' + mode);
  return {
    id, slug, gradeBand: 'G2', assetClass: 'icon-placement', exerciseType,
    themeAxis: { applicable: false },
    onlyLocales: ['sv'],
    difficulty: { 1: {}, 2: {}, 3: {} },
    i18n,
    s2bStage: stage, s2bMode: mode,
    build({ difficulty: lv, locale }, ctx) {
      const L = String(locale || 'en').slice(0, 2);
      if (L !== 'sv') throw new Error(`${id}: printed in Swedish only (no ${locale} page; the type teaches a Swedish lesson)`);
      const level = Number(lv) || 2;
      const DK = require('./dk-kinder.js');
      const r = PAGES[mode](level, ctx.rng, { id, variant: ctx.variant, stage });
      const sp = SVA.splitTeach(r.teach || []);
      const tasks = [...r.html.matchAll(/data-s2b-item="([^"]*)"/g)].map((m) => m[1]);
      const extra = [...(r.pages || []), ...(sp.off.length ? [SVA.teacherPage(sp.off)] : [])];
      const strip = r.pages && r.pages.length && sp.off.length
        ? sp.strip.map((l) => (l && l.b === 'Nästa sida, Till läraren,' ? { b: 'Sista sidan, Till läraren,', t: l.t } : l)) : sp.strip;
      return {
        bodyHtml: `<style>${DK.CSS}${SVA.CSS}${SVB.CSS}${CSS}</style><div class="dk-root" data-ws-content data-dk="sv-2b" data-s2b-type="${id}" data-s2b-mode="${mode}" data-svb-grade="2" data-s2b-stage="${stage}" data-s2b-level="${level}"${r.rootAttrs ? ' ' + r.rootAttrs : ''} style="justify-content:space-between;gap:8px"><div data-s2b-child="1" style="flex:1 1 auto;min-height:0;display:flex;flex-direction:column;justify-content:space-between;align-items:center;gap:8px">${r.html}</div>${strip.length ? teacher(strip) : ''}</div>`,
        ...(extra.length ? { extraPages: extra } : {}),
        meta: { mode, ...r.meta, tasks },
      };
    },
    levelSetWords(meta) { return [].concat(meta.words || [], meta.tasks || []).map(String); },
    async verify(page) { const DK = require('./dk-kinder.js'); return [].concat(await page.evaluate(DK.dkVerifyInPage), await page.evaluate(SVB.svbVerifyInPage), await page.evaluate(s2bVerifyInPage)); },
  };
}

module.exports = {
  CSS, W, T, C, esc, f1, B, SVA, SVB, src, picPath, pic, picBox, svg, gapBox, num, pill, option, labelRow, head, soft, facit, vpick, tickLabel, lineW,
  partSign, starSign, askSign, bulbSign, eyeSign, speakSign, showSign, wandSign, mapSign, clockSign, bubble,
  label, read, readLine, kernOj, printMark, OJ_GAP, row, col, card, tickBox, drawBox, glueBox, cutPiece, writeRows, starterRow, art, teacher, fitCap, s2bVerifyInPage, makeType,
};
