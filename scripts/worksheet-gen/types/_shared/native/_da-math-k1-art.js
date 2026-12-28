/**
 * _da-math-k1-art.js: the drawings of batch da-math-k1 (Danish matematik in 0. and 1. klasse, 2026-12-28) that no sibling batch has:
 * the Danish coins in their true relative size, the notes of 50 and 100 kr., vessels, a two-colour number word.
 * Shared drawings of the Finnish batch (stretching child, evening scene, lorry, jigsaw) are only imported.
 *
 * Coins: diameters from Danmarks Nationalbank (møntrækken): 50 øre 21.5 mm, 1 kr. 20.25, 2 kr. 24.5, 5 kr. 28.5, 10 kr. 23.35, 20 kr. 27.
 * The 1, 2 and 5 krone are silver-coloured with a hole in the middle, the 10 and 20 krone golden without one, the 50 øre copper-coloured.
 */
'use strict';
const INK = '#3A3330';
const FA = require('./_fi-math-1-art.js');
const f1 = (x) => Math.round(x * 10) / 10;
const svg = (w, h, vb, inner, attr = '') => `<svg xmlns="http://www.w3.org/2000/svg" width="${f1(w)}" height="${f1(h)}" viewBox="${vb}" data-lcs-prim="sk-art" data-dm-box style="display:block;flex-shrink:0"${attr}>${inner}</svg>`;
const txt = (x, y, s, fs, o = {}) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="${o.f || "'Baloo 2'"}" font-weight="${o.b || 700}" font-size="${fs}" fill="${o.c || INK}"${o.x || ''}>${s}</text>`;

const MM = { 0.5: 21.5, 1: 20.25, 2: 24.5, 5: 28.5, 10: 23.35, 20: 27 };
/** one coin; k = px of a millimetre, the same for every coin of a page */
function coin(v, k = 2.6) {
  if (!MM[v]) throw new Error('da-math-k1: no coin of ' + v);
  const d = MM[v] * k, silver = v === 1 || v === 2 || v === 5, cop = v === 0.5, [ring, face, edge] = silver ? ['#C9CED2', '#E6E9EB', '#6F777D'] : cop ? ['#C27B4C', '#DDA27B', '#8A4F29'] : ['#DDB54A', '#EFD27F', '#9A7622'];
  const word = v === 0.5 ? 'ØRE' : v === 1 ? 'KRONE' : 'KRONER', no = v === 0.5 ? '50' : String(v);
  const face1 = `<circle cx="50" cy="50" r="48" fill="${ring}" stroke="${edge}" stroke-width="2.6"/><circle cx="50" cy="50" r="42" fill="${face}" stroke="${edge}" stroke-width="1"/>`;
  const in1 = silver
    ? `<circle cx="50" cy="52" r="8.6" fill="#FFFFFF" stroke="${edge}" stroke-width="2.2"/>${txt(50, 40, no, 38)}${txt(50, 79, word, 14, { f: 'Nunito', b: 800 })}`
    : `${txt(50, 60, no, no.length > 1 ? 44 : 48)}${txt(50, 79, word, 14, { f: 'Nunito', b: 800 })}`;
  return svg(d, d, '0 0 100 100', face1 + in1, ` data-dm-money="${v}" data-dm-mm="${MM[v]}" role="img" aria-label="${v === 0.5 ? '50 øre' : `${v} kr.`}"`);
}
/** a note, drawn smaller than it is; h = its height in px */
const NOTE = { 50: ['#D9CBE6', '#7A5A9B', 125], 100: ['#F6DDA6', '#B9822B', 135] };
function note(v, h = 60) {
  const [f, c, mm] = NOTE[v], w = h * mm / 72, W = 100 * mm / 72;
  return svg(w, h, `0 0 ${f1(W)} 100`, `<rect x="2" y="2" width="${f1(W - 4)}" height="96" rx="5" fill="${f}" stroke="${c}" stroke-width="3"/><rect x="9" y="9" width="${f1(W - 18)}" height="82" rx="3" fill="none" stroke="${c}" stroke-width="1.4"/><path d="M14 74 Q${f1(W / 2)} 34 ${f1(W - 14)} 74 M${f1(W * 0.3)} 60 V80 M${f1(W * 0.5)} 54 V80 M${f1(W * 0.7)} 60 V80" fill="none" stroke="${c}" stroke-width="2" opacity="0.55"/>${txt(f1(W / 2), 50, `${v} kr.`, 38)}`, ` data-dm-money="${v}" role="img" aria-label="${v} kr."`);
}

/* ------------------------------------------------------------------ things to fill with water: [drawing in a box of 100 x 100, share of the room it takes] */
const st = (w = 2.6) => `stroke="${INK}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
const VES = {
  glas: `<path d="M30 12 H70 L64 90 Q63 94 58 94 H42 Q37 94 36 90 Z" fill="#EAF5FA" ${st()}/><path d="M37 24 L41 84" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round"/><path d="M36.6 84 H63.4" ${st(1.8)}/>`,
  kop: `<path d="M22 28 H70 V66 Q70 86 52 86 H40 Q22 86 22 66 Z" fill="#E98A5B" ${st()}/><path d="M70 38 Q90 36 88 54 Q86 70 69 68" fill="none" ${st(7)}/><path d="M70 38 Q90 36 88 54 Q86 70 69 68" fill="none" stroke="#E98A5B" stroke-width="3" stroke-linecap="round"/><ellipse cx="46" cy="28" rx="24" ry="6.5" fill="#F6D9C8" ${st(2.2)}/>`,
  kande: `<path d="M70 34 Q95 34 92 58 Q89 78 70 74" fill="none" ${st(9)}/><path d="M70 34 Q95 34 92 58 Q89 78 70 74" fill="none" stroke="#4F8FC4" stroke-width="4.4" stroke-linecap="round"/><path d="M24 18 L10 10 L20 30 Q18 60 16 74 Q16 94 34 94 H60 Q76 94 74 74 L70 18 Z" fill="#6FB1DE" ${st()}/><path d="M24 18 H70" ${st()}/><path d="M28 34 Q26 58 26 72" fill="none" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round" opacity="0.75"/>`,
  spand: `<path d="M14 26 Q50 -14 86 26" fill="none" ${st(3.4)}/><path d="M12 28 H88 L78 90 Q77 95 71 95 H29 Q23 95 22 90 Z" fill="#D9483B" ${st()}/><ellipse cx="50" cy="28" rx="38" ry="8.5" fill="#F0B9B2" ${st(2.4)}/><path d="M22 44 L28 84" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round" opacity="0.6"/>`,
  gryde: `<path d="M4 46 H20 M80 46 H96" ${st(9)}/><path d="M4 46 H20 M80 46 H96" stroke="#7D858C" stroke-width="4.6" stroke-linecap="round"/><path d="M14 34 H86 V78 Q86 90 74 90 H26 Q14 90 14 78 Z" fill="#A9B2B9" ${st()}/><ellipse cx="50" cy="34" rx="36" ry="8" fill="#D9DEE2" ${st(2.4)}/><path d="M24 50 V76" stroke="#FFFFFF" stroke-width="4.4" stroke-linecap="round" opacity="0.8"/>`,
  skaal: `<path d="M6 40 H94 Q92 84 62 86 V91 H38 V86 Q8 84 6 40 Z" fill="#F2C14E" ${st()}/><ellipse cx="50" cy="40" rx="44" ry="9" fill="#FBE9B9" ${st(2.4)}/><path d="M18 54 Q22 70 36 77" fill="none" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round" opacity="0.75"/>`,
  ske: `<path d="M58 44 L93 9" ${st(10)}/><path d="M58 44 L93 9" stroke="#C3CBD1" stroke-width="5" stroke-linecap="round"/><ellipse cx="38" cy="64" rx="29" ry="19" transform="rotate(-45 38 64)" fill="#DDE3E7" ${st()}/><ellipse cx="37" cy="65" rx="19" ry="11" transform="rotate(-45 37 65)" fill="#B9C3CA"/>`,
  balje: `<path d="M2 38 H98 L90 84 Q89 90 82 90 H18 Q11 90 10 84 Z" fill="#5FA35A" ${st()}/><ellipse cx="50" cy="38" rx="48" ry="11" fill="#CDE5CA" ${st(2.4)}/><path d="M12 52 L17 78" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round" opacity="0.6"/>`,
};
const vessel = (k, px) => { if (!VES[k]) throw new Error('da-math-k1: vessel ' + k); return svg(px, px, '0 0 100 100', VES[k], ` data-dm-vessel="${k}"`); };

