/**
 * lit-de-3b-art.js — the drawings of Batch DE-3b (German Klasse 3, Daily Teaching System Stage F-3, 2026-12-07): the
 * three text-kind symbols (Glühbirne informiert, Werkzeug leitet an, Schild regelt), the six information sources
 * (Kinderlexikon, Sachbuch, Kinderzeitschrift, Kindersuchmaschine, Radio, Expertin), the four Hörbuch symbols (Stimmen,
 * Geräusche, Musik, Erzähler), the reading marks (Pausen, Stimme hebt sich, lauter, leiser), a star, a figure outline
 * with a thought bubble and a heart, and the islands of the learning map. Simple shapes in the page palette only
 * (primitives/_tokens.js), every one with a printed label next to it on the page: no drawing has to be guessed.
 */
'use strict';
const TOK = require('../../primitives/_tokens.js');
const T = TOK.color, C = TOK.codeColors;
const f1 = (n) => (Math.round(n * 10) / 10).toString();
const INK = T.ink;
const svg = (w, h, body, attrs = '') => `<svg xmlns="http://www.w3.org/2000/svg" width="${f1(w)}" height="${f1(h)}" viewBox="0 0 ${f1(w)} ${f1(h)}" style="display:block;overflow:visible"${attrs ? ' ' + attrs : ''}>${body}</svg>`;
/** a drawing in a 100 x 100 box, scaled to px */
const icon = (px, body, name) => svg(px, px, `<g transform="scale(${f1(px / 100)})">${body}</g>`, `data-d3-icon="${name}"`);
const sw = 4;

/* ---------------------------------------------------------------- the three text kinds */
const bulb = (px = 46) => icon(px, `<path d="M50 10 C29 10 18 26 18 41 C18 54 27 61 33 69 L67 69 C73 61 82 54 82 41 C82 26 71 10 50 10 Z" fill="${C.codeYellow}" stroke="${INK}" stroke-width="${sw}" stroke-linejoin="round"/>` +
  `<rect x="34" y="70" width="32" height="10" rx="2" fill="${T.grid}" stroke="${INK}" stroke-width="${sw}"/><rect x="38" y="80" width="24" height="9" rx="3" fill="${T.grid}" stroke="${INK}" stroke-width="${sw}"/>` +
  `<path d="M42 55 L46 40 L50 52 L54 40 L58 55" fill="none" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>`, 'bulb');
const tool = (px = 46) => icon(px, `<g transform="rotate(-40 50 50)"><rect x="44" y="32" width="12" height="60" rx="5" fill="${T.teal}" stroke="${INK}" stroke-width="${sw}"/>` +
  `<path d="M30 10 L30 30 C30 38 38 42 50 42 C62 42 70 38 70 30 L70 10 L60 10 L60 26 L40 26 L40 10 Z" fill="${T.grid}" stroke="${INK}" stroke-width="${sw}" stroke-linejoin="round"/></g>`, 'tool');
const sign = (px = 46) => icon(px, `<rect x="46" y="58" width="8" height="38" fill="${T.inkSoft}" stroke="${INK}" stroke-width="3"/>` +
  `<circle cx="50" cy="34" r="28" fill="#FFFFFF" stroke="${C.codeRed}" stroke-width="9"/><rect x="34" y="29" width="32" height="10" fill="${INK}"/>`, 'sign');
const KIND_ICON = { info: bulb, anleit: tool, regel: sign };

/* ---------------------------------------------------------------- the six sources */
const book = (fill, inner) => `<path d="M14 18 L50 26 L86 18 L86 82 L50 90 L14 82 Z" fill="#FFFFFF" stroke="${INK}" stroke-width="${sw}" stroke-linejoin="round"/>` +
  `<path d="M14 18 L50 26 L50 90 L14 82 Z" fill="${fill}" stroke="${INK}" stroke-width="${sw}" stroke-linejoin="round"/>` + inner;
