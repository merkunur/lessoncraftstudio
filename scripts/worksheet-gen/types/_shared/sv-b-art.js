/**
 * sv-b-art.js — the drawings of Batch SV-B (Daily Teaching System Stage F-3, 2026-11-29): children who listen, raise a
 * hand, wait, look at the one who talks, ask and add on; children with screens, cameras and phones; grandma far away,
 * two friends side by side; the story hand (berättarhanden), the three smileys, a Swedish keyboard, the reading-fixer
 * signs (a mouth that sounds out, an arrow back, the eye), the checklist signs (stor bokstav, punkt, mellanrum, read to
 * a friend) and the scene of the listening page (a road).
 *
 * People are the figure set of dk-social-k-art.js person() (not edited): front-view cartoon children with a dark
 * outline; every scene varies the skin tones. Pure functions returning SVG; nothing reads a picture or the cache while
 * the module loads. Every drawing is an svg marked data-lcs-prim="sk-art".
 */
'use strict';
const TOK = require('../../primitives/_tokens.js');
const K = require('./dk-social-k-art.js');
const T = TOK.color;
const f1 = (n) => (Math.round(n * 10) / 10).toString();
const OUT = K.OUT;
const C = K.CLOTH;
const svg = (w, h, body, attrs = '') => `<svg xmlns="http://www.w3.org/2000/svg" width="${f1(w)}" height="${f1(h)}" viewBox="0 0 ${f1(w)} ${f1(h)}" style="display:block;overflow:visible" data-lcs-prim="sk-art"${attrs ? ' ' + attrs : ''}>${body}</svg>`;

/* ================================================================ children */
const LOOKS = [
  { skin: 's2', hair: 'pony', hairColor: 'brown', top: 'teal', bottomColor: 'denim' },
  { skin: 's4', hair: 'short', hairColor: 'black', top: 'coral', bottomColor: 'navy' },
  { skin: 's1', hair: 'braids', hairColor: 'blond', top: 'purple', bottomColor: 'denim' },
  { skin: 's5', hair: 'curly', hairColor: 'black', top: 'yellow', bottomColor: 'khaki' },
  { skin: 's3', hair: 'spiky', hairColor: 'dark', top: 'green', bottomColor: 'denim' },
  { skin: 's6', hair: 'puffs', hairColor: 'black', top: 'pink', bottomColor: 'navy' },
];
/** a child standing, feet on gy; o: person() options (mood, look, turn, la, ra, back) */
function child(x, gy, s, look, o = {}) {
  const L = LOOKS[((look % LOOKS.length) + LOOKS.length) % LOOKS.length];
  const p = K.person({ age: 'child', ...L, bottom: 'pants', s, x, y: gy, mood: o.mood || 'calm', ...o });
  return { svg: p.svg, head: p.head(), p, s, x, gy };
}
/** an adult (pappa) or an elder (mormor) standing */
function grownup(x, gy, s, kind, o = {}) {
  const look = kind === 'elder' ? { age: 'elder', skin: 's2', hair: 'bun', hairColor: 'grey', top: 'lilac', bottom: 'skirt', bottomColor: 'navy', glasses: true }
    : { age: 'adult', skin: 's3', hair: 'short', hairColor: 'dark', top: 'blue', bottomColor: 'denim', beard: true };
  const p = K.person({ ...look, s, x, y: gy, mood: o.mood || 'smile', ...o });
  return { svg: p.svg, head: p.head(), p, s, x, gy };
}
const RAISED = [2.5, -13, 5, -26];     // a straight arm held high above the head (child units, from the shoulder)
const CUP_EAR = [7, -4, 2, -12];       // the hand cupped behind the ear (child units)
const CUE_SKIN = '#F0C08F';
/**
 * The cue of a rule scene (K-735, G1-732): ONE big mark per rule, the size sz of the hourglass, that a six-year-old
 * names: örat (an ear with a hand cupped behind it and sound going in), handen (a big open hand at the top of the
 * straight raised arm), ögat (a big eye with an arrow to the one who talks), timglaset. Each is a <g data-svb-cue>.
 */
function cueEar(cx, cy, sz) {
  const e = sz * 0.5;
  return `<g data-svb-cue="ora">` +
    `<path d="M${f1(cx + e * 0.42)} ${f1(cy - e * 0.86)} Q${f1(cx + e * 1.12)} ${f1(cy)} ${f1(cx + e * 0.42)} ${f1(cy + e * 0.86)}" fill="none" stroke="${OUT}" stroke-width="${f1(e * 0.42)}" stroke-linecap="round"/>` +
    `<path d="M${f1(cx + e * 0.42)} ${f1(cy - e * 0.86)} Q${f1(cx + e * 1.12)} ${f1(cy)} ${f1(cx + e * 0.42)} ${f1(cy + e * 0.86)}" fill="none" stroke="${CUE_SKIN}" stroke-width="${f1(e * 0.3)}" stroke-linecap="round"/>` +
    `<path d="M${f1(cx + e * 0.1)} ${f1(cy - e * 0.8)} C${f1(cx + e * 0.62)} ${f1(cy - e * 0.86)} ${f1(cx + e * 0.66)} ${f1(cy - e * 0.05)} ${f1(cx + e * 0.22)} ${f1(cy + e * 0.32)} C${f1(cx)} ${f1(cy + e * 0.52)} ${f1(cx + e * 0.12)} ${f1(cy + e * 0.84)} ${f1(cx - e * 0.16)} ${f1(cy + e * 0.84)} C${f1(cx - e * 0.44)} ${f1(cy + e * 0.84)} ${f1(cx - e * 0.4)} ${f1(cy + e * 0.5)} ${f1(cx - e * 0.36)} ${f1(cy + e * 0.2)} C${f1(cx - e * 0.4)} ${f1(cy - e * 0.3)} ${f1(cx - e * 0.3)} ${f1(cy - e * 0.76)} ${f1(cx + e * 0.1)} ${f1(cy - e * 0.8)} Z" fill="${CUE_SKIN}" stroke="${OUT}" stroke-width="1.8" stroke-linejoin="round"/>` +
    `<path d="M${f1(cx + e * 0.2)} ${f1(cy - e * 0.44)} Q${f1(cx - e * 0.14)} ${f1(cy - e * 0.42)} ${f1(cx - e * 0.08)} ${f1(cy - e * 0.04)} Q${f1(cx)} ${f1(cy + e * 0.2)} ${f1(cx - e * 0.1)} ${f1(cy + e * 0.4)}" fill="none" stroke="${OUT}" stroke-width="1.6" stroke-linecap="round"/>` +
    `${[0.62, 0.92].map((k) => `<path d="M${f1(cx - e * k - e * 0.1)} ${f1(cy - e * k * 0.7)} Q${f1(cx - e * k - e * 0.42)} ${f1(cy)} ${f1(cx - e * k - e * 0.1)} ${f1(cy + e * k * 0.7)}" fill="none" stroke="${C.coral}" stroke-width="2.4" stroke-linecap="round"/>`).join('')}</g>`;
}
function cueHand(cx, cy, sz) {
  const e = sz * 0.5, fw = e * 0.27;
  const fingers = [-0.6, -0.2, 0.2, 0.6].map((k, i) => { const len = [0.9, 1.05, 1.0, 0.82][i] * e; const x = cx + k * e * 0.62; return `<rect x="${f1(x - fw / 2)}" y="${f1(cy - len)}" width="${f1(fw)}" height="${f1(len + e * 0.2)}" rx="${f1(fw / 2)}" fill="${CUE_SKIN}" stroke="${OUT}" stroke-width="1.6"/>`; }).join('');
  const thumb = `<rect x="${f1(cx - e * 0.62 - fw * 1.6)}" y="${f1(cy - e * 0.05)}" width="${f1(fw)}" height="${f1(e * 0.62)}" rx="${f1(fw / 2)}" transform="rotate(-38 ${f1(cx - e * 0.6)} ${f1(cy + e * 0.4)})" fill="${CUE_SKIN}" stroke="${OUT}" stroke-width="1.6"/>`;
  const palm = `<rect x="${f1(cx - e * 0.6)}" y="${f1(cy - e * 0.08)}" width="${f1(e * 1.2)}" height="${f1(e * 0.86)}" rx="${f1(e * 0.3)}" fill="${CUE_SKIN}" stroke="${OUT}" stroke-width="1.6"/>`;
  const cover = `<rect x="${f1(cx - e * 0.55)}" y="${f1(cy - e * 0.1)}" width="${f1(e * 1.1)}" height="${f1(e * 0.3)}" fill="${CUE_SKIN}"/>`;
  return `<g data-svb-cue="hand">${thumb}${fingers}${palm}${cover}</g>`;
}
function cueEye(cx, cy, sz, tx, ty, fx, fy) {
  const e = sz * 0.5;
  const ang = Math.atan2(ty - fy, tx - fx), hl = 9;
  const ax = tx - Math.cos(ang) * 2, ay = ty - Math.sin(ang) * 2;
  const head = `M${f1(ax - Math.cos(ang - 0.5) * hl)} ${f1(ay - Math.sin(ang - 0.5) * hl)} L${f1(ax)} ${f1(ay)} L${f1(ax - Math.cos(ang + 0.5) * hl)} ${f1(ay - Math.sin(ang + 0.5) * hl)}`;
  return `<g data-svb-cue="oga"><path d="M${f1(fx)} ${f1(fy)} L${f1(ax)} ${f1(ay)}" stroke="${C.teal}" stroke-width="3" stroke-linecap="round"/><path d="${head}" fill="none" stroke="${C.teal}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>` +
    `<path d="M${f1(cx - e)} ${f1(cy)} Q${f1(cx)} ${f1(cy - e * 0.95)} ${f1(cx + e)} ${f1(cy)} Q${f1(cx)} ${f1(cy + e * 0.95)} ${f1(cx - e)} ${f1(cy)} Z" fill="#FFFFFF" stroke="${OUT}" stroke-width="2"/>` +
    `<circle cx="${f1(cx - e * 0.2)}" cy="${f1(cy)}" r="${f1(e * 0.36)}" fill="${C.teal}" stroke="${OUT}" stroke-width="1.2"/><circle cx="${f1(cx - e * 0.24)}" cy="${f1(cy)}" r="${f1(e * 0.16)}" fill="${OUT}"/></g>`;
}

