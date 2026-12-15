/**
 * curr-en-t4-art.js — the drawings of the English C3 batch T4 (Daily Teaching System, 2026-12-15; preschool Head Start
 * ELOF lines and the national K-3 leftovers; factory curr-en-t4.js). Pure functions that return SVG markup; nothing here
 * reads a picture or the cache while the module loads (library pictures are placed by href at build time, through
 * `lib()`). People come from dk-social-k-art.js person(), which is only imported; the world map from dk-social-2-art.js.
 * No existing file is edited.
 *
 * Every drawing is stamped data-t4-art="<name>"; a drawn child at circle time also carries what the page check reads
 * apart from the key: data-t4-pose (listen | talk | turned | wave), data-t4-eyes (speaker | away), data-t4-mouth
 * (closed | open), data-t4-hands (still | busy).
 */
'use strict';
const P = require('./dk-social-k-art.js');
const { f1, OUT } = P;
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const svg = (w, h, vb, body, name, attrs = '') => `<svg xmlns="http://www.w3.org/2000/svg" width="${f1(w)}" height="${f1(h)}" viewBox="${vb}" style="display:block;overflow:hidden" data-lcs-prim="sk-art" data-t4-art="${name}"${attrs ? ' ' + attrs : ''}>${body}</svg>`;
/** a library picture inside a drawing ('theme/noun') */
function lib(p, x, y, w, h) {
  const i = p.indexOf('/');
  const href = require('../../image-cache/resolve.js').fileUri(p.slice(0, i), p.slice(i + 1));
  return `<image href="${href}" x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}" preserveAspectRatio="xMidYMid meet" data-c3-pic="${esc(p)}"/>`;
}
const SKINS = ['s1', 's2', 's3', 's4', 's5', 's6'];
const HAIRS = ['black', 'dark', 'brown', 'blond', 'red'];
const TOPS = ['teal', 'coral', 'yellow', 'blue', 'purple', 'green', 'orange', 'pink', 'sky', 'lilac'];

/* ================================================================ circle time (K-774) */
/** a child sitting cross-legged on the rug; the teacher sits at the viewer's left. pose: listen | talk | turned | wave | toy */
function circleKid(pose, look, w = 100) {
  const s = 1.7, floor = 106;
  const sit = { ll: [-11, 2, -3, 6.5], rl: [11, 2, 3, 6.5] };
  const lap = { la: [-4, 8, 1.5, 16], ra: [4, 8, -1.5, 16] };
  const o = { age: 'child', x: 50, y: floor + (26 - 6.5) * s, s, skin: look.skin, hairColor: look.hairColor, hair: look.hair, top: look.top, bottomColor: look.bottom || 'denim', ...sit };
  let eyes = 'speaker', mouth = 'closed', hands = 'still';
  if (pose === 'listen') Object.assign(o, lap, { turn: -1, look: -1, mood: 'calm' });
  if (pose === 'talk') { Object.assign(o, lap, { turn: 1, look: 1, mood: 'open' }); eyes = 'away'; mouth = 'open'; }
  if (pose === 'toy') { Object.assign(o, { la: lap.la, ra: [8, 5, 12, 9], turn: 1, look: 1, mood: 'smile' }); eyes = 'away'; hands = 'busy'; }
  // seen from behind: the arms hang at the sides (the hands are in the lap, out of sight)
  if (pose === 'turned') { Object.assign(o, { la: [-3, 8, -4.5, 14], ra: [3, 8, 4.5, 14], back: true }); eyes = 'away'; }
  if (pose === 'wave') { Object.assign(o, { la: [-7, -6, -11, -15], ra: [7, -6, 11, -15], turn: 1, look: 1, mood: 'smile' }); eyes = 'away'; hands = 'busy'; }
  const who = P.person(o);
  let fig = who.svg;
  // the toy car the child plays with (hands not still)
  if (pose === 'toy') { const [hx, hy] = who.hand('r'); fig += `<g data-t4-drawn="toy-car" transform="translate(${f1(hx)} ${f1(hy)}) scale(1.7)"><path d="M-9,-1 L-7,-7 L3,-7 L6,-2 L10,-1 L10,4 L-9,4 Z" fill="#D9534F" stroke="${OUT}" stroke-width="1.2"/><circle cx="-5" cy="5" r="2.6" fill="${OUT}"/><circle cx="6" cy="5" r="2.6" fill="${OUT}"/></g>`; }
  if (pose === 'turned') fig += backView(who, o, s);
  const rug = `<ellipse cx="50" cy="${floor}" rx="46" ry="5" fill="#F4EBD9" stroke="#E0D3BC" stroke-width="1"/>`;
  return svg(w, w * 1.12, '0 0 100 112', rug + fig, 'kid-' + pose, `data-t4-pose="${pose}" data-t4-eyes="${eyes}" data-t4-mouth="${mouth}" data-t4-hands="${hands}"`);
}
/** what makes a child seen from BEHIND unmistakable at print size, drawn over person({ back: true }) (review 2026-12-15:
 *  a dark curly head read as a dark face): the hair covers the whole head down to the nape (no skin crescent that reads as
 *  a chin), a crown whorl and strands in a lighter tone, the ears sticking out at the sides, the back collar of the shirt,
 *  long hair falling down the back, and the seat of the trousers over the crossed feet (no shoes in front). */