const lexikon = (px = 50) => icon(px, book(C.codeBlue, `<text x="68" y="62" text-anchor="middle" font-family="Nunito, sans-serif" font-weight="900" font-size="24" fill="${INK}">A–Z</text>`), 'lexikon');
const sachbuch = (px = 50) => icon(px, book(C.codeGreen, `<circle cx="65" cy="50" r="11" fill="#FFFFFF" stroke="${INK}" stroke-width="${sw}"/><path d="M73 58 L81 68" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>`), 'sachbuch');
const zeitschrift = (px = 50) => icon(px, `<rect x="20" y="10" width="60" height="80" rx="3" fill="#FFFFFF" stroke="${INK}" stroke-width="${sw}"/><rect x="20" y="10" width="60" height="16" fill="${C.codeOrange}" stroke="${INK}" stroke-width="${sw}"/>` +
  `<rect x="28" y="34" width="22" height="20" fill="${T.tealSoft}" stroke="${INK}" stroke-width="2.5"/><path d="M56 38 L72 38 M56 46 L72 46 M28 64 L72 64 M28 72 L72 72 M28 80 L60 80" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>`, 'zeitschrift');
const suche = (px = 50) => icon(px, `<rect x="10" y="18" width="80" height="62" rx="7" fill="${INK}"/><rect x="17" y="24" width="66" height="50" rx="3" fill="${T.tealSoft}"/>` +
  `<circle cx="47" cy="47" r="12" fill="#FFFFFF" stroke="${INK}" stroke-width="${sw}"/><path d="M56 56 L66 66" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>`, 'suche');
const radio = (px = 50) => icon(px, `<path d="M28 30 L70 12" stroke="${INK}" stroke-width="${sw}" stroke-linecap="round"/><rect x="10" y="30" width="80" height="54" rx="9" fill="${C.codeRed}" stroke="${INK}" stroke-width="${sw}"/>` +
  `<circle cx="34" cy="57" r="15" fill="${T.grid}" stroke="${INK}" stroke-width="${sw}"/><rect x="56" y="44" width="24" height="10" rx="2" fill="#FFFFFF" stroke="${INK}" stroke-width="2.5"/><circle cx="62" cy="70" r="5" fill="#FFFFFF" stroke="${INK}" stroke-width="2.5"/><circle cx="76" cy="70" r="5" fill="#FFFFFF" stroke="${INK}" stroke-width="2.5"/>`, 'radio');
const expertin = (px = 50) => icon(px, `<path d="M66 92 L66 62" stroke="${C.codeBrown}" stroke-width="7"/><circle cx="66" cy="44" r="22" fill="${C.codeGreen}" stroke="${INK}" stroke-width="${sw}"/>` +
  `<circle cx="30" cy="34" r="13" fill="${T.coralSoft}" stroke="${INK}" stroke-width="${sw}"/><path d="M12 92 C12 66 20 54 30 54 C40 54 48 66 48 92 Z" fill="${T.teal}" stroke="${INK}" stroke-width="${sw}" stroke-linejoin="round"/>` +
  `<path d="M16 30 C18 16 42 16 44 30 Z" fill="${C.codeBrown}" stroke="${INK}" stroke-width="3"/>`, 'expertin');
const SOURCE_ICON = { lexikon, sachbuch, zeitschrift, suche, radio, expertin };

/* ---------------------------------------------------------------- the Hörbuch symbols */
const bubbles = (px = 44) => icon(px, `<path d="M8 14 L58 14 L58 46 L28 46 L16 58 L18 46 L8 46 Z" fill="#FFFFFF" stroke="${INK}" stroke-width="${sw}" stroke-linejoin="round"/>` +
  `<path d="M42 50 L92 50 L92 82 L82 82 L84 94 L70 82 L42 82 Z" fill="${T.tealSoft}" stroke="${INK}" stroke-width="${sw}" stroke-linejoin="round"/>`, 'stimmen');
const bell = (px = 44) => icon(px, `<path d="M50 14 C30 14 26 34 26 52 L18 70 L82 70 L74 52 C74 34 70 14 50 14 Z" fill="${C.codeYellow}" stroke="${INK}" stroke-width="${sw}" stroke-linejoin="round"/>` +
  `<circle cx="50" cy="78" r="8" fill="${INK}"/><path d="M10 30 C4 40 4 52 10 62 M90 30 C96 40 96 52 90 62" fill="none" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/>`, 'geraeusche');
