/**
 * lit-de-2a-art.js — the drawn symbols of Batch DE-2a (German Klasse-2 Deutsch, Stage F-3, 2026-11-30): the three
 * speaking mouths of the Satzarten (erzählen, fragen, rufen), the five Abschreib steps (Auge, Kopf, Hand, Stift, Lupe), the
 * four Rechtschreibstrategien (Mitsprechen, Verlängern, Ableiten, Merken), the Lesetandem rules (two children reading,
 * a pointing finger, a knock, one child alone), the three smileys, a heart, an arrow, a bridge, Silbenbögen, scissors.
 * Symbols are drawn in the page palette (primitives/_tokens.js color + codeColors), so the palette lint passes them; the
 * children of the Lesetandem cards are the people of dk-social-k-art.js inside an sk-art svg (its own gated palette).
 * Pictures of things are never drawn here: they are library pictures (the factory places them).
 */
'use strict';
const TOK = require('../../primitives/_tokens.js');
const K = require('./dk-social-k-art.js');
const T = TOK.color, C = TOK.codeColors;
const f1 = (n) => (Math.round(n * 10) / 10).toString();
const svg = (w, h, body, attrs = '') => `<svg xmlns="http://www.w3.org/2000/svg" width="${f1(w)}" height="${f1(h)}" viewBox="0 0 ${f1(w)} ${f1(h)}" style="display:block;overflow:visible"${attrs ? ' ' + attrs : ''}>${body}</svg>`;
const INK = T.ink;

/** a round face with a mouth: tell (a calm smile), ask (raised brows, a small round mouth), call (a wide open mouth) */
function face(cx, cy, r, kind) {
  const eyeY = cy - r * 0.18, ex = r * 0.34;
  const brows = kind === 'ask' ? `<path d="M${f1(cx - ex - r * 0.16)} ${f1(eyeY - r * 0.3)} q${f1(r * 0.16)} ${f1(-r * 0.14)} ${f1(r * 0.32)} 0 M${f1(cx + ex - r * 0.16)} ${f1(eyeY - r * 0.3)} q${f1(r * 0.16)} ${f1(-r * 0.14)} ${f1(r * 0.32)} 0" fill="none" stroke="${INK}" stroke-width="2" stroke-linecap="round"/>` : '';
  const eyes = `<circle cx="${f1(cx - ex)}" cy="${f1(eyeY)}" r="${f1(r * 0.08)}" fill="${INK}"/><circle cx="${f1(cx + ex)}" cy="${f1(eyeY)}" r="${f1(r * 0.08)}" fill="${INK}"/>`;
  const my = cy + r * 0.36;
  const mouth = kind === 'tell' ? `<path d="M${f1(cx - r * 0.34)} ${f1(my - r * 0.06)} q${f1(r * 0.34)} ${f1(r * 0.26)} ${f1(r * 0.68)} 0" fill="none" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/>`
    : kind === 'ask' ? `<ellipse cx="${f1(cx)}" cy="${f1(my)}" rx="${f1(r * 0.1)}" ry="${f1(r * 0.13)}" fill="${T.coral}" stroke="${INK}" stroke-width="2"/>`
      : `<ellipse cx="${f1(cx)}" cy="${f1(my)}" rx="${f1(r * 0.3)}" ry="${f1(r * 0.24)}" fill="${T.coral}" stroke="${INK}" stroke-width="2.2"/>`;
  return `<circle cx="${f1(cx)}" cy="${f1(cy)}" r="${f1(r)}" fill="${T.coralSoft}" stroke="${INK}" stroke-width="2.2"/>${brows}${eyes}${mouth}`;
}
/** the Satzarten symbol: a face and a bubble holding the mark (. ? !); `kind` tell / ask / call */
function mouthSymbol(kind, w = 110, h = 70) {
  const r = h * 0.36, cx = r + 3, cy = h - r - 3;
  const bx = cx + r * 0.6, bw = w - bx - 2, bh = h * 0.7, by = 2;
  const mark = { tell: '.', ask: '?', call: '!' }[kind];
  const lines = kind === 'call' ? [[-1, -1], [-1, 0], [-1, 1]].map(([, k]) => `<path d="M${f1(cx + r * 1.02)} ${f1(cy + r * 0.25 + k * r * 0.34)} l${f1(r * 0.3)} ${f1(k * r * 0.18)}" stroke="${INK}" stroke-width="2" stroke-linecap="round"/>`).join('') : '';
  const bubble = `<path d="M${f1(bx + bw * 0.14)} ${f1(by + bh * 0.86)} L${f1(cx + r * 0.62)} ${f1(cy - r * 0.42)} L${f1(bx + bw * 0.32)} ${f1(by + bh * 0.92)}" fill="#FFFFFF" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>` +
    `<rect x="${f1(bx)}" y="${f1(by)}" width="${f1(bw)}" height="${f1(bh)}" rx="${f1(bh * 0.45)}" fill="#FFFFFF" stroke="${INK}" stroke-width="2"/>` +
    `<path d="M${f1(bx + bw * 0.16)} ${f1(by + bh - 1)} L${f1(bx + bw * 0.3)} ${f1(by + bh - 1)}" stroke="#FFFFFF" stroke-width="3"/>` +
    `<text x="${f1(bx + bw / 2)}" y="${f1(by + bh * 0.78)}" text-anchor="middle" font-family="Nunito, sans-serif" font-weight="900" font-size="${f1(bh * 0.95)}" fill="${T.coral}">${mark}</text>`;
  return svg(w, h, face(cx, cy, r, kind) + lines + bubble, `data-l2-mouth="${kind}"`);
}

