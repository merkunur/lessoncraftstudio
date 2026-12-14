/**
 * curr-en-t2-art.js — the drawings in code of the English C3 batch T2 (2026-12-14): a book cover (HTML), a dot, a star
 * and a heart to color, a speech bubble, an arrow, and the little scenes of the preposition page (two library pictures
 * and a path drawn between them: toward, away from, over, under, across, through, around, into, out of, beyond).
 */
'use strict';
const T = require('../../primitives/_tokens.js').color;
const C = require('../../primitives/_tokens.js').codeColors;
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const f1 = (n) => (Math.round(n * 10) / 10).toString();
const src = (p) => { const i = p.indexOf('/'); return require('../../image-cache/resolve.js').fileUri(p.slice(0, i), p.slice(i + 1)); };
const svg = (w, h, body, attrs = '') => `<svg xmlns="http://www.w3.org/2000/svg" width="${f1(w)}" height="${f1(h)}" viewBox="0 0 ${f1(w)} ${f1(h)}" style="display:block;overflow:visible"${attrs ? ' ' + attrs : ''}>${body}</svg>`;

/** a dot to color (one turn) */
const dot = (px = 34) => svg(px, px, `<circle cx="${px / 2}" cy="${px / 2}" r="${px / 2 - 2}" fill="#FFFFFF" stroke="${T.ink}" stroke-width="2.4"/>`, 'data-t2-icon="dot"');
/** a five-pointed star to color */
function star(px = 40) {
  const c = px / 2, R = px / 2 - 2, r = R * 0.45, pts = [];
  for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r : R; pts.push(`${f1(c + rr * Math.cos(a))},${f1(c + rr * Math.sin(a) + px * 0.03)}`); }
  return svg(px, px, `<polygon points="${pts.join(' ')}" fill="#FFFFFF" stroke="${T.ink}" stroke-width="2.2" stroke-linejoin="round"/>`, 'data-t2-icon="star"');
}
/** a heart to color */
const heart = (px = 28) => svg(px, px, `<g transform="scale(${f1(px / 46)})"><path d="M23 41 C6 29 3 18 9 11 C14 5 21 7 23 13 C25 7 32 5 37 11 C43 18 40 29 23 41 Z" fill="#FFFFFF" stroke="${T.ink}" stroke-width="3" stroke-linejoin="round"/></g>`, 'data-t2-icon="heart"');
/** a speech bubble with a sign in it ("?" asks, "…" answers) */
const bubble = (sign, px = 40) => svg(px, px, `<path d="M4 6 Q4 3 7 3 L${px - 5} 3 Q${px - 2} 3 ${px - 2} 6 L${px - 2} ${f1(px * 0.62)} Q${px - 2} ${f1(px * 0.66)} ${px - 5} ${f1(px * 0.66)} L${f1(px * 0.36)} ${f1(px * 0.66)} L${f1(px * 0.18)} ${px - 3} L${f1(px * 0.22)} ${f1(px * 0.66)} L7 ${f1(px * 0.66)} Q4 ${f1(px * 0.66)} 4 ${f1(px * 0.62)} Z" fill="${sign === '?' ? T.coralSoft : T.tealSoft}" stroke="${T.ink}" stroke-width="2" stroke-linejoin="round"/>` +
  `<text x="${f1(px / 2 + 1)}" y="${f1(px * 0.47)}" text-anchor="middle" dominant-baseline="central" font-family="Baloo 2" font-weight="700" font-size="${f1(px * 0.46)}" fill="${T.ink}">${esc(sign)}</text>`, 'data-t2-icon="bubble"');
/** an arrow to the right */
const arrow = (w = 46, h = 22) => svg(w, h, `<path d="M2 ${f1(h / 2)} L${f1(w - 6)} ${f1(h / 2)}" stroke="${T.teal}" stroke-width="3.4" stroke-linecap="round"/><path d="M${f1(w - h / 2 - 4)} 3 L${f1(w - 3)} ${f1(h / 2)} L${f1(w - h / 2 - 4)} ${f1(h - 3)}" fill="none" stroke="${T.teal}" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>`, 'data-t2-icon="arrow"');

/** a book cover (HTML): the title, a picture, the names. c: { title, pic, author, illustrator } or { title, pic, by } */
function cover(c, w, picSize, genre) {
  const spine = genre === 'fact' ? C.codeBlue : C.codeRed;
  const names = c.by ? `<div class="t2-read" data-dk-box style="font-size:15px;line-height:19px;text-align:center;width:${w - 30}px">Written and illustrated by<br><b>${esc(c.by)}</b></div>`
    : `<div class="t2-read" data-dk-box style="font-size:15px;line-height:19px;text-align:center;width:${w - 30}px">Written by <b>${esc(c.author)}</b></div><div class="t2-read" data-dk-box style="font-size:15px;line-height:19px;text-align:center;width:${w - 30}px">Illustrated by <b>${esc(c.illustrator)}</b></div>`;
  return `<div data-dk-box data-t2-bookcover="${esc(c.title)}" style="box-sizing:border-box;width:${w}px;display:flex;flex-direction:column;align-items:center;gap:6px;padding:10px 12px 10px 20px;border:2.5px solid ${T.ink};border-left:12px solid ${spine};border-radius:6px 12px 12px 6px;background:${genre === 'fact' ? '#F2F7FC' : '#FFF6EF'};flex-shrink:0">` +
    `<div class="t2-title" data-dk-box style="font-size:${c.title.length > 18 ? 19 : 22}px;line-height:${c.title.length > 18 ? 23 : 26}px;text-align:center;white-space:normal;width:${w - 40}px">${esc(c.title)}</div>` +
    `<div data-dk-box style="line-height:0"><img class="ws-icon" src="${src(c.pic)}" alt="" data-c3-pic="${esc(c.pic)}" style="width:${picSize}px;height:${picSize}px;display:block;object-fit:contain"></div>${names}</div>`;
}