function backView(who, o, s) {
  const { x, y, r } = who.head();
  const hc = P.HAIR[o.hairColor] || o.hairColor || P.HAIR.dark;
  const skin = P.SKIN[o.skin] || o.skin || P.SKIN.s2;
  const top = P.CLOTH[o.top] || o.top || P.CLOTH.teal;
  const bc = P.PANTS[o.bottomColor] || P.CLOTH[o.bottomColor] || o.bottomColor || P.PANTS.denim;
  const B = P.BODY.child, shY = o.y - B.shY * s, hipY = o.y - B.hipY * s;
  const light = ['black', 'dark'].includes(o.hairColor) ? '#8C7F76' : 'rgba(58,53,48,0.45)';
  let g = '';
  // the seat over the crossed feet
  g += `<ellipse cx="${f1(x)}" cy="${f1(hipY + 7.5 * s)}" rx="${f1(11.5 * s)}" ry="${f1(4.6 * s)}" fill="${bc}" stroke="${OUT}" stroke-width="1.4"/>`;
  // long hair (or braids) down the back
  if (o.hair === 'long') g += `<path d="M${f1(x - 0.95 * r)},${f1(y + 0.2 * r)} L${f1(x - 0.9 * r)},${f1(shY + 1.4 * r)} Q${f1(x)},${f1(shY + 1.75 * r)} ${f1(x + 0.9 * r)},${f1(shY + 1.4 * r)} L${f1(x + 0.95 * r)},${f1(y + 0.2 * r)} Z" fill="${hc}" stroke="${OUT}" stroke-width="1.4"/>`;
  // the back collar of the shirt (under long hair it does not show)
  if (o.hair !== 'long') g += `<path d="M${f1(x - 0.62 * r)},${f1(shY - 1.2 * s)} Q${f1(x)},${f1(shY + 0.5 * r)} ${f1(x + 0.62 * r)},${f1(shY - 1.2 * s)}" fill="none" stroke="${OUT}" stroke-width="${f1(0.28 * r)}" stroke-linecap="round"/><path d="M${f1(x - 0.62 * r)},${f1(shY - 1.2 * s)} Q${f1(x)},${f1(shY + 0.5 * r)} ${f1(x + 0.62 * r)},${f1(shY - 1.2 * s)}" fill="none" stroke="${top}" stroke-width="${f1(0.14 * r)}" stroke-linecap="round" data-t4-collar="back"/>`;
  // the ears, sticking out at the sides (drawn before the hair, which overlaps their inner edge)
  g += [-1, 1].map((d) => `<ellipse cx="${f1(x + d * 1.02 * r)}" cy="${f1(y + 0.12 * r)}" rx="${f1(0.24 * r)}" ry="${f1(0.32 * r)}" fill="${skin}" stroke="${OUT}" stroke-width="1.3"/>`).join('');
  // the hair over the whole back of the head, down to the nape
  if (o.hair !== 'bun') g += `<path d="M${f1(x - 1.04 * r)},${f1(y + 0.1 * r)} Q${f1(x - 1.12 * r)},${f1(y - 1.12 * r)} ${f1(x)},${f1(y - 1.1 * r)} Q${f1(x + 1.12 * r)},${f1(y - 1.12 * r)} ${f1(x + 1.04 * r)},${f1(y + 0.1 * r)} Q${f1(x + 0.98 * r)},${f1(y + 0.92 * r)} ${f1(x)},${f1(y + 0.98 * r)} Q${f1(x - 0.98 * r)},${f1(y + 0.92 * r)} ${f1(x - 1.04 * r)},${f1(y + 0.1 * r)} Z" fill="${hc}" stroke="${OUT}" stroke-width="1.4"/>`;
  else g += `<path d="M${f1(x - 1.02 * r)},${f1(y + 0.1 * r)} Q${f1(x - 1.1 * r)},${f1(y - 1.1 * r)} ${f1(x)},${f1(y - 1.08 * r)} Q${f1(x + 1.1 * r)},${f1(y - 1.1 * r)} ${f1(x + 1.02 * r)},${f1(y + 0.1 * r)} Q${f1(x + 0.96 * r)},${f1(y + 0.9 * r)} ${f1(x)},${f1(y + 0.95 * r)} Q${f1(x - 0.96 * r)},${f1(y + 0.9 * r)} ${f1(x - 1.02 * r)},${f1(y + 0.1 * r)} Z" fill="${hc}" stroke="${OUT}" stroke-width="1.4"/>`;
  // a crown whorl and strands that run from it down to the nape (the back of a head, never a face)
  const cx = x + 0.12 * r, cy = y - 0.5 * r;
  g += `<g fill="none" stroke="${light}" stroke-width="${f1(0.11 * r)}" stroke-linecap="round" data-t4-crown="1"><path d="M${f1(cx)},${f1(cy)} m${f1(-0.14 * r)},0 a${f1(0.14 * r)},${f1(0.14 * r)} 0 1,1 ${f1(0.28 * r)},0 a${f1(0.26 * r)},${f1(0.26 * r)} 0 1,1 ${f1(-0.5 * r)},${f1(0.06 * r)}"/>` +
    [[-0.62, 0.62], [-0.3, 0.78], [0.08, 0.84], [0.42, 0.76], [0.7, 0.55]].map(([ex, ey]) => `<path d="M${f1(cx + ex * 0.35 * r)},${f1(cy + 0.25 * r)} Q${f1(x + ex * 0.8 * r)},${f1(y + 0.05 * r)} ${f1(x + ex * r)},${f1(y + ey * r)}"/>`).join('') + '</g>';
  return `<g data-t4-back="1">${g}</g>`;
}
/** the teacher reading a picture book to the class (seen from the children: she sits at the left, the book held open) */
function readingTeacher(w = 120, h = 200) {
  const o = { age: 'adult', x: 52, y: 186, s: 1.62, skin: 's3', hairColor: 'dark', hair: 'long', top: 'coral', bottomColor: 'navy', turn: 1, look: 1, mood: 'open' };
  o.la = P.armTo(o, 'l', 70, 104); o.ra = P.armTo(o, 'r', 96, 104);
  const fig = P.person(o).svg;
  const book = `<g data-t4-book="1"><path d="M62,86 L83,92 L83,124 L62,118 Z" fill="#FFFFFF" stroke="${OUT}" stroke-width="1.6"/><path d="M83,92 L104,86 L104,118 L83,124 Z" fill="#FFFFFF" stroke="${OUT}" stroke-width="1.6"/>` +
    `<circle cx="73" cy="100" r="4.5" fill="#F7C948" stroke="${OUT}" stroke-width="1"/><path d="M66,114 Q73,104 80,114" fill="#6BB36B" stroke="${OUT}" stroke-width="1"/><path d="M88,100 L99,97 M88,106 L99,103 M88,112 L99,109" stroke="#8A8276" stroke-width="1.6"/></g>`;
  const chair = `<rect x="20" y="150" width="64" height="10" rx="3" fill="#B98D63" stroke="${OUT}" stroke-width="1.4"/><rect x="24" y="160" width="6" height="34" fill="#B98D63" stroke="${OUT}" stroke-width="1.2"/><rect x="74" y="160" width="6" height="34" fill="#B98D63" stroke="${OUT}" stroke-width="1.2"/>`;
  return svg(w, h, '0 0 120 200', chair + fig + book, 'teacher-reading');
}