/** the five Abschreib steps, each a simple line symbol in a px square */
function stepIcon(kind, px = 54) {
  const s = px / 54, g = (b) => `<g transform="scale(${f1(s)})">${b}</g>`;
  const st = `fill="none" stroke="${INK}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"`;
  let b = '';
  if (kind === 'lesen') b = `<path d="M5 27 Q27 6 49 27 Q27 48 5 27 Z" fill="#FFFFFF" stroke="${INK}" stroke-width="2.4"/><circle cx="27" cy="27" r="9" fill="${C.codeBlue}" stroke="${INK}" stroke-width="2"/><circle cx="27" cy="27" r="3.6" fill="${INK}"/><circle cx="24" cy="24" r="1.6" fill="#FFFFFF"/>`;
  if (kind === 'merken') b = `<path d="M17 48 L17 39 Q8 35 9 24 Q10 8 28 7 Q45 7 46 22 L50 30 L45 31 L45 38 Q45 42 40 42 L34 42 L34 48" fill="${T.coralSoft}" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/>` +
    `<path d="M22 20 q4 -5 9 -1 q6 -3 8 3 q4 3 0 7 q-1 5 -7 4 q-4 4 -8 0 q-6 0 -5 -6 q-2 -5 3 -7 Z" fill="#FFFFFF" stroke="${C.codeBlue}" stroke-width="2"/>`;
  if (kind === 'abdecken') b = `<rect x="6" y="30" width="42" height="18" rx="3" fill="#FFFFFF" stroke="${T.grid}" stroke-width="2"/><path d="M10 37 L44 37 M10 42 L36 42" stroke="${T.grid}" stroke-width="2" stroke-linecap="round"/>` +
    `<path d="M10 33 L10 18 Q10 14 14 14 Q17 14 17 18 L17 12 Q17 8 21 8 Q24 8 24 12 L24 10 Q24 6 28 6 Q31 6 31 10 L31 13 Q31 9 35 9 Q38 9 38 13 L38 33 Q38 44 26 45 Q12 45 10 33 Z" fill="${T.coralSoft}" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>`;
  if (kind === 'aufschreiben') b = `<path d="M8 46 L40 14 L46 20 L14 52 L6 54 Z" fill="${C.codeYellow}" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/><path d="M40 14 L44 10 Q47 8 49 11 L50 13 Q51 16 48 17 L46 20" fill="${T.coral}" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/><path d="M8 46 L14 52" ${st}/><path d="M6 54 L9 50" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>`;
  if (kind === 'vergleichen') b = `<circle cx="22" cy="22" r="14" fill="#FFFFFF" stroke="${INK}" stroke-width="3"/><circle cx="22" cy="22" r="9" fill="${T.tealSoft}"/><path d="M32 32 L48 48" stroke="${INK}" stroke-width="6" stroke-linecap="round"/><path d="M16 18 q4 -5 9 -3" fill="none" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round"/>`;
  return svg(px, px, g(b), `data-l2-step="${kind}"`);
}

