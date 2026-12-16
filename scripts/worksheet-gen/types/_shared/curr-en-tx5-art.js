/**
 * curr-en-tx5-art.js — the pictures the library does not have, drawn for the English Texas batch TX5 (review TX5,
 * 2026-12-16) in the library's flat colour style (no outlines, two or three tones a shape, a soft shadow): the uses of
 * rocks for K-850 (a stone wall, stepping stones over a creek, a rock holding papers down, a ring of stones around a
 * campfire), a symbol of what each person did for K-851 (a covered wagon for Austin, a sailing ship for Columbus (the
 * library's ship is an ocean liner), a quill and a signed paper for Navarro; Washington takes the library's flag), a milk carton for K-853 and a close-up nose for
 * G3-954 (the library's nose is a whole child touching it, its ear and eye are close-ups). No faces: a symbol, never a
 * made-up portrait.
 *
 * A bank names one as 'tx5art:<name>=<what the teacher calls it>'; curr-en-tx5.js draws it inline (an svg at the size the
 * library picture would have) wherever the TX4 parts would draw a library picture.
 */
'use strict';

const S = {};
const shadow = (cx, cy, rx, ry = 7) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="#000" opacity="0.10"/>`;
/** one rounded stone (a lit top-left face and a darker lower-right) */
const stone = (x, y, w, h, base = '#9AA0A6', dark = '#7C8288', light = '#B9BEC3', r = 7) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${dark}"/>` +
  `<rect x="${x}" y="${y}" width="${w - 4}" height="${h - 4}" rx="${r}" fill="${base}"/>` +
  `<rect x="${x + 4}" y="${y + 3}" width="${Math.max(4, w * 0.45)}" height="${Math.max(3, h * 0.22)}" rx="${Math.min(r, h * 0.11)}" fill="${light}" opacity="0.8"/>`;

/* ---------------------------------------------------------------- K-850: the uses of rocks */
S['stone-wall'] = () => {
  const rows = [
    [[14, 46], [64, 40], [108, 50], [162, 26]],
    [[14, 30], [48, 52], [104, 40], [148, 40]],
    [[14, 50], [68, 36], [108, 44], [156, 32]],
    [[14, 38], [56, 48], [108, 36], [148, 40]],
    [[14, 44], [62, 42], [108, 50], [162, 26]],
  ];
  const tones = [['#A3A8AD', '#80868C', '#C4C8CC'], ['#9C9387', '#7B7368', '#BDB5AA'], ['#8F969C', '#6F767C', '#B3B8BD']];
  let k = 0, g = '';
  rows.forEach((r, i) => r.forEach(([x, w]) => { const t = tones[k++ % 3]; g += stone(x, 26 + i * 28, w - 4, 25, ...t, 6); }));
  return shadow(100, 170, 92, 8) + g +
    // grass tufts at the foot of the wall
    `<path d="M10 168 q6 -14 10 0 q4 -12 8 0 q5 -10 9 0z M150 168 q6 -14 10 0 q4 -12 8 0 q5 -10 9 0z M80 168 q5 -11 9 0 q4 -9 7 0z" fill="#6BAF4F"/>`;
};
S['stepping-stones'] = () =>
  // the banks, the creek between them, flat stones across it (a rounded scene)
  `<defs><clipPath id="tx5ss"><rect x="4" y="36" width="192" height="150" rx="22"/></clipPath></defs><g clip-path="url(#tx5ss)"><path d="M0 40 H200 V78 Q150 70 100 80 T0 76z" fill="#8CC56B"/>` +
  `<path d="M0 150 Q60 142 110 152 T200 148 V190 H0z" fill="#8CC56B"/>` +
  `<path d="M0 76 Q50 70 100 80 T200 78 V148 Q150 142 110 152 T0 150z" fill="#5DADE2"/>` +
  `<path d="M18 100 q12 -5 24 0 M120 96 q12 -5 24 0 M60 132 q12 -5 24 0 M150 128 q10 -4 20 0" stroke="#AED6F1" stroke-width="4" fill="none" stroke-linecap="round"/>` +
  [[30, 128, 22, 10], [72, 112, 22, 10], [116, 118, 22, 10], [158, 102, 20, 9]].map(([cx, cy, rx, ry]) =>
    `<ellipse cx="${cx}" cy="${cy + 4}" rx="${rx}" ry="${ry}" fill="#6F767C"/><ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="#A3A8AD"/><ellipse cx="${cx - 6}" cy="${cy - 3}" rx="${rx * 0.4}" ry="${ry * 0.3}" fill="#C9CDD1"/>`).join('') + '</g>';
