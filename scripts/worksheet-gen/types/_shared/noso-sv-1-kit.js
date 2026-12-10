/**
 * noso-sv-1-kit.js — Batch NOSO-1 (Swedish NO and SO, förskoleklass and åk 1, Daily Teaching System, 2026-12-09).
 * The parts a NOSO-1 page is built from. It builds on the su-de-1 kit (its sort table, matching board, number cards and
 * yes/no rows, which carry the answer stamps the in-page checks read) and adds what a Swedish page needs: the figures
 * drawn in code (symbols), a Swedish slot for a drawing that does not exist yet («Teckning kommer: …»), free-choice rows
 * without a right answer (a guess, an observation), check lists, a Swedish teacher page and a safety line.
 *
 * A figure: { pic: 'theme/noun' } a library picture · { art: 'noun' } a page drawing (sachunterricht) ·
 *           { sym: 'name' } drawn in code (SYM below) · { slot: 'name', sv: 'word' } a drawing to make (the page waits).
 * Nothing here is read by an existing type: the su-de-1 kit is required, never changed (the code symbols and slots are
 * registered in its SVG table under keys that start with «ns:», which no German bank names).
 */
'use strict';
const S = require('./su-de-1-kit.js');
const K = S.K;
const { T, W, esc } = K;

/* ================================================================ symbols drawn in code */
/** the colours a NOSO-1 code drawing may use (svg data-lcs-prim="ns-art": qa/lints.js leaves these drawings to
 *  qa/verify-noso-sv-1.js, which fails any fill or stroke inside one that is not in this list) */
const NS_PAL = ["#2E2E33","#2F6B3A","#3A3530","#3B6FB6","#3E7D3A","#3E9A4B","#4AA3E8","#4E8A33","#5B5B5B","#5DBB63","#6B4A3A","#6B6B73","#7A2422","#7A5230","#7A9A4A","#7DB65A","#8A6A3A","#8A8276","#8B5A2B","#9B6BD8","#9CC3E6","#9FB4C4","#B5492E","#B5794A","#B5805E","#B9A27A","#B9C3CC","#BFDDF2","#BFE3F7","#C0392B","#C0504D","#C8D6E2","#C9C2B6","#CDE8C0","#D33A2C","#D9534F","#E0B44C","#E3F0FA","#E7D3B0","#E85D4A","#E9DCC2","#EEF3F7","#F08A8A","#F28C38","#F2C4B4","#F2C94C","#F2C9A8","#F3E2B5","#F3E6C8","#F4F1EA","#F4F8FB","#F5E2A8","#F6EEDF","#F7E7C6","#FFFFFF"];
const svg = (w, h, inner, name) => `<svg width="${w}" height="${h}" viewBox="0 0 100 ${Math.round(100 * h / w)}" data-lcs-prim="ns-art" data-s1-icon="${name}" xmlns="http://www.w3.org/2000/svg">${inner}</svg>`;
const INK = '#3A3530';
/** an animal track: a trail of prints (each print drawn by its function at x, y, angle) */
const toe = (x, y, r) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 1.25}" fill="${INK}"/>`;
const pawPrint = (x, y, s, narrow) => `<ellipse cx="${x}" cy="${y + 2 * s}" rx="${(narrow ? 2.6 : 3.4) * s}" ry="${2.8 * s}" fill="${INK}"/>` +
  toe(x - (narrow ? 2.2 : 3.4) * s, y - 1.6 * s, 1.15 * s) + toe(x + (narrow ? 2.2 : 3.4) * s, y - 1.6 * s, 1.15 * s) +
  toe(x - (narrow ? 0.8 : 1.2) * s, y - 3.6 * s, 1.15 * s) + toe(x + (narrow ? 0.8 : 1.2) * s, y - 3.6 * s, 1.15 * s);