/** the four Rechtschreibstrategien: mi Mitsprechen (a mouth over a Silbenbogen), ve Verlängern (an arrow growing to the
 *  right), ab Ableiten (a tree with its branch), me Merken (a heart) */
function strategyIcon(kind, px = 46) {
  const s = px / 46;
  let b = '';
  if (kind === 'mi') b = `<path d="M8 15 Q23 4 38 15 Q23 30 8 15 Z" fill="${T.coral}" stroke="${INK}" stroke-width="2.2"/><path d="M12 15 Q23 20 34 15" fill="none" stroke="${INK}" stroke-width="1.8"/>` +
    `<path d="M5 30 Q14 42 23 30 Q32 42 41 30" fill="none" stroke="${C.codeBlue}" stroke-width="3" stroke-linecap="round"/>`;
  if (kind === 've') b = `<rect x="3" y="18" width="12" height="10" rx="2" fill="${T.tealSoft}" stroke="${INK}" stroke-width="2"/><rect x="17" y="18" width="12" height="10" rx="2" fill="${T.tealSoft}" stroke="${INK}" stroke-width="2"/>` +
    `<path d="M31 23 L43 23" stroke="${T.coral}" stroke-width="3.4" stroke-linecap="round"/><path d="M37 16 L44 23 L37 30" fill="none" stroke="${T.coral}" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>`;
  if (kind === 'ab') b = `<path d="M23 44 L23 22 M23 30 L33 22 M23 26 L14 19" stroke="${INK}" stroke-width="3" stroke-linecap="round"/><circle cx="23" cy="14" r="10" fill="${C.codeGreen}" stroke="${INK}" stroke-width="2"/>` +
    `<circle cx="35" cy="19" r="6" fill="${C.codeGreen}" stroke="${INK}" stroke-width="2"/><circle cx="12" cy="17" r="6" fill="${C.codeGreen}" stroke="${INK}" stroke-width="2"/><path d="M14 44 L32 44" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/>`;
  if (kind === 'me') b = `<path d="M23 41 C6 29 3 18 9 11 C14 5 21 7 23 13 C25 7 32 5 37 11 C43 18 40 29 23 41 Z" fill="${C.codeRed}" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/><path d="M13 15 q2 -4 6 -3" fill="none" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round"/>`;
  return svg(px, px, `<g transform="scale(${f1(s)})">${b}</g>`, `data-l2-strategy="${kind}"`);
}

/** a heart (the Merkwort box) */
const heart = (px = 26, fill = C.codeRed) => svg(px, px, `<g transform="scale(${f1(px / 46)})"><path d="M23 41 C6 29 3 18 9 11 C14 5 21 7 23 13 C25 7 32 5 37 11 C43 18 40 29 23 41 Z" fill="${fill}" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/></g>`, 'data-l2-heart="1"');
/** an arrow to the right (w x h) */
const arrowRight = (w = 46, h = 22, c = T.coral) => svg(w, h, `<path d="M2 ${f1(h / 2)} L${f1(w - 4)} ${f1(h / 2)}" stroke="${c}" stroke-width="3.2" stroke-linecap="round"/><path d="M${f1(w - h / 2 - 3)} 3 L${f1(w - 3)} ${f1(h / 2)} L${f1(w - h / 2 - 3)} ${f1(h - 3)}" fill="none" stroke="${c}" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>`, 'data-l2-arrow="1"');
/** a bridge to colour: an arch in outline between two banks */
const bridge = (w = 70, h = 40) => svg(w, h, `<path d="M2 ${f1(h - 4)} Q${f1(w / 2)} ${f1(-h * 0.55)} ${f1(w - 2)} ${f1(h - 4)} L${f1(w - 12)} ${f1(h - 4)} Q${f1(w / 2)} ${f1(-h * 0.1)} 12 ${f1(h - 4)} Z" fill="#FFFFFF" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>` +
  [0.3, 0.5, 0.7].map((t) => { const x = w * t; return `<path d="M${f1(x)} ${f1(h * 0.18 + Math.abs(t - 0.5) * h * 0.9)} L${f1(x)} ${f1(h * 0.5 + Math.abs(t - 0.5) * h * 0.6)}" stroke="${INK}" stroke-width="1.6"/>`; }).join(''), 'data-l2-bridge="1"');
