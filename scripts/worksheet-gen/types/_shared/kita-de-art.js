/**
 * kita-de-art.js — the drawings in code of Batch DE-KITA (German Kita pages K-984 … K-998, 2026-12-16; factory kita-de.js):
 * plain flat drawings in the palette of the SU kit, each in its own svg (data-s1-icon: the in-page check holds every
 * drawing inside its frame). Only what no library picture shows: Martin lanterns, an Advent wreath, a die, Nikolaus
 * boots, tracks in the snow and the trails of three animals, a Fasching mask to mirror, confetti, a streamer and a clown,
 * a fire helmet, a fire engine to finish, Easter eggs with patterns, butterfly eggs and a pupa, a stick, a tray of star
 * biscuits, a safety vest, a reflector and a jacket to draw reflectors on.
 */
'use strict';
const C = {
  ink: '#3A3530', soft: '#8A8276', teal: '#146B5E', coral: '#F2784B', cream: '#FBF3E4', white: '#FFFFFF', gold: '#E9B949',
  red: '#D9483B', yellow: '#F4C430', blue: '#3D7CC9', green: '#4E9A4A', dgreen: '#2F6B3A', brown: '#8A5A3B', lbrown: '#C98B52',
  purple: '#8B5FBF', pink: '#E86FA0', snow: '#EEF5FB', snowEdge: '#B9CFE3', grey: '#9AA1A8', silver: '#D5DADF', orange: '#F28C28',
};
const f1 = (n) => (Math.round(n * 10) / 10).toString();
const svg = (w, h, vb, body, name) => `<svg xmlns="http://www.w3.org/2000/svg" width="${f1(w)}" height="${f1(h)}" viewBox="${vb}" style="display:block;overflow:hidden" data-lcs-prim="sk-art" data-s1-icon="${name}" role="img" aria-hidden="true">${body}</svg>`;
const O = `stroke="${C.ink}" stroke-width="1.8" stroke-linejoin="round"`;

/* ---------------------------------------------------------------- Sankt Martin: lanterns */
// kugel: a round red paper lantern; stern: a yellow star lantern; mond: a blue crescent lantern; leer: an outline to colour.
// Each hangs on its Laternenstab (a stick held from below, a hook at the top, a wire handle) like the lanterns children
// carry (review 2026-12-16: a lantern on a hook read as a small ornament); w wide, 1.25 w high.
const LANTERN = { kugel: C.red, stern: C.yellow, mond: C.blue, leer: C.white };
function lantern(kind, shape, w = 60) {
  const fill = LANTERN[kind] || C.white;
  const cx = 50, cy = 76;
  let body;
  if (shape === 'stern') {
    const pts = []; for (let i = 0; i < 10; i++) { const r = i % 2 ? 15 : 31, a = -Math.PI / 2 + i * Math.PI / 5; pts.push(f1(cx + r * Math.cos(a)) + ',' + f1(cy + 2 + r * Math.sin(a))); }
    body = `<polygon points="${pts.join(' ')}" fill="${fill}" ${O}/>`;
  } else if (shape === 'mond') body = `<path d="M60,46 A31,31 0 1 0 60,106 A23,23 0 1 1 60,46 Z" fill="${fill}" ${O}/>`;
  else body = `<rect x="38" y="46" width="24" height="6" rx="2" fill="${C.ink}"/><rect x="38" y="100" width="24" height="6" rx="2" fill="${C.ink}"/><ellipse cx="${cx}" cy="${cy}" rx="29" ry="26" fill="${fill}" ${O}/><path d="M23,66 Q50,72 77,66 M22,78 Q50,84 78,78 M25,90 Q50,95 75,90" fill="none" stroke="${C.ink}" stroke-width="1.1" opacity="0.5"/>`;
  const glow = kind === 'leer' ? '' : `<path d="M50,${cy - 4} C54,${cy + 2} 54,${cy + 6} 50,${cy + 8} C46,${cy + 6} 46,${cy + 2} 50,${cy - 4} Z" fill="#FFF3B0" stroke="${C.orange}" stroke-width="1"/>`;
  // the stick (from the bottom left up to the hook), the hook, the wire handle over the lantern
  const stab = `<path d="M10,122 L40,8" stroke="${C.lbrown}" stroke-width="5" stroke-linecap="round"/><path d="M40,8 L54,8 L54,18" fill="none" stroke="${C.ink}" stroke-width="2" stroke-linecap="round"/>` +
    `<path d="M34,48 C36,26 72,26 66,48" fill="none" stroke="${C.ink}" stroke-width="1.6"/><path d="M54,18 L50,30" stroke="${C.ink}" stroke-width="1.6"/>`;
  return svg(w, w * 1.25, '0 0 100 125', `${stab}${body}${glow}`, 'laterne-' + shape + '-' + kind);
}

/* ---------------------------------------------------------------- Advent: the wreath and a die */
// four red candles on a green wreath seen slightly from above; lit: the indices of the burning candles (0 … 3)
function wreath(lit, s = 150) {
  const xs = [34, 74, 126, 166], ys = [96, 112, 112, 96];
  let b = `<ellipse cx="100" cy="118" rx="88" ry="34" fill="${C.green}" ${O}/><ellipse cx="100" cy="114" rx="52" ry="16" fill="${C.cream}" ${O}/>`;
  for (let i = 0; i < 14; i++) { const a = i / 14 * 2 * Math.PI; b += `<ellipse cx="${f1(100 + 72 * Math.cos(a))}" cy="${f1(118 + 26 * Math.sin(a))}" rx="10" ry="6" fill="${C.dgreen}" transform="rotate(${f1(a * 57)} ${f1(100 + 72 * Math.cos(a))} ${f1(118 + 26 * Math.sin(a))})"/>`; }
  xs.forEach((x, i) => {
    const y = ys[i];
    b += `<rect x="${x - 9}" y="${y - 52}" width="18" height="52" rx="3" fill="${C.red}" ${O}/><path d="M${x},${y - 52} L${x},${y - 58}" stroke="${C.ink}" stroke-width="2"/>`;
    if (lit.includes(i)) b += `<path d="M${x},${y - 82} C${x + 9},${y - 70} ${x + 8},${y - 60} ${x},${y - 58} C${x - 8},${y - 60} ${x - 9},${y - 70} ${x},${y - 82} Z" fill="${C.yellow}" stroke="${C.orange}" stroke-width="1.6"/><path d="M${x},${y - 72} C${x + 4},${y - 66} ${x + 3},${y - 61} ${x},${y - 60} C${x - 3},${y - 61} ${x - 4},${y - 66} ${x},${y - 72} Z" fill="${C.orange}"/>`;
  });
  return svg(s, s * 0.8, '0 0 200 160', b, 'adventskranz-' + lit.length);
}
function die(n, s = 70) {
  const P = { 1: [[50, 50]], 2: [[30, 30], [70, 70]], 3: [[28, 28], [50, 50], [72, 72]], 4: [[30, 30], [70, 30], [30, 70], [70, 70]], 5: [[28, 28], [72, 28], [50, 50], [28, 72], [72, 72]], 6: [[30, 26], [70, 26], [30, 50], [70, 50], [30, 74], [70, 74]] }[n];
  return svg(s, s, '0 0 100 100', `<rect x="8" y="8" width="84" height="84" rx="14" fill="${C.white}" stroke="${C.ink}" stroke-width="3"/>` + P.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="8.5" fill="${C.ink}"/>`).join(''), 'wuerfel-' + n);
}

/* ---------------------------------------------------------------- Nikolaus: boots */
// spec: { col, cuff, pat: 'plain'|'stars'|'dots'|'stripes'|'hearts', n } — the left boot of a pair is the mirror image
const BOOT_COL = { rot: C.red, blau: C.blue, gruen: C.green, gelb: C.yellow, lila: C.purple, braun: C.lbrown };
function mark(pat, x, y, r) {
  if (pat === 'stars') { const p = []; for (let i = 0; i < 10; i++) { const rr = i % 2 ? r * 0.45 : r, a = -Math.PI / 2 + i * Math.PI / 5; p.push(f1(x + rr * Math.cos(a)) + ',' + f1(y + rr * Math.sin(a))); } return `<polygon points="${p.join(' ')}" fill="${C.white}" stroke="${C.ink}" stroke-width="1"/>`; }
  if (pat === 'hearts') return `<path d="M${f1(x)},${f1(y + r * 0.8)} C${f1(x - r * 1.4)},${f1(y - r * 0.2)} ${f1(x - r * 0.6)},${f1(y - r * 1.2)} ${f1(x)},${f1(y - r * 0.3)} C${f1(x + r * 0.6)},${f1(y - r * 1.2)} ${f1(x + r * 1.4)},${f1(y - r * 0.2)} ${f1(x)},${f1(y + r * 0.8)} Z" fill="${C.white}" stroke="${C.ink}" stroke-width="1"/>`;
  return `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r * 0.95)}" fill="${C.white}" stroke="${C.ink}" stroke-width="1"/>`;
}
function boot(spec, s = 70, left = false) {
  const col = BOOT_COL[spec.col];
  let b = `<path d="M30,10 L64,10 L64,62 L88,70 C94,72 94,88 88,90 L22,90 C18,90 18,86 20,80 L30,58 Z" fill="${col}" ${O}/>` +
    `<rect x="26" y="6" width="42" height="14" rx="5" fill="${spec.cuff === 'weiss' ? C.white : C.ink}" ${O}/><path d="M20,90 L90,90" stroke="${C.ink}" stroke-width="4" stroke-linecap="round"/>`;
  // the marks are big enough to count at print size (review 2026-12-16: about 5 mm on a 100 px boot): at most three,
  // two on the shaft and one on the foot
  const spots = [[47, 33], [47, 54], [54, 78]].slice(0, spec.n || 0);
  if (spec.pat === 'stripes') b += spots.slice(0, Math.min(3, spec.n)).map((_, i) => `<path d="M${31 - i * 2},${30 + i * 14} L63,${30 + i * 14}" stroke="${C.white}" stroke-width="4"/>`).join('');
  else if (spec.pat !== 'plain') b += spots.map(([x, y]) => mark(spec.pat, x, y, 9.5)).join('');
  return svg(s, s, '0 0 100 100', left ? `<g transform="translate(100 0) scale(-1 1)">${b}</g>` : b, left ? 'stiefel-links' : 'stiefel-rechts');
}

