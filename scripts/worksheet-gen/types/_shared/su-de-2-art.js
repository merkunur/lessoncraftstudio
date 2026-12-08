/**
 * su-de-2-art.js — the drawings in code of Batch SU-2 (German Sachunterricht Klasse 2, Daily Teaching System,
 * 2026-12-08): euro coins and notes (sizes in proportion, no portraits), the Haltestelle sign (Zeichen 224), the safety
 * signs of a school (DIN EN ISO 7010 E001 Notausgang, E007 Sammelstelle, F001 Feuerlöscher) and a smoke detector, the GHS
 * signs (GHS07 Ausrufezeichen, GHS06 Totenkopf, GHS02 Flamme) on bottles, a German Schuko socket, a phone keypad, the
 * plan of a classroom and of a Schulhof, the parcours pictograms, the set-ups of the air and water experiments, shadow
 * scenes, block towers, a car on a ramp and the steps of a block model. Pure SVG strings; every drawing is stamped
 * data-s1-icon="<name>" (the SU-1 page check measures it inside its frame). Library pictures are not drawn here.
 */
'use strict';
const TOK = require('../../primitives/_tokens.js');

const T = TOK.color;
const INK = T.ink;
const f1 = (n) => (Math.round(n * 10) / 10).toString();
const svg = (w, h, vb, body, name) => `<svg xmlns="http://www.w3.org/2000/svg" width="${f1(w)}" height="${f1(h)}" viewBox="${vb}" style="display:block;overflow:hidden" data-lcs-prim="sk-art" data-s1-icon="${name}">${body}</svg>`;
const FONT = `font-family="'Baloo 2', cursive" font-weight="800"`;
const GREEN = '#2E8B4A', RED = '#C8102E', YELLOW = '#F2C500';

/* ================================================================ money */
/** a euro coin, sized in proportion to the real one (mm), the value written on it; no portraits, no country side */
const COIN = {
  '1 ct': { mm: 16.25, fill: '#C8733E' }, '2 ct': { mm: 18.75, fill: '#C8733E' }, '5 ct': { mm: 21.25, fill: '#C8733E' },
  '10 ct': { mm: 19.75, fill: '#D9B44A' }, '20 ct': { mm: 22.25, fill: '#D9B44A' }, '50 ct': { mm: 24.25, fill: '#D9B44A' },
  '1 €': { mm: 23.25, fill: '#C9CED3', ring: '#D9B44A' }, '2 €': { mm: 25.75, fill: '#D9B44A', ring: '#C9CED3' },
};
/** px per mm: a 2-euro coin is 58 px on the page at k = 2.25 */
function coin(value, k = 2.25) {
  const c = COIN[value]; if (!c) throw new Error('su-de-2-art: no coin ' + value);
  const d = c.mm * k, r = d / 2, cx = r + 1.5, cy = r + 1.5;
  const fs = Math.max(11, Math.round(d * (value.length > 3 ? 0.3 : 0.36)));
  const ring = c.ring ? `<circle cx="${f1(cx)}" cy="${f1(cy)}" r="${f1(r)}" fill="${c.ring}" stroke="${INK}" stroke-width="1.6"/><circle cx="${f1(cx)}" cy="${f1(cy)}" r="${f1(r * 0.7)}" fill="${c.fill}" stroke="${INK}" stroke-width="1"/>`
    : `<circle cx="${f1(cx)}" cy="${f1(cy)}" r="${f1(r)}" fill="${c.fill}" stroke="${INK}" stroke-width="1.6"/><circle cx="${f1(cx)}" cy="${f1(cy)}" r="${f1(r * 0.84)}" fill="none" stroke="${INK}" stroke-opacity="0.35" stroke-width="1"/>`;
  const body = ring + `<text x="${f1(cx)}" y="${f1(cy + fs * 0.36)}" text-anchor="middle" font-size="${fs}" ${FONT} fill="${INK}">${value.replace('€', '€')}</text>`;
  return svg(d + 3, d + 3, `0 0 ${f1(d + 3)} ${f1(d + 3)}`, body, 'muenze-' + value.replace(/\s+/g, '').replace('€', 'eur'));
}
/** a euro note (5, 10 or 20), in its colour, the value and an arch; no portrait */
function note(value, w = 110) {
  const fill = { 5: '#C9CFC1', 10: '#F0A08C', 20: '#9DB8DF' }[value];
  const h = w * 0.52;
  const body = `<rect x="1.5" y="1.5" width="${f1(w - 3)}" height="${f1(h - 3)}" rx="5" fill="${fill}" stroke="${INK}" stroke-width="1.6"/>` +
    `<path d="M${f1(w * 0.56)} ${f1(h * 0.82)} V${f1(h * 0.42)} Q${f1(w * 0.7)} ${f1(h * 0.16)} ${f1(w * 0.84)} ${f1(h * 0.42)} V${f1(h * 0.82)}" fill="none" stroke="${INK}" stroke-opacity="0.45" stroke-width="2"/>` +
    `<text x="${f1(w * 0.1)}" y="${f1(h * 0.56)}" font-size="${f1(h * 0.42)}" ${FONT} fill="${INK}">${value}</text>` +
    `<text x="${f1(w * 0.1)}" y="${f1(h * 0.84)}" font-size="${f1(h * 0.2)}" ${FONT} fill="${INK}">EURO</text>`;
  return svg(w, h, `0 0 ${f1(w)} ${f1(h)}`, body, 'schein-' + value);
}

