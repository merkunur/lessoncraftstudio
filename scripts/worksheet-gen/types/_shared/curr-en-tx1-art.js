/**
 * curr-en-tx1-art.js — the drawings of the English Texas batch TX1 (Daily Teaching System, 2026-12-15; factory
 * curr-en-tx1.js), made after the teacher review where the library has no picture that shows what the card says:
 * the lungs and a soda can (K-806), a bike helmet in colour, a booster seat and a buckled seat belt (K-803), a whole
 * cake beside one slice, one cookie beside a plate piled with cookies, one candy beside a bowl heaped with candy, each
 * pair drawn at the SAME scale on the same plate or bowl (K-801).
 *
 * Drawn in the library's flat colour style: flat fills, a darker tone for the shaded side, a lighter one for the light,
 * no black outline. Pure functions that return SVG markup (100 x 100 view box); nothing is read while the module loads.
 * A bank names a drawing as 'art:<name>'; every drawing is stamped data-tx-art="<name>".
 */
'use strict';
let uid = 0;
const id = (s) => `tx1a-${s}-${++uid}`;
const svg = (px, body, name) => `<svg xmlns="http://www.w3.org/2000/svg" width="${px}" height="${px}" viewBox="0 0 100 100" style="display:block;overflow:hidden" data-lcs-prim="sk-art" data-tx-art="${name}">${body}</svg>`;

/* ---------------------------------------------------------------- the lungs (seen from the front) */
function lungs() {
  const R = 'M45,33 C31,30 17,42 14,62 C11,80 15,92 27,93 C37,94 45,88 45,78 Z';
  const L = 'M55,33 C69,30 83,42 86,62 C89,80 85,92 73,93 C65,94 58,91 57,85 C63,81 63,72 56,68 Z';
  const cr = id('r'), cl = id('l');
  return `<defs><clipPath id="${cr}"><path d="${R}"/></clipPath><clipPath id="${cl}"><path d="${L}"/></clipPath></defs>` +
    // the windpipe with its rings, and the two bronchi
    `<rect x="45.5" y="5" width="9" height="31" rx="3" fill="#EBCBC5"/><rect x="51" y="5" width="3.5" height="31" fill="#DDB3AC"/>` +
    [9, 14, 19, 24, 29].map((y) => `<rect x="45.5" y="${y}" width="9" height="2" fill="#D19C95"/>`).join('') +
    `<path d="M50,34 L38,46" stroke="#E2A9A6" stroke-width="6" stroke-linecap="round"/><path d="M50,34 L62,46" stroke="#E2A9A6" stroke-width="6" stroke-linecap="round"/>` +
    // the right lung (viewer's left) and the left lung with the notch where the heart sits
    `<path d="${R}" fill="#EE8796"/><g clip-path="url(#${cr})"><ellipse cx="14" cy="80" rx="22" ry="30" fill="#D9687C"/><ellipse cx="27" cy="50" rx="6" ry="13" fill="#F7B5BE" transform="rotate(-18 27 50)"/></g>` +
    `<path d="${L}" fill="#EE8796"/><g clip-path="url(#${cl})"><ellipse cx="88" cy="80" rx="20" ry="30" fill="#D9687C"/><ellipse cx="74" cy="50" rx="6" ry="13" fill="#F7B5BE" transform="rotate(18 74 50)"/></g>` +
    // the airways branching inside
    `<g stroke="#C4506A" stroke-width="2.2" stroke-linecap="round" fill="none"><path d="M38,46 L31,58 L27,74 M31,58 L38,70 M34,52 L24,55"/><path d="M62,46 L69,58 L73,74 M69,58 L63,66 M66,52 L76,55"/></g>`;
}