/* ---------------------------------------------------------------- tracks in the snow */
// one print of each maker, drawn upright at (x, y) with scale k
function print(kind, x, y, k = 1, rot = 0) {
  const g = (inner) => `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(rot)}) scale(${k})">${inner}</g>`;
  const F = `fill="${C.ink}"`;
  // bird: three thin toes forward and one back (review 2026-12-16)
  if (kind === 'vogel') return g(`<path d="M0,1 L-6,-8 M0,1 L0,-10 M0,1 L6,-8 M0,1 L0,9" stroke="${C.ink}" stroke-width="2" stroke-linecap="round" fill="none"/>`);
  if (kind === 'hase') return g(`<ellipse cx="-5" cy="-8" rx="3" ry="7" ${F}/><ellipse cx="5" cy="-8" rx="3" ry="7" ${F}/><circle cx="0" cy="5" r="2.6" ${F}/><circle cx="0" cy="12" r="2.6" ${F}/>`);
  // fox: a long oval print, the two middle toes pushed forward, a claw dot in front of each of them
  if (kind === 'fuchs') return g(`<path d="M0,1 C-3.6,1 -4.4,8 0,9 C4.4,8 3.6,1 0,1 Z" ${F}/><ellipse cx="-1.8" cy="-4.4" rx="1.4" ry="2.4" ${F}/><ellipse cx="1.8" cy="-4.4" rx="1.4" ry="2.4" ${F}/><ellipse cx="-4.4" cy="0.4" rx="1.2" ry="2" ${F}/><ellipse cx="4.4" cy="0.4" rx="1.2" ry="2" ${F}/><circle cx="-1.9" cy="-9.4" r="1.3" ${F}/><circle cx="1.9" cy="-9.4" r="1.3" ${F}/>`);
  // cat: a round print, four round toes in an arc, no claws
  if (kind === 'katze') return g(`<path d="M-5,4 C-6,-1 -2,-2 0,-1 C2,-2 6,-1 5,4 C3.5,7 -3.5,7 -5,4 Z" ${F}/><circle cx="-5.6" cy="-4.4" r="2" ${F}/><circle cx="-2" cy="-7" r="2" ${F}/><circle cx="2" cy="-7" r="2" ${F}/><circle cx="5.6" cy="-4.4" r="2" ${F}/>`);
  if (kind === 'reh') return g(`<path d="M-1,-8 C-5,-6 -5,4 -2,8 L-1,8 Z" ${F}/><path d="M1,-8 C5,-6 5,4 2,8 L1,8 Z" ${F}/>`);
  // kind: a child's boot print (sole and heel with ridges)
  return g(`<path d="M-5,-12 C-6,-4 -5,0 -4,2 L4,2 C5,0 6,-4 5,-12 C3,-16 -3,-16 -5,-12 Z" ${F}/><rect x="-4" y="5" width="8" height="8" rx="3" ${F}/><path d="M-4,-8 L4,-8 M-4,-4 L4,-4" stroke="${C.snow}" stroke-width="1.2"/>`);
}
// a patch of snow with a short trail of the maker's prints going up the page
function track(kind, s = 90) {
  // the bird hops: its prints stand in pairs side by side; the fox puts every print on one straight line; the cat's
  // prints stand slightly offset in pairs. Fox and cat are drawn about twice as big as before (review 2026-12-16), so
  // the claws and the oval or round shape show at print size.
  const step = { vogel: [[38, 82], [62, 82], [38, 50], [62, 50], [38, 18], [62, 18]], hase: [[50, 76], [50, 40]], fuchs: [[50, 80], [50, 50], [50, 20]], katze: [[36, 80], [62, 68], [36, 36], [62, 24]], reh: [[44, 82], [56, 60], [44, 38], [56, 16]], kind: [[40, 76], [60, 52], [40, 28]] }[kind];
  const k = { vogel: 1.25, hase: 1.2, fuchs: 1.6, katze: 1.6, reh: 1.1, kind: 1.15 }[kind];
  return svg(s, s, '0 0 100 100', `<rect x="3" y="3" width="94" height="94" rx="12" fill="${C.snow}" stroke="${C.snowEdge}" stroke-width="2"/>` + step.map(([x, y]) => print(kind, x, y, k)).join(''), 'spur-' + kind);
}
// three trails from three animals (bottom) to three hiding places (top) that cross on the way; from[i] = the column the
// trail of animal i starts at, to[i] = the column of its hiding place. Columns at x = 90, 270, 450 of a 540-wide map.
function trails(kinds, from, to, w = 540, h = 250) {
  const X = [90, 270, 450];
  let b = `<rect x="2" y="2" width="${w - 4}" height="${h - 4}" rx="14" fill="${C.snow}" stroke="${C.snowEdge}" stroke-width="2"/>`;
  kinds.forEach((kind, i) => {
    const x0 = X[from[i]], x1 = X[to[i]], y0 = h - 18, y1 = 18;
    const cx = (x0 + x1) / 2 + (i - 1) * 40;
    const pts = [];
    const n = 9;
    for (let t = 1; t < n; t++) {
      const u = t / n, a = (1 - u) * (1 - u), bq = 2 * (1 - u) * u, c = u * u;
      const x = a * x0 + bq * cx + c * x1, y = a * y0 + bq * (h / 2) + c * y1;
      const dx = 2 * (1 - u) * (cx - x0) + 2 * u * (x1 - cx), dy = 2 * (1 - u) * (h / 2 - y0) + 2 * u * (y1 - h / 2);
      pts.push(print(kind, x, y, 1.1, Math.atan2(dx, -dy) * 57.3));
    }
    b += pts.join('');
  });
  return svg(w, h, `0 0 ${w} ${h}`, b, 'spuren-weg');
}