/** an empty roll of kitchen or toilet paper: the bottom is round */
const rulle = (px) => svg(px, px, '0 0 100 100', `<path d="M28 18 V82 A22 8.5 0 0 0 72 82 V18 Z" fill="#CFA77A" ${st()}/><ellipse cx="50" cy="18" rx="22" ry="8.5" fill="#E9CDA9" ${st()}/><ellipse cx="50" cy="18" rx="16.5" ry="5.6" fill="#8E6A45" ${st(1.6)}/><path d="M28 40 L72 58 M28 64 L66 80" stroke="#B48A5C" stroke-width="2"/>`);

/** the lunch scene with Danish packed lunches: an open lunch box in place of each plate */
const madpakke = (scene) => {
  const re = /<ellipse cx="(\d+)" cy="95" rx="16"[^>]*>\s*<ellipse[^>]*>\s*<ellipse[^>]*>/g; let n = 0;
  const out = scene.replace(re, (m, x) => { n++; const X = +x - 17; return `<g transform="translate(${X} 84)"><path d="M3 5 L6 -6 H31 L34 5 Z" fill="#7FB8E0" stroke="${INK}" stroke-width="1.4" stroke-linejoin="round"/><rect x="2" y="5" width="33" height="14" rx="2.5" fill="#4F8FC4" stroke="${INK}" stroke-width="1.6"/><rect x="5" y="3.4" width="13" height="8" rx="1.6" fill="#7A4B2A" stroke="${INK}" stroke-width="1"/><path d="M6 5.6 H17" stroke="#F0B24A" stroke-width="2.6"/><path d="M21 9 L31 4 M22 11 L32 7" stroke="#EE8A2E" stroke-width="3" stroke-linecap="round"/><rect x="2" y="10.5" width="33" height="8.5" rx="2.5" fill="#4F8FC4" stroke="${INK}" stroke-width="1.4"/></g>`; });
  if (n !== 3) throw new Error('da-math-k1: the lunch scene has ' + n + ' plates'); return out;
};
/**
 * long hair hangs behind face, neck and shoulders (fix round of 28 December): the shared figure of the movement pictures draws it over
 * the chest, where red hair looks like a beard. The hair of the drawing is taken out and drawn first, in the shape it has on every other page.
 */