const notes = (px = 44) => icon(px, `<path d="M36 74 L36 20 L82 10 L82 64" fill="none" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/><path d="M36 20 L82 10 L82 22 L36 32 Z" fill="${INK}"/>` +
  `<ellipse cx="26" cy="76" rx="12" ry="9" fill="${C.codePurple}" stroke="${INK}" stroke-width="3"/><ellipse cx="72" cy="66" rx="12" ry="9" fill="${C.codePurple}" stroke="${INK}" stroke-width="3"/>`, 'musik');
const narrator = (px = 44) => icon(px, `<circle cx="50" cy="26" r="15" fill="${T.coralSoft}" stroke="${INK}" stroke-width="${sw}"/><path d="M22 92 C22 62 34 46 50 46 C66 46 78 62 78 92 Z" fill="${C.codeBlue}" stroke="${INK}" stroke-width="${sw}" stroke-linejoin="round"/>` +
  `<path d="M26 64 L50 70 L74 64 L74 86 L50 92 L26 86 Z" fill="#FFFFFF" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/><path d="M50 70 L50 92" stroke="${INK}" stroke-width="3"/>`, 'erzaehler');
const HOER_ICON = { stimmen: bubbles, geraeusche: bell, musik: notes, erzaehler: narrator };

/* ---------------------------------------------------------------- the reading marks (Vorlesen) */
const pauseMark = (n, h = 26) => svg(n === 2 ? 18 : 10, h, (n === 2 ? `<path d="M4 3 L4 ${h - 3} M13 3 L13 ${h - 3}"` : `<path d="M5 3 L5 ${h - 3}"`) + ` stroke="${C.codeBlue}" stroke-width="3" stroke-linecap="round"/>`, `data-d3-mark="pause${n}"`);
const upArrow = (h = 26) => svg(18, h, `<path d="M9 ${h - 3} L9 6 M3 12 L9 4 L15 12" fill="none" stroke="${C.codeGreen}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`, 'data-d3-mark="up"');
/** a hairpin: opening (louder) or closing (softer) */
const hairpin = (louder, w = 34, h = 20) => svg(w, h, louder ? `<path d="M3 ${f1(h / 2)} L${w - 3} 3 M3 ${f1(h / 2)} L${w - 3} ${h - 3}" stroke="${C.codePurple}" stroke-width="3" stroke-linecap="round"/>` : `<path d="M3 3 L${w - 3} ${f1(h / 2)} L3 ${h - 3}" fill="none" stroke="${C.codePurple}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`, `data-d3-mark="${louder ? 'louder' : 'softer'}"`);
const stressLine = (w = 34, h = 20) => svg(w, h, `<text x="${f1(w / 2)}" y="${h - 7}" text-anchor="middle" font-family="Nunito, sans-serif" font-weight="800" font-size="13" fill="${INK}">Wort</text><path d="M3 ${h - 3} L${w - 3} ${h - 3}" stroke="${T.coral}" stroke-width="3" stroke-linecap="round"/>`, 'data-d3-mark="stress"');