/* ---------------------------------------------------------------- a can of soda */
function sodaCan() {
  return `<path d="M31,17 L69,17 L71,22 L71,86 Q71,92 66,92 L34,92 Q29,92 29,86 L29,22 Z" fill="#D9363E"/>` +
    `<path d="M62,20 L71,22 L71,86 Q71,92 66,92 L62,92 Z" fill="#B7262E"/><rect x="33" y="22" width="5" height="66" rx="2" fill="#EE6B71"/>` +
    // the white wave across the can and three bubbles
    `<path d="M29,52 C40,44 52,62 71,50 L71,60 C52,72 40,54 29,62 Z" fill="#FFFFFF"/><path d="M62,57 C66,56 69,54 71,53 L71,60 C68,62 65,63 62,64 Z" fill="#E4E4E4"/>` +
    `<circle cx="44" cy="32" r="3" fill="#F6A0A4"/><circle cx="51" cy="38" r="2.2" fill="#F6A0A4"/><circle cx="47" cy="74" r="2.6" fill="#F6A0A4"/>` +
    // the lid, its rim and the pull tab
    `<ellipse cx="50" cy="17" rx="19" ry="5" fill="#C9D0D8"/><ellipse cx="50" cy="16" rx="15" ry="3.6" fill="#DCE2E8"/><path d="M31,17 Q50,25 69,17 L69,19 Q50,27 31,19 Z" fill="#A7B0BA"/>` +
    `<rect x="45" y="12.5" width="10" height="5" rx="2.4" fill="#9AA4AF"/><ellipse cx="50" cy="15" rx="2.3" ry="1.2" fill="#DCE2E8"/>` +
    `<path d="M29,86 Q29,92 34,92 L66,92 Q71,92 71,86 L71,88 Q70,95 64,95 L36,95 Q30,95 29,88 Z" fill="#A7B0BA"/>`;
}

/* ---------------------------------------------------------------- a bike helmet (side view, the visor at the left) */
function helmet() {
  return `<path d="M13,64 C13,36 33,19 56,19 C77,19 91,34 91,57 L91,64 Z" fill="#3E8EDE"/>` +
    `<path d="M56,19 C77,19 91,34 91,57 L91,64 L74,64 C80,46 74,28 56,19 Z" fill="#2F74BD"/>` +
    `<path d="M24,48 C28,34 40,25 54,24" fill="none" stroke="#8CC2F2" stroke-width="4" stroke-linecap="round"/>` +
    // the vents on top
    [[38, 31, -38], [54, 26, -8], [70, 31, 30]].map(([x, y, r]) => `<ellipse cx="${x}" cy="${y}" rx="7" ry="2.6" fill="#1F4E86" transform="rotate(${r} ${x} ${y})"/>`).join('') +
    `<ellipse cx="80" cy="43" rx="6" ry="2.4" fill="#1F4E86" transform="rotate(62 80 43)"/>` +
    // the rim, the visor and the buckled chin strap
    `<rect x="11" y="60" width="82" height="9" rx="4" fill="#24548C"/><path d="M13,60 L2,57 Q3,52 9,52 L20,54 Z" fill="#1F3F66"/>` +
    `<path d="M30,68 L47,88" stroke="#33363D" stroke-width="3.4" stroke-linecap="round"/><path d="M74,68 L53,88" stroke="#33363D" stroke-width="3.4" stroke-linecap="round"/>` +
    `<rect x="44" y="84" width="12" height="7" rx="2" fill="#F2B632"/><rect x="47" y="86" width="6" height="3" rx="1" fill="#C48A12"/>`;
}

