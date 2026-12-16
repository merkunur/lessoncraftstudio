/**
 * curr-en-tx7a-art.js — the drawings of the English Texas batch TX7a (2026-12-16) that the picture library does not have:
 * the two scientist tools of the pre-K page K-896 (a hand lens and a pan balance, in the library's flat colour style: no
 * outlines, two or three tones a shape, a soft shadow; the library has the ruler and the measuring cup), and the line
 * shapes a child colors (an open book for each day of K-894's reading log, a star to color, a target star).
 *
 * A bank names a drawn picture as 'x7art:<name>=<what the teacher calls it>'; curr-en-tx7a.js draws it inline (an svg at
 * the size the library picture would have) wherever a part would draw a library picture.
 */
'use strict';

const S = {};
const shadow = (cx, cy, rx, ry = 7) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="#000" opacity="0.10"/>`;

/** a hand lens: a dark handle to the lower right, a round rim, light-blue glass with a shine */
S.lens = () =>
  shadow(104, 188, 70) +
  `<g transform="rotate(45 128 128)"><rect x="112" y="112" width="32" height="86" rx="14" fill="#3A2E28"/><rect x="116" y="116" width="11" height="78" rx="6" fill="#5A4A40"/><rect x="108" y="104" width="40" height="18" rx="5" fill="#8C939A"/></g>` +
  `<circle cx="82" cy="82" r="66" fill="#4A5560"/>` +
  `<circle cx="82" cy="82" r="54" fill="#BFE3F2"/>` +
  `<circle cx="88" cy="88" r="44" fill="#D6EEF8"/>` +
  `<path d="M48 70 Q56 44 84 38" stroke="#FFFFFF" stroke-width="10" stroke-linecap="round" fill="none" opacity="0.9"/>` +
  `<circle cx="104" cy="108" r="6" fill="#FFFFFF" opacity="0.7"/>`;

/** a pan balance: a red base, a gray post, a blue beam, two yellow pans on strings, level */
S.balance = () =>
  shadow(100, 190, 76) +
  `<path d="M58 186 L142 186 L128 164 L72 164z" fill="#D2462A"/><path d="M58 186 L100 186 L100 164 L72 164z" fill="#E4572E"/>` +
  `<rect x="92" y="62" width="16" height="104" rx="4" fill="#7E8790"/><rect x="92" y="62" width="7" height="104" rx="3" fill="#9AA3AB"/>` +
  `<circle cx="100" cy="58" r="11" fill="#5C656E"/>` +
  `<rect x="18" y="52" width="164" height="12" rx="6" fill="#1F6F95"/><rect x="18" y="52" width="164" height="6" rx="3" fill="#2E86AB"/>` +
  `<path d="M30 64 L14 118 M30 64 L50 118" stroke="#5C656E" stroke-width="3"/><path d="M170 64 L150 118 M170 64 L186 118" stroke="#5C656E" stroke-width="3"/>` +
  `<path d="M6 116 L58 116 Q54 140 32 140 Q10 140 6 116z" fill="#E59F1E"/><path d="M6 116 L58 116 Q56 126 32 128 Q8 126 6 116z" fill="#F2B134"/>` +
  `<path d="M142 116 L194 116 Q190 140 168 140 Q146 140 142 116z" fill="#E59F1E"/><path d="M142 116 L194 116 Q192 126 168 128 Q144 126 142 116z" fill="#F2B134"/>`;

/** a clear measuring cup (review 2026-12-16: the library's measuring cup reads as a red mug): glass, a spout to the
 *  left, a handle to the right, water in it, red level lines up the side */
S.mcup = () =>
  shadow(98, 188, 66) +
  `<path d="M140 62 Q188 62 188 106 Q188 150 140 150 L140 130 Q168 130 168 106 Q168 82 140 82z" fill="#9ECBE0"/>` +
  `<path d="M140 62 Q188 62 188 106 L176 106 Q176 82 140 82z" fill="#B7DCEC"/>` +
  `<path d="M42 44 L16 30 Q14 40 26 52 L46 66z" fill="#C3E3F1"/>` +
  `<path d="M40 44 L152 44 L144 176 Q143 185 134 185 L58 185 Q49 185 48 176z" fill="#E2F2F9"/>` +
  `<path d="M44 110 L148 110 L144 176 Q143 185 134 185 L58 185 Q49 185 48 176z" fill="#6FBFE4"/>` +
  `<path d="M44 110 L148 110 L147.4 120 L44.6 120z" fill="#9AD3EE"/>` +
  `<rect x="36" y="38" width="120" height="10" rx="5" fill="#B5DAEA"/>` +
  [[66, 40], [90, 24], [114, 40], [138, 24], [162, 40]].map(([y, w]) => `<rect x="${y > 110 ? 58 : 56}" y="${y - 3}" width="${w}" height="6" rx="3" fill="#D2462A"/>`).join('') +
  `<path d="M128 58 L122 170" stroke="#FFFFFF" stroke-width="9" stroke-linecap="round" opacity="0.55"/>`;

/** a brown mud puddle with drops splashing up (K-893 "Max and the Mud": the puddle shows mud, not clean water) */
S['mud-puddle'] = () =>
  `<ellipse cx="100" cy="150" rx="94" ry="10" fill="#000" opacity="0.08"/>` +
  `<path d="M14 122 Q10 98 46 94 Q66 76 102 86 Q132 72 162 88 Q194 96 186 122 Q194 146 160 152 Q130 166 98 156 Q62 168 38 154 Q8 148 14 122z" fill="#6E4A2C"/>` +
  `<path d="M30 122 Q28 106 54 104 Q72 90 102 98 Q128 88 154 100 Q178 106 172 124 Q176 140 150 144 Q124 154 98 146 Q66 156 46 144 Q26 138 30 122z" fill="#8A5E37"/>` +
  `<ellipse cx="78" cy="112" rx="22" ry="6" fill="#A87A4C"/><ellipse cx="132" cy="128" rx="14" ry="4" fill="#A87A4C"/>` +
  `<path d="M58 70 Q50 56 58 46 Q66 56 58 70z" fill="#7A5232"/><path d="M98 62 Q88 44 98 30 Q108 44 98 62z" fill="#7A5232"/><path d="M140 72 Q132 58 140 48 Q148 58 140 72z" fill="#7A5232"/>` +
  `<circle cx="36" cy="80" r="5" fill="#8A5E37"/><circle cx="168" cy="74" r="6" fill="#8A5E37"/><circle cx="120" cy="44" r="4" fill="#8A5E37"/>`;

/** mud on a dog: brown splotches laid over the library's pets/dog at the same place and size (its legs, belly and cheek) */
S['mud-spots'] = () =>
  [[68, 172, 15, 11], [104, 178, 15, 10], [142, 170, 14, 10], [114, 138, 20, 12], [74, 128, 12, 9], [150, 120, 10, 8], [52, 92, 7, 5], [98, 154, 9, 6]]
    .map(([x, y, rx, ry], i) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${i % 2 ? '#6E4A2C' : '#7F5634'}" opacity="0.92"/>`).join('') +
  `<path d="M108 142 Q110 156 106 160 Q102 156 104 142z" fill="#6E4A2C"/><path d="M78 132 Q80 144 76 147 Q72 144 74 132z" fill="#7F5634"/>`;