/* ================================================================ the stages of a life (G1-802) */
/** stage: baby | steps | birthday | preschool | firstgrade (the same child, skin and hair from `look`) */
function lifeStage(stage, look, w = 110) {
  const H = 130;
  let b = `<rect x="0" y="0" width="110" height="${H}" fill="#FFFFFF"/><line x1="6" y1="${H - 8}" x2="104" y2="${H - 8}" stroke="#D9CDB4" stroke-width="2"/>`;
  const base = { skin: look.skin, hairColor: look.hairColor, hair: look.hair };
  if (stage === 'baby') b += `<g transform="translate(0 6)">${P.babyBundle(55, 86, 3.6, look.skin, P.CLOTH.yellow)}</g>`;
  if (stage === 'steps') {
    const o = { ...base, age: 'toddler', x: 50, y: H - 8, s: 1.15, top: 'sky', bottomColor: 'navy', mood: 'open', la: [-6, -2, -12, -6], ra: [6, -2, 12, -6], ll: [-3, 8, -6, 15], rl: [2, 8, 4, 15] };
    b += P.person(o).svg + P.motion(80, 100, 1, 3, 10);
  }
  if (stage === 'birthday') {
    const kid = P.person({ ...base, age: 'toddler', x: 40, y: H - 8, s: 1.3, top: 'yellow', bottomColor: 'denim', mood: 'smile', ra: [5, 4, 10, -4] });
    const hd = kid.head(), hb = hd.y - hd.r * 0.82;
    b += kid.svg + `<path d="M${f1(hd.x - 9)},${f1(hb)} L${f1(hd.x)},${f1(hb - 22)} L${f1(hd.x + 9)},${f1(hb)} Z" fill="#E98AB0" stroke="${OUT}" stroke-width="1.4" data-t4-hat="1"/><circle cx="${f1(hd.x)}" cy="${f1(hb - 23)}" r="3" fill="#F4C542" stroke="${OUT}" stroke-width="1"/>`;
    // a round birthday cake with three candles (three years old)
    b += `<g data-t4-cake="3"><rect x="66" y="${H - 34}" width="36" height="26" rx="4" fill="#F7D9E4" stroke="${OUT}" stroke-width="1.6"/><path d="M66,${H - 26} Q75,${H - 20} 84,${H - 26} Q93,${H - 20} 102,${H - 26}" fill="none" stroke="#E98AB0" stroke-width="2"/>` +
      [74, 84, 94].map((x) => `<rect x="${x - 1.6}" y="${H - 46}" width="3.2" height="12" fill="#7EC8E3" stroke="${OUT}" stroke-width="0.8"/><path d="M${x},${H - 53} q3,4 0,7 q-3,-3 0,-7 Z" fill="#F39C40" stroke="${OUT}" stroke-width="0.8"/>`).join('') + '</g>';
  }
  if (stage === 'preschool') {
    // a preschooler painting at an easel
    b += `<g data-t4-easel="1"><path d="M70,${H - 8} L80,${H - 96} L90,${H - 8}" fill="none" stroke="#8B5E3C" stroke-width="3"/><rect x="64" y="${H - 96}" width="34" height="40" fill="#FFFFFF" stroke="${OUT}" stroke-width="1.6"/>` +
      `<circle cx="74" cy="${H - 84}" r="5" fill="#F7C948"/><path d="M68,${H - 62} Q80,${H - 76} 94,${H - 62}" fill="none" stroke="#6BB36B" stroke-width="4"/><path d="M84,${H - 88} L92,${H - 80}" stroke="#4A7BD0" stroke-width="3"/></g>`;
    b += P.person({ ...base, age: 'child', x: 40, y: H - 8, s: 1.42, top: 'coral', bottomColor: 'denim', mood: 'smile', turn: 1, look: 1, ra: [6, 2, 14, -6] }).svg;
  }
  if (stage === 'firstgrade') {
    b += P.person({ ...base, age: 'child', x: 46, y: H - 8, s: 1.62, top: 'teal', bottomColor: 'navy', mood: 'smile', backpack: 'red' }).svg;
    b += `<g data-t4-board="1"><rect x="76" y="${H - 112}" width="30" height="22" rx="2" fill="#2F5D50" stroke="${OUT}" stroke-width="1.4"/><text x="91" y="${H - 96}" text-anchor="middle" font-family="Nunito" font-weight="800" font-size="11" fill="#FFFFFF">1+1</text></g>`;
  }
  return svg(w, w * H / 110, `0 0 110 ${H}`, b, 'life-' + stage);
}