/* ================================================================ marks */
/** a speech bubble over (hx, hy): talk = wavy lines, ask = a big ?, add = a big +, quiet = two short lines */
function bubble(hx, hy, size, kind, maxX = Infinity, minX = -Infinity) {
  const w = kind === 'quiet' ? size * 0.7 : size, h = w * 0.62;
  const cx = Math.max(minX + w * 0.55, Math.min(hx + w * 0.35, maxX - w * 0.6)), cy = hy - h * 0.95;
  const tail = `<path d="M${f1(cx - w * 0.12)} ${f1(cy + h * 0.42)} L${f1(hx + 2)} ${f1(hy - 2)} L${f1(cx + w * 0.06)} ${f1(cy + h * 0.46)}" fill="#FFFFFF" stroke="${OUT}" stroke-width="1.6" stroke-linejoin="round"/>`;
  let inner;
  if (kind === 'ask' || kind === 'add') {
    const sz = h * 0.62;
    inner = kind === 'ask'
      ? `<text x="${f1(cx)}" y="${f1(cy + sz * 0.36)}" text-anchor="middle" font-family="Baloo 2, sans-serif" font-weight="800" font-size="${f1(sz)}" fill="${C.coral}">?</text>`
      : `<path d="M${f1(cx - sz * 0.32)} ${f1(cy)} L${f1(cx + sz * 0.32)} ${f1(cy)} M${f1(cx)} ${f1(cy - sz * 0.32)} L${f1(cx)} ${f1(cy + sz * 0.32)}" stroke="${C.teal}" stroke-width="${f1(sz * 0.16)}" stroke-linecap="round"/>`;
  } else {
    const n = kind === 'quiet' ? 2 : 3, lw = kind === 'quiet' ? 0.26 : 0.32;
    inner = Array.from({ length: n }, (_, k) => { const yy = cy + (k - (n - 1) / 2) * h * 0.22; const x0 = cx - w * lw, x1 = cx + w * lw; return `<path d="M${f1(x0)} ${f1(yy)} q${f1((x1 - x0) / 4)} ${f1(-h * 0.07)} ${f1((x1 - x0) / 2)} 0 t${f1((x1 - x0) / 2)} 0" fill="none" stroke="${OUT}" stroke-width="1.8" stroke-linecap="round"/>`; }).join('');
  }
  return `<g data-svb-bubble="${kind}">${tail}<ellipse cx="${f1(cx)}" cy="${f1(cy)}" rx="${f1(w / 2)}" ry="${f1(h / 2)}" fill="#FFFFFF" stroke="${OUT}" stroke-width="1.6"/>${tail.replace('stroke="' + OUT + '"', 'stroke="none"')}${inner}</g>`;
}
const bubbleTop = (hy, size, kind) => { const w = kind === 'quiet' ? size * 0.7 : size, h = w * 0.62; return hy - h * 0.95 - h * 0.5 - 2; };
/** an hourglass (waiting) centred on (x, y) */
function hourglass(x, y, sz) {
  const a = sz * 0.4, b = sz * 0.5;
  return `<g data-svb-hourglass="1"><rect x="${f1(x - a - 3)}" y="${f1(y - b - 4)}" width="${f1(2 * a + 6)}" height="4" rx="2" fill="#B07A4E" stroke="${OUT}" stroke-width="1"/><rect x="${f1(x - a - 3)}" y="${f1(y + b)}" width="${f1(2 * a + 6)}" height="4" rx="2" fill="#B07A4E" stroke="${OUT}" stroke-width="1"/>` +
    `<path d="M${f1(x - a)} ${f1(y - b)} L${f1(x + a)} ${f1(y - b)} L${f1(x)} ${f1(y)} L${f1(x + a)} ${f1(y + b)} L${f1(x - a)} ${f1(y + b)} L${f1(x)} ${f1(y)} Z" fill="#FFFFFF" stroke="${OUT}" stroke-width="1.6" stroke-linejoin="round"/>` +
    `<path d="M${f1(x - a * 0.55)} ${f1(y + b * 0.86)} L${f1(x + a * 0.55)} ${f1(y + b * 0.86)} L${f1(x)} ${f1(y + b * 0.3)} Z" fill="${C.yellow}"/><path d="M${f1(x - a * 0.4)} ${f1(y - b * 0.7)} L${f1(x + a * 0.4)} ${f1(y - b * 0.7)} L${f1(x)} ${f1(y - b * 0.2)} Z" fill="${C.yellow}"/></g>`;
}
/** sound arcs going into an ear at (x, y) from the left (dir 1) or the right (-1) */
function soundArcs(x, y, r, dir = 1) {
  return `<g data-svb-sound="1">${[1, 1.7, 2.4].map((k) => `<path d="M${f1(x - dir * r * k)} ${f1(y - r * k * 0.7)} Q${f1(x - dir * r * (k + 0.5))} ${f1(y)} ${f1(x - dir * r * k)} ${f1(y + r * k * 0.7)}" fill="none" stroke="${C.coral}" stroke-width="2.2" stroke-linecap="round"/>`).join('')}</g>`;
}
/** dashed look lines from the eyes of a head to a point */
const gaze = (h, tx, ty) => `<path data-svb-gaze="1" d="M${f1(h.x + Math.sign(tx - h.x) * h.r * 0.5)} ${f1(h.y)} L${f1(tx)} ${f1(ty)}" fill="none" stroke="${C.teal}" stroke-width="2.4" stroke-dasharray="5 4" stroke-linecap="round"/>`;