/* ---------------------------------------------------------------- stars, ticks, the figure, the islands */
const starPath = (cx, cy, r) => Array.from({ length: 10 }, (_, i) => { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.45 : r; return `${i ? 'L' : 'M'}${f1(cx + rr * Math.cos(a))} ${f1(cy + rr * Math.sin(a))}`; }).join(' ') + ' Z';
const star = (px = 30) => svg(px, px, `<path d="${starPath(px / 2, px / 2 + 1, px / 2 - 2)}" fill="#FFFFFF" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>`, 'data-d3-star="1"');
/** a figure outline with a thought bubble (top right) and a heart on its chest, w x h */
function figure(w, h) {
  // a broad figure: the heart on its chest is big enough for one written word, the thought bubble for a small drawing
  const cx = w * 0.3, hr = w * 0.1, hcy = h * 0.2;
  const bodyTop = hcy + hr + 8, foot = h - 4;
  const fig = `<circle cx="${f1(cx)}" cy="${f1(hcy)}" r="${f1(hr)}" fill="#FFFFFF" stroke="${INK}" stroke-width="3"/>` +
    `<path d="M${f1(cx - w * 0.27)} ${f1(foot)} L${f1(cx - w * 0.22)} ${f1(bodyTop + 14)} C${f1(cx - w * 0.21)} ${f1(bodyTop)} ${f1(cx + w * 0.21)} ${f1(bodyTop)} ${f1(cx + w * 0.22)} ${f1(bodyTop + 14)} L${f1(cx + w * 0.27)} ${f1(foot)} Z" fill="#FFFFFF" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>`;
  const hx = cx, hy = bodyTop + (foot - bodyTop) * 0.34, hs = w * 0.36;
  const heart = `<path d="M${f1(hx)} ${f1(hy + hs * 0.42)} C${f1(hx - hs * 0.6)} ${f1(hy)} ${f1(hx - hs * 0.5)} ${f1(hy - hs * 0.42)} ${f1(hx)} ${f1(hy - hs * 0.18)} C${f1(hx + hs * 0.5)} ${f1(hy - hs * 0.42)} ${f1(hx + hs * 0.6)} ${f1(hy)} ${f1(hx)} ${f1(hy + hs * 0.42)} Z" fill="${T.coralSoft}" stroke="${C.codeRed}" stroke-width="3" stroke-linejoin="round"/>`;
  const bx = w * 0.5, by = 4, bw = w * 0.48, bh = h * 0.2;
  const thought = `<ellipse cx="${f1(bx + bw / 2)}" cy="${f1(by + bh / 2)}" rx="${f1(bw / 2)}" ry="${f1(bh / 2)}" fill="#FFFFFF" stroke="${INK}" stroke-width="3"/>` +
    `<circle cx="${f1(bx + bw * 0.12)}" cy="${f1(by + bh + 8)}" r="6" fill="#FFFFFF" stroke="${INK}" stroke-width="2.5"/><circle cx="${f1(cx + hr + 8)}" cy="${f1(hcy - hr * 0.7)}" r="4" fill="#FFFFFF" stroke="${INK}" stroke-width="2.5"/>`;
  return { svg: svg(w, h, fig + heart + thought, 'data-d3-figure="1"'), heart: { x: hx, y: hy, s: hs }, bubble: { x: bx, y: by, w: bw, h: bh } };
}
/** the islands of the learning map: six blobs in the sea of a w x h map, with the centre of each (for its label) */
const ISLE_AT = [[0.17, 0.25], [0.5, 0.18], [0.83, 0.25], [0.17, 0.72], [0.5, 0.8], [0.83, 0.72]];
function islands(w, h) {
  const rx = w * 0.15, ry = h * 0.17;
  const blob = (cx, cy, i) => { const pts = Array.from({ length: 12 }, (_, k) => { const a = k * Math.PI / 6, j = 1 + 0.08 * Math.sin(k * 2.3 + i); return [cx + rx * j * Math.cos(a), cy + ry * j * Math.sin(a)]; });
    return `<path d="M${pts.map((p) => f1(p[0]) + ' ' + f1(p[1])).join(' L')} Z" fill="#FFFFFF" stroke="${INK}" stroke-width="3" stroke-linejoin="round" data-d3-isle="${i}"/>`; };
  const sea = `<rect x="1" y="1" width="${f1(w - 2)}" height="${f1(h - 2)}" rx="14" fill="${T.tealSoft}" stroke="${T.teal}" stroke-width="2"/>`;
  const waves = [[0.33, 0.48], [0.66, 0.48], [0.5, 0.5]].map(([x, y]) => `<path d="M${f1(x * w - 16)} ${f1(y * h)} q8 -7 16 0 q8 7 16 0" fill="none" stroke="${T.teal}" stroke-width="2" stroke-linecap="round"/>`).join('');
  const centres = ISLE_AT.map(([x, y]) => ({ x: x * w, y: y * h, rx, ry }));
  return { svg: svg(w, h, sea + waves + centres.map((c, i) => blob(c.x, c.y, i)).join(''), 'data-d3-map="1"'), centres };
}
/** a little paint swatch for the map key */
const swatch = (fill, px = 22) => svg(px, px, `<rect x="1.5" y="1.5" width="${px - 3}" height="${px - 3}" rx="4" fill="${fill}" stroke="${INK}" stroke-width="2"/>`, 'data-d3-swatch="1"');

module.exports = { svg, f1, KIND_ICON, SOURCE_ICON, HOER_ICON, pauseMark, upArrow, hairpin, stressLine, star, figure, islands, swatch, bulb, tool, sign };
