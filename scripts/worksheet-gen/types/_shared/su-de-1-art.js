/**
 * su-de-1-art.js — the drawings in code of Batch SU-1 (German Sachunterricht Klasse 1, Daily Teaching System, 2026-12-08):
 * the DGE-Ernährungskreis, the three KAI panels, a tree with its roots (and bare in winter), a pot of cress in three
 * states, a school, a street plan, a flower bulb under the ground, a crescent with a star, the children at night and the
 * stages of a life (people from dk-social-k-art.js person(), which is only imported), the road signs (road-sign.js) and
 * the crossing steps (road-pictogram.js). Pure SVG strings; every drawing is stamped data-s1-icon="<name>" and stays
 * inside its own frame (the gate measures it). No library picture is drawn here: those come from the image cache.
 */
'use strict';
const TOK = require('../../primitives/_tokens.js');
const A = require('./dk-social-k-art.js');
const { roadSign } = require('../../primitives/road-sign.js');
const RP = require('../../primitives/road-pictogram.js');
const { trafficLight } = require('../../primitives/traffic-light.js');

const T = TOK.color, C = TOK.codeColors;
const INK = T.ink;
const f1 = (n) => (Math.round(n * 10) / 10).toString();
const svg = (w, h, vb, body, name) => `<svg xmlns="http://www.w3.org/2000/svg" width="${f1(w)}" height="${f1(h)}" viewBox="${vb}" style="display:block;overflow:hidden" data-lcs-prim="sk-art" data-s1-icon="${name}">${body}</svg>`;

/* ================================================================ the DGE-Ernährungskreis (2024) */
/** the seven groups: the centre (1) and six segments clockwise from the top; the angle of a segment follows the DGE
 *  wheel's order of size (Gemüse und Obst the biggest, Öle und Fette the smallest) */
const KREIS = [
  { n: 1, id: 'getraenke', name: 'Getränke', fill: '#8FD3EC' },
  { n: 2, id: 'obst-gemuese', name: 'Gemüse und Obst', fill: '#7CC36B', deg: 108 },
  { n: 3, id: 'huelsen-nuesse', name: 'Hülsenfrüchte und Nüsse', fill: '#B98B57', deg: 42 },
  { n: 4, id: 'getreide', name: 'Getreide, Getreideprodukte und Kartoffeln', fill: '#F2B84B', deg: 92 },
  { n: 5, id: 'oele', name: 'Öle und Fette', fill: '#F6E7A0', deg: 28 },
  { n: 6, id: 'milch', name: 'Milch und Milchprodukte', fill: '#D9E6F6', deg: 55 },
  { n: 7, id: 'fisch-fleisch', name: 'Fisch, Fleisch, Wurst und Eier', fill: '#EE9A8E', deg: 35 },
];
function kreis(px) {
  const R = 100, r = 36, cx = 110, cy = 110;
  let a = -90, body = '';
  const pt = (rad, deg) => [cx + rad * Math.cos(deg * Math.PI / 180), cy + rad * Math.sin(deg * Math.PI / 180)];
  for (const g of KREIS.slice(1)) {
    const a2 = a + g.deg, [x1, y1] = pt(R, a), [x2, y2] = pt(R, a2), [x3, y3] = pt(r, a2), [x4, y4] = pt(r, a), large = g.deg > 180 ? 1 : 0;
    body += `<path d="M${f1(x1)} ${f1(y1)} A${R} ${R} 0 ${large} 1 ${f1(x2)} ${f1(y2)} L${f1(x3)} ${f1(y3)} A${r} ${r} 0 ${large} 0 ${f1(x4)} ${f1(y4)} Z" fill="${g.fill}" stroke="${INK}" stroke-width="2" data-s1-seg="${g.n}"/>`;
    const [tx, ty] = pt((R + r) / 2, a + g.deg / 2);
    body += `<circle cx="${f1(tx)}" cy="${f1(ty)}" r="13" fill="#FFFFFF" stroke="${INK}" stroke-width="2"/><text x="${f1(tx)}" y="${f1(ty + 6)}" text-anchor="middle" font-family="Baloo 2, sans-serif" font-weight="800" font-size="18" fill="${INK}">${g.n}</text>`;
    a = a2;
  }
  body += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${KREIS[0].fill}" stroke="${INK}" stroke-width="2" data-s1-seg="1"/><circle cx="${cx}" cy="${cy}" r="13" fill="#FFFFFF" stroke="${INK}" stroke-width="2"/><text x="${cx}" y="${cy + 6}" text-anchor="middle" font-family="Baloo 2, sans-serif" font-weight="800" font-size="18" fill="${INK}">1</text>`;
  return svg(px, px, '0 0 220 220', body, 'ernaehrungskreis');
}
const swatch = (fill, px = 22) => `<svg xmlns="http://www.w3.org/2000/svg" width="${px}" height="${px}" viewBox="0 0 22 22" style="display:block" data-lcs-prim="sk-art" data-s1-icon="swatch"><rect x="1.5" y="1.5" width="19" height="19" rx="5" fill="${fill}" stroke="${INK}" stroke-width="2"/></svg>`;