/* ================================================================ signs */
/** Zeichen 224 Haltestelle: a yellow disc, a green ring, a green H */
function haltestelle(px) {
  const body = `<circle cx="50" cy="50" r="47" fill="${YELLOW}" stroke="${GREEN}" stroke-width="7"/><circle cx="50" cy="50" r="50" fill="none" stroke="${INK}" stroke-width="1.2"/>` +
    `<path d="M32 24 H42 V45 H58 V24 H68 V76 H58 V54 H42 V76 H32 Z" fill="${GREEN}"/>`;
  return svg(px, px, '0 0 100 100', body, 'haltestelle');
}
/** a white pictogram person (head and a body path), at (x, y) = top of head, height h */
const runner = (x, y, h, c = '#FFFFFF') => { const s = h / 100; const p = (a, b) => `${f1(x + a * s)} ${f1(y + b * s)}`;
  return `<circle cx="${f1(x + 8 * s)}" cy="${f1(y + 9 * s)}" r="${f1(9 * s)}" fill="${c}"/>` +
    `<path d="M${p(2, 22)} L${p(-14, 40)} M${p(2, 22)} L${p(-2, 58)} L${p(-24, 96)} M${p(-2, 58)} L${p(22, 72)} L${p(18, 100)} M${p(2, 26)} L${p(24, 42)}" fill="none" stroke="${c}" stroke-width="${f1(11 * s)}" stroke-linecap="round" stroke-linejoin="round"/>`; };
const stander = (x, y, h, c = '#FFFFFF') => { const s = h / 100; const p = (a, b) => `${f1(x + a * s)} ${f1(y + b * s)}`;
  return `<circle cx="${f1(x)}" cy="${f1(y + 9 * s)}" r="${f1(9 * s)}" fill="${c}"/>` +
    `<path d="M${p(0, 24)} L${p(0, 60)} M${p(0, 60)} L${p(-9, 100)} M${p(0, 60)} L${p(9, 100)} M${p(0, 28)} L${p(-14, 56)} M${p(0, 28)} L${p(14, 56)}" fill="none" stroke="${c}" stroke-width="${f1(10 * s)}" stroke-linecap="round" stroke-linejoin="round"/>`; };
