/**
 * lit-de-3a-art.js — the drawn signs of Batch DE-3a (German Klasse-3 Deutsch, Stage F-3, 2026-12-07): the time line,
 * the Steigerungstreppe, the checklist signs of the Fehlerdetektiv, a pencil mark, scissors, a tick box, an arrow and the
 * children who speak (the people of sv-b-art.js / dk-social-k-art.js, which are not edited).
 */
'use strict';
const TOK = require('../../primitives/_tokens.js');
const SV = require('./sv-b-art.js');

const T = TOK.color;
const INK = T.ink;
const f1 = (n) => (Math.round(n * 10) / 10).toString();
const svg = (w, h, body, attrs = '') => `<svg xmlns="http://www.w3.org/2000/svg" width="${f1(w)}" height="${f1(h)}" viewBox="0 0 ${f1(w)} ${f1(h)}" style="display:block;overflow:visible" data-lcs-prim="sk-art"${attrs ? ' ' + attrs : ''}>${body}</svg>`;
const BALOO = "font-family:'Baloo 2',cursive;font-weight:700";

/** an arrow to the right */
const arrowRight = (w = 30, h = 16, c = T.coral) => svg(w, h, `<path d="M2 ${f1(h / 2)} L${f1(w - 4)} ${f1(h / 2)}" stroke="${c}" stroke-width="3" stroke-linecap="round"/><path d="M${f1(w - h / 2 - 2)} 2 L${f1(w - 2)} ${f1(h / 2)} L${f1(w - h / 2 - 2)} ${f1(h - 2)}" fill="none" stroke="${c}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`);
/** scissors (a cut line starts here) */
const scissors = () => svg(20, 15, `<circle cx="4.5" cy="3.8" r="2.8" fill="none" stroke="${INK}" stroke-width="1.5"/><circle cx="4.5" cy="11.2" r="2.8" fill="none" stroke="${INK}" stroke-width="1.5"/><path d="M6.8 5.2 L19 12 M6.8 9.8 L19 3" stroke="${INK}" stroke-width="1.5" stroke-linecap="round"/>`);
/** a tick box */
const tickBox = (px = 22) => svg(px, px, `<rect x="1.2" y="1.2" width="${f1(px - 2.4)}" height="${f1(px - 2.4)}" rx="3" fill="#FFFFFF" stroke="${INK}" stroke-width="2"/>`, 'data-l3-tick="1"');
/** a pencil: the line holds an error (Fehlerdetektiv, Stufe 1) */
const pencil = (px = 22) => svg(px, px, `<g transform="rotate(-45 ${f1(px / 2)} ${f1(px / 2)})"><rect x="${f1(px * 0.12)}" y="${f1(px * 0.38)}" width="${f1(px * 0.6)}" height="${f1(px * 0.24)}" fill="${T.yellow || '#F4C542'}" stroke="${INK}" stroke-width="1.3"/><path d="M${f1(px * 0.72)} ${f1(px * 0.38)} L${f1(px * 0.92)} ${f1(px * 0.5)} L${f1(px * 0.72)} ${f1(px * 0.62)} Z" fill="#F3D7B0" stroke="${INK}" stroke-width="1.3" stroke-linejoin="round"/><rect x="${f1(px * 0.04)}" y="${f1(px * 0.38)}" width="${f1(px * 0.09)}" height="${f1(px * 0.24)}" fill="${T.coral}" stroke="${INK}" stroke-width="1.3"/></g>`, 'data-l3-pencil="1"');
/** the time line: gestern on the left, heute on the right */
function timeLine(w, h = 34) {
  const y = h / 2;
  return svg(w, h, `<path d="M8 ${f1(y)} L${f1(w - 8)} ${f1(y)}" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/>` +
    `<path d="M${f1(w - 16)} ${f1(y - 7)} L${f1(w - 6)} ${f1(y)} L${f1(w - 16)} ${f1(y + 7)}" fill="none" stroke="${INK}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>` +
    `<circle cx="${f1(w * 0.12)}" cy="${f1(y)}" r="7" fill="${T.coral}" stroke="${INK}" stroke-width="1.6" data-l3-when="gestern"/>` +
    `<circle cx="${f1(w * 0.84)}" cy="${f1(y)}" r="7" fill="#FFFFFF" stroke="${INK}" stroke-width="2" data-l3-when="heute"/>`, 'data-l3-timeline="1"');
}
/** the Steigerungstreppe: three steps rising to the right (w x h); step tops at h*0.72, h*0.46, h*0.2 */
function stairs(w, h) {
  const sw = w / 3, tops = [h * 0.72, h * 0.46, h * 0.2];
  const cols = ['#FBE9D0', '#F7D7AE', '#F2C28A'];
  return svg(w, h, tops.map((t, i) => `<rect x="${f1(i * sw + 1)}" y="${f1(t)}" width="${f1(sw - 2)}" height="${f1(h - t - 1)}" rx="3" fill="${cols[i]}" stroke="${INK}" stroke-width="1.8"/>`).join(''), 'data-l3-stairs="1"');
}
/** the six checklist signs of the Fehlerdetektiv (px square) */
function checkSign(kind, px = 34) {
  const s = px / 34;
  const g = (b) => svg(px, px, `<g transform="scale(${f1(s)})">${b}</g>`, `data-l3-sign="${kind}"`);
  const t = (x, y, str, size, col = INK) => `<text x="${x}" y="${y}" text-anchor="middle" style="${BALOO};font-size:${size}px" fill="${col}">${str}</text>`;
  const box = `<rect x="1.5" y="1.5" width="31" height="31" rx="7" fill="#FFFFFF" stroke="${T.teal}" stroke-width="2"/>`;
  if (kind === 'satzanfang') return g(box + t(17, 24, 'Aa', 17) + `<path d="M7 27 L13 27" stroke="${T.coral}" stroke-width="2.4" stroke-linecap="round"/>`);
  if (kind === 'nomen') return g(box + t(17, 15, 'der', 10, T.teal) + t(17, 27, 'Hund', 10.5));
  if (kind === 'zeichen') return g(box + t(17, 24, '. ? !', 15));
  if (kind === 'mitsprechen') return g(box + `<path d="M5 22 Q11 9 17 22 M17 22 Q23 9 29 22" fill="none" stroke="${T.coral}" stroke-width="2.4" stroke-linecap="round"/>` + `<circle cx="11" cy="26" r="1.8" fill="${INK}"/><circle cx="23" cy="26" r="1.8" fill="${INK}"/>`);
  if (kind === 'verlaengern') return g(box + `<path d="M6 17 L26 17" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/><path d="M21 11 L28 17 L21 23" fill="none" stroke="${INK}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>` + t(11, 13, 'd', 10, T.coral));
  if (kind === 'woerterbuch') return g(box + `<path d="M6 9 L16 11 L16 27 L6 25 Z M28 9 L18 11 L18 27 L28 25 Z" fill="#FFFFFF" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round"/><path d="M9 15 L13 16 M9 19 L13 20 M21 16 L25 15 M21 20 L25 19" stroke="${T.teal}" stroke-width="1.4" stroke-linecap="round"/>`);
  throw new Error('checkSign: ' + kind);
}
/** a child of sv-b-art.js standing in a w x h box, looking right (it speaks to the right) */
function speaker(look, w, h, o = {}) {
  const s = (h - 4) / 66;
  const c = SV.child(w / 2, h - 2, s, look, { mood: o.mood || 'open', turn: 1, look: 1 });
  return svg(w, h, c.svg, `data-l3-speaker="${look}"`);
}

module.exports = { svg, f1, arrowRight, scissors, tickBox, pencil, timeLine, stairs, checkSign, speaker };