/* ================================================================ KAI: Kauflächen, Außenflächen, Innenflächen */
const GUM = '#E9898A', TOOTH = '#FFFFFF', HI = '#FBE38A';
/** an arrow with a head at (x2, y2) */
const arrow = (x1, y1, x2, y2, c = T.coral, w = 4) => { const ang = Math.atan2(y2 - y1, x2 - x1), h = 9; const p1 = [x2 - h * Math.cos(ang - 0.5), y2 - h * Math.sin(ang - 0.5)], p2 = [x2 - h * Math.cos(ang + 0.5), y2 - h * Math.sin(ang + 0.5)]; return `<line x1="${f1(x1)}" y1="${f1(y1)}" x2="${f1(x2)}" y2="${f1(y2)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/><path d="M${f1(p1[0])} ${f1(p1[1])} L${f1(x2)} ${f1(y2)} L${f1(p2[0])} ${f1(p2[1])}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`; };
/** K: the back teeth seen from above (four molars, their chewing surfaces marked), the brush moves back and forth */
function kaiK(w) {
  let b = `<rect x="6" y="46" width="188" height="60" rx="18" fill="${GUM}" stroke="${INK}" stroke-width="2"/>`;
  for (let i = 0; i < 4; i++) { const x = 16 + i * 44; b += `<rect x="${x}" y="52" width="38" height="48" rx="12" fill="${HI}" stroke="${INK}" stroke-width="2"/><path d="M${x + 10} 64 Q${x + 19} 76 ${x + 28} 64 M${x + 19} 70 L${x + 19} 90 M${x + 9} 86 Q${x + 19} 80 ${x + 29} 86" fill="none" stroke="${INK}" stroke-width="1.6"/>`; }
  b += arrow(70, 24, 30, 24) + arrow(130, 24, 170, 24) + `<line x1="70" y1="24" x2="130" y2="24" stroke="${T.coral}" stroke-width="4"/>`;
  return svg(w, w * 0.6, '0 0 200 120', b, 'kai-k');
}
/** A: the closed teeth from the front (lips and gums round them), small circles on the outer surfaces */
function kaiA(w) {
  let b = `<path d="M10 60 Q100 2 190 60 Q100 118 10 60 Z" fill="${GUM}" stroke="${INK}" stroke-width="2"/>`;
  for (let i = 0; i < 6; i++) { const x = 28 + i * 24; b += `<rect x="${x}" y="34" width="22" height="26" rx="5" fill="${HI}" stroke="${INK}" stroke-width="2"/><rect x="${x}" y="61" width="22" height="24" rx="5" fill="${HI}" stroke="${INK}" stroke-width="2"/>`; }
  for (const [cx, cy] of [[52, 58], [100, 60], [148, 58]]) b += `<path d="M${cx + 13} ${cy} A13 13 0 1 1 ${cx} ${cy - 13}" fill="none" stroke="${T.coral}" stroke-width="4" stroke-linecap="round"/><path d="M${cx - 6} ${cy - 18} L${cx} ${cy - 13} L${cx - 6} ${cy - 7}" fill="none" stroke="${T.coral}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`;
  return svg(w, w * 0.6, '0 0 200 120', b, 'kai-a');
}
/** I: the teeth seen from the inside (the tongue side): the brush sweeps from red (the gum) to white (the tooth's edge) */
function kaiI(w) {
  let b = `<rect x="8" y="78" width="184" height="34" rx="10" fill="${GUM}" stroke="${INK}" stroke-width="2"/>`;
  for (let i = 0; i < 6; i++) { const x = 20 + i * 28; b += `<path d="M${x} 82 L${x} 30 Q${x + 12} 22 ${x + 24} 30 L${x + 24} 82 Z" fill="${HI}" stroke="${INK}" stroke-width="2"/>`; }
  b += arrow(46, 104, 46, 34) + arrow(100, 104, 100, 34) + arrow(154, 104, 154, 34);
  return svg(w, w * 0.6, '0 0 200 120', b, 'kai-i');
}
const KAI = { K: kaiK, A: kaiA, I: kaiI };