/* ================================================================ starter shapes (K-770) */
/** a starter shape in a 100 x 100 frame, drawn thick, to turn into a picture */
const STARTER = {
  circle: '<circle cx="50" cy="50" r="22"/>',
  wavy: '<path d="M12,52 Q24,34 36,52 T60,52 T84,52"/>',
  triangle: '<path d="M50,26 L74,70 L26,70 Z"/>',
  zigzag: '<path d="M14,60 L28,40 L42,60 L56,40 L70,60 L84,40"/>',
  spiral: '<polyline points="52.0,50.0 52.3,50.5 52.4,51.0 52.4,51.7 52.3,52.3 51.9,53.0 51.4,53.6 50.7,54.1 49.9,54.5 48.9,54.7 47.9,54.6 46.8,54.4 45.8,53.9 44.8,53.1 44.0,52.1 43.4,50.9 43.1,49.6 43.0,48.1 43.2,46.6 43.8,45.2 44.6,43.8 45.8,42.6 47.3,41.6 49.0,40.9 50.8,40.6 52.8,40.7 54.7,41.1 56.6,42.0 58.3,43.3 59.7,44.9 60.8,46.8 61.6,49.0 61.8,51.4 61.6,53.8 60.9,56.2 59.7,58.4 58.0,60.4 55.9,62.1 53.5,63.3 50.8,64.1 47.9,64.2 45.0,63.8 42.2,62.8 39.6,61.3 37.3,59.1 35.5,56.6 34.1,53.6 33.4,50.4 33.4,47.1 34.0,43.7 35.3,40.5 37.3,37.5 39.8,35.0 42.9,33.0 46.4,31.6 50.1,31.0 53.9,31.0 57.7,31.9 61.4,33.6 64.6,35.9 67.4,38.9 69.5,42.5 70.9,46.5 71.5,50.7 71.2,55.1 70.1,59.3 68.1,63.3 65.3,66.9 61.8,69.8 57.7,72.1 53.2,73.5 48.5,74.0 43.7,73.5 39.0,72.0 34.7,69.7 30.8,66.4 27.7,62.4 25.3,57.8 24.0,52.8 23.6,47.6 24.3,42.3 26.1,37.2 28.9,32.5 32.6,28.4 37.1,25.1 42.2,22.7 47.7,21.4 53.5,21.2 59.2,22.2 64.7,24.3 69.7,27.5 74.1,31.7 77.5,36.7 79.9,42.4 81.1,48.5"/>',
  halfcircle: '<path d="M24,62 A26,26 0 0,1 76,62 Z"/>',
  square: '<rect x="30" y="30" width="40" height="40"/>',
  line: '<path d="M18,74 L82,26"/>',
  dots: '<circle cx="38" cy="50" r="5" fill="#3A3530"/><circle cx="62" cy="50" r="5" fill="#3A3530"/>',
  // a line with one closed curl in the middle (like a cursive l): it rises, turns back over itself, and runs on
  loop: '<path d="M10,70 C30,70 52,56 56,34 C58,20 49,14 44,22 C39,32 46,58 60,66 C70,72 82,68 90,60"/>',
  oval: '<ellipse cx="50" cy="50" rx="30" ry="16"/>',
  cross: '<path d="M50,26 L50,74 M26,50 L74,50"/>',
};
function starter(kind, w, h) {
  const k = Math.min(w, h) / 100;
  return svg(w, h, `0 0 ${f1(w / k)} ${f1(h / k)}`, `<g transform="translate(${f1((w / k - 100) / 2)} ${f1((h / k - 100) / 2)})" fill="none" stroke="#3A3530" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round">${STARTER[kind]}</g>`, 'starter-' + kind);
}