/* ================================================================ talk scenes (rule cards, talk card) */
/**
 * A scene in w x h, two children: the LEFT one talks (open mouth, a bubble), the RIGHT one keeps the rule.
 *   listen  the right child cups a hand behind its ear (sound arcs)        hand  the right child puts a hand up
 *   wait    the right child waits (an hourglass over it)                   look  the right child looks at the talker (gaze line)
 *   ask     the right child asks (a ? bubble)                              add   the right child adds on (a + bubble)
 * v varies the looks of the children.
 */
function talkScene(kind, w, h, v = 0) {
  const gy = h - 3;
  const L = (i) => (v + i * 3) % LOOKS.length;
  const bw = Math.min(w * 0.27, h * 0.5), bh = bw * 0.62;
  // the children fill the height; the bubbles stand BESIDE the heads (outward), so they need no room above
  let s = (h * 0.84) / 66;
  const fitS = (w - 2 * bw - 16) / 60;   // room for both children between the two bubble lanes
  if (fitS < s) s = Math.max(fitS, (h * 0.6) / 66);
  // the four rule scenes keep one child size: room above the head for the hand held high and its cue
  const RULE = ['listen', 'hand', 'wait', 'look'].includes(kind);
  if (RULE) s = Math.min(s, (h - 5) / 80);
  const half = 17 * s;
  const xl = w / 2 - half, xr = w / 2 + half;
  const talking = ['listen', 'wait', 'look'].includes(kind);
  const left = child(xl, gy, s, L(0), talking ? { mood: 'open', look: 1 } : { mood: 'smile', look: 1, turn: 1 });
  const ro = { look: -1, turn: -1, mood: 'calm' };
  if (kind === 'hand') { ro.ra = RAISED; ro.mood = 'smile'; }
  if (kind === 'listen') ro.ra = CUP_EAR;
  if (kind === 'ask' || kind === 'add') ro.mood = 'open';
  const right = child(xr, gy, s, L(1), ro);
  let over = '';
  // a bubble beside a head: side -1 = to the left of the head, 1 = to the right; the tail points at the mouth
  const side = (k, dir, kd) => {
    const hh = k.head;
    const cx = Math.max(bw / 2 + 2, Math.min(w - bw / 2 - 2, hh.x + dir * (hh.r * 1.25 + bw / 2)));
    const cy = Math.max(bh / 2 + 2, hh.y - hh.r * 0.5);
    const mx = hh.x + dir * hh.r * 0.7, my = hh.y + hh.r * 0.35;
    const tail = `<path d="M${f1(cx - dir * bw * 0.28)} ${f1(cy + bh * 0.26)} L${f1(mx)} ${f1(my)} L${f1(cx - dir * bw * 0.1)} ${f1(cy + bh * 0.4)}" fill="#FFFFFF" stroke="${OUT}" stroke-width="1.6" stroke-linejoin="round"/>`;
    let inner;
    if (kd === 'ask') inner = `<text x="${f1(cx)}" y="${f1(cy + bh * 0.24)}" text-anchor="middle" font-family="Baloo 2, sans-serif" font-weight="800" font-size="${f1(bh * 0.68)}" fill="${C.coral}">?</text>`;
    else if (kd === 'add') inner = `<path d="M${f1(cx - bh * 0.22)} ${f1(cy)} L${f1(cx + bh * 0.22)} ${f1(cy)} M${f1(cx)} ${f1(cy - bh * 0.22)} L${f1(cx)} ${f1(cy + bh * 0.22)}" stroke="${C.teal}" stroke-width="${f1(bh * 0.12)}" stroke-linecap="round"/>`;
    else inner = [-1, 0, 1].map((q) => { const yy = cy + q * bh * 0.22, x0 = cx - bw * 0.3, x1 = cx + bw * 0.3; return `<path d="M${f1(x0)} ${f1(yy)} q${f1((x1 - x0) / 4)} ${f1(-bh * 0.07)} ${f1((x1 - x0) / 2)} 0 t${f1((x1 - x0) / 2)} 0" fill="none" stroke="${OUT}" stroke-width="1.6" stroke-linecap="round"/>`; }).join('');
    return `<g data-svb-bubble="${kd}">${tail}<ellipse cx="${f1(cx)}" cy="${f1(cy)}" rx="${f1(bw / 2)}" ry="${f1(bh / 2)}" fill="#FFFFFF" stroke="${OUT}" stroke-width="1.6"/>${tail.replace('stroke="' + OUT + '"', 'stroke="none"')}${inner}</g>`;
  };
  if (talking) over += side(left, -1, 'talk');
  // the cue: one big mark beside the right child's head (the hand: at the top of the raised arm), the hourglass's size
  const hh = right.head, sz = hh.r * 2.0;
  const cx = Math.min(w - sz * 0.62, hh.x + hh.r + 4 + sz * 0.5), cy = Math.max(sz * 0.55, hh.y - hh.r * 0.2);
  if (kind === 'wait') over += `<g data-svb-cue="timglas">${hourglass(cx, cy, sz)}</g>`;
  if (kind === 'listen') over += cueEar(cx, cy, sz * 1.22);
  if (kind === 'hand') { const [hx, hy] = right.p.hand('r'); over += cueHand(hx, Math.max(sz * 0.62, hy - sz * 0.1), sz * 1.18); }
  if (kind === 'look') over += cueEye(cx, cy, sz, left.head.x + left.head.r * 1.15, left.head.y, hh.x - hh.r * 0.95, hh.y);
  if (kind === 'ask') over += side(right, 1, 'ask');
  if (kind === 'add') over += side(right, 1, 'add');
  return svg(w, h, left.svg + right.svg + over, `data-svb-scene="${kind}"`);
}