/** the three smileys (to circle): good, so-so, not yet */
function smiley(kind, px = 30) {
  const r = px / 2 - 2, c = px / 2;
  const m = kind === 'good' ? `<path d="M${f1(c - r * 0.45)} ${f1(c + r * 0.2)} q${f1(r * 0.45)} ${f1(r * 0.45)} ${f1(r * 0.9)} 0" fill="none" stroke="${INK}" stroke-width="2" stroke-linecap="round"/>`
    : kind === 'mid' ? `<path d="M${f1(c - r * 0.42)} ${f1(c + r * 0.36)} L${f1(c + r * 0.42)} ${f1(c + r * 0.36)}" stroke="${INK}" stroke-width="2" stroke-linecap="round"/>`
      : `<path d="M${f1(c - r * 0.45)} ${f1(c + r * 0.55)} q${f1(r * 0.45)} ${f1(-r * 0.45)} ${f1(r * 0.9)} 0" fill="none" stroke="${INK}" stroke-width="2" stroke-linecap="round"/>`;
  return svg(px, px, `<circle cx="${f1(c)}" cy="${f1(c)}" r="${f1(r)}" fill="#FFFFFF" stroke="${INK}" stroke-width="2"/><circle cx="${f1(c - r * 0.36)}" cy="${f1(c - r * 0.22)}" r="${f1(r * 0.12)}" fill="${INK}"/><circle cx="${f1(c + r * 0.36)}" cy="${f1(c - r * 0.22)}" r="${f1(r * 0.12)}" fill="${INK}"/>${m}`, `data-l2-smiley="${kind}"`);
}
/** a row of Silbenbögen under syllables of the given pixel widths (dashed: to trace; solid: printed) */
function arcs(widths, h = 12, dashed = false, color = INK) {
  const w = widths.reduce((a, b) => a + b, 0);
  let x = 0, d = '';
  for (const sw of widths) { d += `M${f1(x + 2)} 2 Q${f1(x + sw / 2)} ${f1(h * 1.6)} ${f1(x + sw - 2)} 2 `; x += sw; }
  return svg(w, h, `<path d="${d}" fill="none" stroke="${color}" stroke-width="2" stroke-linecap="round"${dashed ? ' stroke-dasharray="4 3"' : ''}/>`, 'data-l2-arcs="1"');
}
/** the vowel mark box: a small square under a vowel where the child sets a dot (short) or a line (long) */
const markBox = (px = 16) => svg(px, px, `<rect x="1" y="1" width="${f1(px - 2)}" height="${f1(px - 2)}" rx="2" fill="#FFFFFF" stroke="${T.coral}" stroke-width="1.6" stroke-dasharray="3 2"/>`, 'data-l2-markbox="1"');
/** a printed dot (kurz) or line (lang) under a vowel, as in the Merkbild */
const vowelMark = (kind, w = 14) => svg(w, 8, kind === 'short' ? `<circle cx="${f1(w / 2)}" cy="4" r="3" fill="${INK}"/>` : `<path d="M1 4 L${f1(w - 1)} 4" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/>`, `data-l2-vowelmark="${kind}"`);
/** scissors for a cut line */
const scissors = () => svg(18, 14, `<circle cx="4" cy="3.5" r="2.6" fill="none" stroke="${T.inkSoft}" stroke-width="1.4"/><circle cx="4" cy="10.5" r="2.6" fill="none" stroke="${T.inkSoft}" stroke-width="1.4"/><path d="M6 5 L17 11 M6 9 L17 3" stroke="${T.inkSoft}" stroke-width="1.4" stroke-linecap="round"/>`);
/** a tick box drawn (for the record tables) */
const tickBox = (px = 22) => svg(px, px, `<rect x="1.2" y="1.2" width="${f1(px - 2.4)}" height="${f1(px - 2.4)}" rx="3" fill="#FFFFFF" stroke="${INK}" stroke-width="2.2"/>`, 'data-l2-tick="1"');
/** a hollow full stop to trace in red (Sinnschritte) */
const traceDot = (px = 12) => svg(px, px, `<circle cx="${f1(px / 2)}" cy="${f1(px / 2)}" r="${f1(px / 2 - 1.4)}" fill="#FFFFFF" stroke="${T.coral}" stroke-width="1.8"/>`, 'data-l2-tracedot="1"');
/** a black full stop with a red ring round it: the child circles each full stop while reading */
const circledStop = (px = 18) => svg(px, px, `<circle cx="${f1(px / 2)}" cy="${f1(px / 2)}" r="${f1(px / 2 - 1.4)}" fill="none" stroke="${T.coral}" stroke-width="1.8"/><circle cx="${f1(px / 2)}" cy="${f1(px / 2)}" r="${f1(px * 0.13)}" fill="${INK}"/>`, 'data-l2-circledstop="1"');
/** an arc symbol for the legend (line end -> next line start) */
const lineArc = (w = 50, h = 34) => svg(w, h, `<path d="M${f1(w - 6)} 6 C${f1(w + 4)} ${f1(h * 0.55)} 4 ${f1(h * 0.35)} 8 ${f1(h - 4)}" fill="none" stroke="${INK}" stroke-width="2.2" stroke-linecap="round"/><path d="M4 ${f1(h - 10)} L8 ${f1(h - 3)} L13 ${f1(h - 8)}" fill="none" stroke="${INK}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>`, 'data-l2-linearc="1"');