/* ================================================================ the preposition scenes */
const IMG = (p, x, y, s) => `<image href="${src(p)}" x="${f1(x)}" y="${f1(y)}" width="${f1(s)}" height="${f1(s)}" preserveAspectRatio="xMidYMid meet" data-c3-pic="${esc(p)}"/>`;
const head = (x, y, ang) => { const a = ang * Math.PI / 180, L = 13; const p1 = [x - L * Math.cos(a - 0.5), y - L * Math.sin(a - 0.5)], p2 = [x - L * Math.cos(a + 0.5), y - L * Math.sin(a + 0.5)]; return `<path d="M${f1(p1[0])} ${f1(p1[1])} L${f1(x)} ${f1(y)} L${f1(p2[0])} ${f1(p2[1])}" fill="none" stroke="${C.codeRed}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`; };
const path = (d, x, y, ang, dash = true) => `<path d="${d}" fill="none" stroke="${C.codeRed}" stroke-width="4" stroke-linecap="round"${dash ? ' stroke-dasharray="9 7"' : ''}/>${head(x, y, ang)}`;
const pond = (x, y, w, h) => `<ellipse cx="${f1(x + w / 2)}" cy="${f1(y + h / 2)}" rx="${f1(w / 2)}" ry="${f1(h / 2)}" fill="${T.tealSoft}" stroke="${C.codeBlue}" stroke-width="2.5"/>`;
const ground = (w, y) => `<path d="M0 ${y} L${w} ${y}" stroke="${C.codeGreen}" stroke-width="4" stroke-linecap="round"/>`;
const tunnel = (x, y, w, h) => `<path d="M${x} ${y + h} L${x} ${y + h * 0.45} Q${x} ${y} ${x + w / 2} ${y} Q${x + w} ${y} ${x + w} ${y + h * 0.45} L${x + w} ${y + h} Z" fill="${C.codeBrown}" stroke="${T.ink}" stroke-width="2.5"/>` +
  `<path d="M${x + w * 0.22} ${y + h} L${x + w * 0.22} ${y + h * 0.6} Q${x + w * 0.22} ${y + h * 0.3} ${x + w / 2} ${y + h * 0.3} Q${x + w * 0.78} ${y + h * 0.3} ${x + w * 0.78} ${y + h * 0.6} L${x + w * 0.78} ${y + h} Z" fill="${T.ink}"/>`;
/** a scene 300 x 140: { path, mover, thing } */
function scene(s, W0 = 300, H0 = 140) {
  const m = s.mover, t = s.thing;
  let b = '';
  switch (s.path) {
    case 'toward': b = ground(W0, 128) + IMG(m, 4, 46, 80) + IMG(t, 222, 62, 66) + path('M92 96 L204 96', 210, 96, 0); break;
    case 'away': b = ground(W0, 128) + IMG(t, 4, 44, 82) + IMG(m, 118, 52, 74) + path('M200 96 L286 96', 292, 96, 0); break;
    case 'over': b = ground(W0, 136) + IMG(t, 100, 30, 106) + IMG(m, 0, 30, 58) + path('M58 50 Q150 -30 250 60', 252, 62, 52); break;
    case 'under': b = IMG(t, 70, 10, 160) + IMG(m, 0, 84, 56) + path('M62 116 L238 116', 246, 116, 0); break;
    case 'across': b = pond(80, 64, 150, 70) + IMG(m, 0, 52, 70) + path('M86 92 L222 92', 230, 92, 0); break;
    case 'into': b = ground(W0, 128) + pond(168, 82, 128, 48) + IMG(m, 6, 54, 72) + path('M78 70 Q160 -10 226 96', 228, 100, 62); break;
    case 'outof': b = ground(W0, 128) + pond(4, 82, 128, 48) + IMG(m, 222, 54, 72) + path('M70 96 Q140 -10 214 70', 218, 74, 40); break;
    case 'through': b = ground(W0, 132) + tunnel(108, 34, 96, 98) + IMG(m, 0, 70, 64) + path('M70 112 L104 112', 104, 112, 0, false) + `<path d="M208 112 L282 112" fill="none" stroke="${C.codeRed}" stroke-width="4" stroke-linecap="round" stroke-dasharray="9 7"/>` + head(288, 112, 0); break;
    case 'around': b = ground(W0, 136) + `<ellipse cx="156" cy="122" rx="100" ry="15" fill="none" stroke="${C.codeRed}" stroke-width="4" stroke-dasharray="9 7"/>` + IMG(t, 100, 14, 112) + IMG(m, 14, 84, 52) + head(256, 116, -95); break;
    case 'beyond': b = ground(W0, 134) + IMG(m, 0, 72, 58) + IMG(t, 84, 22, 104) + path('M62 120 L288 120', 294, 120, 0); break;
    default: throw new Error('t2 art: no scene ' + s.path);
  }
  return svg(W0, H0, b, `data-t2-icon="scene-${esc(s.path)}"`);
}

module.exports = { dot, star, heart, bubble, arrow, cover, scene };