/* ================================================================ message and screen scenes */
/** a tablet (landscape) with something on its screen; `screen` is svg in a 100 x 64 box */
function tablet(x, y, w, screen = '') {
  const h = w * 0.68, sc = (w - 12) / 100;
  return `<g data-svb-tablet="1"><rect x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}" rx="${f1(w * 0.07)}" fill="#3B3F46" stroke="${OUT}" stroke-width="1.6"/>` +
    `<rect x="${f1(x + 6)}" y="${f1(y + 6)}" width="${f1(w - 12)}" height="${f1(h - 12)}" rx="2" fill="#DDEFF5"/>` +
    `<g transform="translate(${f1(x + 6)} ${f1(y + 6)}) scale(${f1(sc * 100) / 100} ${f1(((h - 12) / 64) * 100) / 100})">${screen}</g></g>`;
}
/** a camera (front view) centred on (x, y) */
function camera(x, y, w) {
  const h = w * 0.66;
  return `<g data-svb-camera="1"><rect x="${f1(x - w / 2)}" y="${f1(y - h / 2)}" width="${f1(w)}" height="${f1(h)}" rx="${f1(w * 0.12)}" fill="#3B3F46" stroke="${OUT}" stroke-width="1.6"/>` +
    `<rect x="${f1(x - w * 0.3)}" y="${f1(y - h / 2 - w * 0.12)}" width="${f1(w * 0.26)}" height="${f1(w * 0.14)}" rx="2" fill="#3B3F46" stroke="${OUT}" stroke-width="1.4"/>` +
    `<circle cx="${f1(x)}" cy="${f1(y + h * 0.06)}" r="${f1(h * 0.34)}" fill="#9AA4AE" stroke="${OUT}" stroke-width="1.6"/><circle cx="${f1(x)}" cy="${f1(y + h * 0.06)}" r="${f1(h * 0.18)}" fill="#2B2E33"/><circle cx="${f1(x + w * 0.34)}" cy="${f1(y - h * 0.25)}" r="${f1(w * 0.05)}" fill="${C.yellow}"/></g>`;
}
/** a cell phone (the figure set's drawn phone) at (x, y) of height hh */
const phone = (x, y, hh) => `<g transform="translate(${f1(x)} ${f1(y)}) scale(${f1(hh / 100 * 100) / 100})">${K.obj('cell-phone')}</g>`;
/** screen contents (100 x 64) */
const SCREEN = {
  grandma: () => { const g = grownup(50, 70, 0.55, 'elder'); return `<rect x="0" y="0" width="100" height="64" fill="#F7EEDD"/>${g.svg}`; },
  form: () => `<rect x="0" y="0" width="100" height="64" fill="#FFFFFF"/>${[12, 30, 48].map((y) => `<rect x="10" y="${y}" width="80" height="10" rx="2" fill="#FFFFFF" stroke="${OUT}" stroke-width="1.6"/>`).join('')}<path d="M14 ${f1(17)} q4 -6 8 0 t8 0" fill="none" stroke="${OUT}" stroke-width="1.4"/>`,
  scary: () => `<rect x="0" y="0" width="100" height="64" fill="#3F3550"/><path d="M28 50 L34 18 L44 30 L50 10 L56 30 L66 18 L72 50 Z" fill="#7A2E3B" stroke="#1E1E28" stroke-width="2"/><circle cx="42" cy="36" r="4.5" fill="#F7C948"/><circle cx="58" cy="36" r="4.5" fill="#F7C948"/><path d="M40 46 L44 43 L48 46 L52 43 L56 46 L60 43" fill="none" stroke="#F7F4EE" stroke-width="2"/>`,
  film: () => `<rect x="0" y="0" width="100" height="64" fill="#9CD3F0"/><rect x="0" y="44" width="100" height="20" fill="#6BB36B"/>${K.sun(76, 18, 8)}<path d="M20 44 L36 22 L52 44 Z" fill="#8C6BB1" stroke="${OUT}" stroke-width="1.2"/>`,
  ask: () => `<rect x="0" y="0" width="100" height="64" fill="#FFFFFF"/><rect x="8" y="8" width="62" height="22" rx="10" fill="#E9DFCA" stroke="${OUT}" stroke-width="1.4"/><text x="39" y="25" text-anchor="middle" font-family="Baloo 2, sans-serif" font-weight="800" font-size="18" fill="${OUT}">?</text>` +
    `<path d="M40 56 L40 42 L55 34 L70 42 L70 56 Z" fill="${C.coral}" stroke="${OUT}" stroke-width="1.4"/><rect x="51" y="46" width="8" height="10" fill="#FFFFFF" stroke="${OUT}" stroke-width="1"/>`,
  drawing: () => `<rect x="0" y="0" width="100" height="64" fill="#FFFFFF"/>${K.sun(30, 22, 8)}<path d="M50 54 L50 36 L66 26 L82 36 L82 54 Z" fill="#F2784B" stroke="${OUT}" stroke-width="1.4"/>`,
  book: () => `<rect x="0" y="0" width="100" height="64" fill="#F7EEDD"/><path d="M50 14 Q34 8 16 12 L16 54 Q34 50 50 56 Z" fill="#FFFFFF" stroke="${OUT}" stroke-width="1.6"/><path d="M50 14 Q66 8 84 12 L84 54 Q66 50 50 56 Z" fill="#FFFFFF" stroke="${OUT}" stroke-width="1.6"/>${[22, 30, 38, 46].map((y) => `<path d="M22 ${y} L44 ${y}" stroke="#A7B3BE" stroke-width="2"/><path d="M56 ${y} L78 ${y}" stroke="#A7B3BE" stroke-width="2"/>`).join('')}` +
    `<path d="M88 22 q6 10 0 20" fill="none" stroke="${C.coral}" stroke-width="2.4" stroke-linecap="round"/><path d="M93 17 q9 15 0 30" fill="none" stroke="${C.coral}" stroke-width="2.4" stroke-linecap="round"/>`,
  download: () => `<rect x="0" y="0" width="100" height="64" fill="#FFFFFF"/><rect x="18" y="8" width="26" height="26" rx="6" fill="${C.purple}" stroke="${OUT}" stroke-width="1.4"/><circle cx="31" cy="21" r="6" fill="${C.yellow}"/>` +
    `<path d="M66 8 L66 34 M56 25 L66 35 L76 25" fill="none" stroke="${C.teal}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M52 44 L52 52 L80 52 L80 44" fill="none" stroke="${C.teal}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`,
  askPhoto: () => `<rect x="0" y="0" width="100" height="64" fill="#FFFFFF"/><rect x="8" y="8" width="62" height="22" rx="10" fill="#E9DFCA" stroke="${OUT}" stroke-width="1.4"/><text x="39" y="25" text-anchor="middle" font-family="Baloo 2, sans-serif" font-weight="800" font-size="18" fill="${OUT}">?</text>` +
    `<rect x="46" y="36" width="34" height="22" rx="4" fill="#3B3F46" stroke="${OUT}" stroke-width="1.2"/><circle cx="63" cy="47" r="7" fill="#9AA4AE" stroke="${OUT}" stroke-width="1.2"/><circle cx="63" cy="47" r="3.4" fill="#2B2E33"/>`,
};
/** a paper with a child's drawing (a sun and a house), centred on (x, y) */
function drawingPaper(x, y, w) {
  const h = w * 0.74;
  return `<g data-svb-paper="1" transform="translate(${f1(x - w / 2)} ${f1(y - h / 2)}) scale(${f1(w / 100 * 100) / 100} ${f1(h / 74 * 100) / 100})"><rect x="0" y="0" width="100" height="74" fill="#FFFFFF" stroke="${OUT}" stroke-width="1.8"/>` +
    `${K.sun(28, 24, 9)}<path d="M50 64 L50 42 L68 30 L86 42 L86 64 Z" fill="#F2784B" stroke="${OUT}" stroke-width="1.6"/><rect x="63" y="50" width="10" height="14" fill="#FFFFFF" stroke="${OUT}" stroke-width="1.2"/></g>`;
}
/**
 * Scenes of K-740 (what to share) and K-739 (two children talk, grandma far away, two friends side by side, pappa at work).
 */