/** line shapes to color (a child colors them; white inside, a dark line) */
S['book-outline'] = () =>
  `<path d="M100 54 Q70 36 26 40 L26 158 Q70 154 100 172 Q130 154 174 158 L174 40 Q130 36 100 54z" fill="#FFFFFF" stroke="#3B3530" stroke-width="7" stroke-linejoin="round"/>` +
  `<path d="M100 54 L100 172" stroke="#3B3530" stroke-width="6"/>`;
const starPath = 'M100 18 L122 74 L182 76 L134 112 L152 170 L100 136 L48 170 L66 112 L18 76 L78 74z';
S['star-outline'] = () => `<path d="${starPath}" fill="#FFFFFF" stroke="#3B3530" stroke-width="8" stroke-linejoin="round"/>`;
S['star-gold'] = () => `<path d="${starPath}" fill="#F2B134" stroke="#B9801A" stroke-width="8" stroke-linejoin="round"/>`;

const NAMES = Object.keys(S);
/** 'x7art:<name>=label' or 'x7art:<name>' → name (null: not a drawn picture) */
const artName = (p) => { const m = /^x7art:([a-z-]+)/.exec(String(p)); return m ? m[1] : null; };
/** the picture as an inline svg of size px (data-c3-pic keeps the bank's name, as a library picture's does) */
function artSvg(p, size, attrs = '') {
  const n = artName(p);
  if (!n || !S[n]) throw new Error('curr-en-tx7a-art: no drawing ' + p);
  return `<svg xmlns="http://www.w3.org/2000/svg" class="ws-icon" viewBox="0 0 200 200" width="${size}" height="${size}" data-c3-pic="x7art:${n}" data-x7-art="${n}" data-lcs-prim="sk-art" style="display:block;flex-shrink:0"${attrs ? ' ' + attrs : ''}>${S[n]()}</svg>`;
}
const artBox = (p, size, attrs = '') => `<div data-dk-box style="line-height:0;flex-shrink:0">${artSvg(p, size, attrs)}</div>`;
/** a whole svg file of one drawing (for looking at it beside the library) */
const artFile = (n) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" width="400" height="400">${S[n]()}</svg>`;

module.exports = { NAMES, artName, artSvg, artBox, artFile };