const arrowW = (x1, y1, x2, y2, c = '#FFFFFF', w = 6) => { const a = Math.atan2(y2 - y1, x2 - x1), h = w * 2.2; return `<line x1="${f1(x1)}" y1="${f1(y1)}" x2="${f1(x2 - Math.cos(a) * h * 0.6)}" y2="${f1(y2 - Math.sin(a) * h * 0.6)}" stroke="${c}" stroke-width="${w}"/><path d="M${f1(x2)} ${f1(y2)} L${f1(x2 - h * Math.cos(a - 0.55))} ${f1(y2 - h * Math.sin(a - 0.55))} L${f1(x2 - h * Math.cos(a + 0.55))} ${f1(y2 - h * Math.sin(a + 0.55))} Z" fill="${c}"/>`; };
/** E001 Notausgang (links): a running person, a door, an arrow */
function notausgang(px) {
  const body = `<rect x="1" y="1" width="148" height="98" rx="6" fill="${GREEN}" stroke="${INK}" stroke-width="1.5"/>` +
    `<rect x="92" y="12" width="44" height="76" fill="none" stroke="#FFFFFF" stroke-width="5"/><rect x="99" y="19" width="30" height="69" fill="#FFFFFF" opacity="0.25"/>` +
    runner(64, 14, 70) + arrowW(58, 88, 16, 88, '#FFFFFF', 6);
  return svg(px, px * 100 / 150, '0 0 150 100', body, 'notausgang');
}
/** E007 Sammelstelle: four arrows pointing to a group of people */
function sammelstelle(px) {
  const body = `<rect x="1" y="1" width="98" height="98" rx="6" fill="${GREEN}" stroke="${INK}" stroke-width="1.5"/>` +
    stander(38, 34, 34) + stander(50, 30, 38) + stander(62, 34, 34) +
    arrowW(8, 8, 26, 26) + arrowW(92, 8, 74, 26) + arrowW(8, 92, 26, 74) + arrowW(92, 92, 74, 74);
  return svg(px, px, '0 0 100 100', body, 'sammelstelle');
}
/** F001 Feuerlöscher: a white extinguisher and a flame on red */
function feuerloescher(px) {
  const body = `<rect x="1" y="1" width="98" height="98" rx="6" fill="${RED}" stroke="${INK}" stroke-width="1.5"/>` +
    `<rect x="44" y="30" width="22" height="58" rx="9" fill="#FFFFFF"/><rect x="50" y="20" width="10" height="12" fill="#FFFFFF"/><path d="M56 22 L74 14 L80 18" fill="none" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round"/>` +
    `<path d="M50 30 Q34 34 30 52" fill="none" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round"/>` +
    `<path d="M14 88 Q10 72 20 62 Q20 72 26 74 Q24 60 32 52 Q34 66 40 70 Q42 80 38 88 Z" fill="#FFFFFF"/>`;
  return svg(px, px, '0 0 100 100', body, 'feuerloescher');
}
/** a smoke detector on the ceiling: a white disc with slots and a small red light */
function rauchmelder(px) {
  const body = `<rect x="0" y="0" width="100" height="14" fill="#E8E2D6"/><line x1="0" y1="14" x2="100" y2="14" stroke="${INK}" stroke-width="2"/>` +
    `<path d="M14 14 Q14 44 50 46 Q86 44 86 14 Z" fill="#FFFFFF" stroke="${INK}" stroke-width="2"/>` +
    [30, 40, 50, 60, 70].map((x) => `<line x1="${x}" y1="22" x2="${x}" y2="36" stroke="${T.inkSoft}" stroke-width="2.4" stroke-linecap="round"/>`).join('') +
    `<circle cx="74" cy="24" r="3.2" fill="${RED}"/>` +
    `<path d="M40 64 Q50 56 60 64 M32 74 Q50 60 68 74 M24 84 Q50 64 76 84" fill="none" stroke="${T.inkSoft}" stroke-width="2.4" stroke-linecap="round"/>`;
  return svg(px, px * 0.9, '0 0 100 90', body, 'rauchmelder');
}
/** a GHS sign: a white square on its point with a red border and a black pictogram */
const GHS_BODY = {
  ausrufezeichen: `<path d="M45 22 H55 L53 62 H47 Z" fill="${INK}"/><circle cx="50" cy="73" r="6" fill="${INK}"/>`,
  flamme: `<path d="M50 18 Q66 38 62 52 Q70 46 70 38 Q80 56 72 70 Q64 80 50 80 Q34 80 28 68 Q22 54 34 42 Q34 52 40 54 Q36 34 50 18 Z" fill="${INK}"/><rect x="26" y="80" width="48" height="5" fill="${INK}"/>`,
  totenkopf: `<path d="M50 24 Q30 24 30 44 Q30 54 38 58 L38 66 H62 L62 58 Q70 54 70 44 Q70 24 50 24 Z" fill="${INK}"/><circle cx="42" cy="44" r="6" fill="#FFFFFF"/><circle cx="58" cy="44" r="6" fill="#FFFFFF"/><path d="M50 50 L46 57 H54 Z" fill="#FFFFFF"/>` +
    `<path d="M26 70 L74 84 M74 70 L26 84" stroke="${INK}" stroke-width="7" stroke-linecap="round"/>`,
};
function ghs(kind, px) {
  const body = `<path d="M50 3 L97 50 L50 97 L3 50 Z" fill="#FFFFFF" stroke="${RED}" stroke-width="7" stroke-linejoin="round"/>` + GHS_BODY[kind];
  return svg(px, px, '0 0 100 100', body, 'ghs-' + kind);
}
/** a bottle; the label: { ghs: kind } (a household liquid) or a drink (wasser, saft, milch: a drop, a fruit, a glass) */
function flasche(label, px) {
  const shape = `<path d="M30 6 H50 V20 Q50 26 56 30 Q66 36 66 50 V138 Q66 146 58 146 H22 Q14 146 14 138 V50 Q14 36 24 30 Q30 26 30 20 Z" fill="#EEF3F6" stroke="${INK}" stroke-width="2.4"/><rect x="27" y="2" width="26" height="12" rx="3" fill="${label.ghs ? '#E9EDF0' : '#5DA9E9'}" stroke="${INK}" stroke-width="2"/>`;
  let lab = '';
  if (label.ghs) lab = `<rect x="18" y="62" width="44" height="58" rx="4" fill="#FFFFFF" stroke="${INK}" stroke-width="1.6"/><g transform="translate(20 70) scale(0.4)">${`<path d="M50 3 L97 50 L50 97 L3 50 Z" fill="#FFFFFF" stroke="${RED}" stroke-width="9" stroke-linejoin="round"/>` + GHS_BODY[label.ghs]}</g>` +
    // the child-proof cap: ridges on the cap
    [31, 37, 43, 49].map((x) => `<line x1="${x}" y1="4" x2="${x}" y2="12" stroke="${INK}" stroke-width="1"/>`).join('');
  else if (label.drink === 'wasser') lab = `<rect x="18" y="66" width="44" height="50" rx="4" fill="#CFE6F7" stroke="${INK}" stroke-width="1.6"/><path d="M40 76 Q52 92 50 100 Q48 108 40 108 Q32 108 30 100 Q28 92 40 76 Z" fill="#3D8FD6"/>`;
  else if (label.drink === 'saft') lab = `<rect x="18" y="66" width="44" height="50" rx="4" fill="#FFD7A8" stroke="${INK}" stroke-width="1.6"/><circle cx="40" cy="92" r="14" fill="#F39C33" stroke="${INK}" stroke-width="1.4"/><path d="M40 78 Q46 72 52 74" fill="none" stroke="#4E8A3C" stroke-width="3"/>`;
  else if (label.drink === 'tee') lab = `<rect x="18" y="66" width="44" height="50" rx="4" fill="#E7F2DC" stroke="${INK}" stroke-width="1.6"/><path d="M30 86 H50 V98 Q50 106 40 106 Q30 106 30 98 Z" fill="#B5793B" stroke="${INK}" stroke-width="1.4"/><path d="M36 82 Q34 76 38 72 M44 82 Q42 76 46 72" fill="none" stroke="#8A8276" stroke-width="1.8"/>`;
  const liquid = label.ghs ? `<rect x="16" y="54" width="48" height="90" fill="${label.ghs === 'flamme' ? '#F6E7A0' : label.ghs === 'totenkopf' ? '#D7C3E8' : '#BFE8D2'}" opacity="0.6"/>` : `<rect x="16" y="54" width="48" height="90" fill="${label.drink === 'saft' ? '#F7B866' : label.drink === 'tee' ? '#D9A066' : '#BFE0F7'}" opacity="0.6"/>`;
  return svg(px * 80 / 150, px, '0 0 80 150', shape + liquid + lab, 'flasche-' + (label.ghs || label.drink));
}