/* ---------------------------------------------------------------- Fasching */
// the mask: a domino mask with two eye holes; deco: the decoration of the LEFT half (as the child sees it)
//   { kind: 'farben', top, bottom } two colour bands · { kind: 'formen', items: [[shape, pos]] } shapes at positions
//   { kind: 'raster', cells: [[col,row,colour]] } a grid half (RG.cols columns x RG.rows rows: big cells a Kita child compares)
// the grid of level 3: 2 columns x 3 rows of big cells (review 2026-12-16: 3 x 4 cells were too small to compare)
const RG = { cols: 2, rows: 3, cw: 32, rh: 22, y0: 17 };
const MCOL = { rot: C.red, blau: C.blue, gelb: C.yellow, gruen: C.green, lila: C.purple, rosa: C.pink };
const MASK_R = 'M100,24 C140,14 180,20 180,40 C182,66 160,86 128,82 C114,80 106,70 100,62 Z';
const MASK = 'M20,40 C20,20 60,14 100,24 C140,14 180,20 180,40 C182,66 160,86 128,82 C114,80 106,70 100,62 C94,70 86,80 72,82 C40,86 18,66 20,40 Z';
const SHAPE = {
  punkt: (x, y) => `<circle cx="${x}" cy="${y}" r="7" fill="${C.blue}" stroke="${C.ink}" stroke-width="1.2"/>`,
  dreieck: (x, y) => `<path d="M${x},${y - 8} L${x + 8},${y + 7} L${x - 8},${y + 7} Z" fill="${C.green}" stroke="${C.ink}" stroke-width="1.2"/>`,
  herz: (x, y) => `<path d="M${x},${y + 7} C${x - 11},${y - 1} ${x - 5},${y - 10} ${x},${y - 3} C${x + 5},${y - 10} ${x + 11},${y - 1} ${x},${y + 7} Z" fill="${C.red}" stroke="${C.ink}" stroke-width="1.2"/>`,
  stern: (x, y) => { const p = []; for (let i = 0; i < 10; i++) { const r = i % 2 ? 3.6 : 8.5, a = -Math.PI / 2 + i * Math.PI / 5; p.push(f1(x + r * Math.cos(a)) + ',' + f1(y + r * Math.sin(a))); } return `<polygon points="${p.join(' ')}" fill="${C.yellow}" stroke="${C.ink}" stroke-width="1.2"/>`; },
};
// positions on the left half: 0 near the middle top, 1 near the outer edge, 2 low near the middle, 3 low at the edge
const SPOT = [[84, 34], [34, 38], [80, 70], [44, 70]];
function halfDeco(deco, side) {
  // side 'L' draws in the left half; 'R' mirrors the left decoration into the right half
  const mx = (x) => (side === 'R' ? 200 - x : x);
  if (deco.kind === 'farben') {
    const clip = side === 'R' ? 'kmR' : 'kmL';
    return `<g clip-path="url(#${clip})"><rect x="${side === 'R' ? 100 : 0}" y="12" width="100" height="36" fill="${MCOL[deco.top]}"/><rect x="${side === 'R' ? 100 : 0}" y="48" width="100" height="40" fill="${MCOL[deco.bottom]}"/></g>`;
  }
  if (deco.kind === 'formen') return deco.items.map(([sh, p]) => SHAPE[sh](mx(SPOT[p][0]), SPOT[p][1])).join('');
  return deco.cells.map(([c, r, col]) => `<rect x="${side === 'R' ? 100 + c * RG.cw : 100 - (c + 1) * RG.cw}" y="${RG.y0 + r * RG.rh}" width="${RG.cw}" height="${RG.rh}" fill="${MCOL[col]}" />`).join('');
}
function gridLines(half) {
  let g = '';
  for (let c = 0; c <= RG.cols; c++) { const x = half === 'R' ? 100 + c * RG.cw : 100 - c * RG.cw; g += `<path d="M${x},${RG.y0} L${x},${RG.y0 + RG.rows * RG.rh}" stroke="${C.soft}" stroke-width="0.8"/>`; }
  for (let r = 0; r <= RG.rows; r++) g += `<path d="M${half === 'R' ? 100 : 100 - RG.cols * RG.cw},${RG.y0 + r * RG.rh} L${half === 'R' ? 100 + RG.cols * RG.cw : 100},${RG.y0 + r * RG.rh}" stroke="${C.soft}" stroke-width="0.8"/>`;
  return g;
}
// the whole mask: the left half decorated, the right half empty (to draw) or decorated by `right` (an option)
function mask(deco, right = null, s = 300, name = 'maske') {
  const defs = `<defs><clipPath id="kmL"><path d="${MASK}"/><rect x="0" y="0" width="100" height="100"/></clipPath><clipPath id="kmR"><rect x="100" y="0" width="100" height="100"/></clipPath></defs>`;
  const clipL = `<clipPath id="kmL2"><path d="${MASK}"/></clipPath>`;
  let b = `<defs>${clipL}<clipPath id="kmLh"><rect x="0" y="0" width="100" height="100"/></clipPath><clipPath id="kmRh"><rect x="100" y="0" width="100" height="100"/></clipPath></defs>`;
  b += `<path d="${MASK}" fill="${C.white}"/>`;
  const decoL = deco.kind === 'farben'
    ? `<g clip-path="url(#kmL2)"><g clip-path="url(#kmLh)"><rect x="0" y="12" width="100" height="36" fill="${MCOL[deco.top]}"/><rect x="0" y="48" width="100" height="40" fill="${MCOL[deco.bottom]}"/></g></g>`
    : deco.kind === 'raster' ? `<g clip-path="url(#kmL2)">${halfDeco(deco, 'L')}${gridLines('L')}</g>` : halfDeco(deco, 'L');
  b += decoL;
  if (right) {
    const decoR = right.kind === 'farben'
      ? `<g clip-path="url(#kmL2)"><g clip-path="url(#kmRh)"><rect x="100" y="12" width="100" height="36" fill="${MCOL[right.top]}"/><rect x="100" y="48" width="100" height="40" fill="${MCOL[right.bottom]}"/></g></g>`
      : right.kind === 'raster' ? `<g clip-path="url(#kmL2)">${right.cells.map(([c, r, col]) => `<rect x="${100 + c * RG.cw}" y="${RG.y0 + r * RG.rh}" width="${RG.cw}" height="${RG.rh}" fill="${MCOL[col]}"/>`).join('')}${gridLines('R')}</g>`
        : right.items.map(([sh, p]) => SHAPE[sh](200 - SPOT[p][0], SPOT[p][1])).join('');
    b += decoR;
  } else if (deco.kind === 'raster') b += `<g clip-path="url(#kmL2)">${gridLines('R')}</g>`;
  b += `<path d="${MASK}" fill="none" ${O} stroke-width="2.4"/><ellipse cx="62" cy="48" rx="17" ry="11" fill="${C.cream}" ${O}/><ellipse cx="138" cy="48" rx="17" ry="11" fill="${C.cream}" ${O}/>`;
  b += `<path d="M100,10 L100,92" stroke="${C.teal}" stroke-width="1.6" stroke-dasharray="5 4"/>`;
  void defs;
  return svg(s, s * 0.5, '0 0 200 100', b, name);
}
// a right half alone (an option of "which half fits?"), drawn in the frame of the right half of the mask
function maskHalfR(right, s = 120) {
  let b = `<defs><clipPath id="kmH"><path d="${MASK_R}"/></clipPath></defs>`;
  b += `<g><path d="${MASK_R}" fill="${C.white}"/>`;
  if (right.kind === 'farben') b += `<g clip-path="url(#kmH)"><rect x="100" y="12" width="100" height="36" fill="${MCOL[right.top]}"/><rect x="100" y="48" width="100" height="40" fill="${MCOL[right.bottom]}"/></g>`;
  else if (right.kind === 'raster') b += `<g clip-path="url(#kmH)">${right.cells.map(([c, r, col]) => `<rect x="${100 + c * RG.cw}" y="${RG.y0 + r * RG.rh}" width="${RG.cw}" height="${RG.rh}" fill="${MCOL[col]}"/>`).join('')}${gridLines('R')}</g>`;
  else b += right.items.map(([sh, p]) => SHAPE[sh](200 - SPOT[p][0], SPOT[p][1])).join('');
  b += `<path d="${MASK_R}" fill="none" ${O} stroke-width="2.4"/><ellipse cx="138" cy="48" rx="17" ry="11" fill="${C.cream}" ${O}/></g>`;
  // cropped to the half (the mask spans y 14 … 86), so an option fills its box
  return svg(s, Math.round(s * 88 / 104), '98 6 104 88', b, 'maskenhaelfte');
}
function konfetti(s = 90) {
  const cols = [C.red, C.yellow, C.blue, C.green, C.pink, C.purple, C.orange];
  let b = '';
  const P = [[18, 22], [44, 14], [72, 20], [30, 44], [58, 40], [84, 46], [16, 68], [42, 70], [70, 66], [28, 88], [56, 86], [84, 82], [50, 56]];
  P.forEach(([x, y], i) => { b += i % 2 ? `<circle cx="${x}" cy="${y}" r="5" fill="${cols[i % 7]}" stroke="${C.ink}" stroke-width="0.8"/>` : `<rect x="${x - 5}" y="${y - 4}" width="10" height="8" rx="1" fill="${cols[i % 7]}" stroke="${C.ink}" stroke-width="0.8" transform="rotate(${i * 27} ${x} ${y})"/>`; });
  return svg(s, s, '0 0 100 100', b, 'konfetti');
}
function luftschlange(s = 90) {
  return svg(s, s, '0 0 100 100', `<path d="M12,20 C30,4 40,36 24,40 C8,44 20,62 38,56 C56,50 50,80 66,78 C82,76 78,56 92,62" fill="none" stroke="${C.blue}" stroke-width="7" stroke-linecap="round"/><path d="M14,84 C26,70 40,92 52,80 C64,68 74,92 88,86" fill="none" stroke="${C.pink}" stroke-width="6" stroke-linecap="round"/>`, 'luftschlange');
}
function clown(s = 90) {
  return svg(s, s, '0 0 100 100', `<circle cx="22" cy="44" r="14" fill="${C.orange}"/><circle cx="78" cy="44" r="14" fill="${C.orange}"/><circle cx="30" cy="28" r="11" fill="${C.orange}"/><circle cx="70" cy="28" r="11" fill="${C.orange}"/>` +
    `<circle cx="50" cy="54" r="30" fill="${C.white}" ${O}/><path d="M38,12 L50,0 L62,12 Z" fill="${C.blue}" ${O}/><circle cx="50" cy="2" r="2" fill="${C.yellow}"/><path d="M30,24 Q50,10 70,24" fill="${C.blue}" ${O}/>` +
    `<path d="M36,44 l6,-6 l6,6 M52,44 l6,-6 l6,6" fill="none" stroke="${C.ink}" stroke-width="2.4" stroke-linecap="round"/><path d="M34,66 Q50,82 66,66" fill="${C.red}" ${O}/><circle cx="50" cy="56" r="7" fill="${C.red}" ${O}/>`, 'clown');
}