/* ================================================================ a tree with its roots (the parts to label) */
// review 2026-12-08: the Zweig pointer sat on a thin twig INSIDE the crown, 30 units from the Ast pointer, and at
// 250-300 px the two read as one place. The twig now pokes out of the crown into the sky (its tip outside every crown
// circle) and carries the Zweig pointer; the Ast pointer sits on the thick branch next to the trunk.
/** returns { svg, at: { krone, blatt, zweig, ast, stamm, wurzel } } (px points inside the drawing, for the label lines) */
const TREE_PIN = { krone: [[120, 34], [262, 22]], blatt: [[214, 100], [262, 128]], zweig: [[20, 61], [-22, 40]], ast: [[96, 108], [-22, 124]], stamm: [[121, 172], [262, 190]], wurzel: [[92, 258], [-22, 250]] };
function treeDiagram(w, h, { leaves = true, labels = null } = {}) {
  const vb = [240, 300], k = w / vb[0];
  let b = `<rect x="0" y="0" width="240" height="214" fill="#F3F8FB"/><rect x="0" y="214" width="240" height="86" fill="#C9A77C"/><line x1="0" y1="214" x2="240" y2="214" stroke="${INK}" stroke-width="2"/>`;
  // roots under the ground
  b += `<path d="M112 212 Q96 236 70 250 M116 214 Q112 246 100 274 M124 214 Q130 244 146 266 M128 212 Q150 230 178 240 M118 230 Q90 262 62 278" fill="none" stroke="#7A4E2C" stroke-width="5" stroke-linecap="round"/>`;
  // trunk and branches
  b += `<path d="M106 216 L110 120 Q112 110 108 100 L132 100 Q128 110 130 120 L134 216 Z" fill="#8B5E3C" stroke="${INK}" stroke-width="2"/>`;
  b += `<path d="M112 122 Q86 98 60 82 M128 118 Q156 96 182 84 M118 104 Q116 76 120 50" fill="none" stroke="#8B5E3C" stroke-width="9" stroke-linecap="round"/>`;
  b += `<path d="M76 92 Q66 72 70 58 M166 92 Q178 74 174 60 M60 82 Q40 76 16 58 M182 84 Q198 80 206 70 M120 58 Q106 44 98 34 M120 58 Q134 42 144 34" fill="none" stroke="#8B5E3C" stroke-width="4" stroke-linecap="round"/>`;
  if (leaves) {
    let cr = '';
    for (const [cx, cy, r] of [[120, 52, 40], [76, 66, 34], [164, 66, 34], [46, 82, 24], [196, 82, 24], [104, 92, 28], [140, 92, 28]]) cr += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#7CC36B" stroke="${INK}" stroke-width="2"/>`;
    b = b.replace(`<path d="M106 216`, cr + `<path d="M106 216`);
    // one big leaf hanging from a twig, drawn clearly (the "Blatt" to label)
    b += `<path d="M206 70 Q222 96 210 118 Q190 104 206 70 Z" fill="#4E9A43" stroke="${INK}" stroke-width="2"/><path d="M207 76 L210 112" stroke="${INK}" stroke-width="1.4"/>`;
    b += `<path d="M206 70 Q206 68 206 70" stroke="#8B5E3C"/>`;
  }
  if (labels) for (const [part, n] of Object.entries(labels)) { const [[ax, ay], [lx, ly]] = TREE_PIN[part]; b += `<line x1="${ax}" y1="${ay}" x2="${lx}" y2="${ly}" stroke="${INK}" stroke-width="2"/><circle cx="${ax}" cy="${ay}" r="3.5" fill="${INK}"/><circle cx="${lx}" cy="${ly}" r="15" fill="#FFFFFF" stroke="${INK}" stroke-width="2.4"/><text x="${lx}" y="${ly + 7}" text-anchor="middle" font-family="Baloo 2, sans-serif" font-weight="800" font-size="20" fill="${INK}">${n}</text>`; }
  const at = { krone: [120 * k, 40 * k], blatt: [210 * k, 100 * k], zweig: [18 * k, 60 * k], ast: [96 * k, 108 * k], stamm: [120 * k, 170 * k], wurzel: [96 * k, 262 * k] };
  return { svg: svg(w, h, labels ? '-40 0 320 300' : `0 0 ${vb[0]} ${vb[1]}`, b, leaves ? 'baum' : 'baum-kahl'), at };
}