/* ================================================================ house and energy */
/** a German Schuko socket: a round face, two round holes and the two earthing clips */
function steckdose(px) {
  const body = `<rect x="4" y="4" width="92" height="92" rx="12" fill="#FFFFFF" stroke="${INK}" stroke-width="2.4"/><circle cx="50" cy="50" r="32" fill="#F2F0EA" stroke="${INK}" stroke-width="2"/>` +
    `<circle cx="38" cy="50" r="5" fill="${INK}"/><circle cx="62" cy="50" r="5" fill="${INK}"/><rect x="45" y="18" width="10" height="7" rx="2" fill="#B9B4A9" stroke="${INK}" stroke-width="1.2"/><rect x="45" y="75" width="10" height="7" rx="2" fill="#B9B4A9" stroke="${INK}" stroke-width="1.2"/>`;
  return svg(px, px, '0 0 100 100', body, 'steckdose');
}
/** a phone keypad: 1-9, *, 0, #; the keys of `hi` (a string of digits) tinted */
function tastatur(px, hi = '') {
  const keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '*', '0', '#'];
  const body = `<rect x="2" y="2" width="116" height="156" rx="14" fill="#3A3530"/><rect x="12" y="10" width="96" height="22" rx="4" fill="#DDEBE8"/>` +
    keys.map((k, i) => { const x = 14 + (i % 3) * 32, y = 40 + Math.floor(i / 3) * 29; return `<rect x="${x}" y="${y}" width="28" height="25" rx="6" fill="${hi.includes(k) ? T.coral : '#FFFFFF'}"/><text x="${x + 14}" y="${y + 18.5}" text-anchor="middle" font-size="16" ${FONT} fill="${INK}">${k}</text>`; }).join('');
  return svg(px * 120 / 160, px, '0 0 120 160', body, 'tastatur');
}

/* ================================================================ plans seen from above */
/** the plan of a classroom (layout 0 | 1 | 2): walls, a door (gap and arc), windows (double line), the Tafel, the
 *  tables and chairs, a Schrank (cross), the Pult. Returns { svg, facts } — facts are what the plan shows */
const ROOM = [
  { door: 'unten-links', schrank: 'rechts', fenster: 'links', tische: 4, pult: 'vorn-rechts' },
  { door: 'unten-rechts', schrank: 'links', fenster: 'rechts', tische: 6, pult: 'vorn-links' },
  { door: 'unten-links', schrank: 'rechts', fenster: 'rechts', tische: 5, pult: 'vorn-rechts' },
];
function grundriss(layout, w) {
  const L = ROOM[layout];
  const W0 = 300, H0 = 230;
  let b = `<rect x="10" y="10" width="${W0 - 20}" height="${H0 - 20}" fill="#FFFFFF" stroke="${INK}" stroke-width="6"/>`;
  // Tafel along the top wall
  b += `<rect x="100" y="16" width="100" height="10" fill="#2F5E4F" stroke="${INK}" stroke-width="1.5"/>`;
  // windows: a light double line in the left or right wall
  const wx = L.fenster === 'links' ? 10 : W0 - 10;
  for (const y of [50, 130]) b += `<line x1="${wx}" y1="${y}" x2="${wx}" y2="${y + 50}" stroke="#FFFFFF" stroke-width="5"/><line x1="${wx - 3}" y1="${y}" x2="${wx - 3}" y2="${y + 50}" stroke="${INK}" stroke-width="1.4"/><line x1="${wx + 3}" y1="${y}" x2="${wx + 3}" y2="${y + 50}" stroke="${INK}" stroke-width="1.4"/>`;
  // the door: a gap in the bottom wall and its swing
  const dx = L.door === 'unten-links' ? 30 : W0 - 70;
  b += `<line x1="${dx}" y1="${H0 - 10}" x2="${dx + 40}" y2="${H0 - 10}" stroke="#FFFFFF" stroke-width="7"/><path d="M${dx} ${H0 - 10} L${dx} ${H0 - 50} A40 40 0 0 1 ${dx + 40} ${H0 - 10}" fill="none" stroke="${INK}" stroke-width="1.6"/>`;
  // Schrank: a rectangle with a cross, against the left or right wall
  const sx = L.schrank === 'links' ? 16 : W0 - 46;
  b += `<rect x="${sx}" y="108" width="30" height="40" fill="#F3E3C3" stroke="${INK}" stroke-width="1.8"/><path d="M${sx} 108 L${sx + 30} 148 M${sx + 30} 108 L${sx} 148" stroke="${INK}" stroke-width="1.2"/>`;
  // Pult of the teacher
  const px0 = L.pult === 'vorn-rechts' ? 214 : 46;
  b += `<rect x="${px0}" y="36" width="40" height="22" fill="#D9B48A" stroke="${INK}" stroke-width="1.8"/>`;
  // tables (rectangles) with two chairs (small squares) each, in rows
  const pos = [[80, 82], [150, 82], [80, 140], [150, 140], [80, 190], [150, 190]].slice(0, L.tische);
  if (L.tische === 5) pos.splice(4, 1, [115, 190]);
  for (const [x, y] of pos) b += `<rect x="${x}" y="${y}" width="60" height="22" fill="#E9C98F" stroke="${INK}" stroke-width="1.8"/><rect x="${x + 8}" y="${y + 24}" width="14" height="10" fill="#7FB7A8" stroke="${INK}" stroke-width="1.2"/><rect x="${x + 38}" y="${y + 24}" width="14" height="10" fill="#7FB7A8" stroke="${INK}" stroke-width="1.2"/>`;
  return { svg: svg(w, w * H0 / W0, `0 0 ${W0} ${H0}`, b, 'grundriss-' + layout), facts: { ...L, stuehle: L.tische * 2 } };
}
/** the legend symbols of the classroom plan, each its own small drawing */
const LEGENDE = {
  tisch: `<rect x="6" y="14" width="48" height="18" fill="#E9C98F" stroke="${INK}" stroke-width="1.8"/>`,
  stuhl: `<rect x="22" y="15" width="16" height="12" fill="#7FB7A8" stroke="${INK}" stroke-width="1.4"/>`,
  tafel: `<rect x="5" y="17" width="50" height="10" fill="#2F5E4F" stroke="${INK}" stroke-width="1.5"/>`,
  schrank: `<rect x="18" y="6" width="24" height="32" fill="#F3E3C3" stroke="${INK}" stroke-width="1.8"/><path d="M18 6 L42 38 M42 6 L18 38" stroke="${INK}" stroke-width="1.2"/>`,
  tuer: `<line x1="10" y1="38" x2="44" y2="38" stroke="${INK}" stroke-width="1.6"/><path d="M10 38 L10 6 A32 32 0 0 1 42 38" fill="none" stroke="${INK}" stroke-width="1.6"/>`,
  fenster: `<line x1="8" y1="19" x2="52" y2="19" stroke="${INK}" stroke-width="1.4"/><line x1="8" y1="25" x2="52" y2="25" stroke="${INK}" stroke-width="1.4"/>`,
  pult: `<rect x="10" y="12" width="40" height="22" fill="#D9B48A" stroke="${INK}" stroke-width="1.8"/>`,
};
const legende = (k, px = 60) => svg(px, px * 44 / 60, '0 0 60 44', LEGENDE[k], 'legende-' + k);

