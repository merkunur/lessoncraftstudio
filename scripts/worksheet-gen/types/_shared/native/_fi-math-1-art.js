/**
 * _fi-math-1-art.js: the drawings batch fi-math-1 needs besides the library (fix round of 25 December 2026): a child with both arms
 * straight up, the evening sun in the window of two bedroom scenes, an articulated lorry, a jigsaw of many pieces, a shoe box.
 * They stand on the Finnish pages only; the shared scenes of the other languages stay as they are.
 */
'use strict';
const INK = '#3A3330';
const svg = (w, h, vb, inner, attr = '') => `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="${vb}" data-lcs-prim="sk-art" style="display:block;flex-shrink:0"${attr}>${inner}</svg>`;
const st = (w = 2.4) => `stroke="${INK}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;

/** the child of the movement pictures with both arms straight up; the frame is that of SK.move */
const stretch = (w, h, v) => {
  const { kid } = require('./_sv-lit-k-art.js'), vw = Math.max(170, Math.min(300, 160 * w / h)), H = vw * h / w, r = (x) => Math.round(x * 10) / 10;
  const inner = `<rect width="300" height="${r(H)}" fill="#F7EEDD"/><rect y="${r(H - 26)}" width="300" height="26" fill="#E1CFAE"/><path d="M0 ${r(H - 26)} H300" stroke="#C9B48C" stroke-width="2"/>` +
    kid(v, { x: 150, y: H - 10, s: 1.42, la: [-13, -10, -14, -27], ra: [13, -10, 14, -27] }) + [104, 196].map((x) => `<path d="M${x} ${r(H - 74)} v-26 M${x - 6} ${r(H - 92)} L${x} ${r(H - 101)} L${x + 6} ${r(H - 92)}" fill="none" stroke="#F2784B" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`).join('');
  return `<div style="width:${w}px;height:${h}px;border-radius:7px;overflow:hidden;line-height:0">${svg(w, h, `${r(150 - vw / 2)} 0 ${r(vw)} ${r(H)}`, inner)}</div>`;
};

/** the bedroom of the evening: the window with the setting sun stands where the shared scene has a moon */
const SUN = `<g><rect x="5" y="6" width="40" height="38" rx="3" fill="#B07A4E" stroke="${INK}" stroke-width="1.6"/><rect x="9" y="10" width="32" height="30" fill="#F6B27E"/><rect x="9" y="10" width="32" height="10" fill="#F9CE9C"/><circle cx="25" cy="33" r="8.5" fill="#F0692F"/><path d="M9 34 Q20 29 41 34 V40 H9 Z" fill="#5C8A5A"/><path d="M25 10 V40 M9 25 H41" stroke="#B07A4E" stroke-width="2.2"/><rect x="9" y="10" width="32" height="30" fill="none" stroke="${INK}" stroke-width="1.2"/></g>`;
const evening = (scene) => {
  const m = /<path d="M[^"]*A12,12 0 1 0[^>]*>/, story = /data-swk-scene="j-histoire/.test(scene);
  if (!m.test(scene)) throw new Error('fi-math-1: the evening scene has no moon to replace');
  return scene.replace(m, `<g transform="translate(${story ? '-20 -25' : '88 -20'})">${SUN}</g>`);
};

/** an articulated lorry: tractor, joint, long trailer */
const lorry = (px) => {
  const wheel = (x) => `<circle cx="${x}" cy="66" r="8.4" fill="#2F3338" ${st(1.8)}/><circle cx="${x}" cy="66" r="3.8" fill="#C9CFD4"/>`;
  return svg(px, Math.round(px * 0.42), '0 0 200 84', `<ellipse cx="100" cy="75" rx="94" ry="4" fill="#E3DCD0"/><rect x="4" y="12" width="132" height="44" rx="3" fill="#E9EEF2" ${st()}/><path d="M4 40 H136 V52 Q136 56 132 56 H8 Q4 56 4 52 Z" fill="#2F7DC4" ${st()}/><path d="M26 13 V39 M48 13 V39 M70 13 V39 M92 13 V39 M114 13 V39" stroke="#C3CDD5" stroke-width="2"/><rect x="6" y="56" width="134" height="6" fill="#4A5058" ${st(1.6)}/><rect x="134" y="56" width="58" height="8" fill="#4A5058" ${st(1.6)}/><path d="M146 58 V24 Q146 18 152 18 H172 Q178 18 180 23 L188 40 Q193 41 193 46 V58 Z" fill="#D9483B" ${st()}/><path d="M160 24 H172 Q175 24 176 27 L181 39 H160 Z" fill="#CFE8F5" ${st(1.8)}/><path d="M156 18 V58" stroke="#A93226" stroke-width="1.6"/><rect x="186" y="47" width="7" height="6" rx="1.5" fill="#FFE08A" ${st(1.4)}/><path d="M162 44 h7" ${st(2)}/><path d="M142 18 V56" stroke="#7D858C" stroke-width="4" stroke-linecap="round"/>${wheel(20)}${wheel(39)}${wheel(58)}${wheel(150)}${wheel(180)}`);
};

/** a jigsaw of many pieces: a picture of a lake, cut in 6 x 4, one piece still beside it */
const jigsaw = (px) => {
  const X = 6, Y = 4, s = 24, x0 = 5, y0 = 5, W = X * s, H = Y * s; let cut = '';
  const tab = (x, y, vert, out) => { const k = s / 24, o = out ? 1 : -1; return vert ? `M${x} ${y} v${8 * k} c${o * 10 * k} ${-5 * k} ${o * 10 * k} ${13 * k} 0 ${8 * k} V${y + s}` : `M${x} ${y} h${8 * k} c${-5 * k} ${o * 10 * k} ${13 * k} ${o * 10 * k} ${8 * k} 0 H${x + s}`; };
  for (let c = 1; c < X; c++) for (let r = 0; r < Y; r++) cut += tab(x0 + c * s, y0 + r * s, true, (c + r) % 2);
  for (let r = 1; r < Y; r++) for (let c = 0; c < X; c++) cut += tab(x0 + c * s, y0 + r * s, false, (c + r) % 2);
  const pic = `<rect x="${x0}" y="${y0}" width="${W}" height="${H}" fill="#BFE3F5"/><circle cx="${x0 + 118}" cy="${y0 + 20}" r="11" fill="#F7C948"/><path d="M${x0} ${y0 + 50} L${x0 + 26} ${y0 + 26} L${x0 + 48} ${y0 + 44} L${x0 + 74} ${y0 + 22} L${x0 + 104} ${y0 + 46} L${x0 + W} ${y0 + 36} V${y0 + 58} H${x0} Z" fill="#5FA35A"/><rect x="${x0}" y="${y0 + 56}" width="${W}" height="${H - 56}" fill="#3F8FC9"/><path d="M${x0 + 8} ${y0 + 86} h22 M${x0 + 96} ${y0 + 88} h28 M${x0 + 116} ${y0 + 68} h16" stroke="#BFE3F5" stroke-width="2.6" stroke-linecap="round"/><path d="M${x0 + 44} ${y0 + 76} H${x0 + 88} L${x0 + 80} ${y0 + 86} H${x0 + 52} Z" fill="#C9503E"/><path d="M${x0 + 66} ${y0 + 74} V${y0 + 40} L${x0 + 86} ${y0 + 72} Z" fill="#FFFFFF"/>`;
  return svg(px, Math.round(px * 116 / 154), '0 0 154 116', `<defs><clipPath id="fyj"><rect x="${x0}" y="${y0}" width="${W}" height="${H}"/></clipPath></defs><g clip-path="url(#fyj)">${pic}<path d="${cut}" fill="none" stroke="#33505F" stroke-width="1.5"/></g><rect x="${x0}" y="${y0}" width="${W}" height="${H}" fill="none" ${st(2.2)}/>`);
};
module.exports = { stretch, evening, lorry, jigsaw };