function shareScene(kind, w, h, v = 0) {
  const gy = h - 3;
  const s = (h * 0.8) / 66;
  const L = (i) => (v + i * 2) % LOOKS.length;
  const tw = Math.min(w * 0.5, h * 1.05), ty = Math.max(4, h * 0.42 - tw * 0.34), tx = w * 0.96 - tw;
  const kid = (o = {}) => child(Math.max(w * 0.2, 13 * s), gy, s, L(0), { mood: 'calm', look: 1, turn: 1, ...o });
  let body = '';
  if (kind === 'show-grandma') {
    const c = kid({ mood: 'smile' });
    body = c.svg + tablet(tx, ty, tw, SCREEN.grandma()) + drawingPaper(c.head.x + c.head.r * 2.6, c.head.y + c.head.r * 3.2, Math.min(w * 0.22, h * 0.36));
  } else if (kind === 'photo-drawing') {
    const c = kid({ mood: 'smile', ra: [7, -2, 14, -6] });
    const hd = c.p.hand('r');
    body = c.svg + camera(hd[0] + h * 0.1, hd[1] - 4, h * 0.28) + drawingPaper(w * 0.96 - h * 0.42, h * 0.45, h * 0.62);
  } else if (kind === 'film-dad') {
    const g = grownup(w * 0.62, gy, s * 0.78, 'adult', { back: true });
    const c = child(w * 0.38, gy, s * 0.95, L(0), { back: true });
    body = `<rect x="${f1(w * 0.12)}" y="${f1(h * 0.02)}" width="${f1(w * 0.76)}" height="${f1(h * 0.4)}" rx="4" fill="#3B3F46" stroke="${OUT}" stroke-width="1.6"/>` +
      `<g transform="translate(${f1(w * 0.12 + 5)} ${f1(h * 0.02 + 5)}) scale(${f1((w * 0.76 - 10) / 100 * 100) / 100} ${f1((h * 0.4 - 10) / 64 * 100) / 100})">${SCREEN.film()}</g>` + g.svg + c.svg;
  } else if (kind === 'call-grandma') {
    const c = kid({ mood: 'open', look: 0, turn: 0, ra: [6, -6, 2, -16] });
    const hh = c.head;
    const g = grownup(w * 0.84, gy, s * 0.85, 'elder', { mood: 'open', look: -1, turn: -1, la: [-6, -6, -2, -16] });
    body = c.svg + phone(hh.x + hh.r * 0.2, hh.y - hh.r * 1.25, hh.r * 2.6) + g.svg + phone(g.head.x - g.head.r * 1.7, g.head.y - g.head.r * 1.25, g.head.r * 2.6) +
      `<path d="M${f1(w * 0.36)} ${f1(h * 0.18)} q${f1(w * 0.07)} -10 ${f1(w * 0.14)} 0 t${f1(w * 0.14)} 0" fill="none" stroke="${C.coral}" stroke-width="2.6" stroke-dasharray="6 5" stroke-linecap="round"/>`;
  } else if (kind === 'photo-friend') {
    const c = kid({ mood: 'smile', ra: [7, -2, 14, -6] });
    const f = child(w * 0.82, gy, s, L(1), { mood: 'sad', look: -1, turn: -1, la: [-6, -6, -4, -18] });
    const hd = c.p.hand('r');
    body = c.svg + f.svg + camera(hd[0] + h * 0.1, hd[1] - 4, h * 0.28);
  } else if (kind === 'stranger-asks') {
    body = kid().svg + tablet(tx, ty, tw, SCREEN.ask());
  } else if (kind === 'scary') {
    body = kid({ mood: 'open' }).svg + tablet(tx, ty, tw, SCREEN.scary()) + motion(w * 0.04, h * 0.3);
  } else if (kind === 'game-form') {
    body = kid().svg + tablet(tx, ty, tw, SCREEN.form());
  } else if (kind === 'listen-story') {
    body = kid({ mood: 'smile' }).svg + tablet(tx, ty, tw, SCREEN.book());
  } else if (kind === 'send-with-adult') {
    const g = grownup(w * 0.4, gy, s * 0.78, 'adult', { mood: 'smile', look: 1, turn: 1 });
    const c = child(w * 0.2, gy, s, L(0), { mood: 'smile', look: 1, turn: 1 });
    body = g.svg + c.svg + tablet(w * 0.98 - tw * 0.9, ty, tw * 0.9, SCREEN.drawing());
  } else if (kind === 'download') {
    body = kid().svg + tablet(tx, ty, tw, SCREEN.download());
  } else if (kind === 'stranger-photo') {
    body = kid().svg + tablet(tx, ty, tw, SCREEN.askPhoto());
  } else if (kind === 'talk') {
    const a = child(w * 0.3, gy, s * 0.9, L(0), { mood: 'open', look: 1, turn: 1 }), b = child(w * 0.7, gy, s * 0.9, L(1), { mood: 'smile', look: -1, turn: -1 });
    body = a.svg + b.svg + bubble(a.head.x + a.head.r * 0.8, a.head.y - a.head.r * 0.6, Math.min(w * 0.34, h * 0.5), 'talk', w - 2, 2);
  } else if (kind === 'faraway') {
    // the road runs from the front (bottom right) to grandma's small house far away (top left); grandma, small, by it
    const g = grownup(w * 0.08 + h * 0.216 + h * 0.1, h * 0.5, s * 0.36, 'elder', { mood: 'smile' });
    body = `<rect x="0" y="${f1(h * 0.5)}" width="${f1(w)}" height="${f1(h * 0.5)}" fill="#E4F1DC"/>` +
      `<path d="M${f1(w * 0.62)} ${f1(h)} L${f1(w * 0.98)} ${f1(h)} L${f1(w * 0.3)} ${f1(h * 0.5)} L${f1(w * 0.24)} ${f1(h * 0.5)} Z" fill="#D8CDB6"/>` +
      `<g transform="translate(${f1(w * 0.08)} ${f1(h * 0.3)}) scale(${f1(h * 0.0036 * 100) / 100})"><path d="M0 60 L0 30 L30 8 L60 30 L60 60 Z" fill="${C.coral}" stroke="${OUT}" stroke-width="3"/><rect x="22" y="38" width="16" height="22" fill="#FFFFFF" stroke="${OUT}" stroke-width="2.4"/></g>` +
      K.pine(w * 0.62, h * 0.52, h * 0.28) + K.pine(w * 0.74, h * 0.54, h * 0.34) + K.pine(w * 0.9, h * 0.58, h * 0.44) + g.svg;
  } else if (kind === 'beside') {
    const a = child(w * 0.32, gy, s * 0.95, L(0), { mood: 'smile', look: 1, turn: 1 }), b = child(w * 0.66, gy, s * 0.95, L(1), { mood: 'smile', look: -1, turn: -1 });
    body = a.svg + b.svg + `<rect x="${f1(w * 0.08)}" y="${f1(gy - h * 0.36)}" width="${f1(w * 0.84)}" height="${f1(h * 0.07)}" fill="#C9A66B" stroke="${OUT}" stroke-width="1.4"/>` +
      `<rect x="${f1(w * 0.12)}" y="${f1(gy - h * 0.29)}" width="${f1(w * 0.04)}" height="${f1(h * 0.29)}" fill="#A9864B" stroke="${OUT}" stroke-width="1"/><rect x="${f1(w * 0.84)}" y="${f1(gy - h * 0.29)}" width="${f1(w * 0.04)}" height="${f1(h * 0.29)}" fill="#A9864B" stroke="${OUT}" stroke-width="1"/>`;
  } else if (kind === 'work') {
    body = `<g transform="translate(${f1((w - h) / 2)} 0) scale(${f1(h / 100 * 100) / 100})">${K.worker('builder', { skin: 's3', hair: 'short', hairColor: 'dark', beard: true })}</g>`;
  } else throw new Error('sv-b-art: no scene ' + kind);
  return svg(w, h, body, `data-svb-scene="${kind}"`);
}
const motion = (x, y) => K.motion(x, y, -1, 3, 10, C.coral);