/** the plan of a Schulhof (layout 0 | 1): the school house, a Sandkasten, a Klettergerüst, benches, a tree, a Beet,
 *  a Fußballfeld with two goals, the Fahrradständer; each thing a numbered field the legend names */
const HOF = [
  { haus: [10, 10, 120, 50], sand: [190, 20, 70, 44], kletter: [200, 90, 60, 60], baenke: [[30, 100], [30, 140], [110, 200]], baum: [[150, 110]], beet: [20, 190, 70, 40], feld: [110, 80, 0, 0], rad: [250, 190, 40, 40] },
  { haus: [170, 10, 120, 50], sand: [20, 20, 70, 44], kletter: [30, 90, 60, 60], baenke: [[250, 100], [250, 140], [150, 200]], baum: [[130, 110], [190, 120]], beet: [210, 190, 70, 40], feld: [0, 0, 0, 0], rad: [10, 190, 40, 40] },
];
function schulhof(layout, w, labels) {
  const L = HOF[layout];
  let b = `<rect x="2" y="2" width="296" height="236" rx="6" fill="#E3EFD8" stroke="${INK}" stroke-width="2.4"/>`;
  const [hx, hy, hw, hh] = L.haus; b += `<rect x="${hx}" y="${hy}" width="${hw}" height="${hh}" fill="#E8B4A0" stroke="${INK}" stroke-width="2"/><text x="${hx + hw / 2}" y="${hy + hh / 2 + 6}" text-anchor="middle" font-size="16" ${FONT} fill="${INK}">Schule</text>`;
  const [sx, sy, sw, sh] = L.sand; b += `<rect x="${sx}" y="${sy}" width="${sw}" height="${sh}" rx="8" fill="#F4DFA0" stroke="${INK}" stroke-width="2"/>` + [0, 1, 2].map((i) => `<circle cx="${sx + 18 + i * 17}" cy="${sy + sh / 2 + (i % 2 ? 6 : -6)}" r="2" fill="#C9A45C"/>`).join('');
  const [kx, ky, kw, kh] = L.kletter; b += `<rect x="${kx}" y="${ky}" width="${kw}" height="${kh}" fill="none" stroke="#B5651D" stroke-width="3"/><path d="M${kx} ${ky + kh / 3} H${kx + kw} M${kx} ${ky + 2 * kh / 3} H${kx + kw} M${kx + kw / 3} ${ky} V${ky + kh} M${kx + 2 * kw / 3} ${ky} V${ky + kh}" stroke="#B5651D" stroke-width="2.2"/>`;
  for (const [x, y] of L.baenke) b += `<rect x="${x}" y="${y}" width="44" height="12" rx="2" fill="#B07A4E" stroke="${INK}" stroke-width="1.6"/>`;
  for (const [x, y] of L.baum) b += `<circle cx="${x}" cy="${y}" r="20" fill="#6BAF5A" stroke="${INK}" stroke-width="2"/><circle cx="${x}" cy="${y}" r="5" fill="#8C5A2B"/>`;
  const [bx, by, bw, bh] = L.beet; b += `<rect x="${bx}" y="${by}" width="${bw}" height="${bh}" fill="#A9784F" stroke="${INK}" stroke-width="2"/>` + [0, 1, 2, 3].map((i) => `<circle cx="${bx + 12 + i * 15}" cy="${by + bh / 2}" r="5" fill="${['#E8574A', '#F2C14E', '#B57BD6', '#E8574A'][i]}"/>`).join('');
  const [rx, ry, rw, rh] = L.rad; b += `<rect x="${rx}" y="${ry}" width="${rw}" height="${rh}" fill="#D9D4C7" stroke="${INK}" stroke-width="1.6"/>` + [0, 1, 2].map((i) => `<path d="M${rx + 8 + i * 12} ${ry + 8} V${ry + rh - 8}" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>`).join('');
  // labels: { sand|kletter|bank|beet|rad|baum: n } — a numbered coral disc on (the first of) each thing
  const at = { sand: [sx + sw - 4, sy + 4], kletter: [kx + kw - 4, ky + 4], bank: [L.baenke[0][0] + 50, L.baenke[0][1] + 6], beet: [bx + bw - 4, by + 4], rad: [rx + 4, ry + 4], baum: [L.baum[0][0] + 16, L.baum[0][1] - 16] };
  for (const [k, n] of Object.entries(labels || {})) { const x = Math.min(286, Math.max(14, at[k][0])), y = Math.min(226, Math.max(14, at[k][1])); b += `<circle cx="${x}" cy="${y}" r="11" fill="${T.coral}" stroke="${INK}" stroke-width="1.6"/><text x="${x}" y="${y + 5.5}" text-anchor="middle" font-size="15" ${FONT} fill="#FFFFFF" data-s2-num="${k}">${n}</text>`; }
  return svg(w, w * 240 / 300, '0 0 300 240', b, 'schulhof-' + layout);
}