/* ---------------------------------------------------------------- a high-back booster seat */
function booster() {
  const shell = '#3F4A5A', dark = '#2C3440', pad = '#4AA3C8', padD = '#3486A8';
  return `<path d="M16,72 L84,72 L88,90 Q88,93 85,93 L15,93 Q12,93 12,90 Z" fill="${shell}"/><path d="M60,72 L84,72 L88,90 Q88,93 85,93 L62,93 Z" fill="${dark}"/>` +
    `<rect x="25" y="22" width="50" height="54" rx="7" fill="${shell}"/><rect x="31" y="30" width="38" height="44" rx="5" fill="${pad}"/><rect x="56" y="30" width="13" height="44" rx="5" fill="${padD}"/>` +
    `<path d="M40,34 L40,70 M50,34 L50,70" stroke="${padD}" stroke-width="1.6"/>` +
    // the headrest with its side wings
    `<rect x="22" y="5" width="56" height="25" rx="9" fill="${shell}"/><rect x="31" y="10" width="38" height="16" rx="5" fill="${pad}"/><rect x="58" y="10" width="11" height="16" rx="5" fill="${padD}"/>` +
    // the seat cushion and the armrests
    `<ellipse cx="50" cy="74" rx="27" ry="6" fill="${pad}"/><path d="M62,69 Q77,71 77,74 Q72,79 62,80 Z" fill="${padD}"/>` +
    `<rect x="9" y="56" width="20" height="10" rx="5" fill="${dark}"/><rect x="71" y="56" width="20" height="10" rx="5" fill="${dark}"/>` +
    // the red belt guides at the shoulders
    `<rect x="24" y="30" width="8" height="5" rx="2" fill="#E04848"/><rect x="68" y="30" width="8" height="5" rx="2" fill="#E04848"/>`;
}

/* ---------------------------------------------------------------- a buckled seat belt across a car seat */
function seatbelt() {
  const seat = '#8A5A44', seatD = '#6E4535', belt = '#4A4F58', beltD = '#363A41';
  return `<rect x="36" y="3" width="28" height="16" rx="6" fill="${seat}"/><rect x="45" y="17" width="3" height="5" fill="#C9CED4"/><rect x="53" y="17" width="3" height="5" fill="#B9C0C8"/>` +
    `<rect x="20" y="20" width="60" height="62" rx="10" fill="${seat}"/><rect x="66" y="20" width="14" height="62" rx="8" fill="${seatD}"/>` +
    `<path d="M32,30 L32,74 M50,30 L50,74" stroke="${seatD}" stroke-width="1.6"/>` +
    `<rect x="12" y="76" width="76" height="18" rx="7" fill="${seat}"/><rect x="66" y="76" width="22" height="18" rx="7" fill="${seatD}"/>` +
    // the shoulder belt from the top right down to the buckle, and the lap belt across
    `<path d="M70,18 L80,24 L48,80 L38,74 Z" fill="${belt}"/><path d="M76,21 L80,24 L48,80 L44,77 Z" fill="${beltD}"/>` +
    `<rect x="14" y="72" width="72" height="10" rx="2" fill="${belt}"/><rect x="14" y="79" width="72" height="3" fill="${beltD}"/>` +
    // the buckle: the metal tongue is in, the red button shows
    `<rect x="35" y="68" width="10" height="18" rx="2" fill="#D3D8DE"/><rect x="40" y="66" width="18" height="22" rx="4" fill="#2F3238"/><rect x="44" y="72" width="10" height="5" rx="1.5" fill="#E04848"/>`;
}