S.paperweight = () =>
  shadow(100, 168, 84, 8) +
  // a stack of papers, the top sheet with lines of writing, a rock on top; the wind lifts a corner
  `<path d="M22 132 L150 118 L180 150 L50 166z" fill="#D9D4C7"/>` +
  `<path d="M24 124 L152 110 L182 142 L52 158z" fill="#ECE8DD"/>` +
  `<path d="M26 116 L154 102 L184 134 L54 150z" fill="#FBFAF5"/>` +
  `<path d="M154 102 L184 134 L172 112z" fill="#E2DDD0"/>` +
  `<path d="M52 122 L130 113 M58 130 L148 120 M64 138 L120 132" stroke="#B8C4D6" stroke-width="3" stroke-linecap="round"/>` +
  `<path d="M70 118 Q72 84 104 78 Q140 76 146 106 Q148 128 110 132 Q76 136 70 118z" fill="#7C8288"/>` +
  `<path d="M72 114 Q74 86 104 82 Q136 80 140 104 Q140 122 108 126 Q78 128 72 114z" fill="#9AA0A6"/>` +
  `<path d="M86 96 Q96 86 112 88" stroke="#C4C8CC" stroke-width="7" stroke-linecap="round" fill="none"/>` +
  `<path d="M14 64 Q40 56 62 66 M22 82 Q44 76 60 84" stroke="#9EC9E8" stroke-width="5" stroke-linecap="round" fill="none"/>`;
S['fire-ring'] = () => {
  // a ring of stones seen from the front: the back half first, the fire, then the front half over the logs
  const ring = (front) => Array.from({ length: 11 }, (_, i) => {
    const a = Math.PI * (front ? i / 10 : 1 + i / 10);
    const cx = 100 + 78 * Math.cos(a), cy = 140 + 28 * Math.sin(a);
    return (front ? cy >= 140 : cy < 140) ? `<ellipse cx="${cx.toFixed(1)}" cy="${(cy + 4).toFixed(1)}" rx="15" ry="11" fill="#6F767C"/><ellipse cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" rx="15" ry="11" fill="${i % 2 ? '#A3A8AD' : '#959BA1'}"/><ellipse cx="${(cx - 4).toFixed(1)}" cy="${(cy - 4).toFixed(1)}" rx="6" ry="3" fill="#C9CDD1"/>` : '';
  }).join('');
  return shadow(100, 152, 96, 12) + ring(false) +
    `<path d="M100 18 Q144 66 138 104 Q132 136 100 138 Q68 136 62 104 Q56 68 100 18z" fill="#E8432E"/>` +
    `<path d="M100 52 Q128 86 122 112 Q118 132 100 132 Q82 132 78 112 Q74 88 100 52z" fill="#F39C2B"/>` +
    `<path d="M100 84 Q114 104 111 120 Q108 130 100 130 Q92 130 89 120 Q87 104 100 84z" fill="#F7DC6F"/>` +
    `<rect x="52" y="126" width="96" height="17" rx="8.5" fill="#7A4A2A" transform="rotate(-12 100 134)"/>` +
    `<rect x="52" y="126" width="96" height="17" rx="8.5" fill="#9A6236" transform="rotate(12 100 134)"/>` +
    ring(true);
};

/* ---------------------------------------------------------------- K-851: what each person did */
S['covered-wagon'] = () =>
  shadow(100, 170, 88, 8) +
  // the canvas top over its hoops, the wagon box, the wheels with spokes, the tongue
  `<path d="M38 118 Q34 52 70 46 Q100 40 130 46 Q166 52 162 118z" fill="#E9E1CF"/>` +
  `<path d="M38 118 Q34 52 70 46 L76 118z" fill="#D8CDB5"/>` +
  `<path d="M70 46 Q66 84 76 118 M100 42 V118 M130 46 Q134 84 124 118" stroke="#C9BC9F" stroke-width="4" fill="none"/>` +
  `<rect x="30" y="114" width="140" height="28" rx="4" fill="#9A6236"/>` +
  `<rect x="30" y="114" width="140" height="8" rx="3" fill="#B07444"/>` +
  `<path d="M170 132 L194 140" stroke="#7A4A2A" stroke-width="5" stroke-linecap="round"/>` +
  [[58, 150, 22], [146, 150, 22]].map(([cx, cy, r]) =>
    `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#5B3A22"/><circle cx="${cx}" cy="${cy}" r="${r - 5}" fill="#E9DCC4"/>` +
    Array.from({ length: 8 }, (_, i) => { const a = (i * Math.PI) / 4; return `<line x1="${cx}" y1="${cy}" x2="${(cx + (r - 5) * Math.cos(a)).toFixed(1)}" y2="${(cy + (r - 5) * Math.sin(a)).toFixed(1)}" stroke="#5B3A22" stroke-width="3"/>`; }).join('') +
    `<circle cx="${cx}" cy="${cy}" r="5" fill="#5B3A22"/>`).join('');