/* ================================================================ parcours */
function parcours(kind, px) {
  let b = `<rect x="2" y="2" width="96" height="96" rx="10" fill="#EDEAE2" stroke="${INK}" stroke-width="2"/>`;
  const cone = (x, y) => `<path d="M${x} ${y - 16} L${x + 7} ${y} H${x - 7} Z" fill="#F07A2A" stroke="${INK}" stroke-width="1.4"/><rect x="${x - 10}" y="${y}" width="20" height="4" fill="#F07A2A" stroke="${INK}" stroke-width="1.2"/><line x1="${x - 4}" y1="${y - 8}" x2="${x + 4}" y2="${y - 8}" stroke="#FFFFFF" stroke-width="2"/>`;
  if (kind === 'slalom') b += cone(26, 34) + cone(50, 60) + cone(74, 86) + `<path d="M14 18 Q44 26 38 48 Q32 70 62 72 Q90 76 86 96" fill="none" stroke="${T.teal}" stroke-width="3" stroke-dasharray="6 5"/>`;
  else if (kind === 'bremsen') b += `<rect x="10" y="40" width="80" height="8" fill="#FFFFFF" stroke="${INK}" stroke-width="1.6"/>` + arrowW(50, 92, 50, 58, T.teal, 5);
  else if (kind === 'engstelle') b += `<rect x="20" y="14" width="10" height="72" rx="3" fill="#D9473A" stroke="${INK}" stroke-width="1.4"/><rect x="70" y="14" width="10" height="72" rx="3" fill="#D9473A" stroke="${INK}" stroke-width="1.4"/>` + [26, 46, 66].map((y) => `<rect x="20" y="${y}" width="10" height="8" fill="#FFFFFF"/><rect x="70" y="${y}" width="10" height="8" fill="#FFFFFF"/>`).join('') + arrowW(50, 92, 50, 10, T.teal, 4);
  return svg(px, px, '0 0 100 100', b, 'parcours-' + kind);
}

/* ================================================================ experiments */
/** air: 'glas' a glass upside down pushed into a bowl of water, a tissue dry at its top; 'ballon' a balloon pulled into a
 *  bottle neck; 'blasen' a bottle tipped under water, bubbles rising */