/* ---------------------------------------------------------------- Feuerwehr */
// a German Feuerwehrhelm seen from the side (review 2026-12-16: the old drawing read as a yellow hard hat): a round
// silver dome with a small crest and no brim, a clear visor folded down at the front, the dark neck flap (Nackenschutz)
// at the back and a yellow reflective band around it
function helm(s = 90) {
  return svg(s, s, '0 0 100 100', `<path d="M14,58 C16,92 30,94 40,92 L40,66 Z" fill="#3A3D44" ${O}/>` +
    `<path d="M14,60 C10,30 30,12 54,12 C76,12 90,30 88,58 C80,66 30,68 14,60 Z" fill="#D5DADF" ${O}/>` +
    `<path d="M36,14 C50,8 66,10 76,18" fill="none" stroke="${C.ink}" stroke-width="3" stroke-linecap="round"/>` +
    `<path d="M15,50 C34,58 70,58 88,48 L88,56 C70,64 34,66 15,58 Z" fill="${C.yellow}" stroke="${C.ink}" stroke-width="1.2"/>` +
    `<path d="M15,50 C34,58 70,58 88,48" fill="none" stroke="${C.silver}" stroke-width="1.4" stroke-dasharray="3 3"/>` +
    `<path d="M70,30 C84,32 92,44 90,62 C88,76 80,82 72,82 C76,70 76,50 70,30 Z" fill="#BFDDF0" stroke="${C.ink}" stroke-width="1.6" opacity="0.85"/>` +
    `<path d="M76,40 C82,46 84,56 82,66" fill="none" stroke="${C.white}" stroke-width="2" stroke-linecap="round"/>`, 'feuerwehrhelm');
}
// a fire engine in outline: the body and the cab are drawn; the ladder, the blue light and the wheels are dashed (to finish)
function feuerwehrauto(s = 420) {
  const d = `stroke="${C.ink}" stroke-width="2" stroke-dasharray="6 5" fill="none"`;
  return svg(s, s * 0.5, '0 0 400 200', `<rect x="20" y="70" width="250" height="90" rx="8" fill="${C.white}" ${O}/><path d="M270,160 L270,96 L320,96 L360,124 L360,160 Z" fill="${C.white}" ${O}/><rect x="282" y="104" width="34" height="26" fill="${C.white}" ${O}/>` +
    `<rect x="40" y="40" width="210" height="22" ${d}/><path d="M60,40 L60,62 M90,40 L90,62 M120,40 L120,62 M150,40 L150,62 M180,40 L180,62 M210,40 L210,62" ${d}/>` +
    `<rect x="290" y="78" width="24" height="16" rx="4" ${d}/><circle cx="80" cy="166" r="22" ${d}/><circle cx="220" cy="166" r="22" ${d}/><circle cx="318" cy="166" r="22" ${d}/>`, 'feuerwehrauto');
}