/* ---------------------------------------------------------------- the Lesetandem rules (people of dk-social-k-art) */
const sk = (w, h, body, attrs = '') => svg(w, h, body, `data-lcs-prim="sk-art"${attrs ? ' ' + attrs : ''}`);
const LOOKS = [
  { skin: 's2', hair: 'pony', hairColor: 'brown', top: 'teal', bottomColor: 'denim' },
  { skin: 's4', hair: 'short', hairColor: 'black', top: 'coral', bottomColor: 'navy' },
];
/** an open book held between (x0..x1) at height y */
const book = (x, y, w, h) => `<path d="M${f1(x)} ${f1(y)} L${f1(x + w / 2)} ${f1(y + h * 0.18)} L${f1(x + w)} ${f1(y)} L${f1(x + w)} ${f1(y + h)} L${f1(x + w / 2)} ${f1(y + h * 1.18)} L${f1(x)} ${f1(y + h)} Z" fill="#FFFFFF" stroke="${K.OUT}" stroke-width="1.6" stroke-linejoin="round"/><path d="M${f1(x + w / 2)} ${f1(y + h * 0.18)} L${f1(x + w / 2)} ${f1(y + h * 1.18)}" stroke="${K.OUT}" stroke-width="1.2"/>` +
  [0.35, 0.55, 0.75].map((t) => `<path d="M${f1(x + w * 0.08)} ${f1(y + h * t)} L${f1(x + w * 0.42)} ${f1(y + h * t + h * 0.08)} M${f1(x + w * 0.58)} ${f1(y + h * t + h * 0.08)} L${f1(x + w * 0.92)} ${f1(y + h * t)}" stroke="${K.CLOTH ? '#8A8276' : '#8A8276'}" stroke-width="1"/>`).join('');
/** a child from the waist up at (x, footY) facing front; returns svg */
function kid(x, gy, s, look, o = {}) {
  const L = LOOKS[look % LOOKS.length];
  return K.person({ age: 'child', ...L, bottom: 'pants', s, x, y: gy, mood: o.mood || 'smile', la: o.la, ra: o.ra }).svg;
}
/**
 * one Lesetandem rule picture (w x h): together (two children, one book, both mouths open), point (the trainer's finger
 * on the line), knock (a fist over the table, three knock lines), alone (one child reading, the other listening)
 */