function luft(kind, px) {
  let b = '';
  const bowl = `<path d="M8 60 H112 L104 128 Q102 136 94 136 H26 Q18 136 16 128 Z" fill="#FFFFFF" stroke="${INK}" stroke-width="2.4"/><path d="M11 74 H109 L104 128 Q102 134 94 134 H26 Q18 134 16 128 Z" fill="#9FD0F0" opacity="0.85"/>`;
  if (kind === 'glas') b = bowl + `<path d="M38 36 H82 L78 112 H42 Z" fill="#FFFFFF" fill-opacity="0.35" stroke="${INK}" stroke-width="2.4"/><path d="M41 98 H79 L78 112 H42 Z" fill="#9FD0F0" opacity="0.9"/><path d="M44 46 Q52 40 60 46 Q68 52 76 46 L74 66 Q66 72 58 66 Q50 60 46 66 Z" fill="#F7F3EA" stroke="${INK}" stroke-width="1.6"/>` + arrowW(60, 8, 60, 30, T.coral, 4);
  else if (kind === 'ballon') b = `<path d="M44 40 V24 H76 V40 Q100 52 100 84 V128 Q100 136 92 136 H28 Q20 136 20 128 V84 Q20 52 44 40 Z" fill="#FFFFFF" fill-opacity="0.4" stroke="${INK}" stroke-width="2.4"/>` +
    `<path d="M48 24 Q60 8 72 24" fill="none" stroke="#D9473A" stroke-width="5" stroke-linecap="round"/><path d="M50 26 Q42 56 60 62 Q78 56 70 26 Z" fill="#E8574A" stroke="${INK}" stroke-width="1.6"/>`;
  else b = bowl + `<g transform="rotate(-35 60 96)"><path d="M48 70 V62 H72 V70 Q84 76 84 92 V124 Q84 130 78 130 H42 Q36 130 36 124 V92 Q36 76 48 70 Z" fill="#FFFFFF" fill-opacity="0.35" stroke="${INK}" stroke-width="2.4"/></g>` +
    [[30, 62, 5], [26, 46, 4], [34, 32, 3.5], [24, 20, 3]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#FFFFFF" stroke="#3D8FD6" stroke-width="1.8"/>`).join('');
  return svg(px * 120 / 140, px, '0 0 120 140', b, 'luft-' + kind);
}
/** water: the same cup of water in a tall glass, in a wide bowl and in a bottle (the water takes the shape) */
function gefaesse(w) {
  const b = `<path d="M14 20 H54 L50 120 H18 Z" fill="#FFFFFF" stroke="${INK}" stroke-width="2.4"/><path d="M16 66 H52 L50 120 H18 Z" fill="#9FD0F0"/>` +
    `<path d="M74 80 H166 Q164 120 120 122 Q76 120 74 80 Z" fill="#FFFFFF" stroke="${INK}" stroke-width="2.4"/><path d="M80 100 H160 Q154 118 120 120 Q86 118 80 100 Z" fill="#9FD0F0"/>` +
    `<path d="M204 20 V8 H220 V20 Q240 30 240 52 V114 Q240 122 232 122 H192 Q184 122 184 114 V52 Q184 30 204 20 Z" fill="#FFFFFF" stroke="${INK}" stroke-width="2.4"/><path d="M185 82 H239 V114 Q239 121 232 121 H192 Q185 121 185 114 Z" fill="#9FD0F0"/>`;
  return svg(w, w * 130 / 250, '0 0 250 130', b, 'gefaesse');
}

/* ================================================================ shadows */
/** a shadow on the floor: a lamp high on one side, a block in the middle, its shadow on the floor going AWAY from the lamp
 *  (right) or TOWARD it (the wrong picture). side: 'links' | 'rechts' (where the lamp is) */
function schattenBoden(side, right, w) {
  const lx = side === 'links' ? 22 : 178, dir = side === 'links' ? 1 : -1, ox = 100;
  const sh = right ? dir : -dir;
  let b = `<rect x="0" y="0" width="200" height="120" fill="#FFFFFF"/><line x1="4" y1="96" x2="196" y2="96" stroke="${INK}" stroke-width="2.4"/>`;
  b += `<line x1="${lx}" y1="96" x2="${lx}" y2="30" stroke="${INK}" stroke-width="3"/><path d="M${lx - 14} 32 H${lx + 14} L${lx + 8} 16 H${lx - 8} Z" fill="${YELLOW}" stroke="${INK}" stroke-width="2"/>` +
    [-1, 0, 1].map((k) => `<line x1="${lx + dir * 16}" y1="${34 + k * 6}" x2="${lx + dir * 30}" y2="${40 + k * 12}" stroke="#E0A800" stroke-width="2" stroke-linecap="round"/>`).join('');
  b += `<path d="M${ox + sh * 8} 96 L${ox + sh * 62} 104 L${ox + sh * 62} 92 L${ox + sh * 8} 84 Z" fill="#4A4540" opacity="0.75"/>`;
  b += `<rect x="${ox - 10}" y="56" width="20" height="40" fill="${T.coral}" stroke="${INK}" stroke-width="2"/>`;
  return svg(w, w * 0.6, '0 0 200 120', b, 'schatten-boden-' + side + (right ? '-richtig' : '-falsch'));
}
/** a shadow on the wall: the lamp left, a figure at distance d (near | far), the wall right with the shadow, its size by
 *  similar triangles (lamp at x 20, wall at x 190) */
function schattenWand(d, w) {
  // the lamp at the left (beam at y 66), the wall a board seen from the front (x 150..196), the figure at ox; the shadow
  // on the board is the figure's outline scaled by (150 - 20) / (ox - 20): near the lamp a big shadow, far a small one
  const ox = d === 'near' ? 52 : 118, oh = 30, k = (150 - 20) / (ox - 20), shh = Math.min(oh * k, 108);
  let b = `<rect x="0" y="0" width="200" height="130" fill="#FFFFFF"/><line x1="4" y1="114" x2="150" y2="114" stroke="${INK}" stroke-width="2"/><rect x="150" y="6" width="46" height="118" fill="#F3EEE2" stroke="${INK}" stroke-width="2"/>`;
  b += `<path d="M6 60 H20 L28 52 V80 L20 72 H6 Z" fill="#8A8276" stroke="${INK}" stroke-width="1.6"/>`;
  const top = 114 - oh;
  const fig = (cx, bot, h) => { const s = h / oh; return `M${f1(cx - 7 * s)} ${f1(bot)} V${f1(bot - h + 10 * s)} Q${f1(cx)} ${f1(bot - h - 2 * s)} ${f1(cx + 7 * s)} ${f1(bot - h + 10 * s)} V${f1(bot)} Z`; };
  b += `<path d="${fig(ox, 114, oh)}" fill="${T.coral}" stroke="${INK}" stroke-width="2"/>`;
  b += `<path d="${fig(173, 66 + shh / 2, shh)}" fill="#4A4540"/>`;
  b += `<path d="M28 64 L${ox} ${top} L150 ${f1(66 - shh / 2)} M28 70 L${ox} 114 L150 ${f1(66 + shh / 2)}" fill="none" stroke="#E0A800" stroke-width="1.3" stroke-dasharray="4 3"/>`;
  return svg(w, w * 0.65, '0 0 200 130', b, 'schatten-wand-' + d);
}

/* ================================================================ towers, vehicles, models */
/** a block tower: 'breit' (a wide base, narrower upward), 'schmal' (one block wide, tall); 'versetzt' (bricks in a bond)
 *  or 'gerade' (bricks straight on top of each other, in columns) */
function turm(kind, px) {
  let b = `<line x1="4" y1="136" x2="116" y2="136" stroke="${INK}" stroke-width="2.4"/>`;
  const brick = (x, y, w, c) => `<rect x="${x}" y="${y}" width="${w}" height="14" fill="${c}" stroke="${INK}" stroke-width="1.6"/>`;
  const C = ['#E8574A', '#F2C14E', '#5DA9E9', '#7CC36B'];
  if (kind === 'breit') { [[4, 100], [3, 86], [2, 72], [1, 58]].forEach(([n, y], r) => { for (let i = 0; i < n; i++) b += brick(60 - n * 13 + i * 26, y + 22, 26, C[r]); }); }
  else if (kind === 'schmal') { for (let r = 0; r < 8; r++) b += brick(47, 122 - r * 14, 26, C[r % 4]); }
  else if (kind === 'versetzt') { for (let r = 0; r < 6; r++) { const off = r % 2 ? 13 : 0; for (let i = 0; i < (r % 2 ? 2 : 3); i++) b += brick(21 + off + i * 26, 122 - r * 14, 26, C[r % 4]); } }
  else { for (let r = 0; r < 6; r++) for (let i = 0; i < 3; i++) b += brick(21 + i * 26, 122 - r * 14, 26, C[i]); }
  return svg(px * 120 / 140, px, '0 0 120 140', b, 'turm-' + kind);
}
/** a toy car on a ramp: 'hoch' (a board on four books) or 'flach' (on one book); the car at the top of the board */
function rampe(kind, w) {
  const hgt = kind === 'hoch' ? 64 : 22;
  let b = `<line x1="4" y1="96" x2="216" y2="96" stroke="${INK}" stroke-width="2.4"/>`;
  const books = kind === 'hoch' ? 4 : 1; for (let i = 0; i < books; i++) b += `<rect x="8" y="${96 - (i + 1) * 16}" width="34" height="16" fill="${['#5DA9E9', '#E8574A', '#7CC36B', '#F2C14E'][i]}" stroke="${INK}" stroke-width="1.4"/>`;
  const top = 96 - books * 16;
  b += `<path d="M10 ${top} L150 96" stroke="#B07A4E" stroke-width="6" stroke-linecap="round"/>`;
  const a = Math.atan2(96 - top, 140) * 180 / Math.PI;
  const t = 0.16, cx = 10 + 140 * t, cy = top + (96 - top) * t;
  b += `<g transform="translate(${f1(cx)} ${f1(cy - 3)}) rotate(${f1(a)})"><rect x="-4" y="-19" width="30" height="12" rx="3" fill="${T.coral}" stroke="${INK}" stroke-width="1.4"/><circle cx="3" cy="-6" r="5" fill="${INK}"/><circle cx="19" cy="-6" r="5" fill="${INK}"/></g>`;
  return svg(w, w * 104 / 220, '0 0 220 104', b, 'rampe-' + kind + '-' + hgt);
}
/** wheels: 'rund' or 'eckig' (square wheels do not roll) */
function raeder(kind, px) {
  const wh = (x) => (kind === 'rund' ? `<circle cx="${x}" cy="66" r="13" fill="${INK}"/><circle cx="${x}" cy="66" r="4" fill="#C9CED3"/>` : `<rect x="${x - 12}" y="54" width="24" height="24" fill="${INK}"/><circle cx="${x}" cy="66" r="4" fill="#C9CED3"/>`);
  const b = `<line x1="4" y1="80" x2="116" y2="80" stroke="${INK}" stroke-width="2"/><rect x="18" y="34" width="84" height="22" rx="5" fill="#7CC36B" stroke="${INK}" stroke-width="2"/>` + wh(36) + wh(84);
  return svg(px * 120 / 90, px, '0 0 120 90', b, 'raeder-' + kind);
}
/** the steps of a block model (seen from the front): step n shows the model after n of 4 steps; every step holds the
 *  one before, so the order is plain to see */
const MODELL = [
  [[10, 86, 40, '#5DA9E9'], [70, 86, 40, '#5DA9E9']],
  [[10, 70, 100, '#F2C14E']],
  [[30, 54, 20, '#E8574A'], [70, 54, 20, '#E8574A']],
  [[24, 38, 72, '#7CC36B']],
];
function modellSchritt(n, px) {
  let b = `<line x1="2" y1="102" x2="118" y2="102" stroke="${INK}" stroke-width="2"/>`;
  for (let s = 0; s < n; s++) for (const [x, y, w, c] of MODELL[s]) b += `<rect x="${x}" y="${y}" width="${w}" height="${s === 0 ? 16 : 16}" fill="${c}" stroke="${INK}" stroke-width="1.8"/>`;
  // the two legs of step 1 stand on the ground (y 86..102)
  return svg(px * 120 / 110, px, '0 0 120 110', b, 'modell-' + n);
}

module.exports = { svg, f1, COIN, coin, note, haltestelle, notausgang, sammelstelle, feuerloescher, rauchmelder, ghs, flasche, steckdose, tastatur,
  ROOM, grundriss, LEGENDE, legende, HOF, schulhof, parcours, luft, gefaesse, schattenBoden, schattenWand, turm, rampe, raeder, MODELL, modellSchritt };