S['sailing-ship'] = () =>
  // the sea, a wooden hull with a raised stern, three masts with square sails (each with a red cross), a pennant
  `<path d="M6 156 Q30 148 54 156 T102 156 T150 156 T198 156 V176 H6z" fill="#5DADE2"/>` +
  `<path d="M24 128 L176 128 L160 160 L42 160z" fill="#8E5A34"/>` +
  `<path d="M24 128 L176 128 L172 136 L28 136z" fill="#A86C3E"/>` +
  `<path d="M140 128 L140 112 L178 112 L176 128z" fill="#7A4A2A"/>` +
  `<path d="M24 128 L22 116 L48 116 L48 128z" fill="#7A4A2A"/>` +
  `<circle cx="70" cy="146" r="4" fill="#4A2E1A"/><circle cx="100" cy="146" r="4" fill="#4A2E1A"/><circle cx="130" cy="146" r="4" fill="#4A2E1A"/>` +
  [[62, 54, 26, 26], [104, 30, 34, 34], [150, 60, 22, 22]].map(([x, top, half, sh]) =>
    `<rect x="${x - 2.5}" y="${top - 10}" width="5" height="${128 - top + 10}" fill="#5B3A22"/>` +
    `<path d="M${x - half} ${top} Q${x} ${top + 8} ${x + half} ${top} L${x + half - 3} ${top + sh * 1.6} Q${x} ${top + sh * 1.6 + 8} ${x - half + 3} ${top + sh * 1.6}z" fill="#F4EFE3"/>` +
    `<path d="M${x - 3} ${top + 6} h6 v${sh * 1.6 - 6} h-6z M${x - half * 0.55} ${top + sh * 0.75} h${half * 1.1} v6 h-${half * 1.1}z" fill="#D64541"/>`).join('') +
  `<path d="M104 20 L124 25 L104 30z" fill="#D64541"/>`;
S['quill-paper'] = () =>
  shadow(96, 172, 78, 8) +
  // a sheet of old paper with lines of writing and a signature, a quill in an inkpot beside it
  `<path d="M30 30 H130 Q138 30 138 38 V160 Q138 168 130 168 H30 Q22 168 22 160 V38 Q22 30 30 30z" fill="#F3E6C4"/>` +
  `<path d="M30 30 H130 Q138 30 138 38 V48 H22 V38 Q22 30 30 30z" fill="#EAD9AE"/>` +
  `<path d="M36 64 H124 M36 80 H124 M36 96 H118 M36 112 H124 M36 128 H100" stroke="#B9A67A" stroke-width="4" stroke-linecap="round"/>` +
  `<path d="M60 150 q8 -14 14 -2 q6 10 12 -4 q6 -12 12 2 q4 8 14 -2" stroke="#2E3B55" stroke-width="3.5" fill="none" stroke-linecap="round"/>` +
  `<path d="M150 150 h32 v16 q0 6 -6 6 h-20 q-6 0 -6 -6z" fill="#2E3B55"/><rect x="154" y="142" width="24" height="10" rx="3" fill="#3E4D6B"/>` +
  `<path d="M166 146 L144 70 Q136 30 180 8 Q192 46 176 80z" fill="#C9D6E3"/>` +
  `<path d="M166 146 L144 70 Q136 30 180 8 Q158 50 166 146z" fill="#9FB3C8"/>` +
  `<path d="M150 64 l12 -6 M148 82 l14 -6 M152 100 l12 -5 M170 40 l8 4 M172 60 l9 4" stroke="#7F95AC" stroke-width="2.5" stroke-linecap="round"/>` +
  `<path d="M166 148 L178 12" stroke="#5E7187" stroke-width="3" stroke-linecap="round"/>`;