/* ================================================================ cress in a pot: good, without light, without water */
function cress(w, state) {
  let b = `<rect x="0" y="0" width="120" height="120" fill="#FFFFFF"/>`;
  const pot = `<path d="M30 84 L90 84 L84 116 L36 116 Z" fill="#D2794B" stroke="${INK}" stroke-width="2"/><rect x="26" y="78" width="68" height="10" rx="3" fill="#C06A3F" stroke="${INK}" stroke-width="2"/><rect x="30" y="74" width="60" height="6" fill="#6B4A2E"/>`;
  let sprouts = '';
  const xs = [36, 44, 52, 60, 68, 76, 84];
  if (state === 'gut') xs.forEach((x, i) => { const top = 40 + (i % 3) * 4; sprouts += `<path d="M${x} 76 L${x} ${top}" stroke="#4E9A43" stroke-width="2.4"/><ellipse cx="${x - 5}" cy="${top}" rx="6" ry="3.4" fill="#5DB34E" stroke="${INK}" stroke-width="1"/><ellipse cx="${x + 5}" cy="${top}" rx="6" ry="3.4" fill="#5DB34E" stroke="${INK}" stroke-width="1"/>`; });
  if (state === 'dunkel') xs.forEach((x, i) => { const top = 10 + (i % 3) * 5, bend = x + 6; sprouts += `<path d="M${x} 76 Q${x} 40 ${bend} ${top}" fill="none" stroke="#E5D77A" stroke-width="1.8"/><ellipse cx="${bend + 2}" cy="${top}" rx="3" ry="1.8" fill="#F1E58E" stroke="${INK}" stroke-width="0.8"/>`; });
  if (state === 'trocken') xs.forEach((x, i) => { const tip = x + (i % 2 ? 12 : -12); sprouts += `<path d="M${x} 76 Q${x} 58 ${tip} 66" fill="none" stroke="#8C7A4A" stroke-width="2"/><ellipse cx="${tip}" cy="68" rx="4" ry="2.2" fill="#A88B52" stroke="${INK}" stroke-width="0.8"/>`; });
  b += sprouts + pot;
  return svg(w, w, '0 0 120 120', b, 'kresse-' + state);
}