const haar = (html) => html.replace(/(<g transform="rotate\([^"]*\)">)((?:(?!<g ).)*)<g transform="translate\(0 (-?[\d.]+)\)"><path d="M-10\.4,-1\.9 [^"]*" fill="([^"]*)"[^>]*\/><\/g>/g, (m, g, before, hy0, c) => {
  const r = 9.6, hy = +hy0, end = hy + 2.55 * r, w = 8.2 * 1.28 + 1.5;
  return `${g}<path data-dm-hair="behind" d="M${f1(-1.02 * r)},${f1(hy - 0.3 * r)} Q${f1(-1.3 * r)},${f1(hy + 0.9 * r)} ${f1(-w)},${f1(end - 3)} Q${f1(-w * 0.55)},${f1(end + 2)} 0,${f1(end)} Q${f1(w * 0.55)},${f1(end + 2)} ${f1(w)},${f1(end - 3)} Q${f1(1.3 * r)},${f1(hy + 0.9 * r)} ${f1(1.02 * r)},${f1(hy - 0.3 * r)} Z" fill="${c}" stroke="${INK}" stroke-width="1.2" stroke-linejoin="round"/>${before}`;
});
/** the movement pictures of K-088 and K-138 */
const bevaeg = (id, w, h, v) => haar(id === 'strack' ? FA.stretch(w, h, v) : require('./_sv-lit-k-art2.js').move(id, w, h, v));
/** a stone from the ground: flat, uneven, with three facets and a shadow; the inner drawing in a box of 100 x 100 */
const STEN = `<ellipse cx="51" cy="80" rx="43" ry="6" fill="#D9D2C4"/><path d="M8 70 L17 48 L36 34 L63 31 L84 45 L94 66 L83 80 L24 81 Z" fill="#9A9EA3" stroke="${INK}" stroke-width="3.2" stroke-linejoin="round"/><path d="M17 48 L36 34 L63 31 L53 49 L29 57 Z" fill="#C9CCCF"/><path d="M63 31 L84 45 L94 66 L70 63 L53 49 Z" fill="#B0B4B8"/><path d="M29 57 L53 49 L70 63 L83 80 L24 81 Z" fill="#8A8F95"/><path d="M17 48 L29 57 L24 81 M29 57 L53 49 L63 31 M53 49 L70 63 L94 66 M70 63 L83 80" fill="none" stroke="#6B7076" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/><circle cx="40" cy="68" r="1.8" fill="#6B7076"/><circle cx="50" cy="73" r="1.5" fill="#6B7076"/><circle cx="76" cy="54" r="1.5" fill="#6B7076"/><path d="M8 70 L17 48 L36 34 L63 31 L84 45 L94 66 L83 80 L24 81 Z" fill="none" stroke="${INK}" stroke-width="3.2" stroke-linejoin="round"/>`;
const sten = (px) => svg(px, px, '0 0 100 100', STEN, ' data-dm-sten="1"');
/** Danish pancakes: thin; two lie flat on the plate, one is rolled up on top */
const pandekager = (px) => svg(px, px, '0 0 100 100', `<ellipse cx="50" cy="66" rx="47" ry="24" fill="#DDE7EC"/><ellipse cx="50" cy="64" rx="47" ry="24" fill="#FFFFFF" stroke="#8FA6B4" stroke-width="2"/><ellipse cx="50" cy="62" rx="38" ry="18" fill="#EEF3F6"/><ellipse cx="52" cy="61" rx="35" ry="16" fill="#D99A45" ${st(1.8)}/><ellipse cx="50" cy="58" rx="35" ry="16" fill="#F3C878" ${st(1.8)}/><path d="M24 60 q5 -4 10 -1 M58 68 q8 2 14 -3 M36 68 q5 2 9 0 M72 55 q4 1 6 3" fill="none" stroke="#C98436" stroke-width="2.6" stroke-linecap="round"/><g transform="rotate(-17 50 47)"><path d="M20 39 H78 Q84 47 78 56 H20 Z" fill="#F0BE68" ${st(2)}/><path d="M34 43 q5 3 10 0 M52 51 q6 2 11 -1 M64 43 q4 2 7 1" fill="none" stroke="#C98436" stroke-width="2.6" stroke-linecap="round"/><ellipse cx="20" cy="47.5" rx="6" ry="8.6" fill="#FBE3AE" ${st(1.8)}/><path d="M20 47.5 q2.6 -1.4 1 -3.6 q-3.4 -2 -4 3.4 q0.4 5.6 4.4 4.4" fill="none" stroke="#B4742A" stroke-width="1.7" stroke-linecap="round"/></g>`, ' data-dm-pandekager="1"');
/** a child walking to the other wall */
const gaa = (w, h, v) => require('./_sv-p-themes-art.js').scene('ga', w, h, v);
module.exports = { ...FA, haar, bevaeg, STEN, sten, pandekager, coin, note, MM, vessel, VES, rulle, madpakke, gaa };