/* ================================================================ the story hand (berättarhanden) */
/**
 * A big left hand, palm up: five wide rounded fingers fanned over a palm. Returns { svg, fingers: [{ cx, tipY, baseY, w }] }
 * so the page can place a symbol at each fingertip and a drawing space down each finger. open: which fingers are open
 * (the others are filled grey).
 */
function storyHand(w, h, open = [true, true, true, true, true]) {
  const fw = Math.round(w * 0.15), gap = Math.round(w * 0.012);
  const palmW = 4 * fw + 3 * gap + 16, px = w * 0.6;
  const palmY = h * 0.6, palmH = h * 0.36;
  const xs = [-2, -1, 0, 1].map((k) => px + (k + 0.5) * (fw + gap));
  // the middle finger is the longest, the little finger the shortest (pek, lång, ring, lill)
  const tops = [h * 0.08, h * 0.0, h * 0.045, h * 0.15];
  const fingers = [];
  let body = '';
  // the thumb (left, slanted out from the palm), then the four fingers
  const thumb = { cx: px - palmW * 0.5 + fw * 0.2, tipY: palmY + palmH * 0.36 - h * 0.44, baseY: palmY + palmH * 0.36, w: fw, rot: -36 };
  const all = [thumb].concat(xs.map((x, i) => ({ cx: x, tipY: tops[i], baseY: palmY + 10, w: fw, rot: 0 })));
  all.forEach((f, i) => {
    const fill = open[i] ? '#FFFFFF' : '#D9D4CC';
    const x0 = f.cx - f.w / 2, ht = f.baseY - f.tipY;
    body += `<g transform="rotate(${f.rot} ${f1(f.cx)} ${f1(f.baseY)})"><rect data-svb-finger="${i}" x="${f1(x0)}" y="${f1(f.tipY)}" width="${f1(f.w)}" height="${f1(ht)}" rx="${f1(f.w / 2)}" fill="${fill}" stroke="${OUT}" stroke-width="2.6"/></g>`;
    fingers.push({ ...f, open: open[i] });
  });
  body += `<path d="M${f1(px - palmW / 2)} ${f1(palmY)} Q${f1(px - palmW / 2)} ${f1(palmY + palmH)} ${f1(px)} ${f1(palmY + palmH)} Q${f1(px + palmW / 2)} ${f1(palmY + palmH)} ${f1(px + palmW / 2)} ${f1(palmY)} Z" fill="#FFFFFF" stroke="${OUT}" stroke-width="2.6"/>` +
    `<rect x="${f1(px - palmW / 2 + 1.5)}" y="${f1(palmY - 12)}" width="${f1(palmW - 3)}" height="16" fill="#FFFFFF"/>`;
  // the fingers grow out of the palm: a small web between two fingers, and the outer edges run on into the palm's sides
  const four = all.slice(1), jy = palmY - 12;
  let joins = '';
  for (let i = 0; i < 3; i++) { const a = four[i].cx + fw / 2, b = four[i + 1].cx - fw / 2; joins += `M${f1(a)} ${f1(jy)} Q${f1((a + b) / 2)} ${f1(jy + gap * 1.4 + 4)} ${f1(b)} ${f1(jy)} `; }
  joins += `M${f1(four[0].cx - fw / 2)} ${f1(jy)} Q${f1(four[0].cx - fw / 2)} ${f1(palmY)} ${f1(px - palmW / 2)} ${f1(palmY + 6)} `;
  joins += `M${f1(four[3].cx + fw / 2)} ${f1(jy)} Q${f1(four[3].cx + fw / 2)} ${f1(palmY)} ${f1(px + palmW / 2)} ${f1(palmY + 6)}`;
  body += `<path data-svb-handjoin="1" d="${joins}" fill="none" stroke="${OUT}" stroke-width="2.6" stroke-linecap="round"/>`;
  return { svg: svg(w, h, body, 'data-svb-hand="1"'), fingers, palm: { x0: px - palmW / 2, x1: px + palmW / 2, y: palmY, h: palmH } };
}

/* ================================================================ smileys, symbols */
/** a smiley: glad, mellan (straight mouth), ledsen; drawn in a px box */
function smiley(kind, px) {
  const r = px / 2 - 2, c = px / 2;
  const mouth = kind === 'glad' ? `<path d="M${f1(c - r * 0.45)} ${f1(c + r * 0.2)} Q${f1(c)} ${f1(c + r * 0.62)} ${f1(c + r * 0.45)} ${f1(c + r * 0.2)}" fill="none" stroke="${OUT}" stroke-width="${f1(r * 0.12)}" stroke-linecap="round"/>`
    : kind === 'ledsen' ? `<path d="M${f1(c - r * 0.42)} ${f1(c + r * 0.5)} Q${f1(c)} ${f1(c + r * 0.12)} ${f1(c + r * 0.42)} ${f1(c + r * 0.5)}" fill="none" stroke="${OUT}" stroke-width="${f1(r * 0.12)}" stroke-linecap="round"/>`
      : `<path d="M${f1(c - r * 0.4)} ${f1(c + r * 0.36)} L${f1(c + r * 0.4)} ${f1(c + r * 0.36)}" stroke="${OUT}" stroke-width="${f1(r * 0.12)}" stroke-linecap="round"/>`;
  return svg(px, px, `<circle cx="${f1(c)}" cy="${f1(c)}" r="${f1(r)}" fill="#FFFFFF" stroke="${OUT}" stroke-width="2.4"/><circle cx="${f1(c - r * 0.35)}" cy="${f1(c - r * 0.2)}" r="${f1(r * 0.1)}" fill="${OUT}"/><circle cx="${f1(c + r * 0.35)}" cy="${f1(c - r * 0.2)}" r="${f1(r * 0.1)}" fill="${OUT}"/>${mouth}`, `data-svb-smiley="${kind}"`);
}
/** a person sign (who): a round head and shoulders */
const personSign = (px) => svg(px, px, `<circle cx="${f1(px / 2)}" cy="${f1(px * 0.32)}" r="${f1(px * 0.2)}" fill="${C.teal}"/><path d="M${f1(px * 0.16)} ${f1(px * 0.94)} Q${f1(px * 0.16)} ${f1(px * 0.56)} ${f1(px / 2)} ${f1(px * 0.56)} Q${f1(px * 0.84)} ${f1(px * 0.56)} ${f1(px * 0.84)} ${f1(px * 0.94)} Z" fill="${C.teal}"/>`, 'data-svb-sign="person"');
/** an hourglass sign */
/** a plate with a fork (left) and a knife (right): «what does it eat?» without naming a food */
const plateSign = (px) => svg(px, px, `<circle cx="${f1(px / 2)}" cy="${f1(px / 2)}" r="${f1(px * 0.3)}" fill="#FFFFFF" stroke="${OUT}" stroke-width="${f1(px * 0.05)}"/><circle cx="${f1(px / 2)}" cy="${f1(px / 2)}" r="${f1(px * 0.19)}" fill="none" stroke="#C9C2B8" stroke-width="${f1(px * 0.03)}"/>` +
  `<path d="M${f1(px * 0.09)} ${f1(px * 0.16)} L${f1(px * 0.09)} ${f1(px * 0.4)} M${f1(px * 0.045)} ${f1(px * 0.16)} L${f1(px * 0.045)} ${f1(px * 0.34)} Q${f1(px * 0.045)} ${f1(px * 0.42)} ${f1(px * 0.09)} ${f1(px * 0.42)} Q${f1(px * 0.135)} ${f1(px * 0.42)} ${f1(px * 0.135)} ${f1(px * 0.34)} L${f1(px * 0.135)} ${f1(px * 0.16)} M${f1(px * 0.09)} ${f1(px * 0.42)} L${f1(px * 0.09)} ${f1(px * 0.86)}" fill="none" stroke="${OUT}" stroke-width="${f1(px * 0.04)}" stroke-linecap="round"/>` +
  `<path d="M${f1(px * 0.91)} ${f1(px * 0.86)} L${f1(px * 0.91)} ${f1(px * 0.5)}" stroke="${OUT}" stroke-width="${f1(px * 0.05)}" stroke-linecap="round"/><path d="M${f1(px * 0.91)} ${f1(px * 0.52)} L${f1(px * 0.91)} ${f1(px * 0.14)} Q${f1(px * 0.99)} ${f1(px * 0.28)} ${f1(px * 0.96)} ${f1(px * 0.52)} Z" fill="#DADDE2" stroke="${OUT}" stroke-width="${f1(px * 0.035)}" stroke-linejoin="round"/>`, 'data-svb-sign="mat"');