/* ================================================================ a school, a street plan, a bulb, a crescent */
function school(px) {
  const b = `<path d="M10 52 L60 18 L110 52 Z" fill="#D9534F" stroke="${INK}" stroke-width="2"/><rect x="16" y="52" width="88" height="56" fill="#F3E3C3" stroke="${INK}" stroke-width="2"/>` +
    `<circle cx="60" cy="38" r="9" fill="#FFFFFF" stroke="${INK}" stroke-width="2"/><path d="M60 38 L60 32 M60 38 L64 40" stroke="${INK}" stroke-width="1.6"/>` +
    [24, 46, 78, 92].map((x, i) => (i === 1 ? '' : `<rect x="${x}" y="60" width="12" height="12" fill="#BFE3F2" stroke="${INK}" stroke-width="1.5"/>`)).join('') +
    `<rect x="52" y="80" width="16" height="28" fill="#8B5E3C" stroke="${INK}" stroke-width="2"/><rect x="24" y="82" width="12" height="12" fill="#BFE3F2" stroke="${INK}" stroke-width="1.5"/><rect x="84" y="82" width="12" height="12" fill="#BFE3F2" stroke="${INK}" stroke-width="1.5"/>`;
  return svg(px, px, '0 0 120 112', b, 'schule');
}
/** a street plan seen from above: two streets crossing, a zebra crossing, pavements (the child draws its way on it) */
function streetPlan(w, h) {
  const b = `<rect x="0" y="0" width="400" height="260" fill="#EEF5E6"/>` +
    `<rect x="0" y="110" width="400" height="44" fill="#C9C9C9"/><rect x="232" y="0" width="44" height="260" fill="#C9C9C9"/>` +
    `<rect x="0" y="102" width="400" height="8" fill="#E8DFC9"/><rect x="0" y="154" width="400" height="8" fill="#E8DFC9"/><rect x="224" y="0" width="8" height="260" fill="#E8DFC9"/><rect x="276" y="0" width="8" height="260" fill="#E8DFC9"/>` +
    [0, 1, 2, 3, 4].map((i) => `<rect x="${112}" y="${113 + i * 8.4}" width="44" height="5" fill="#FFFFFF" stroke="${INK}" stroke-width="0.8"/>`).join('') +
    `<line x1="0" y1="132" x2="216" y2="132" stroke="#FFFFFF" stroke-width="2" stroke-dasharray="10 8"/><line x1="290" y1="132" x2="400" y2="132" stroke="#FFFFFF" stroke-width="2" stroke-dasharray="10 8"/><line x1="254" y1="0" x2="254" y2="96" stroke="#FFFFFF" stroke-width="2" stroke-dasharray="10 8"/><line x1="254" y1="170" x2="254" y2="260" stroke="#FFFFFF" stroke-width="2" stroke-dasharray="10 8"/>` +
    `<rect x="1" y="1" width="398" height="258" fill="none" stroke="${INK}" stroke-width="2"/>`;
  return svg(w, h, '0 0 400 260', b, 'strassenplan');
}
function bulb(w) {
  const b = `<rect x="0" y="0" width="120" height="54" fill="#F3F8FB"/><rect x="0" y="54" width="120" height="86" fill="#C9A77C"/><line x1="0" y1="54" x2="120" y2="54" stroke="${INK}" stroke-width="2"/>` +
    // a tulip: stem, a red blossom at the top, two leaves from the ground (Blüte, Blatt, Zwiebel, Wurzeln are each clearly drawn)
    `<path d="M60 92 L60 28" stroke="#4E9A43" stroke-width="4"/>` +
    `<path d="M60 66 Q34 56 36 28 Q52 42 60 58 Z" fill="#5FAE4E" stroke="${INK}" stroke-width="1.6"/><path d="M60 66 Q86 56 84 30 Q68 42 60 58 Z" fill="#5FAE4E" stroke="${INK}" stroke-width="1.6"/>` +
    `<path d="M47 12 Q46 32 60 32 Q74 32 73 12 L66 19 L60 8 L54 19 Z" fill="#E8574A" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>` +
    `<path d="M60 74 Q40 92 46 110 Q60 120 74 110 Q80 92 60 74 Z" fill="#F0E2C4" stroke="${INK}" stroke-width="2"/><path d="M60 78 Q52 94 56 112 M60 78 Q68 94 64 112" fill="none" stroke="#C9B08A" stroke-width="1.4"/>` +
    `<path d="M50 114 L44 130 M56 116 L54 134 M64 116 L66 134 M70 114 L78 130" stroke="#7A4E2C" stroke-width="2" stroke-linecap="round"/>`;
  return svg(w, w * 140 / 120, '0 0 120 140', b, 'zwiebel');
}
function crescent(px) {
  const b = `<path d="M50 14 A36 36 0 1 0 50 86 A42 42 0 0 1 50 14 Z" fill="#F2C14E" stroke="${INK}" stroke-width="2"/>` +
    `<path d="M70 32 L73 41 L82 41 L75 47 L78 56 L70 50 L62 56 L65 47 L58 41 L67 41 Z" fill="#F2C14E" stroke="${INK}" stroke-width="1.6"/>`;
  return svg(px, px, '0 0 100 100', b, 'mondsichel');
}