/* ================================================================ the bean test (K-771) */
/** a bean seed, a bean that has sprouted, a bean plant with leaves; water: a cup of water beside it */
function bean(kind, px = 70) {
  // seed: one big dry bean; buried: a bean under the soil, nothing above; sprout: a sprout with two leaves; plant: a young plant
  let b = '';
  const soil = `<path d="M4,70 L96,70 L88,97 L12,97 Z" fill="#B97A45" stroke="${OUT}" stroke-width="2"/>`;
  const seed = (x, y, k = 1, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${k})"><ellipse cx="0" cy="0" rx="14" ry="9" fill="#E8D6B0" stroke="${OUT}" stroke-width="1.6"/><path d="M-4,-3 Q0,1 5,-2" fill="none" stroke="#8B5E3C" stroke-width="1.6"/></g>`;
  if (kind === 'seed') b += seed(50, 50, 2.6, -12);
  if (kind === 'buried') b += soil + seed(50, 84, 1.3, -8);
  if (kind === 'sprout') b += soil + `<path d="M50,72 Q46,46 52,28" fill="none" stroke="#3F8F5A" stroke-width="4.5" stroke-linecap="round"/><path d="M52,30 Q70,12 84,26 Q70,40 52,30 Z" fill="#6BB36B" stroke="${OUT}" stroke-width="1.6"/><path d="M50,40 Q32,24 18,36 Q32,50 50,40 Z" fill="#6BB36B" stroke="${OUT}" stroke-width="1.6"/>` + seed(50, 84, 1.3, -8);
  if (kind === 'plant') b += soil + `<path d="M50,72 L50,14" stroke="#3F8F5A" stroke-width="4.5" stroke-linecap="round"/>` +
    [[50, 56, -1], [50, 40, 1], [50, 24, -1]].map(([x, y, d]) => `<path d="M${x},${y} Q${x + d * 20},${y - 16} ${x + d * 34},${y - 2} Q${x + d * 16},${y + 8} ${x},${y} Z" fill="#6BB36B" stroke="${OUT}" stroke-width="1.4"/>`).join('');
  return svg(px, px, '0 0 100 100', b, 'bean-' + kind);
}
/** a drop of water (a bean that is watered) and the same drop crossed out (no water) */
function drop(px = 34, crossed = false) {
  return svg(px, px, '0 0 40 40', `<path d="M20,4 Q32,20 32,26 A12,12 0 0,1 8,26 Q8,20 20,4 Z" fill="#9FD3E8" stroke="#3B87A8" stroke-width="2"/>` + (crossed ? `<path d="M6,6 L34,34" stroke="#D9534F" stroke-width="3.4" stroke-linecap="round"/>` : ''), crossed ? 'no-water' : 'water');
}

