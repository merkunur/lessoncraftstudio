/**
 * _fi-lit-1-merkit.js: signs and small drawings of the Finnish 1. luokka pages (Batch fi-lit-1), taken over from the accepted pages of
 * no-lit-1 (_no-lit-1-sider-b.js, no-lit-1-new.js), with Finnish keys. A finished book carries a star, never a tick.
 */
'use strict';
const X = require('./_fi-lit-1-kit.js');
const { T } = X, ink = T.ink, f0 = `fill="none" stroke="${ink}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"`;
const svgBox = (svg, w, h, attrs = '') => `<div data-dk-box${attrs} style="line-height:0;flex-shrink:0;width:${w}px;height:${h}px;overflow:hidden">${svg}</div>`;
const rit = (s, w = 40, h = 40, vb = '0 0 40 40') => `<svg width="${w}" height="${h}" viewBox="${vb}" style="display:block">${s}</svg>`;
const line = `fill="none" stroke="${T.ink}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"`;
const TEGN = {
  korva: rit(`<path d="M13 16 C13 7 28 6 28 17 C28 24 21 24 21 30 C21 35 14 36 13 30" ${line}/><path d="M17 17 C17 12 24 12 24 17 C24 20 20 20 20 23" ${line}/>`),
  kasi: rit(`<path d="M12 36 V19 M12 21 V10 M17 20 V6 M22 20 V6 M27 20 V9 M27 20 C27 30 25 36 25 36 M12 24 L7 19" ${line}/>`),
  palikat: rit(`<rect x="5" y="24" width="14" height="10" ${line}/><rect x="21" y="24" width="14" height="10" ${line}/><rect x="13" y="12" width="14" height="10" ${line}/>`),
  kysy: rit(`<path d="M13 14 C13 5 28 6 27 15 C27 21 20 21 20 27" ${line}/><circle cx="20" cy="34" r="2" fill="${T.ink}"/>`),
  lisaa: rit(`<path d="M20 8 V32 M8 20 H32" ${line}/>`),
  muu: rit(`<path d="M6 30 H16 C24 30 24 10 34 10 M34 10 L28 5 M34 10 L28 16" ${line}/>`),
  uudelleen: rit(`<path d="M31 14 A13 13 0 1 0 33 22" ${line}/><path d="M32 5 V14 H23" ${line}/>`),
  sana: rit(`<path d="M20 10 C15 6 8 6 5 8 V32 C9 30 15 30 20 34 C25 30 31 30 35 32 V8 C31 6 25 6 20 10 V34" ${line}/><path d="M24 16 H31 M24 21 H31" ${line}/>`),
  kuka: rit(`<circle cx="20" cy="13" r="7" ${line}/><path d="M7 35 C8 24 32 24 33 35" ${line}/>`),
  kiinni: rit(`<rect x="9" y="5" width="22" height="30" rx="2" fill="${T.tealSoft}" stroke="${T.ink}" stroke-width="2.4"/><path d="M14 5 V35" ${line}/>`),
  auki: rit(`<path d="M20 11 C15 7 8 7 4 9 V31 C9 29 15 29 20 33 C25 29 31 29 36 31 V9 C32 7 25 7 20 11 V33" ${line}/>`),
  luettu: rit(`<rect x="9" y="5" width="22" height="30" rx="2" fill="${T.tealSoft}" stroke="${T.ink}" stroke-width="2.4"/><path d="M20 11 L22.6 17 L29 17.6 L24.2 21.8 L25.6 28 L20 24.8 L14.4 28 L15.8 21.8 L11 17.6 L17.4 17 Z" fill="${T.coral}"/>`),
  esine: rit(`<path d="M8 14 L20 8 L32 14 V28 L20 34 L8 28 Z M8 14 L20 20 L32 14 M20 20 V34" ${line}/>`),
  paikka: rit(`<path d="M20 36 C12 25 9 20 9 15 A11 11 0 0 1 31 15 C31 20 28 25 20 36 Z" ${line}/><circle cx="20" cy="15" r="4" ${line}/>`),
  miksi: rit(`<path d="M20 34 C6 24 5 18 5 14 A8 8 0 0 1 20 11 A8 8 0 0 1 35 14 C35 18 34 24 20 34 Z" ${line}/>`),
  sarja: rit(`<rect x="4" y="6" width="32" height="28" ${line}/><path d="M20 6 V34" ${line}/><path d="M7 10 H17 V17 H12 L9 21 V17 H7 Z" ${line}/><path d="M23 10 H33 V17 H30 V21 L27 17 H23 Z" ${line}/>`),
};
const MED = { kuvakirja: { html: (s) => TEGN.auki.replace('width="40" height="40"', `width="${s}" height="${s}"`), n: 'kuvakirja' }, äänikirja: { html: (s) => rit(`<path d="M7 24 V20 A13 13 0 0 1 33 20 V24" ${line}/><rect x="4" y="22" width="7" height="12" rx="3" fill="${T.tealSoft}" stroke="${T.ink}" stroke-width="2.4"/><rect x="29" y="22" width="7" height="12" rx="3" fill="${T.tealSoft}" stroke="${T.ink}" stroke-width="2.4"/>`, s, s), n: 'äänikirja' }, elokuva: { html: (s) => rit(`<rect x="4" y="8" width="32" height="22" rx="2" fill="${T.tealSoft}" stroke="${T.ink}" stroke-width="2.4"/><path d="M17 14 L25 19 L17 24 Z" fill="${T.coral}"/><path d="M14 35 H26" ${line}/>`, s, s), n: 'elokuva' }, sarjakuva: { html: (s) => TEGN.sarja.replace('width="40" height="40"', `width="${s}" height="${s}"`), n: 'sarjakuva' } };
const COL = ['#E4572E', '#2E86AB', '#F2B134', '#5BA66C', '#8E6BBF'];
const bok = (x, y, w, h, c, extra = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="${c}" stroke="${ink}" stroke-width="2.4"/><path d="M${x + 7} ${y} V${y + h}" stroke="${ink}" stroke-width="1.6"/>${extra}`;
const hylle = `<rect x="8" y="10" width="84" height="98" rx="3" fill="#D9A866" stroke="${ink}" stroke-width="2.6"/><rect x="14" y="16" width="72" height="38" fill="#F7EBD5"/><rect x="14" y="62" width="72" height="40" fill="#F7EBD5"/>${[0, 1, 2, 3, 4].map((i) => bok(17 + i * 13, 22 + (i % 2) * 4, 11, 32 - (i % 2) * 4, COL[i])).join('')}${[0, 1, 3].map((i) => bok(17 + i * 13, 68 + (i % 2) * 4, 11, 34 - (i % 2) * 4, COL[(i + 2) % 5])).join('')}`;
const barn = (x, y, s, c, h) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-17 52 C-17 26 17 26 17 52 V62 H-17 Z" fill="${c}" stroke="${ink}" stroke-width="2.4"/><circle cx="0" cy="12" r="15" fill="#F3C9A5" stroke="${ink}" stroke-width="2.4"/><path d="M-16 11 C-15 -9 15 -9 16 11 C9 2 -6 2 -16 11 Z" fill="${h}" stroke="${ink}" stroke-width="2.2"/><circle cx="-5" cy="13" r="1.7" fill="${ink}"/><circle cx="6" cy="13" r="1.7" fill="${ink}"/><path d="M-4 19 Q1 23 6 19" fill="none" stroke="${ink}" stroke-width="2" stroke-linecap="round"/></g>`;
const STEG = [
  `${hylle}${barn(124, 44, 1, '#2E86AB', '#6B4226')}<path d="M108 82 L88 74" stroke="${ink}" stroke-width="7" stroke-linecap="round"/><path d="M108 82 L88 74" stroke="#F3C9A5" stroke-width="3.6" stroke-linecap="round"/>${bok(70, 66, 16, 24, COL[0])}`,
  `${barn(116, 14, 1, '#5BA66C', '#3A2A20')}${barn(30, 34, .9, '#2E86AB', '#6B4226')}<rect x="6" y="78" width="138" height="32" rx="3" fill="#D9A866" stroke="${ink}" stroke-width="2.6"/>${bok(60, 62, 34, 16, COL[0])}<path d="M78 40 V56 M71 49 L78 57 L85 49" stroke="${T.coral}" stroke-width="3.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,
  `<path d="M18 108 C12 60 40 44 74 44 C110 44 138 60 132 108 Z" fill="#F2B134" stroke="${ink}" stroke-width="2.6"/>${barn(75, 22, 1.05, '#2E86AB', '#6B4226')}<path d="M75 78 C64 70 50 70 42 74 V98 C52 94 64 94 75 102 C86 94 98 94 108 98 V74 C100 70 86 70 75 78 Z M75 78 V102" fill="#FFFFFF" stroke="${ink}" stroke-width="2.6" stroke-linejoin="round"/><path d="M42 98 V102 C52 98 64 98 75 106 C86 98 98 98 108 102 V98" fill="${COL[0]}" stroke="${ink}" stroke-width="2"/>`,
  `<rect x="70" y="16" width="72" height="92" rx="4" fill="#BFE0F2" stroke="${ink}" stroke-width="2.6"/><rect x="80" y="44" width="52" height="16" rx="3" fill="${ink}"/><path d="M106 26 V36 M100 32 L106 38 L112 32" stroke="${T.coral}" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>${barn(30, 40, 1, '#2E86AB', '#6B4226')}<g transform="rotate(-10 76 56)">${bok(58, 46, 34, 18, COL[0])}</g><path d="M46 80 L62 64" stroke="${ink}" stroke-width="7" stroke-linecap="round"/><path d="M46 80 L62 64" stroke="#F3C9A5" stroke-width="3.6" stroke-linecap="round"/>`,
];
const stegbilde = (k, w) => svgBox(`<svg width="${w}" height="${Math.round(w * 0.78)}" viewBox="0 0 150 117" data-lcs-prim="sk-art" data-no-bibl="${k}">${STEG[k]}</svg>`, w, Math.round(w * 0.78));
const TG = {
  tegne: `<path d="M10 34 L13 25 L31 7 L37 13 L19 31 Z" fill="#F2B134" stroke="${ink}" stroke-width="2.2" stroke-linejoin="round"/><path d="M10 34 L13 25 L19 31 Z" fill="#F3C9A5" stroke="${ink}" stroke-width="2.2" stroke-linejoin="round"/><path d="M5 39 H30" ${f0}/>`,
  'spille teater': `<path d="M5 9 C12 13 20 13 26 9 C28 24 24 32 16 34 C8 32 3 24 5 9 Z" fill="#8CCB9B" stroke="${ink}" stroke-width="2.2"/><circle cx="12" cy="18" r="1.8" fill="${ink}"/><circle cx="20" cy="18" r="1.8" fill="${ink}"/><path d="M10 24 Q16 30 22 24" ${f0}/><path d="M29 14 C33 14 36 13 39 12 C41 26 38 35 29 38 C26 37 24 36 22 34" ${f0}/>`,
  synge: `<path d="M15 32 V9 L34 5 V28" ${f0}/><ellipse cx="11" cy="32" rx="5.5" ry="4.4" fill="${T.coral}" stroke="${ink}" stroke-width="2.2"/><ellipse cx="30" cy="28" rx="5.5" ry="4.4" fill="${T.coral}" stroke="${ink}" stroke-width="2.2"/>`,
  bygge: `<rect x="4" y="24" width="15" height="12" fill="#2E86AB" stroke="${ink}" stroke-width="2.2"/><rect x="21" y="24" width="15" height="12" fill="#F2B134" stroke="${ink}" stroke-width="2.2"/><path d="M12 24 L20 8 L28 24 Z" fill="#E4572E" stroke="${ink}" stroke-width="2.2" stroke-linejoin="round"/>`,
  danse: `<circle cx="22" cy="7" r="5" fill="#F3C9A5" stroke="${ink}" stroke-width="2.2"/><path d="M21 12 L18 24 M18 24 L8 36 M18 24 L29 28 L31 38 M20 15 L8 10 M20 15 L33 18 L38 10" ${f0}/>`,
};
const signSvg = (k, s) => `<svg width="${s}" height="${s}" viewBox="0 0 42 42" data-lcs-prim="sk-art" style="display:block">${TG[k]}</svg>`;
const stjerne = (s = 34) => `<svg width="${s}" height="${s}" viewBox="0 0 20 20" data-lc-open="1"><path d="M10 1.8 L12.5 7.2 L18.4 7.9 L14 11.9 L15.2 17.8 L10 14.8 L4.8 17.8 L6 11.9 L1.6 7.9 L7.5 7.2 Z" fill="#FFFFFF" stroke="${ink}" stroke-width="1.2" stroke-linejoin="round"/></svg>`;

module.exports = { TEGN, MED, STEG, stegbilde, TG, signSvg, stjerne, rit, line, svgBox };