/* ---------------------------------------------------------------- Ostern: eggs with a pattern band */
const EGGCOL = { gelb: '#FBE7A1', rosa: '#F8CFE0', blau: '#CFE3F6', gruen: '#D6EDC9', lila: '#E2D3F2' };
const TOKEN = {
  punkt: (x, y, c) => `<circle cx="${x}" cy="${y}" r="6" fill="${c}" stroke="${C.ink}" stroke-width="1"/>`,
  strich: (x, y, c) => `<rect x="${x - 3}" y="${y - 9}" width="6" height="18" rx="2" fill="${c}" stroke="${C.ink}" stroke-width="1"/>`,
  zacke: (x, y, c) => `<path d="M${x - 10},${y + 5} L${x - 7.5},${y - 5} L${x - 5},${y + 5} L${x - 2.5},${y - 5} L${x},${y + 5} L${x + 2.5},${y - 5} L${x + 5},${y + 5} L${x + 7.5},${y - 5} L${x + 10},${y + 5}" fill="none" stroke="${c}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>`,
  herz: (x, y, c) => `<path d="M${x},${y + 7} C${x - 11},${y - 1} ${x - 5},${y - 10} ${x},${y - 3} C${x + 5},${y - 10} ${x + 11},${y - 1} ${x},${y + 7} Z" fill="${c}" stroke="${C.ink}" stroke-width="1"/>`,
  blume: (x, y, c) => [0, 72, 144, 216, 288].map((a) => `<circle cx="${f1(x + 5 * Math.cos(a / 57.3))}" cy="${f1(y + 5 * Math.sin(a / 57.3))}" r="3.6" fill="${c}"/>`).join('') + `<circle cx="${x}" cy="${y}" r="2.6" fill="${C.yellow}" stroke="${C.ink}" stroke-width="0.6"/>`,
};
const TOKCOL = { punkt: C.blue, strich: C.green, zacke: C.red, herz: C.pink, blume: C.purple };
// an egg lying on its side with one band of tokens; seq: token names, null = an empty place (a dashed circle)
// a row of upright eggs (wider at the bottom), one pattern mark on each; seq: token names, null = an empty egg to draw
// into (dashed). Named like the old band (osterei-<marks>), so the pattern reads off the drawing the same way.
function eierReihe(seq, col = 'gelb', w = 600, name = 'osterei-' + seq.map((t) => t || 'leer').join('.')) {
  const n = seq.length, cw = 46;
  let b = '';
  seq.forEach((t, i) => {
    const x = i * cw + cw / 2;
    const egg = `M${x},4 C${x + 13},4 ${x + 20},26 ${x + 20},38 C${x + 20},51 ${x + 11},58 ${x},58 C${x - 11},58 ${x - 20},51 ${x - 20},38 C${x - 20},26 ${x - 13},4 ${x},4 Z`;
    b += t ? `<path d="${egg}" fill="${EGGCOL[col]}" ${O}/><g transform="translate(${x} 35) scale(1.15) translate(${-x} -35)">${TOKEN[t](x, 35, TOKCOL[t])}</g>`
      : `<path d="${egg}" fill="${C.white}" stroke="${C.teal}" stroke-width="2" stroke-dasharray="4 3"/>`;
  });
  return svg(w, w * 62 / (n * cw), `0 0 ${n * cw} 62`, b, name);
}
function osterei(seq, col = 'gelb', w = 300, name = 'osterei-' + seq.map((t) => t || 'leer').join('.')) {
  const n = seq.length, x0 = 150 - (n - 1) * 13;
  let b = `<ellipse cx="150" cy="60" rx="140" ry="54" fill="${EGGCOL[col]}" ${O} stroke-width="2.2"/><path d="M16,44 Q150,30 284,44 M16,76 Q150,90 284,76" fill="none" stroke="${C.soft}" stroke-width="1.2"/>`;
  seq.forEach((t, i) => { const x = x0 + i * 26; b += t ? TOKEN[t](x, 60, TOKCOL[t]) : `<circle cx="${x}" cy="60" r="10" fill="${C.white}" stroke="${C.teal}" stroke-width="1.8" stroke-dasharray="3 3"/>`; });
  return svg(w, w * 0.4, '0 0 300 120', b, name);
}
// one pattern sign, large, on a round patch of egg colour: the answer choices beside a patterned egg
function eiZeichen(t, s = 56) {
  return svg(s, s, '0 0 30 30', `<circle cx="15" cy="15" r="14" fill="${EGGCOL.gelb}" stroke="${C.soft}" stroke-width="1"/>` + TOKEN[t](15, 15, TOKCOL[t]).replace(/stroke-width="1"/g, 'stroke-width="0.7"'), 'zeichen-' + t);
}
// a standing egg with up to three bands (stripes of tokens), for "find the two that are the same"
function eiStehend(bands, col = 'gelb', s = 100) {
  let b = `<path d="M50,6 C78,6 92,48 92,70 C92,90 74,104 50,104 C26,104 8,90 8,70 C8,48 22,6 50,6 Z" fill="${EGGCOL[col]}" ${O} stroke-width="2"/>`;
  const ys = [40, 64, 88], halfW = [28, 36, 30];
  bands.forEach((t, i) => { if (!t) return; const y = ys[i], n = i === 1 ? 4 : 3; for (let k = 0; k < n; k++) { const x = 50 - halfW[i] + (2 * halfW[i]) * k / (n - 1); b += TOKEN[t](Math.round(x * 10) / 10, y, TOKCOL[t]).replace(/stroke-width="1"/g, 'stroke-width="0.8"'); } });
  return svg(s, s * 1.1, '0 0 100 110', b, 'ei-' + col + '-' + bands.join('.'));
}

/* ---------------------------------------------------------------- Krabbeltiere: eggs on a leaf, a pupa */
function eierBlatt(s = 100) {
  let b = `<path d="M10,80 C20,30 60,8 92,12 C88,46 66,84 14,86 Z" fill="${C.green}" ${O}/><path d="M14,84 C40,60 64,36 90,14" stroke="${C.dgreen}" stroke-width="2" fill="none"/>`;
  [[44, 50], [52, 56], [48, 62], [58, 48], [56, 62], [62, 54]].forEach(([x, y]) => { b += `<ellipse cx="${x}" cy="${y}" rx="3.4" ry="4.2" fill="#F5F0D8" stroke="${C.ink}" stroke-width="1"/>`; });
  return svg(s, s, '0 0 100 100', b, 'schmetterlingseier');
}
function puppe(s = 100) {
  return svg(s, s, '0 0 100 100', `<path d="M10,12 L90,12" stroke="${C.brown}" stroke-width="7" stroke-linecap="round"/><path d="M50,14 L50,22" stroke="${C.ink}" stroke-width="2"/>` +
    `<path d="M50,22 C64,30 66,52 60,70 C56,82 52,92 50,96 C48,92 44,82 40,70 C34,52 36,30 50,22 Z" fill="#9CC96B" ${O}/><path d="M42,46 Q50,50 58,46 M41,58 Q50,62 59,58 M43,70 Q50,74 57,70" fill="none" stroke="${C.dgreen}" stroke-width="1.4"/><circle cx="46" cy="36" r="1.6" fill="${C.gold}"/><circle cx="54" cy="36" r="1.6" fill="${C.gold}"/>`, 'puppe');
}

/* ---------------------------------------------------------------- Wald: a stick */
function stock(s = 90) {
  return svg(s, s, '0 0 100 100', `<path d="M12,86 L86,16" stroke="${C.brown}" stroke-width="9" stroke-linecap="round"/><path d="M50,50 L66,62 M36,64 L28,48" stroke="${C.brown}" stroke-width="5" stroke-linecap="round"/><path d="M12,86 L86,16" stroke="${C.ink}" stroke-width="1" opacity="0.4"/>`, 'stock');
}