const hourglassSign = (px) => svg(px, px, hourglass(px / 2, px / 2, px * 0.78), 'data-svb-sign="timglas"');
/** a question sign: a ? in a bubble */
const askSign = (px) => svg(px, px, `<ellipse cx="${f1(px / 2)}" cy="${f1(px * 0.44)}" rx="${f1(px * 0.44)}" ry="${f1(px * 0.36)}" fill="#FFFFFF" stroke="${OUT}" stroke-width="2.2"/><path d="M${f1(px * 0.3)} ${f1(px * 0.74)} L${f1(px * 0.22)} ${f1(px * 0.96)} L${f1(px * 0.46)} ${f1(px * 0.78)}" fill="#FFFFFF" stroke="${OUT}" stroke-width="2.2" stroke-linejoin="round"/><text x="${f1(px / 2)}" y="${f1(px * 0.6)}" text-anchor="middle" font-family="Baloo 2, sans-serif" font-weight="800" font-size="${f1(px * 0.48)}" fill="${C.coral}">?</text>`, 'data-svb-sign="fraga"');
/** a place sign (where): a map pin */
const pinSign = (px) => svg(px, px, `<path d="M${f1(px / 2)} ${f1(px * 0.94)} C${f1(px * 0.2)} ${f1(px * 0.6)} ${f1(px * 0.16)} ${f1(px * 0.46)} ${f1(px * 0.16)} ${f1(px * 0.38)} A${f1(px * 0.34)} ${f1(px * 0.34)} 0 1 1 ${f1(px * 0.84)} ${f1(px * 0.38)} C${f1(px * 0.84)} ${f1(px * 0.46)} ${f1(px * 0.8)} ${f1(px * 0.6)} ${f1(px / 2)} ${f1(px * 0.94)} Z" fill="${C.coral}" stroke="${OUT}" stroke-width="2"/><circle cx="${f1(px / 2)}" cy="${f1(px * 0.38)}" r="${f1(px * 0.13)}" fill="#FFFFFF" stroke="${OUT}" stroke-width="1.6"/>`, 'data-svb-sign="plats"');
/** sun and moon (when): a sun on the left half, a crescent on the right */
const sunMoonSign = (px) => svg(px, px, K.sun(px * 0.3, px * 0.42, px * 0.14) + `<path d="M${f1(px * 0.78)} ${f1(px * 0.24)} A${f1(px * 0.22)} ${f1(px * 0.22)} 0 1 0 ${f1(px * 0.8)} ${f1(px * 0.74)} A${f1(px * 0.17)} ${f1(px * 0.17)} 0 1 1 ${f1(px * 0.78)} ${f1(px * 0.24)} Z" fill="#E9D98A" stroke="${OUT}" stroke-width="1.6"/>`, 'data-svb-sign="solmane"');
/** the reading-fixer signs: a mouth that sounds out (lips with sound lines), an arrow back, an eye is a library picture */
// a face in profile (looking right) with an open mouth and sound coming out: sounding out
const mouthSign = (px) => svg(px, px, `<path d="M${f1(px * 0.58)} ${f1(px * 0.1)} Q${f1(px * 0.12)} ${f1(px * 0.06)} ${f1(px * 0.1)} ${f1(px * 0.5)} Q${f1(px * 0.12)} ${f1(px * 0.86)} ${f1(px * 0.48)} ${f1(px * 0.92)} L${f1(px * 0.5)} ${f1(px * 0.7)} L${f1(px * 0.58)} ${f1(px * 0.68)} L${f1(px * 0.56)} ${f1(px * 0.6)} L${f1(px * 0.64)} ${f1(px * 0.56)} L${f1(px * 0.56)} ${f1(px * 0.5)} L${f1(px * 0.66)} ${f1(px * 0.4)} L${f1(px * 0.58)} ${f1(px * 0.3)} Z" fill="#F0C08F" stroke="${OUT}" stroke-width="2"/>` +
  `<circle cx="${f1(px * 0.46)}" cy="${f1(px * 0.32)}" r="${f1(px * 0.035)}" fill="${OUT}"/><path d="M${f1(px * 0.66)} ${f1(px * 0.4)} L${f1(px * 0.56)} ${f1(px * 0.5)} L${f1(px * 0.64)} ${f1(px * 0.56)}" fill="#9B3B34" stroke="${OUT}" stroke-width="1.6" stroke-linejoin="round"/>` +
  [0.76, 0.86].map((k, i) => `<path d="M${f1(px * k)} ${f1(px * (0.36 - i * 0.08))} Q${f1(px * (k + 0.08))} ${f1(px * 0.48)} ${f1(px * k)} ${f1(px * (0.6 + i * 0.08))}" fill="none" stroke="${C.coral}" stroke-width="2.6" stroke-linecap="round"/>`).join(''), 'data-svb-sign="ljuda"');