/* ================================================================ the describing helps (K-776) */
function describeIcon(kind, px = 44) {
  let b = '';
  if (kind === 'color') b = ['#D9534F', '#F4C542', '#4A7BD0', '#6BB36B'].map((c, i) => `<circle cx="${12 + (i % 2) * 16}" cy="${12 + Math.floor(i / 2) * 16}" r="7" fill="${c}" stroke="${OUT}" stroke-width="1.2"/>`).join('');
  if (kind === 'size') b = `<circle cx="14" cy="26" r="11" fill="#FFFFFF" stroke="${OUT}" stroke-width="2"/><circle cx="34" cy="31" r="5" fill="#FFFFFF" stroke="${OUT}" stroke-width="2"/>`;
  if (kind === 'body') b = `<ellipse cx="20" cy="24" rx="13" ry="8" fill="#FFFFFF" stroke="${OUT}" stroke-width="2"/><circle cx="34" cy="16" r="5" fill="#FFFFFF" stroke="${OUT}" stroke-width="2"/><path d="M12,31 L12,38 M26,31 L26,38 M7,22 Q2,18 4,12" stroke="${OUT}" stroke-width="2" fill="none" stroke-linecap="round"/>`;
  if (kind === 'move') b = `<path d="M4,30 Q12,14 20,30 T36,30" fill="none" stroke="${OUT}" stroke-width="2.4" stroke-linecap="round"/><path d="M30,22 L37,30 L28,33" fill="none" stroke="${OUT}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>`;
  return svg(px, px, '0 0 40 40', b, 'describe-' + kind);
}