const hoof = (x, y, s) => `<path d="M${x - 0.4 * s} ${y - 4 * s} C ${x - 3.4 * s} ${y - 2 * s}, ${x - 3.2 * s} ${y + 3 * s}, ${x - 0.6 * s} ${y + 4 * s} Z" fill="${INK}"/><path d="M${x + 0.4 * s} ${y - 4 * s} C ${x + 3.4 * s} ${y - 2 * s}, ${x + 3.2 * s} ${y + 3 * s}, ${x + 0.6 * s} ${y + 4 * s} Z" fill="${INK}"/>`;
const birdFoot = (x, y, s) => `<g stroke="${INK}" stroke-width="${1.1 * s}" stroke-linecap="round"><line x1="${x}" y1="${y}" x2="${x}" y2="${y - 5 * s}"/><line x1="${x}" y1="${y}" x2="${x - 3.2 * s}" y2="${y - 4 * s}"/><line x1="${x}" y1="${y}" x2="${x + 3.2 * s}" y2="${y - 4 * s}"/><line x1="${x}" y1="${y}" x2="${x}" y2="${y + 3.2 * s}"/></g>`;
const smallPrint = (x, y, s) => `<ellipse cx="${x}" cy="${y}" rx="${1.5 * s}" ry="${1.9 * s}" fill="${INK}"/>`;
const hareHind = (x, y, s) => `<ellipse cx="${x}" cy="${y}" rx="${1.8 * s}" ry="${6 * s}" fill="${INK}"/>`;
const roundPrint = (x, y, s) => `<circle cx="${x}" cy="${y}" r="${2 * s}" fill="${INK}"/>`;
const SNOW = '<rect x="0" y="0" width="100" height="100" rx="10" fill="#EEF3F7"/>';
const SYM = {
  // tracks: the trail goes up the box (the animal walked away from the child)
  'spar-rav': () => SNOW + [80, 56, 32, 8].map((y) => pawPrint(50, y + 6, 2.4, true)).join(''),
  'spar-hund': () => SNOW + [[38, 84], [62, 64], [36, 42], [64, 20]].map(([x, y]) => pawPrint(x, y, 2.6, false)).join(''),
  // the hare: two LONG hind prints side by side in front, the two small front prints one behind the other (a Y)
  'spar-hare': () => SNOW + [14, 58].map((y) => hareHind(38, y, 2.2) + hareHind(62, y, 2.2) + smallPrint(50, y + 21, 2.2) + smallPrint(50, y + 31, 2.2)).join(''),
  'spar-radjur': () => SNOW + [[42, 84], [58, 60], [42, 36], [58, 12]].map(([x, y]) => hoof(x, y, 2.4)).join(''),
  // the squirrel: four SMALL ROUND prints in a square, the front pair close together (never long like the hare's)
  'spar-ekorre': () => SNOW + [18, 60].map((y) => roundPrint(38, y, 2.3) + roundPrint(62, y, 2.3) + roundPrint(45, y + 15, 1.7) + roundPrint(55, y + 15, 1.7)).join(''),
  'spar-kraka': () => SNOW + [[44, 86], [56, 64], [44, 42], [56, 20]].map(([x, y]) => birdFoot(x, y, 2.6)).join(''),
  // the plate model (Livsmedelsverkets tallriksmodell): one half vegetables, one quarter potatoes/pasta/rice, one quarter fish/meat/eggs/beans
  tallrik: () => `<circle cx="50" cy="50" r="48" fill="#FFFFFF" stroke="#8A8276" stroke-width="2"/><circle cx="50" cy="50" r="40" fill="#FFFFFF" stroke="#C9C2B6" stroke-width="1.2"/>` +
    `<path d="M50 50 L50 10 A40 40 0 0 0 50 90 Z" fill="#CDE8C0"/><path d="M50 50 L50 10 A40 40 0 0 1 90 50 Z" fill="#F5E2A8"/><path d="M50 50 L90 50 A40 40 0 0 1 50 90 Z" fill="#F2C4B4"/>` +
    `<line x1="50" y1="10" x2="50" y2="90" stroke="#8A8276" stroke-width="1.4"/><line x1="50" y1="50" x2="90" y2="50" stroke="#8A8276" stroke-width="1.4"/>` +
    `<text x="30" y="54" font-family="Nunito,sans-serif" font-weight="800" font-size="11" text-anchor="middle" fill="${INK}">1</text><text x="68" y="36" font-family="Nunito,sans-serif" font-weight="800" font-size="11" text-anchor="middle" fill="${INK}">2</text><text x="68" y="74" font-family="Nunito,sans-serif" font-weight="800" font-size="11" text-anchor="middle" fill="${INK}">3</text>`,
  // a mushroom cut open at the side: the cap (hatt), the gills (skivor) under it, the stem (fot)
  svamp: () => `<path d="M14 48 C 14 20, 86 20, 86 48 Z" fill="#B5794A" stroke="${INK}" stroke-width="1.6"/>` +
    `<path d="M14 48 L86 48 L80 54 L20 54 Z" fill="#F3E6C8" stroke="${INK}" stroke-width="1.2"/>` + [24, 32, 40, 48, 56, 64, 72].map((x) => `<line x1="${x}" y1="48.5" x2="${x + 1}" y2="53.5" stroke="#B9A27A" stroke-width="1"/>`).join('') +
    `<path d="M41 54 L59 54 L61 92 L39 92 Z" fill="#F3E6C8" stroke="${INK}" stroke-width="1.6"/><path d="M28 93 L72 93" stroke="#7A9A4A" stroke-width="3"/>`,
  // a tree with its roots under the ground line (krona, gren, stam, rot, blad). Each part a number points at stands
  // alone (review: three numbers on one green crown fit three answers): the krona is held by a bracket round the whole
  // crown, the gren is a bare branch sticking out below the crown, the blad is ONE leaf shown enlarged beside the tree
  trad: () => `<path d="M0 72 L100 72" stroke="#8A6A3A" stroke-width="1.6"/><rect x="0" y="72" width="100" height="28" fill="#E9DCC2"/>` +
    `<path d="M37 72 L34 88 M43 72 L47 90 M39 72 L26 84 M41 72 L56 82 M38 74 L40 96" stroke="#7A5230" stroke-width="2.4" fill="none" stroke-linecap="round"/>` +
    `<path d="M36 72 L37 36 L43 36 L44 72 Z" fill="#8B5A2B"/><path d="M40 40 L28 28 M40 38 L54 26" stroke="#8B5A2B" stroke-width="3" stroke-linecap="round"/>` +
    // the bare branch: out of the trunk below the crown, with two twigs and no leaves
    `<path d="M38 52 L14 42" stroke="#8B5A2B" stroke-width="3" stroke-linecap="round"/><path d="M22 45 L18 37 M28 48 L25 41" stroke="#8B5A2B" stroke-width="1.6" stroke-linecap="round"/>` +
    `<ellipse cx="40" cy="22" rx="24" ry="16" fill="#7DB65A"/>` + [[24, 18], [34, 11], [48, 12], [56, 22], [30, 28], [48, 30]].map(([x, y]) => `<path d="M${x} ${y} q 4 -5 8 0 q -4 5 -8 0 Z" fill="#4E8A33"/>`).join('') +
    // the bracket round the whole crown (left side)
    `<path d="M18 5 Q13 5 13 10 L13 17 Q13 22 9 22 Q13 22 13 27 L13 34 Q13 39 18 39" stroke="${INK}" stroke-width="1.6" fill="none" stroke-linecap="round"/>` +
    // one leaf, enlarged in a circle on the right, a thin line from the crown
    `<line x1="64" y1="20" x2="71" y2="20" stroke="${INK}" stroke-width="1"/><circle cx="84" cy="20" r="13" fill="#FFFFFF" stroke="${INK}" stroke-width="1.4"/>` +
    `<path d="M75 26 Q80 8 94 13 Q90 30 75 26 Z" fill="#7DB65A" stroke="#4E8A33" stroke-width="1.2"/><path d="M75 26 L91 15" stroke="#4E8A33" stroke-width="1"/>`,
  // map signs
  skola: () => `<rect x="18" y="40" width="64" height="44" fill="#E7D3B0" stroke="${INK}" stroke-width="2"/><path d="M12 42 L50 18 L88 42 Z" fill="#C0504D" stroke="${INK}" stroke-width="2"/><line x1="50" y1="18" x2="50" y2="4" stroke="${INK}" stroke-width="1.6"/><path d="M50 4 L64 8 L50 12 Z" fill="#3B6FB6"/>` +
    [30, 46, 62].map((x) => `<rect x="${x}" y="50" width="9" height="9" fill="#9CC3E6" stroke="${INK}"/>`).join('') + `<rect x="44" y="66" width="12" height="18" fill="#8B5A2B"/>`,
  hem: () => `<rect x="24" y="44" width="52" height="40" fill="#F3E2B5" stroke="${INK}" stroke-width="2"/><path d="M16 46 L50 16 L84 46 Z" fill="#B5492E" stroke="${INK}" stroke-width="2"/><rect x="34" y="54" width="10" height="10" fill="#9CC3E6" stroke="${INK}"/><rect x="54" y="60" width="12" height="24" fill="#8B5A2B"/>`,
  overgang: () => `<rect x="4" y="30" width="92" height="40" fill="#5B5B5B"/>` + [12, 30, 48, 66, 84].map((x) => `<rect x="${x - 6}" y="32" width="10" height="36" fill="#FFFFFF"/>`).join(''),
  'prick-rod': () => `<circle cx="50" cy="50" r="30" fill="#D33A2C" stroke="${INK}" stroke-width="2"/>`,
  // a Swedish bus stop: a sign with a bus on a pole, and a shelter (busskur) with a bench
  hallplats: () => `<rect x="0" y="88" width="100" height="12" fill="#C9C2B6"/>` +
    `<rect x="50" y="40" width="44" height="48" fill="#BFE3F7" stroke="${INK}" stroke-width="1.6"/><rect x="46" y="33" width="52" height="8" fill="#5B5B5B"/>` +
    `<line x1="51" y1="41" x2="51" y2="88" stroke="#6B6B73" stroke-width="2.4"/><line x1="93" y1="41" x2="93" y2="88" stroke="#6B6B73" stroke-width="2.4"/><rect x="57" y="70" width="30" height="4" fill="#8B5A2B"/>` +
    `<rect x="20" y="34" width="4" height="54" fill="#6B6B73"/><rect x="3" y="4" width="38" height="32" rx="3" fill="#FFFFFF" stroke="${INK}" stroke-width="2"/>` +
    `<rect x="8" y="10" width="28" height="17" rx="3" fill="#3B6FB6"/><rect x="11" y="13" width="7" height="6" fill="#FFFFFF"/><rect x="20" y="13" width="7" height="6" fill="#FFFFFF"/><rect x="29" y="13" width="5" height="6" fill="#FFFFFF"/>` +
    `<circle cx="14" cy="28" r="3" fill="${INK}"/><circle cx="30" cy="28" r="3" fill="${INK}"/>`,
  'prick-gron': () => `<circle cx="50" cy="50" r="30" fill="#3E9A4B" stroke="${INK}" stroke-width="2"/>`,
  // the investigation: a jar of snow, the same jar later; the places
  'burk-sno': () => `<path d="M28 20 L72 20 L72 88 Q72 94 66 94 L34 94 Q28 94 28 88 Z" fill="#F4F8FB" stroke="${INK}" stroke-width="2"/><rect x="26" y="12" width="48" height="9" rx="2" fill="#B9C3CC" stroke="${INK}" stroke-width="1.6"/>` +
    `<path d="M30 46 Q38 40 46 46 Q54 40 62 46 Q68 42 70 46 L70 88 Q70 92 66 92 L34 92 Q30 92 30 88 Z" fill="#FFFFFF" stroke="#9FB4C4" stroke-width="1.2"/>` + [[38, 60], [52, 70], [60, 56], [44, 80]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2" fill="#C8D6E2"/>`).join(''),
  inne: () => `<rect x="10" y="10" width="80" height="80" rx="6" fill="#F6EEDF" stroke="${INK}" stroke-width="2"/><rect x="24" y="52" width="52" height="10" fill="#8B5A2B"/><rect x="28" y="62" width="5" height="22" fill="#8B5A2B"/><rect x="67" y="62" width="5" height="22" fill="#8B5A2B"/><path d="M40 52 L42 38 L58 38 L60 52 Z" fill="#E0B44C" stroke="${INK}" stroke-width="1.2"/>`,
  ute: () => `<rect x="10" y="10" width="80" height="80" rx="6" fill="#E3F0FA" stroke="${INK}" stroke-width="2"/><rect x="11" y="66" width="78" height="23" rx="4" fill="#FFFFFF"/><path d="M30 66 L40 34 L50 66 Z" fill="#2F6B3A"/><path d="M56 66 L68 26 L80 66 Z" fill="#2F6B3A"/>` + [[24, 24], [48, 20], [78, 44], [20, 48]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.4" fill="#FFFFFF" stroke="#9FB4C4" stroke-width="0.6"/>`).join(''),
  fonster: () => `<rect x="10" y="10" width="80" height="80" rx="4" fill="#9CC3E6" stroke="${INK}" stroke-width="2"/><line x1="50" y1="10" x2="50" y2="78" stroke="${INK}" stroke-width="3"/><line x1="10" y1="44" x2="90" y2="44" stroke="${INK}" stroke-width="3"/><rect x="6" y="78" width="88" height="10" fill="#E7D3B0" stroke="${INK}" stroke-width="1.6"/>`,
  smalt: () => `<path d="M28 20 L72 20 L72 88 Q72 94 66 94 L34 94 Q28 94 28 88 Z" fill="#F4F8FB" stroke="${INK}" stroke-width="2"/><rect x="26" y="12" width="48" height="9" rx="2" fill="#B9C3CC" stroke="${INK}" stroke-width="1.6"/><path d="M30 64 L70 64 L70 88 Q70 92 66 92 L34 92 Q30 92 30 88 Z" fill="#BFDDF2"/>`,
  // senses
  nasa: () => `<path d="M50 14 C 44 34, 30 58, 30 70 C 30 80, 40 82, 46 78 C 48 84, 52 84, 54 78 C 60 82, 70 80, 70 70 C 70 58, 56 34, 50 14 Z" fill="#F2C9A8" stroke="${INK}" stroke-width="2"/><ellipse cx="42" cy="74" rx="4" ry="2.4" fill="#6B4A3A"/><ellipse cx="58" cy="74" rx="4" ry="2.4" fill="#6B4A3A"/>`,
  mun: () => `<path d="M14 46 Q50 24 86 46 Q50 86 14 46 Z" fill="#D9534F" stroke="${INK}" stroke-width="2"/><path d="M22 47 Q50 58 78 47" stroke="#7A2422" stroke-width="2" fill="none"/><path d="M36 50 Q50 64 64 50 Q50 76 36 50 Z" fill="#F08A8A"/>`,
  hand: () => `<path d="M30 92 L30 50 Q30 44 35 44 Q40 44 40 50 L40 20 Q40 14 45 14 Q50 14 50 20 L50 16 Q50 10 55 10 Q60 10 60 16 L60 22 Q60 16 65 16 Q70 16 70 22 L70 66 Q70 90 54 92 Z" fill="#F2C9A8" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/><path d="M30 56 Q20 46 16 50 Q12 54 22 64 L30 74" fill="#F2C9A8" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>`,
  ora: () => `<path d="M40 12 C 72 8, 86 40, 70 60 C 62 70, 60 78, 56 86 C 50 96, 34 92, 34 82" fill="#F2C9A8" stroke="${INK}" stroke-width="2.4"/><path d="M48 30 C 64 28, 70 46, 58 56 C 52 60, 50 66, 46 66" fill="none" stroke="#B5805E" stroke-width="2.2"/>`,
  // advent
  adventsljusstake: () => `<rect x="6" y="74" width="88" height="12" rx="4" fill="#8B5A2B"/>` + [18, 40, 62, 84].map((x, i) => `<rect x="${x - 6}" y="40" width="12" height="34" fill="#F4F1EA" stroke="${INK}" stroke-width="1.4"/><line x1="${x}" y1="40" x2="${x}" y2="35" stroke="${INK}" stroke-width="1.2"/><text x="${x}" y="64" font-family="Nunito,sans-serif" font-weight="800" font-size="11" text-anchor="middle" fill="${INK}">${i + 1}</text>`).join('') + `<path d="M6 80 Q50 92 94 80" stroke="#3E7D3A" stroke-width="4" fill="none"/>`,
  adventskalender: () => `<rect x="6" y="10" width="88" height="80" rx="4" fill="#C0392B" stroke="${INK}" stroke-width="2"/>` + Array.from({ length: 24 }, (_, i) => { const x = 8.5 + (i % 6) * 14, y = 13 + Math.floor(i / 6) * 19.5; return `<rect x="${x}" y="${y}" width="13" height="17" fill="#F7E7C6" stroke="${INK}" stroke-width="0.8"/><text x="${x + 6.5}" y="${y + 12}" font-family="Nunito,sans-serif" font-weight="800" font-size="9" text-anchor="middle" fill="${INK}">${[7, 18, 3, 12, 22, 9, 15, 1, 20, 5, 11, 24, 2, 16, 8, 21, 13, 4, 19, 10, 23, 6, 14, 17][i]}</text>`; }).join(''),
  // a crescent moon and a five-pointed star (the sign of Ramadan and id), drawn in code
  manskara: () => `<rect x="6" y="6" width="88" height="88" rx="10" fill="#3B6FB6"/><path d="M58 16 A 34 34 0 1 0 58 84 A 40 40 0 0 1 58 16 Z" fill="#F2C94C" stroke="${INK}" stroke-width="1.4"/>` +
    `<path d="${Array.from({ length: 10 }, (_, i) => { const a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? 6 : 14; return (i ? 'L' : 'M') + (70 + r * Math.cos(a)).toFixed(1) + ' ' + (48 + r * Math.sin(a)).toFixed(1); }).join(' ')} Z" fill="#F2C94C" stroke="${INK}" stroke-width="1.2"/>`,
  // a smartphone
  mobil: () => `<rect x="30" y="6" width="40" height="88" rx="7" fill="#2E2E33"/><rect x="34" y="14" width="32" height="70" rx="2" fill="#BFE3F7"/>` + [0, 1, 2, 3, 4, 5].map((i) => `<rect x="${37 + (i % 3) * 10}" y="${20 + Math.floor(i / 3) * 12}" width="7" height="7" rx="1.6" fill="${['#E85D4A', '#4AA3E8', '#5DBB63', '#F2C94C', '#9B6BD8', '#F28C38'][i]}"/>`).join('') + `<circle cx="50" cy="89" r="2.4" fill="#6B6B73"/>`,
};
const SYM_H = { overgang: 1 };
/** a code figure of size s (the drawing is fitted in its box) */
const symHtml = (name, s) => svg(s, s, SYM[name](), name);

/** a Swedish slot for a drawing that does not exist yet (stamped like the German one; the page waits for it) */
const slotHtml = (name, sv, s) => `<div class="s1-slot" data-dk-box data-s1-slot="${esc(name)}" data-ns-slot="${esc(sv)}" lang="sv" style="width:${s}px;height:${s}px;font-size:${s < 70 ? 8 : s < 100 ? 9 : 11}px;line-height:1.1;overflow-wrap:anywhere;hyphens:auto">Teckning kommer: ${esc(sv)}</div>`;

/** my figure → the su-de-1 figure (the kit's builders call its own fig(); a code symbol or a Swedish slot is registered
 *  in its SVG table under an «ns:» key the first time it is used) */
function F(f) {
  if (!f) return f;
  if (f.pic || f.art) return f;
  if (f.sym) { const k = 'ns:' + f.sym; if (!SYM[f.sym]) throw new Error('noso-sv-1: no symbol ' + f.sym); if (!S.SVG[k]) S.SVG[k] = (s) => symHtml(f.sym, s); return { svg: k }; }
  if (f.slot) { const k = 'ns-slot:' + f.slot; if (!S.SVG[k]) S.SVG[k] = (s) => slotHtml(f.slot, f.sv, s); return { svg: k }; }
  throw new Error('noso-sv-1: a figure without pic, art, sym or slot');
}
const fig = (f, size) => S.fig(F(f), size);

/* ================================================================ parts */
const part = (n, s) => S.part(n, s);
const word = S.word;
const sent = S.sent;
/** a sort table (one tick box per column; rows: [{ f, text, key }]) */
const sortTable = (o) => S.sortTable({ ...o, cols: o.cols.map((c) => (typeof c === 'string' ? c : { ...c, f: F(c.f) })), rows: o.rows.map((r) => ({ ...r, f: F(r.f) })) });
/** a matching board (draw a line); key[i] = the index in rights of left i */
const matchBoard = (o) => S.matchBoard({ ...o, lefts: o.lefts.map((x) => ({ ...x, f: F(x.f) })), rights: o.rights.map((x) => ({ ...x, f: F(x.f) })) });
/** number cards */
const orderCards = (o) => S.orderCards({ ...o, cards: o.cards.map((c) => ({ ...c, f: F(c.f) })) });
/** yes/no rows (labels: the Swedish pair) */
const tfRows = (o) => S.tfRows({ ...o, figs: o.figs ? o.figs.map(F) : null });

/** a check list: cards in a grid, each a figure, its word and a tick box (no right answer: the child ticks what was
 *  found or seen). cols: cards per row; extra(i): html under the word (a count box, a writing line) */
function checkList(items, { cols = 3, cardH = 118, figSize = 64, extra = null, below = null, gap = 10 } = {}) {
  const cw = Math.floor((W - (cols - 1) * gap) / cols);
  // below(i, w): html under the figure row, the card's full width (a writing line with room to write)
  return `<div data-ns-check="${items.length}" style="display:flex;flex-wrap:wrap;gap:${gap}px;width:${W}px">` + items.map((it, i) => K.card(
    `<div style="display:flex;flex-direction:column;gap:4px;width:100%"><div style="display:flex;align-items:center;gap:8px;width:100%">${fig(it.f, figSize)}<div style="display:flex;flex-direction:column;gap:4px;flex:1;min-width:0">${it.long ? sent(it.text, cw - figSize - 60) : word(it.text)}${extra ? extra(i, cw - figSize - 26 - 16 - 20 - 4) : ''}</div>${K.tick(26, 'data-ns-tick="1"')}</div>${below ? below(i, cw - 20) : ''}</div>`,
    cw, cardH, '', 'display:flex;align-items:center;padding:0 10px;')).join('') + '</div>';
}
/** a row of free choices (a guess): the child rings one; no option is right */
function ringRow(label, opts, { figSize = 56, w = W } = {}) {
  const ow = Math.floor((w - 150 - (opts.length - 1) * 10) / opts.length);
  return `<div data-ns-ring="${esc(label)}" style="display:flex;align-items:center;gap:10px;width:${w}px"><div style="width:140px">${sent(label, 140)}</div>` +
    opts.map((o) => K.card(`<div style="display:flex;flex-direction:column;align-items:center;gap:3px">${o.f ? fig(o.f, figSize) : ''}${word(o.text)}</div>`, ow, figSize + 34, 'data-ns-choice="1"', 'display:flex;align-items:center;justify-content:center;padding:2px;')).join('') + '</div>';
}
const drawBox = (w, h, lab = '', style = '') => K.drawBox(w, h, lab, '', style);
const writeRows = (n, w, h = 42) => K.writeRows(n, w, h);
const field = (lab, w, h = 42, lw = null) => K.fieldRow(lab, w, h, lw);
/** a speech of the teacher's rule printed on the page (a safety rule: never a decoration) */
const safety = (s) => `<div data-ns-safety="1" style="display:flex;align-items:center;gap:8px;width:${W}px"><span data-dk-box style="flex-shrink:0;width:26px;height:26px;border-radius:50%;background:#F2784B;color:#fff;font-family:'Baloo 2',cursive;font-weight:800;font-size:19px;line-height:26px;text-align:center">!</span>${K.wrap(esc(s), W - 40, 16, 20)}</div>`;
const rowOf = (inner, gap = 12, extra = '') => `<div style="display:flex;gap:${gap}px;width:${W}px;${extra}">${inner}</div>`;
const colOf = (inner, gap = 8, extra = '') => `<div style="display:flex;flex-direction:column;gap:${gap}px;${extra}">${inner}</div>`;
/** the teacher page (Swedish title) */
function teacherPage(title, parts) { const t = K.teacherPage(title, parts); return { ...t, title: 'Till läraren: ' + title }; }


/* ================================================================ the in-page check (Swedish) */
function nsVerifyInPage() {
  const f = [];
  const R = document.querySelector('[data-dk^="c3-s1-noso-"]');
  if (!R) return ['no noso-sv-1 root'];
  R.querySelectorAll('[data-ns-slot]').forEach((s) => { if (!s.dataset.nsSlot || !/^Teckning kommer: /.test(s.textContent)) f.push('a Swedish slot without its name'); });
  R.querySelectorAll('[data-ns-check] [data-c3-item], [data-ns-ring] [data-c3-opt]').forEach(() => f.push('a free-choice part carries an answer stamp'));
  R.querySelectorAll('[data-ns-safety]').forEach((s) => { if (!/\p{L}/u.test(s.textContent)) f.push('an empty safety line'); });
  R.querySelectorAll('.c3-wrap, .s1-word, .s1-colhead').forEach((e) => { if (e.scrollWidth > e.clientWidth + 1) f.push(`a text runs out of its box («${e.textContent.trim().slice(0, 30)}»)`); });
  return f;
}

module.exports = { S, K, T, W, esc, SYM, symHtml, slotHtml, F, fig, part, word, sent, sortTable, matchBoard, orderCards, tfRows, checkList, ringRow, drawBox, writeRows, field, safety, rowOf, colOf, teacherPage, nsVerifyInPage, SYM_H, NS_PAL };