const backSign = (px) => svg(px, px, `<path d="M${f1(px * 0.84)} ${f1(px * 0.68)} Q${f1(px * 0.84)} ${f1(px * 0.3)} ${f1(px * 0.46)} ${f1(px * 0.3)} L${f1(px * 0.24)} ${f1(px * 0.3)}" fill="none" stroke="${C.teal}" stroke-width="${f1(px * 0.1)}" stroke-linecap="round"/><path d="M${f1(px * 0.36)} ${f1(px * 0.12)} L${f1(px * 0.14)} ${f1(px * 0.3)} L${f1(px * 0.36)} ${f1(px * 0.48)}" fill="none" stroke="${C.teal}" stroke-width="${f1(px * 0.1)}" stroke-linecap="round" stroke-linejoin="round"/>`, 'data-svb-sign="lasaom"');
/** the checklist signs: Aa, a full stop, a space between two words, two children (read to a friend) */
function checkSign(kind, px) {
  if (kind === 'stor') return svg(px, px, `<text x="${f1(px * 0.06)}" y="${f1(px * 0.8)}" font-family="Baloo 2, sans-serif" font-weight="800" font-size="${f1(px * 0.74)}" fill="${C.coral}">A</text><text x="${f1(px * 0.56)}" y="${f1(px * 0.8)}" font-family="Baloo 2, sans-serif" font-weight="700" font-size="${f1(px * 0.46)}" fill="${OUT}">a</text>`, 'data-svb-sign="stor"');
  if (kind === 'punkt') return svg(px, px, `<path d="M${f1(px * 0.08)} ${f1(px * 0.72)} L${f1(px * 0.62)} ${f1(px * 0.72)}" stroke="${OUT}" stroke-width="3" stroke-linecap="round"/><circle cx="${f1(px * 0.8)}" cy="${f1(px * 0.64)}" r="${f1(px * 0.1)}" fill="${C.coral}"/>`, 'data-svb-sign="punkt"');
  if (kind === 'mellanrum') return svg(px, px, `<rect x="${f1(px * 0.04)}" y="${f1(px * 0.38)}" width="${f1(px * 0.3)}" height="${f1(px * 0.22)}" rx="3" fill="${OUT}"/><rect x="${f1(px * 0.66)}" y="${f1(px * 0.38)}" width="${f1(px * 0.3)}" height="${f1(px * 0.22)}" rx="3" fill="${OUT}"/><path d="M${f1(px * 0.4)} ${f1(px * 0.74)} L${f1(px * 0.6)} ${f1(px * 0.74)} M${f1(px * 0.4)} ${f1(px * 0.66)} L${f1(px * 0.4)} ${f1(px * 0.8)} M${f1(px * 0.6)} ${f1(px * 0.66)} L${f1(px * 0.6)} ${f1(px * 0.8)}" stroke="${C.coral}" stroke-width="2.6" stroke-linecap="round"/>`, 'data-svb-sign="mellanrum"');
  if (kind === 'kompis') return shareScene('talk', px, px, 2).replace('data-svb-scene="talk"', 'data-svb-sign="kompis"');
  throw new Error('sv-b-art: no check sign ' + kind);
}

/* ================================================================ a Swedish keyboard */
const KB_ROWS = [
  ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P', 'Å'],
  ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L', 'Ö', 'Ä'],
  ['Z', 'X', 'C', 'V', 'B', 'N', 'M', ',', '.', '-'],
];
/**
 * The letter part of a Swedish keyboard (svensk layout) with the shift keys and the space bar. key: the key size (px).
 * Every key is stamped data-svb-key (its label; "skift", "mellanslag"); returns { svg, w, h }.
 */
function keyboard(key) {
  const g = key * 0.12, rowOff = [0.5, 0.8, 0.3];
  const shiftW = key * 1.55;
  const W = shiftW + g + 10 * (key + g) + key * 1.4, H = 4 * (key + g) + g;
  let b = `<rect x="0" y="0" width="${f1(W)}" height="${f1(H)}" rx="10" fill="#E9E6E0" stroke="${OUT}" stroke-width="1.8"/>`;
  const keyRect = (x, y, w, label, attrs = '') => `<g data-svb-key="${label}"${attrs}><rect x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(key)}" rx="${f1(key * 0.14)}" fill="#FFFFFF" stroke="${OUT}" stroke-width="1.4"/>` +
    (label.length === 1 ? `<text x="${f1(x + w / 2)}" y="${f1(y + key * 0.68)}" text-anchor="middle" font-family="Nunito, sans-serif" font-weight="800" font-size="${f1(key * 0.5)}" fill="${OUT}">${label}</text>` : '') + '</g>';
  KB_ROWS.forEach((r, i) => {
    let x = g + (i === 2 ? shiftW + g : rowOff[i] * key);
    const y = g + i * (key + g);
    r.forEach((L) => { b += keyRect(x, y, key, L); x += key + g; });
    if (i === 2) {
      b += keyRect(g, y, shiftW, 'skift') + `<path d="M${f1(g + shiftW / 2)} ${f1(y + key * 0.2)} L${f1(g + shiftW / 2 + key * 0.3)} ${f1(y + key * 0.52)} L${f1(g + shiftW / 2 + key * 0.13)} ${f1(y + key * 0.52)} L${f1(g + shiftW / 2 + key * 0.13)} ${f1(y + key * 0.8)} L${f1(g + shiftW / 2 - key * 0.13)} ${f1(y + key * 0.8)} L${f1(g + shiftW / 2 - key * 0.13)} ${f1(y + key * 0.52)} L${f1(g + shiftW / 2 - key * 0.3)} ${f1(y + key * 0.52)} Z" fill="none" stroke="${OUT}" stroke-width="1.6" stroke-linejoin="round"/>`;
      const rx = x, rw = W - g - rx;
      b += keyRect(rx, y, rw, 'skift', ' data-svb-shift="right"') + `<path d="M${f1(rx + rw / 2)} ${f1(y + key * 0.2)} L${f1(rx + rw / 2 + key * 0.3)} ${f1(y + key * 0.52)} L${f1(rx + rw / 2 + key * 0.13)} ${f1(y + key * 0.52)} L${f1(rx + rw / 2 + key * 0.13)} ${f1(y + key * 0.8)} L${f1(rx + rw / 2 - key * 0.13)} ${f1(y + key * 0.8)} L${f1(rx + rw / 2 - key * 0.13)} ${f1(y + key * 0.52)} L${f1(rx + rw / 2 - key * 0.3)} ${f1(y + key * 0.52)} Z" fill="none" stroke="${OUT}" stroke-width="1.6" stroke-linejoin="round"/>`;
    }
  });
  const sy = g + 3 * (key + g), sx = g + 3 * (key + g), sw = 6 * (key + g) - g;
  b += keyRect(sx, sy, sw, 'mellanslag');
  return { svg: svg(W, H, b, 'data-svb-keyboard="1"'), w: W, h: H };
}

/* ================================================================ the listening page's scene: a road */
/** a road from the bottom left to the right, under the house and the tree (the pictures are placed over it) */
function road(w, h) {
  return svg(w, h, `<rect x="0" y="0" width="${f1(w)}" height="${f1(h)}" fill="#FFFFFF"/><path d="M0 ${f1(h * 0.82)} L${f1(w)} ${f1(h * 0.82)}" stroke="#8BC48A" stroke-width="2" stroke-dasharray="1 0"/>` +
    `<path d="M${f1(w * 0.02)} ${f1(h)} Q${f1(w * 0.45)} ${f1(h * 0.88)} ${f1(w * 0.98)} ${f1(h * 0.9)}" fill="none" stroke="#C9C3B6" stroke-width="${f1(h * 0.1)}" stroke-linecap="round"/>` +
    `<path d="M${f1(w * 0.06)} ${f1(h * 0.985)} Q${f1(w * 0.45)} ${f1(h * 0.875)} ${f1(w * 0.96)} ${f1(h * 0.89)}" fill="none" stroke="#FFFFFF" stroke-width="2.4" stroke-dasharray="14 12"/>`, 'data-svb-road="1"');
}

module.exports = { plateSign, svg, LOOKS, child, grownup, bubble, hourglass, soundArcs, talkScene, shareScene, tablet, camera, phone, SCREEN, drawingPaper, storyHand, smiley,
  personSign, pinSign, hourglassSign, askSign, sunMoonSign, mouthSign, backSign, checkSign, keyboard, KB_ROWS, road, OUT, f1 };