/* ---------------------------------------------------------------- Bäckerei: a tray of star biscuits */
// n star biscuits on a baking tray, at fixed places so that the count, not the layout, is the task
function blech(n, s = 300) {
  const P = [[40, 40], [100, 40], [160, 40], [220, 40], [70, 90], [130, 90], [190, 90], [250, 90]];
  const pick = [0, 4, 2, 6, 1, 5, 3, 7].slice(0, n).sort((a, b) => a - b);
  let b = `<rect x="6" y="8" width="288" height="124" rx="10" fill="${C.silver}" ${O} stroke-width="2.2"/><rect x="16" y="16" width="268" height="108" rx="6" fill="#E4E7EA" stroke="${C.grey}" stroke-width="1.2"/>`;
  pick.forEach((i) => { const [x, y] = P[i]; const p = []; for (let k = 0; k < 10; k++) { const r = k % 2 ? 9 : 20, a = -Math.PI / 2 + k * Math.PI / 5; p.push(f1(x + r * Math.cos(a)) + ',' + f1(y + r * Math.sin(a))); } b += `<polygon points="${p.join(' ')}" fill="#E8B96A" stroke="${C.ink}" stroke-width="1.4"/>`; });
  return svg(s, s * 140 / 300, '0 0 300 140', b, 'backblech-' + n);
}

/* ---------------------------------------------------------------- Verkehr: be seen */
function warnweste(s = 90) {
  return svg(s, s, '0 0 100 100', `<path d="M30,8 L42,8 C44,20 56,20 58,8 L70,8 L86,26 L80,92 L20,92 L14,26 Z" fill="#E4F23A" ${O}/><path d="M50,22 L50,92" stroke="${C.ink}" stroke-width="1.2"/>` +
    `<path d="M18,56 L82,56 M19,72 L81,72" stroke="${C.silver}" stroke-width="7"/><path d="M18,56 L82,56 M19,72 L81,72" stroke="${C.grey}" stroke-width="1" stroke-dasharray="3 3"/>`, 'warnweste');
}
function reflektor(s = 90) {
  return svg(s, s, '0 0 100 100', `<path d="M50,4 L50,24" stroke="${C.ink}" stroke-width="2"/><circle cx="50" cy="8" r="4" fill="none" stroke="${C.ink}" stroke-width="2"/>` +
    `<circle cx="50" cy="58" r="34" fill="#E4F23A" ${O}/><circle cx="50" cy="58" r="24" fill="${C.silver}" stroke="${C.ink}" stroke-width="1.2"/>` +
    [0, 1, 2, 3, 4, 5].map((i) => `<path d="M50,58 L${f1(50 + 24 * Math.cos(i * 1.047))},${f1(58 + 24 * Math.sin(i * 1.047))}" stroke="${C.white}" stroke-width="2"/>`).join(''), 'reflektor');
}
function jacke(s = 260) {
  return svg(s, s * 0.9, '0 0 200 180', `<path d="M70,10 L88,10 C90,24 110,24 112,10 L130,10 L160,24 L184,150 L162,155 L146,74 L146,170 L54,170 L54,74 L38,155 L16,150 L40,24 Z" fill="#4A4F63" ${O} stroke-width="2.2"/><path d="M100,24 L100,170" stroke="${C.ink}" stroke-width="1.6"/><circle cx="92" cy="60" r="2.4" fill="${C.ink}"/><circle cx="92" cy="96" r="2.4" fill="${C.ink}"/><circle cx="92" cy="132" r="2.4" fill="${C.ink}"/>`, 'jacke');
}

/* ---------------------------------------------------------------- children of Kita age (review 2026-12-16) */
// a child of about four (a big head, a short body, a small backpack) in a 100 x 100 box, standing from y 8 to y 93.
// o: { jacket, trousers, boots, hair, skin, cap (a Mütze colour or null), strips (Leuchtstreifen on jacket, sleeves and
// trousers), line (the outline colour), pack (the backpack colour) }
function kitaKind(o) {
  const L = 'stroke="' + (o.line || C.ink) + '" stroke-width="1.4" stroke-linejoin="round"';
  let b = '<rect x="32" y="37" width="36" height="24" rx="5" fill="' + o.pack + '" ' + L + '/>';
  b += '<rect x="39" y="60" width="10" height="26" rx="3" fill="' + o.trousers + '" ' + L + '/><rect x="51" y="60" width="10" height="26" rx="3" fill="' + o.trousers + '" ' + L + '/>';
  b += '<path d="M35,93 L35,86 C35,83 50,83 50,86 L50,93 Z" fill="' + o.boots + '" ' + L + '/><path d="M50,93 L50,86 C50,83 65,83 65,86 L65,93 Z" fill="' + o.boots + '" ' + L + '/>';
  b += '<rect x="28" y="39" width="10" height="23" rx="4.5" fill="' + o.jacket + '" ' + L + '/><rect x="62" y="39" width="10" height="23" rx="4.5" fill="' + o.jacket + '" ' + L + '/>';
  b += '<circle cx="33" cy="64.5" r="3.6" fill="' + o.skin + '" ' + L + '/><circle cx="67" cy="64.5" r="3.6" fill="' + o.skin + '" ' + L + '/>';
  b += '<path d="M37,39 Q50,33 63,39 L64,64 Q50,67 36,64 Z" fill="' + o.jacket + '" ' + L + '/>';
  b += '<path d="M42,37 L42,52 M58,37 L58,52" stroke="' + o.pack + '" stroke-width="3" stroke-linecap="round"/>';
  if (o.strips) {
    // glowing bands: a soft halo, the band, short rays (they are what a car's lights make shine)
    const bands = [[37, 46, 26, 5], [37, 56, 26, 5], [28, 52, 10, 4], [62, 52, 10, 4], [39, 75, 10, 4], [51, 75, 10, 4]];
    b += bands.map(([x, y, w, h]) => '<rect x="' + (x - 2) + '" y="' + (y - 2) + '" width="' + (w + 4) + '" height="' + (h + 4) + '" rx="2" fill="#FFF59A" opacity="0.45"/>').join('');
    b += bands.map(([x, y, w, h]) => '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="1" fill="#FFFDE0" stroke="#E8D94A" stroke-width="0.8"/>').join('');
    b += '<path d="M24,48 L18,46 M24,56 L18,58 M76,48 L82,46 M76,56 L82,58 M35,77 L29,79 M65,77 L71,79" stroke="#FFF59A" stroke-width="1.6" stroke-linecap="round"/>';
  }
  b += '<circle cx="50" cy="24" r="12.5" fill="' + o.skin + '" ' + L + '/>';
  if (o.cap) b += '<path d="M37,22 C37,8 63,8 63,22 Z" fill="' + o.cap + '" ' + L + '/><rect x="36" y="19" width="28" height="5" rx="2.5" fill="' + o.cap + '" ' + L + '/><circle cx="50" cy="8" r="4" fill="' + C.white + '" ' + L + '/>';
  else b += '<path d="M37.5,25 C36,10 64,10 62.5,25 C59,17 44,16 37.5,25 Z" fill="' + o.hair + '" ' + L + '/>';
  b += '<circle cx="45.5" cy="26" r="1.5" fill="' + C.ink + '"/><circle cx="54.5" cy="26" r="1.5" fill="' + C.ink + '"/><path d="M46,30.5 Q50,33.5 54,30.5" fill="none" stroke="' + C.ink + '" stroke-width="1.2" stroke-linecap="round"/>';
  b += '<circle cx="42" cy="29.5" r="2" fill="' + C.pink + '" opacity="0.45"/><circle cx="58" cy="29.5" r="2" fill="' + C.pink + '" opacity="0.45"/>';
  return b;
}
// a child at night, seen by a car's lights: in dark clothes, in light clothes, or in dark clothes with big glowing
// Leuchtstreifen (they shine brighter than the light clothes: that is the fact the page asks for)
const NIGHT = '<rect x="2" y="2" width="96" height="96" rx="10" fill="#1D2740"/><path d="M22,10 A7,7 0 1 0 22,24 A5.5,5.5 0 1 1 22,10 Z" fill="#F4E9B0"/>' +
  '<circle cx="78" cy="12" r="1.3" fill="#F4E9B0"/><circle cx="88" cy="24" r="1" fill="#F4E9B0"/><circle cx="70" cy="22" r="0.9" fill="#F4E9B0"/><rect x="2" y="92" width="96" height="6" fill="#2C3550"/>';