/* ---------------------------------------------------------------- cake: a whole cake, one slice (the same plate, the same scale) */
const plate = (cy = 84) => `<ellipse cx="50" cy="${cy}" rx="45" ry="10" fill="#D9DEE4"/><ellipse cx="50" cy="${cy - 1.5}" rx="40" ry="7.5" fill="#F4F6F8"/>`;
function cakeWhole() {
  return plate() +
    `<path d="M16,36 L16,78 Q50,92 84,78 L84,36 Z" fill="#F7E1BF"/><path d="M66,39 L84,36 L84,78 Q76,82 66,84 Z" fill="#EACB9F"/>` +
    `<path d="M16,56 Q50,68 84,56 L84,62 Q50,74 16,62 Z" fill="#E05A6E"/>` +
    `<ellipse cx="50" cy="36" rx="34" ry="9" fill="#F5A8BA"/><path d="M16,36 Q18,44 22,40 Q26,48 31,42 Q36,49 42,44 Q48,50 54,44 Q60,50 66,43 Q72,48 77,41 Q81,45 84,36 Q50,50 16,36 Z" fill="#F5A8BA"/>` +
    [[30, 33], [44, 29], [58, 29], [71, 33], [50, 38]].map(([x, y]) => `<circle cx="${x}" cy="${y + 2}" r="4.2" fill="#FFFFFF"/><circle cx="${x}" cy="${y - 2}" r="4" fill="#E2333F"/><path d="M${x - 3},${y - 5} L${x},${y - 3} L${x + 3},${y - 5}" fill="none" stroke="#3E9A4C" stroke-width="1.8"/>`).join('');
}
function cakeSlice() {
  return plate() +
    // the front face of the slice with its layers, the cut side, and the frosted top
    `<path d="M30,42 L56,42 L56,84 L30,84 Z" fill="#F7E1BF"/><path d="M30,62 L56,62 L56,68 L30,68 Z" fill="#E05A6E"/>` +
    `<path d="M56,42 L70,32 L70,74 L56,84 Z" fill="#EACB9F"/><path d="M56,62 L70,52 L70,58 L56,68 Z" fill="#C94557"/>` +
    `<path d="M30,42 L56,42 L70,32 L44,32 Z" fill="#F5A8BA"/><path d="M30,42 L56,42 L56,47 Q50,50 43,46 Q37,50 30,46 Z" fill="#F5A8BA"/>` +
    `<circle cx="50" cy="39" r="4.2" fill="#FFFFFF"/><circle cx="50" cy="35" r="4" fill="#E2333F"/><path d="M47,32 L50,34 L53,32" fill="none" stroke="#3E9A4C" stroke-width="1.8"/>`;
}

/* ---------------------------------------------------------------- cookies: one on a plate, a plate piled high */
const cookie = (x, y) => `<ellipse cx="${x}" cy="${y + 2.4}" rx="15.5" ry="10.4" fill="#C9934F"/><ellipse cx="${x}" cy="${y}" rx="15.5" ry="10.4" fill="#E3B872"/>` +
  [[-7, -2, 2.4], [3, -5, 2], [7, 2, 2.4], [-2, 4, 2]].map(([dx, dy, r]) => `<ellipse cx="${x + dx}" cy="${y + dy}" rx="${r}" ry="${r * 0.8}" fill="#6B3F25"/>`).join('');
function cookieOne() { return plate(82) + cookie(50, 74); }
function cookiePile() {
  const rows = [[76, [20, 40, 60, 80]], [64, [30, 50, 70]], [52, [40, 60]], [40, [50]]];
  return plate(82) + rows.map(([y, xs]) => xs.map((x) => cookie(x, y)).join('')).join('');
}

/* ---------------------------------------------------------------- candy: one in a bowl, a bowl heaped with candy */
const CANDY = ['#E84545', '#F4B63F', '#6CC070', '#A77BDB', '#4FB3E8'];
const candy = (x, y, c) => `<path d="M${x - 7},${y} L${x - 13},${y - 5} L${x - 13},${y + 5} Z" fill="${c}"/><path d="M${x + 7},${y} L${x + 13},${y - 5} L${x + 13},${y + 5} Z" fill="${c}"/>` +
  `<ellipse cx="${x}" cy="${y}" rx="7.5" ry="6" fill="${c}"/><ellipse cx="${x - 2.4}" cy="${y - 2.2}" rx="2.6" ry="1.6" fill="#FFFFFF" opacity="0.7"/>`;
const bowlBack = `<ellipse cx="50" cy="56" rx="41" ry="11" fill="#2F6FA8"/>`;
const bowlFront = `<path d="M9,56 A41,11 0 0,0 91,56 C89,80 73,94 50,94 C27,94 11,80 9,56 Z" fill="#5DA9E9"/><path d="M72,65 Q84,62 91,56 C90,72 83,85 72,91 Z" fill="#4A90D0"/>`;
function candyOne() { return bowlBack + candy(50, 58, CANDY[0]) + bowlFront; }
function candyPile() {
  const rows = [[60, [22, 36, 50, 64, 78]], [51, [27, 42, 58, 73]], [42, [35, 50, 65]], [33, [42, 58]]];
  let k = 0;
  return bowlBack + rows.map(([y, xs]) => xs.map((x) => candy(x, y, CANDY[k++ % CANDY.length])).join('')).join('') + bowlFront;
}