/* ---------------------------------------------------------------- K-853, G3-954 */
S['milk-carton'] = () =>
  shadow(100, 186, 60, 8) +
  // a gable-top carton (drawn as big as the library's food pictures): the front face with a faint edge, the side, the roof
  // and its fin; a blue band and a drop of milk
  '<g transform="translate(-19 -20) scale(1.17)">' +
  `<path d="M58 70 L118 70 L118 172 L58 172z" fill="#FFFFFF" stroke="#C3D0DE" stroke-width="2.5"/>` +
  `<path d="M118 70 L146 58 L146 162 L118 172z" fill="#DCE6F0"/>` +
  `<path d="M58 70 L86 36 L118 70z" fill="#F2F5F9"/>` +
  `<path d="M86 36 L114 26 L146 58 L118 70z" fill="#C7D5E4"/>` +
  `<path d="M84 34 L112 24 L114 30 L86 40z" fill="#E6EDF5"/>` +
  `<path d="M58 70 L118 70 L118 76 L58 76z" fill="#E1E8F0"/>` +
  `<path d="M58 110 L118 110 L118 150 L58 150z" fill="#2E86C1"/>` +
  `<path d="M118 110 L146 100 L146 140 L118 150z" fill="#21618C"/>` +
  `<path d="M88 84 Q98 98 98 104 Q98 112 88 112 Q78 112 78 104 Q78 98 88 84z" fill="#5DADE2"/>` +
  `<text x="88" y="138" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-weight="bold" font-size="17" fill="#FFFFFF">MILK</text>` +
  '</g>';
S.nose = () =>
  // a nose seen from the front, alone (as the library draws the ear and the eye): the bridge, the round tip, the two
  // wings and the nostrils, in the peach tones of the library's ear, with a light along the bridge
  `<path d="M80 16 Q100 8 120 16 Q124 64 138 104 Q162 120 164 146 Q164 172 138 174 Q122 186 100 184 Q78 186 62 174 Q36 172 36 146 Q38 120 62 104 Q76 64 80 16z" fill="#EE9F86"/>` +
  `<path d="M80 16 Q90 11 100 10 Q96 64 90 110 Q74 124 62 140 Q52 124 62 104 Q76 64 80 16z" fill="#F5B9A3"/>` +
  `<path d="M101 20 Q105 66 110 106" stroke="#FAD5C8" stroke-width="9" stroke-linecap="round" fill="none"/>` +
  `<ellipse cx="100" cy="148" rx="32" ry="24" fill="#F3AE96"/>` +
  `<ellipse cx="92" cy="140" rx="11" ry="7" fill="#FBD9CD"/>` +
  `<path d="M52 168 Q64 156 82 168 Q76 180 60 178z" fill="#A8473A"/>` +
  `<path d="M148 168 Q136 156 118 168 Q124 180 140 178z" fill="#A8473A"/>` +
  `<path d="M42 154 Q40 132 60 118" stroke="#D9826A" stroke-width="6" stroke-linecap="round" fill="none"/>` +
  `<path d="M158 154 Q160 132 140 118" stroke="#D9826A" stroke-width="6" stroke-linecap="round" fill="none"/>`;

const NAMES = Object.keys(S);
/** 'tx5art:<name>=label' or 'tx5art:<name>' → name (null: not a drawn picture) */
const artName = (p) => { const m = /^tx5art:([a-z-]+)/.exec(String(p)); return m ? m[1] : null; };
/** the picture as an inline svg of size px (data-c3-pic keeps the bank's name, as a library picture's does) */
function artSvg(p, size, attrs = '') {
  const n = artName(p);
  if (!n || !S[n]) throw new Error('curr-en-tx5-art: no drawing ' + p);
  return `<svg xmlns="http://www.w3.org/2000/svg" class="ws-icon" viewBox="0 0 200 200" width="${size}" height="${size}" data-c3-pic="tx5art:${n}" data-tx5-art="${n}" data-lcs-prim="sk-art" style="display:block;flex-shrink:0"${attrs ? ' ' + attrs : ''}>${S[n]()}</svg>`;
}
const artBox = (p, size, attrs = '') => `<div data-dk-box style="line-height:0;flex-shrink:0">${artSvg(p, size, attrs)}</div>`;
/** a whole svg file of one drawing (for looking at it beside the library) */
const artFile = (n) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" width="400" height="400">${S[n]()}</svg>`;

module.exports = { NAMES, artName, artSvg, artBox, artFile };