const SKIN = '#F2C7A5';
function kindNacht(kind, s = 100) {
  const dark = { jacket: '#2E3448', trousers: '#262C3D', boots: '#1B1F2B', hair: '#4A3426', skin: SKIN, pack: '#232838', line: '#56607A' };
  const o = kind === 'hell' ? { jacket: '#DEDAD0', trousers: '#C6C2B7', boots: '#A9A498', hair: '#4A3426', skin: SKIN, pack: '#C9C4B8', line: '#56607A' }
    : kind === 'reflex' ? { ...dark, strips: true } : dark;
  return svg(s, s, '0 0 100 100', NIGHT + kitaKind(o), 'kind-nacht-' + kind);
}
// a child in winter clothes and Winterstiefel (the maker of the boot track in the snow)
function kindWinter(s = 100) {
  return svg(s, s, '0 0 100 100', kitaKind({ jacket: C.red, trousers: C.blue, boots: '#6B3E26', skin: SKIN, cap: C.yellow, pack: C.green }), 'kind-winter');
}
// an Erzieherin bending a little towards a child who asks (a speech bubble with a question mark): "Erwachsene fragen"
function erzieherinKind(s = 100) {
  let b = '<rect x="24" y="60" width="9" height="30" rx="3" fill="#3D4A6B" stroke="' + C.ink + '" stroke-width="1.2"/><rect x="35" y="60" width="9" height="30" rx="3" fill="#3D4A6B" stroke="' + C.ink + '" stroke-width="1.2"/>';
  b += '<path d="M22,92 L22,88 C22,86 33,86 33,88 L33,92 Z M34,92 L34,88 C34,86 45,86 45,88 L45,92 Z" fill="' + C.brown + '" stroke="' + C.ink + '" stroke-width="1.2"/>';
  b += '<path d="M24,30 Q34,25 44,30 L46,62 Q34,65 22,62 Z" fill="' + C.green + '" stroke="' + C.ink + '" stroke-width="1.4"/>';
  b += '<path d="M44,32 L58,48" stroke="' + C.green + '" stroke-width="7" stroke-linecap="round"/><circle cx="59" cy="49" r="3.2" fill="' + SKIN + '" stroke="' + C.ink + '" stroke-width="1"/>';
  b += '<rect x="17" y="32" width="8" height="24" rx="4" fill="' + C.green + '" stroke="' + C.ink + '" stroke-width="1.2"/><circle cx="21" cy="58" r="3.2" fill="' + SKIN + '" stroke="' + C.ink + '" stroke-width="1"/>';
  b += '<circle cx="34" cy="17" r="10" fill="' + SKIN + '" stroke="' + C.ink + '" stroke-width="1.4"/><path d="M24,18 C22,4 46,4 44,18 C40,11 28,11 24,18 Z" fill="#7A4A2A" stroke="' + C.ink + '" stroke-width="1.2"/><circle cx="44" cy="12" r="4" fill="#7A4A2A" stroke="' + C.ink + '" stroke-width="1"/>';
  b += '<circle cx="31" cy="18" r="1.2" fill="' + C.ink + '"/><circle cx="37" cy="18" r="1.2" fill="' + C.ink + '"/><path d="M31,22 Q34,24.5 37,22" fill="none" stroke="' + C.ink + '" stroke-width="1.1"/>';
  // the child (smaller), looking up
  b += '<g transform="translate(46 40) scale(0.55)">' + kitaKind({ jacket: C.orange, trousers: C.blue, boots: C.red, hair: '#2B2B2B', skin: '#C98E6A', pack: C.purple }) + '</g>';
  b += '<path d="M76,6 C88,6 96,10 96,18 C96,26 88,30 80,30 L76,36 L76,29 C68,27 64,24 64,18 C64,10 68,6 76,6 Z" fill="' + C.white + '" stroke="' + C.ink + '" stroke-width="1.4"/>';
  b += '<path d="M76,13 C76,9 84,9 84,13 C84,16 80,16 80,20" fill="none" stroke="' + C.teal + '" stroke-width="2.6" stroke-linecap="round"/><circle cx="80" cy="25" r="1.6" fill="' + C.teal + '"/>';
  return svg(s, s, '0 0 100 100', b, 'erzieherin-kind');
}

/* ---------------------------------------------------------------- food, clothes, a stone, a butterfly */
// a plate of warm noodles with tomato sauce (the warm Mittagessen of a German Kita), steam rising
function tellerNudeln(s = 100) {
  let b = '<path d="M30,12 C26,18 34,22 30,28 M48,8 C44,14 52,18 48,24 M66,12 C62,18 70,22 66,28" fill="none" stroke="' + C.soft + '" stroke-width="2" stroke-linecap="round"/>';
  b += '<ellipse cx="50" cy="64" rx="46" ry="26" fill="' + C.white + '" ' + O + '/><ellipse cx="50" cy="62" rx="32" ry="17" fill="#F6F3EC" stroke="' + C.silver + '" stroke-width="1.2"/>';
  b += ['M26,62 C32,52 38,72 44,60 C50,50 56,72 62,60 C66,52 72,64 76,58', 'M28,68 C34,58 42,76 48,66 C54,56 60,74 68,64', 'M30,56 C38,48 44,66 52,56 C58,48 64,62 72,54', 'M34,72 C40,66 46,76 52,70 C58,64 64,74 70,68']
    .map((d) => '<path d="' + d + '" fill="none" stroke="#F2C94C" stroke-width="3.4" stroke-linecap="round"/>').join('');
  b += '<path d="M40,58 C44,52 58,52 62,58 C64,64 56,68 50,66 C42,68 38,64 40,58 Z" fill="' + C.red + '" stroke="#A8352B" stroke-width="1"/><circle cx="46" cy="58" r="1.6" fill="' + C.green + '"/><circle cx="55" cy="61" r="1.6" fill="' + C.green + '"/>';
  return svg(s, s, '0 0 100 100', b, 'teller-nudeln');
}
// a plain white Unterhemd (thin straps, a ribbed hem): no stripes, no number, so it never reads as a sports jersey
function unterhemd(s = 100) {
  const b = '<path d="M34,10 L42,10 C43,24 57,24 58,10 L66,10 C66,24 74,30 76,38 L76,90 L24,90 L24,38 C26,30 34,24 34,10 Z" fill="' + C.white + '" ' + O + ' stroke-width="2"/>' +
    '<path d="M24,82 L76,82" stroke="' + C.silver + '" stroke-width="1.4"/>' + [30, 36, 42, 48, 54, 60, 66, 72].map((x) => '<path d="M' + x + ',83 L' + x + ',89" stroke="' + C.silver + '" stroke-width="1"/>').join('') +
    '<path d="M42,10 C43,24 57,24 58,10" fill="none" stroke="' + C.silver + '" stroke-width="2.4"/>';
  return svg(s, s, '0 0 100 100', b, 'unterhemd');
}
// a peacock butterfly (Tagpfauenauge), a butterfly of German gardens: rust-red wings, an eye on each wing
function tagpfauenauge(s = 100) {
  const half = '<path d="M48,42 C36,16 8,10 5,30 C3,46 22,54 48,52 Z" fill="#B8372B" stroke="#3A2A22" stroke-width="2"/>' +
    '<path d="M48,54 C28,52 12,62 16,78 C20,92 40,88 48,66 Z" fill="#9E2F27" stroke="#3A2A22" stroke-width="2"/>' +
    '<circle cx="21" cy="29" r="10" fill="#F0D67A"/><circle cx="21" cy="29" r="7" fill="#7C3B6E"/><circle cx="21" cy="29" r="4.4" fill="#1E1E1E"/>' +
    '<circle cx="18" cy="27" r="1.5" fill="#6E9BE0"/><circle cx="23.5" cy="31.5" r="1.5" fill="#6E9BE0"/><circle cx="22" cy="25.6" r="1.2" fill="#6E9BE0"/>' +
    '<circle cx="28" cy="74" r="8.5" fill="#1E1E1E" stroke="#CFD8E6" stroke-width="1.6"/><circle cx="25.5" cy="72" r="1.8" fill="#4F7FC8"/><circle cx="30.5" cy="76" r="1.8" fill="#4F7FC8"/><circle cx="26" cy="77" r="1.5" fill="#4F7FC8"/>';
  const b = half + '<g transform="translate(100 0) scale(-1 1)">' + half + '</g>' +
    '<ellipse cx="50" cy="54" rx="3.6" ry="21" fill="#3A2A22"/><circle cx="50" cy="32" r="4" fill="#3A2A22"/>' +
    '<path d="M48,29 L40,12 M52,29 L60,12" stroke="#3A2A22" stroke-width="1.4"/><circle cx="40" cy="12" r="2" fill="#3A2A22"/><circle cx="60" cy="12" r="2" fill="#3A2A22"/>';
  return svg(s, s, '0 0 100 100', b, 'tagpfauenauge');
}
// a grey stone
function stein(s = 100) {
  return svg(s, s, '0 0 100 100', '<path d="M14,70 C10,50 26,30 48,28 C70,26 90,40 88,62 C86,80 66,86 46,84 C28,84 16,82 14,70 Z" fill="#9AA1A8" ' + O + ' stroke-width="2"/>' +
    '<path d="M30,44 C38,36 50,34 58,36" fill="none" stroke="#C9CED3" stroke-width="3" stroke-linecap="round"/><circle cx="62" cy="62" r="2" fill="#7D848B"/><circle cx="40" cy="68" r="1.6" fill="#7D848B"/><circle cx="72" cy="50" r="1.4" fill="#7D848B"/>', 'stein');
}