/* ================================================================ children at night; the stages of a life */
const NIGHT = '#2C3A5A';
function nightChild(w, kind) {
  const h = w * 1.25;
  const o = kind === 'hell'
    ? { age: 'child', x: 60, y: 136, s: 1.45, skin: 's2', hairColor: 'brown', top: '#F7D23E', bottomColor: '#F7D23E', backpack: true }
    : kind === 'leer'
      ? { age: 'child', x: 60, y: 136, s: 1.45, skin: 's2', hairColor: 'brown', top: '#FFFFFF', bottomColor: '#FFFFFF', backpack: true }
      : { age: 'child', x: 60, y: 136, s: 1.45, skin: 's2', hairColor: 'brown', top: '#3A4660', bottomColor: '#2F3850', backpack: true };
  let b = kind === 'leer' ? `<rect x="0" y="0" width="120" height="150" fill="#FFFFFF"/>` : `<rect x="0" y="0" width="120" height="150" fill="${NIGHT}"/>` + [[14, 16], [40, 10], [96, 20], [104, 44], [20, 50]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.8" fill="#FFFFFF"/>`).join('');
  b += `<rect x="0" y="136" width="120" height="14" fill="${kind === 'leer' ? '#E5E5E5' : '#4A5574'}"/>`;
  b += A.person(o).svg;
  if (kind === 'hell') {
    // reflector stripes on the sleeves and the legs, a lamp on the backpack strap
    b += `<rect x="42" y="96" width="9" height="4" fill="#FFFFFF" stroke="${INK}" stroke-width="0.8"/><rect x="69" y="96" width="9" height="4" fill="#FFFFFF" stroke="${INK}" stroke-width="0.8"/><rect x="47" y="124" width="10" height="4" fill="#FFFFFF" stroke="${INK}" stroke-width="0.8"/><rect x="63" y="124" width="10" height="4" fill="#FFFFFF" stroke="${INK}" stroke-width="0.8"/>`;
    b += `<circle cx="52" cy="82" r="7" fill="#FFF7C2" opacity="0.7"/><circle cx="52" cy="82" r="3.4" fill="#FFFFFF" stroke="${INK}" stroke-width="1"/>`;
  }
  return svg(w, h, '0 0 120 150', b, 'nacht-' + kind);
}
function lifeStage(px, stage) {
  let b = `<rect x="0" y="0" width="100" height="120" fill="#FFFFFF"/><line x1="8" y1="112" x2="92" y2="112" stroke="${T.grid}" stroke-width="2"/>`;
  if (stage === 'baby') b += A.babyBundle(50, 100, 2.4, 's3');
  if (stage === 'kleinkind') b += A.person({ age: 'toddler', x: 50, y: 112, s: 1.0, skin: 's3', hairColor: 'brown', top: 'coral' }).svg;
  if (stage === 'schulkind') b += A.person({ age: 'child', x: 50, y: 112, s: 1.15, skin: 's3', hairColor: 'brown', top: 'teal', backpack: true }).svg;
  if (stage === 'erwachsen') b += A.person({ age: 'adult', x: 50, y: 112, s: 1.0, skin: 's3', hairColor: 'brown', top: 'blue' }).svg;
  if (stage === 'alt') b += A.person({ age: 'elder', x: 50, y: 112, s: 0.98, skin: 's3', hairColor: 'grey', top: 'purple', glasses: true }).svg;
  return svg(px, px * 1.2, '0 0 100 120', b, 'leben-' + stage);
}

/* ================================================================ road signs, a traffic light, the crossing steps */
const SIGN = {
  'z350': { shape: 'square', field: 'blue', glyph: 'walkerOnStripes', name: 'Fußgängerüberweg' },
  'z136': { shape: 'triUp', field: 'white', glyph: 'twoChildren', name: 'Kinder' },
  'z239': { shape: 'circle', rim: 'white', field: 'blue', glyph: 'adultChild', name: 'Gehweg' },
};
function sign(id, s) {
  const sp = SIGN[id];
  const r = roadSign({ shape: sp.shape, rim: sp.rim, field: sp.field, glyph: sp.glyph, s, post: null });
  return r.svg.replace('<svg', `<svg data-s1-icon="zeichen-${id}"`);
}
function ampel(lampD) { const r = trafficLight({ kind: 'ped', lamps: 2, on: 1, fill: 'lit', pedStyle: 'vienna', pedStop: 'standing', lampD, poleLen: 0 }); return r.svg.replace('<svg', '<svg data-s1-icon="ampel"'); }
// «noch einmal nach links schauen» (review 2026-12-08: links, rechts, noch einmal links) is the look-left drawing; its
// own icon name keeps the card's text and picture one pair for the gate
function step(id, px) { return RP.crossingFrame({ step: id === 'look-left-again' ? 'look-left' : id, px }).svg.replace('<svg', `<svg data-s1-icon="schritt-${id}"`); }

module.exports = { TREE_PIN, KREIS, kreis, swatch, KAI, treeDiagram, cress, school, streetPlan, bulb, crescent, nightChild, lifeStage, sign, SIGN, ampel, step, f1, svg };