/* ================================================================ the four places (G3-842): a "photo" each */
/** a photo of a place: a drawn land and sky with the library picture that names it */
function placePhoto(kind, w = 150, h = 112) {
  let b = '';
  if (kind === 'desert') {
    b = `<rect x="0" y="0" width="150" height="112" fill="#CFEAF5"/>${lib('weather/sun', 104, 8, 34, 34)}` +
      `<path d="M0,70 Q30,52 62,68 Q96,84 150,62 L150,112 L0,112 Z" fill="#F3D58C" stroke="${OUT}" stroke-width="1"/><path d="M0,90 Q40,74 80,90 Q118,104 150,88 L150,112 L0,112 Z" fill="#E9C46A" stroke="${OUT}" stroke-width="1"/>` +
      lib('zoo animals/camel', 22, 38, 58, 58);
  }
  if (kind === 'rainforest') {
    b = `<rect x="0" y="0" width="150" height="112" fill="#BFD9C8"/>` +
      [[10, 112, 96], [34, 112, 106], [62, 112, 100], [92, 112, 108], [122, 112, 98], [146, 112, 104]].map(([x, y, hh]) => `<rect x="${x - 3}" y="${y - hh * 0.6}" width="6" height="${f1(hh * 0.6)}" fill="#7A5230" stroke="${OUT}" stroke-width="0.8"/>` +
        [[0, -0.62, 15], [-10, -0.5, 12], [10, -0.5, 12], [0, -0.85, 13]].map(([dx, dy, r]) => `<circle cx="${x + dx}" cy="${f1(y + hh * dy)}" r="${r}" fill="#3F8F5A" stroke="${OUT}" stroke-width="0.8"/>`).join('')).join('') +
      `<path d="M0,104 L150,104 L150,112 L0,112 Z" fill="#2E6B45"/>` + [[20, 14], [50, 26], [84, 12], [116, 24], [136, 10]].map(([x, y]) => `<path d="M${x},${y} l-3,8" stroke="#3B87A8" stroke-width="2" stroke-linecap="round"/>`).join('') +
      lib('birds/toucan', 84, 44, 46, 46);
  }
  if (kind === 'mountain') b = `<rect x="0" y="0" width="150" height="112" fill="#DCEAF4"/>` + lib('camping/mountain', 14, 4, 122, 104);
  if (kind === 'coast') {
    b = `<rect x="0" y="0" width="150" height="112" fill="#CFEAF5"/><path d="M0,58 L150,58 L150,112 L0,112 Z" fill="#7EC8E3" stroke="${OUT}" stroke-width="1"/>` +
      `<path d="M78,112 Q84,80 104,72 L150,62 L150,112 Z" fill="#F3D58C" stroke="${OUT}" stroke-width="1"/>` + lib('beach/wave', 6, 54, 58, 50) + lib('beach/lighthouse', 108, 10, 44, 60);
  }
  return svg(w, h, '0 0 150 112', b, 'photo-' + kind);
}