/* ---------------------------------------------------------------- Plätzchen backen: the steps as actions */
const STAR = (x, y, r, fill, extra = '') => { const p = []; for (let k = 0; k < 10; k++) { const rr = k % 2 ? r * 0.45 : r, a = -Math.PI / 2 + k * Math.PI / 5; p.push(f1(x + rr * Math.cos(a)) + ',' + f1(y + rr * Math.sin(a))); } return '<polygon points="' + p.join(' ') + '" fill="' + fill + '" ' + extra + '/>'; };
// the rolling pin on a flat sheet of dough
function teigAusrollen(s = 100) {
  return svg(s, s, '0 0 100 100', '<rect x="6" y="52" width="88" height="30" rx="14" fill="#F2D9A6" ' + O + '/><circle cx="20" cy="74" r="1.2" fill="' + C.white + '"/><circle cx="72" cy="76" r="1.2" fill="' + C.white + '"/><circle cx="50" cy="78" r="1" fill="' + C.white + '"/>' +
    '<rect x="20" y="38" width="60" height="16" rx="8" fill="' + C.lbrown + '" ' + O + '/><rect x="4" y="42" width="18" height="8" rx="4" fill="' + C.brown + '" ' + O + '/><rect x="78" y="42" width="18" height="8" rx="4" fill="' + C.brown + '" ' + O + '/>' +
    '<path d="M26,42 L74,42" stroke="#E0A86E" stroke-width="2" stroke-linecap="round"/>', 'teig-ausrollen');
}
// rolled dough with star holes; the star cutter pressed into it
function plaetzchenAusstechen(s = 100) {
  return svg(s, s, '0 0 100 100', '<rect x="6" y="30" width="88" height="58" rx="12" fill="#F2D9A6" ' + O + '/>' +
    STAR(28, 56, 13, C.cream, 'stroke="#C9A46B" stroke-width="1.4"') + STAR(50, 72, 11, C.cream, 'stroke="#C9A46B" stroke-width="1.4"') +
    STAR(72, 52, 15, 'none', 'stroke="' + C.grey + '" stroke-width="4" stroke-linejoin="round"') + STAR(72, 52, 15, 'none', 'stroke="' + C.ink + '" stroke-width="1" stroke-linejoin="round"'), 'plaetzchen-ausstechen');
}
// the oven, its light on, a tray of star biscuits inside
function ofenPlaetzchen(s = 100) {
  return svg(s, s, '0 0 100 100', '<rect x="8" y="8" width="84" height="86" rx="6" fill="#E4E7EA" ' + O + ' stroke-width="2"/><rect x="8" y="8" width="84" height="16" rx="6" fill="#C9CED3" ' + O + '/>' +
    '<circle cx="22" cy="16" r="4.5" fill="' + C.white + '" stroke="' + C.ink + '" stroke-width="1.2"/><circle cx="36" cy="16" r="4.5" fill="' + C.white + '" stroke="' + C.ink + '" stroke-width="1.2"/><circle cx="80" cy="16" r="3" fill="' + C.orange + '"/>' +
    '<rect x="22" y="29" width="56" height="4" rx="2" fill="' + C.soft + '"/><rect x="16" y="36" width="68" height="48" rx="4" fill="#F7C45E" ' + O + '/><circle cx="24" cy="43" r="3.4" fill="#FFF6C8"/>' +
    '<path d="M22,68 L78,68" stroke="' + C.grey + '" stroke-width="4"/>' + STAR(32, 60, 7.5, '#E8B96A', 'stroke="' + C.ink + '" stroke-width="1"') + STAR(50, 60, 7.5, '#E8B96A', 'stroke="' + C.ink + '" stroke-width="1"') + STAR(68, 60, 7.5, '#E8B96A', 'stroke="' + C.ink + '" stroke-width="1"'), 'ofen-plaetzchen');
}

/* ---------------------------------------------------------------- Erntedank: a basket handle */
// the handle over a basket of w px (the basket body is the box under it, drawn in CSS)
function korbHenkel(w = 290, h = 30) {
  return svg(w, h, '0 0 ' + w + ' ' + h, '<path d="M18,' + h + ' C40,-6 ' + (w - 40) + ',-6 ' + (w - 18) + ',' + h + '" fill="none" stroke="#8A5A3B" stroke-width="8" stroke-linecap="round"/><path d="M18,' + h + ' C40,-6 ' + (w - 40) + ',-6 ' + (w - 18) + ',' + h + '" fill="none" stroke="#C98B52" stroke-width="3" stroke-dasharray="6 5"/>', 'korb-henkel');
}

module.exports = { C, RG, lantern, eierReihe, kitaKind, kindNacht, kindWinter, erzieherinKind, tellerNudeln, unterhemd, tagpfauenauge, stein, teigAusrollen, plaetzchenAusstechen, ofenPlaetzchen, korbHenkel, wreath, die, boot, BOOT_COL, track, print, trails, mask, maskHalfR, MCOL, konfetti, luftschlange, clown, helm, feuerwehrauto, osterei, eiZeichen, eiStehend, eierBlatt, puppe, stock, blech, warnweste, reflektor, jacke };