function tandemScene(kind, w, h) {
  // head and shoulders over the table: the child is 66 units tall, the head top 3 px under the frame, the chest at the table
  const s = h * 0.021, gy = 3 + 66 * s;
  const xA = w * 0.3, xB = w * 0.7;
  let body = '';
  const tableY = h * 0.74;
  const table = `<rect x="2" y="${f1(tableY)}" width="${f1(w - 4)}" height="${f1(h - tableY - 1)}" rx="3" fill="#C9A66B" stroke="${K.OUT}" stroke-width="1.2"/>`;
  if (kind === 'together') body = kid(xA, gy, s, 0, { mood: 'open' }) + kid(xB, gy, s, 1, { mood: 'open' }) + table + book(w * 0.5 - w * 0.14, tableY - h * 0.2, w * 0.28, h * 0.2);
  // the trainer (right) points along the line: an arm and a finger from the right down onto the open book
  if (kind === 'point') body = kid(xA, gy, s, 0, { mood: 'open' }) + kid(xB, gy, s, 1) + table + book(w * 0.5 - w * 0.14, tableY - h * 0.2, w * 0.28, h * 0.2) +
    `<path d="M${f1(w * 0.66)} ${f1(tableY - h * 0.02)} L${f1(w * 0.56)} ${f1(tableY - h * 0.1)}" stroke="${K.OUT}" stroke-width="${f1(h * 0.11)}" stroke-linecap="round"/>` +
    `<path d="M${f1(w * 0.66)} ${f1(tableY - h * 0.02)} L${f1(w * 0.56)} ${f1(tableY - h * 0.1)}" stroke="#C88A5A" stroke-width="${f1(h * 0.08)}" stroke-linecap="round"/>` +
    `<path d="M${f1(w * 0.56)} ${f1(tableY - h * 0.1)} L${f1(w * 0.5)} ${f1(tableY - h * 0.13)}" stroke="${K.OUT}" stroke-width="${f1(h * 0.055)}" stroke-linecap="round"/>` +
    `<path d="M${f1(w * 0.56)} ${f1(tableY - h * 0.1)} L${f1(w * 0.5)} ${f1(tableY - h * 0.13)}" stroke="#C88A5A" stroke-width="${f1(h * 0.03)}" stroke-linecap="round"/>`;
  if (kind === 'knock') body = kid(xA, gy, s, 0) + kid(xB, gy, s, 1, { mood: 'calm' }) + table + book(w * 0.24, tableY - h * 0.2, w * 0.26, h * 0.2) +
    `<rect x="${f1(w * 0.54)}" y="${f1(tableY - h * 0.13)}" width="${f1(w * 0.08)}" height="${f1(h * 0.12)}" rx="${f1(h * 0.04)}" fill="#E8B48F" stroke="${K.OUT}" stroke-width="1.4"/>` +
    [-1, 0, 1].map((k) => `<path d="M${f1(w * 0.58 + k * w * 0.05)} ${f1(tableY - h * 0.17)} l${f1(k * w * 0.025)} ${f1(-h * 0.08)}" stroke="${T.coral}" stroke-width="2.4" stroke-linecap="round"/>`).join('');
  if (kind === 'alone') body = kid(xA, gy, s, 0, { mood: 'open' }) + kid(xB, gy, s, 1, { mood: 'calm' }) + table + book(w * 0.24, tableY - h * 0.2, w * 0.28, h * 0.2);
  return sk(w, h, `<defs><clipPath id="l2t-${kind}"><rect x="0" y="0" width="${f1(w)}" height="${f1(h)}" rx="6"/></clipPath></defs><g clip-path="url(#l2t-${kind})"><rect x="0" y="0" width="${f1(w)}" height="${f1(h)}" fill="#FFFFFF"/>${body}</g>`, `data-l2-tandem="${kind}"`);
}

module.exports = { svg, f1, mouthSymbol, stepIcon, strategyIcon, heart, arrowRight, bridge, smiley, arcs, markBox, vowelMark, scissors, tickBox, traceDot, circledStop, lineArc, tandemScene };