/* ================================================================ the world map with lettered spots (G2-777, G3-842) */
const D2R = Math.PI / 180;
function ne1(lon, lat) { const l = lon * D2R, p = lat * D2R, p2 = p * p, p4 = p2 * p2; return [l * (0.870700 - 0.131979 * p2 - 0.013791 * p4 + 0.003971 * p2 * p4 * p4 - 0.001529 * p4 * p4 * p4), p * (1.007226 + 0.015085 * p2 - 0.044475 * p2 * p4 + 0.028874 * p4 * p4 - 0.005916 * p2 * p4 * p4)]; }
/** the S2 world map's projection (Natural Earth I, 1000 units across, cropped at 84 N), as in curr-en-t1.js */
const worldXY = (lon, lat) => { const U = 500 / ne1(180, 0)[0], YTOP = ne1(0, 84)[1]; const [x, y] = ne1(lon, lat); return [500 + x * U, (YTOP - y) * U]; };
/** spots: [{ letter, lon, lat, mountain }]; equator: draw the equator; mountains: a mountain sign at a spot that has one */
function worldWithSpots(w, spots, o = {}) {
  const A2 = require('./dk-social-2-art.js');
  const wm = A2.worldMap(w, {}), k = wm.k;
  let s = wm.svg;
  if (o.equator) { const eq = worldXY(0, 0)[1] * k; s += `<line x1="0" y1="${f1(eq)}" x2="${f1(w)}" y2="${f1(eq)}" stroke="#F2784B" stroke-width="1.6" stroke-dasharray="6 4" data-t4-equator="1"/><text x="6" y="${f1(eq - 4)}" font-family="Nunito" font-weight="800" font-size="12" fill="#3A3530">equator</text>`; }
  for (const p of spots) {
    const [x, y] = worldXY(p.lon, p.lat).map((v) => v * k);
    if (p.mountain) s += `<path d="M${f1(x - 13)},${f1(y + 5)} L${f1(x - 6)},${f1(y - 7)} L${f1(x + 1)},${f1(y + 5)} Z M${f1(x - 3)},${f1(y + 5)} L${f1(x + 5)},${f1(y - 9)} L${f1(x + 13)},${f1(y + 5)} Z" fill="#B98D63" stroke="${OUT}" stroke-width="1" data-t4-mountain="1"/>`;
    const dx = p.dx || 16, dy = p.dy || -14;
    s += `<g data-t4-spot="${esc(p.letter)}" data-t4-place="${esc(p.id)}"><circle cx="${f1(x)}" cy="${f1(y)}" r="4.5" fill="#E4574B" stroke="${OUT}" stroke-width="1.2"/>` +
      `<line x1="${f1(x)}" y1="${f1(y)}" x2="${f1(x + dx)}" y2="${f1(y + dy)}" stroke="${OUT}" stroke-width="1"/><circle cx="${f1(x + dx)}" cy="${f1(y + dy)}" r="10" fill="#FFFFFF" stroke="${OUT}" stroke-width="1.4"/>` +
      `<text x="${f1(x + dx)}" y="${f1(y + dy + 4.5)}" text-anchor="middle" font-family="Nunito" font-weight="800" font-size="13" fill="#3A3530">${esc(p.letter)}</text></g>`;
  }
  return { svg: svg(w, wm.h, `0 0 ${f1(w)} ${f1(wm.h)}`, s, 'world-spots'), h: wm.h };
}

/* ================================================================ the fair test (G3-841) */
/** the test set-up: a fan, a measured distance, the model house on the table */
function testSetup(w = 260, h = 96, dist = '50 cm') {
  const b = `<rect x="0" y="0" width="260" height="96" fill="#FFFFFF"/><rect x="0" y="78" width="260" height="6" fill="#D9CDB4" stroke="${OUT}" stroke-width="1"/>` +
    lib('around the house/fan', 6, 14, 64, 64) + `<path d="M76,46 L168,46" stroke="#7EC8E3" stroke-width="3" stroke-dasharray="7 5"/><path d="M160,39 L170,46 L160,53" fill="none" stroke="#7EC8E3" stroke-width="3"/>` +
    `<path d="M72,70 L188,70" stroke="${OUT}" stroke-width="1.4"/><path d="M72,65 L72,75 M188,65 L188,75" stroke="${OUT}" stroke-width="1.4"/><rect x="104" y="60" width="52" height="16" rx="3" fill="#FFFFFF"/><text x="130" y="73" text-anchor="middle" font-family="Nunito" font-weight="800" font-size="12" fill="#3A3530">${esc(dist)}</text>` +
    `<g data-t4-model="1"><rect x="192" y="48" width="50" height="30" fill="#F4E3B8" stroke="${OUT}" stroke-width="1.6"/><path d="M186,50 L217,24 L248,50 Z" fill="#D9534F" stroke="${OUT}" stroke-width="1.6"/><rect x="211" y="60" width="12" height="18" fill="#8B5E3C" stroke="${OUT}" stroke-width="1"/></g>`;
  return svg(w, h, '0 0 260 96', b, 'fair-test');
}

module.exports = { lib, svg, circleKid, readingTeacher, lifeStage, STARTER, starter, bean, drop, describeIcon, placePhoto, worldXY, worldWithSpots, testSetup, SKINS, HAIRS, TOPS };