/* the German pages of Batch DE-SU-A (review 2026-12-16): the library has no peanut and no sticking plaster
 * (its peanut-butter jar reads as a jar of jam, its bandage is a bandaged arm) */
function peanut(cx, cy, rot) {
  const ink = '#6B4A2E';
  return `<g transform="rotate(${rot} ${cx} ${cy})"><path d="M${cx - 30},${cy} C${cx - 30},${cy - 16} ${cx - 10},${cy - 17} ${cx},${cy - 9} C${cx + 10},${cy - 17} ${cx + 30},${cy - 16} ${cx + 30},${cy} C${cx + 30},${cy + 16} ${cx + 10},${cy + 17} ${cx},${cy + 9} C${cx - 10},${cy + 17} ${cx - 30},${cy + 16} ${cx - 30},${cy} Z" fill="#D9AE72" stroke="${ink}" stroke-width="2" stroke-linejoin="round"/>` +
    [-20, -12, 12, 20].map((d) => `<line x1="${cx + d}" y1="${cy - 9}" x2="${cx + d}" y2="${cy + 9}" stroke="#B8894E" stroke-width="1.6" stroke-linecap="round"/>`).join('') +
    `<path d="M${cx - 24},${cy - 2} L${cx - 4},${cy - 2} M${cx + 4},${cy + 2} L${cx + 24},${cy + 2}" stroke="#B8894E" stroke-width="1.4" stroke-linecap="round"/></g>`;
}
function peanuts() { return peanut(36, 34, -18) + peanut(62, 58, 14) + peanut(34, 78, 4); }
function plaster() {
  const holes = [[-28, -5], [-28, 5], [-20, 0], [20, 0], [28, -5], [28, 5]].map(([x, y]) => `<circle cx="${50 + x}" cy="${50 + y}" r="1.6" fill="#C98F68"/>`).join('');
  return `<g transform="rotate(-28 50 50)"><rect x="8" y="34" width="84" height="32" rx="16" fill="#F2C49B" stroke="#8A5A3B" stroke-width="2"/><rect x="36" y="38" width="28" height="24" rx="4" fill="#FBEBDD" stroke="#C98F68" stroke-width="1.6"/>${holes}</g>`;
}

/** name → { the words the teacher's key uses, the drawing } */
const ART = {
  lungs: { label: 'the lungs', draw: lungs },
  'soda-can': { label: 'a can of soda', draw: sodaCan },
  helmet: { label: 'a bike helmet', draw: helmet },
  booster: { label: 'a booster seat', draw: booster },
  seatbelt: { label: 'a buckled seat belt', draw: seatbelt },
  'cake-whole': { label: 'a whole cake', draw: cakeWhole },
  'cake-slice': { label: 'one slice of cake', draw: cakeSlice },
  'cookie-one': { label: 'one cookie on a plate', draw: cookieOne },
  'cookie-pile': { label: 'a plate piled with cookies', draw: cookiePile },
  'candy-one': { label: 'one candy in a bowl', draw: candyOne },
  'candy-pile': { label: 'a bowl heaped with candy', draw: candyPile },
  peanuts: { label: 'peanuts in their shells', draw: peanuts },
  plaster: { label: 'a sticking plaster', draw: plaster },
};
const isArt = (p) => /^art:/.test(String(p));
const artName = (p) => String(p).slice(4);
/** the drawing 'art:<name>' at px x px */
function drawArt(p, px) {
  const a = ART[artName(p)];
  if (!a) throw new Error('curr-en-tx1-art: no drawing ' + p);
  return svg(px, a.draw(), artName(p));
}
const artLabel = (p) => (ART[artName(p)] || {}).label;

module.exports = { ART, isArt, artName, drawArt, artLabel };
