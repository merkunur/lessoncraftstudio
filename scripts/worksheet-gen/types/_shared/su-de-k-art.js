/**
 * su-de-k-art.js — the drawings in code of Batch DE-SU-A (German Vorschule Sachthemen, 2026-12-16; factory su-de-k.js):
 * plain flat drawings in the palette of the kit, each in its own svg (data-s1-icon: the in-page check holds every
 * drawing inside its frame). Only what no library picture shows: a torch, a toy and its shadow on the wall; a foil boat
 * with marbles; a bicycle pump; the dots of a vote; a tooth to colour; the sun and the moon of the brushing calendar; the
 * place mat with its four places; the four steps of sowing; a telephone keypad.
 */
'use strict';
const C = {
  ink: '#3A3530', soft: '#8A8276', teal: '#146B5E', tealSoft: '#DDEBE8', coral: '#F2784B', coralSoft: '#FBE3D8', cream: '#FBF3E4',
  wall: '#EFE6D6', floor: '#D9C9AE', beam: '#FFF1B8', shadow: '#5E5850', gold: '#E9B949', foil: '#C9CED3', foilDark: '#9AA1A8', water: '#BFDDF0',
  waterEdge: '#6AA6CC', soil: '#8A5A3B', soilDark: '#6B4329', seed: '#E9D9A6', green: '#5FA55A', white: '#FFFFFF', moon: '#F4D35E', sky: '#DCEBF7',
};
const f1 = (n) => (Math.round(n * 10) / 10).toString();
const svg = (w, h, vb, body, name) => `<svg xmlns="http://www.w3.org/2000/svg" width="${f1(w)}" height="${f1(h)}" viewBox="${vb}" style="display:block;overflow:hidden" data-lcs-prim="sk-art" data-s1-icon="${name}" role="img" aria-hidden="true">${body}</svg>`;

/* ---------------------------------------------------------------- the toy (a teddy, a ball or a little house) */
function toyShape(kind, x, y, s, fill, stroke) {
  const st = stroke ? ` stroke="${stroke}" stroke-width="${f1(1.6 / Math.max(0.6, s))}"` : '';
  if (kind === 'ball') return `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(16 * s)}" fill="${fill}"${st}/>`;
  if (kind === 'house') return `<path d="M${f1(x - 15 * s)},${f1(y + 17 * s)} L${f1(x - 15 * s)},${f1(y - 3 * s)} L${f1(x)},${f1(y - 18 * s)} L${f1(x + 15 * s)},${f1(y - 3 * s)} L${f1(x + 15 * s)},${f1(y + 17 * s)} Z" fill="${fill}"${st}/>`;
  // a teddy: ears, head, body
  return `<g fill="${fill}"${st}><circle cx="${f1(x - 8 * s)}" cy="${f1(y - 20 * s)}" r="${f1(5 * s)}"/><circle cx="${f1(x + 8 * s)}" cy="${f1(y - 20 * s)}" r="${f1(5 * s)}"/>` +
    `<circle cx="${f1(x)}" cy="${f1(y - 12 * s)}" r="${f1(10 * s)}"/><ellipse cx="${f1(x)}" cy="${f1(y + 8 * s)}" rx="${f1(13 * s)}" ry="${f1(14 * s)}"/></g>`;
}
const TOY_FILL = { teddy: '#C98B52', ball: C.coral, house: '#7FB3D5' };
/**
 * a torch shines on a toy in front of a wall. lamp: 'left' | 'right'; shadow: 'away' (the right place, on the far side
 * of the toy from the torch) | 'near' (wrong: on the torch's side) | 'none'; size: 'big' | 'small' (the shadow's size);
 * toy: teddy | ball | house. A front view: the wall behind, the floor, the torch low at one side.
 */
function shadowScene({ lamp = 'left', shadow = 'away', size = 'big', toy = 'teddy', pos = 'mid', w = 200 }) {
  const W = 200, H = 140, h = (w * H) / W;
  const dir = lamp === 'left' ? 1 : -1;
  const lx = lamp === 'left' ? 22 : 178, ly = 112;
  const tx = pos === 'near' ? (lamp === 'left' ? 68 : 132) : pos === 'far' ? (lamp === 'left' ? 132 : 68) : 100, ty = 92;
  let body = `<rect x="0" y="0" width="${W}" height="104" fill="${C.wall}"/><rect x="0" y="104" width="${W}" height="36" fill="${C.floor}"/><line x1="0" y1="104" x2="${W}" y2="104" stroke="${C.soft}" stroke-width="1.5"/>`;
  // the beam (behind the toy)
  body += `<path d="M${lx + dir * 14},${ly - 10} L${lx + dir * 170},${10} L${lx + dir * 170},${104} L${lx + dir * 14},${ly + 2} Z" fill="${C.beam}" opacity="0.85"/>`;
  // the shadow on the wall
  if (shadow !== 'none') {
    const sideDir = shadow === 'away' ? dir : -dir;
    const sc = size === 'big' ? 1.75 : 1.05;
    const sx = tx + sideDir * (size === 'big' ? 46 : 34), sy = 56;
    body += toyShape(toy, sx, sy, sc, C.shadow) ;
  }
  // the toy
  body += toyShape(toy, tx, ty, 0.9, TOY_FILL[toy] || TOY_FILL.teddy, C.ink);
  // the torch: a body and a head, pointing at the toy
  const bx = lamp === 'left' ? 4 : 158;
  body += `<g><rect x="${bx}" y="${ly - 6}" width="38" height="14" rx="3" fill="${C.teal}" stroke="${C.ink}" stroke-width="1.5"/>` +
    `<path d="M${lamp === 'left' ? bx + 38 : bx},${ly - 9} L${lamp === 'left' ? bx + 48 : bx - 10},${ly - 13} L${lamp === 'left' ? bx + 48 : bx - 10},${ly + 15} L${lamp === 'left' ? bx + 38 : bx},${ly + 11} Z" fill="${C.gold}" stroke="${C.ink}" stroke-width="1.5"/></g>`;
  return svg(w, h, `0 0 ${W} ${H}`, body, `schatten-${lamp}-${shadow}-${size}-${toy}-${pos}`);
}

/* ---------------------------------------------------------------- a foil boat on water with n marbles in it */
function boat(n, w = 220) {
  const W = 220, H = 120, h = (w * H) / W;
  const pos = [];
  // the marbles lie in rows of five on the boat's floor
  for (let i = 0; i < n; i++) pos.push([52 + (i % 5) * 29 + (Math.floor(i / 5) % 2) * 14, 64 - Math.floor(i / 5) * 20]);
  const marbles = pos.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="10.5" fill="#7FB3D5" stroke="${C.ink}" stroke-width="1.4"/><circle cx="${x - 3.5}" cy="${y - 3.5}" r="3" fill="${C.white}" opacity="0.8"/>`).join('');
  const body = `<rect x="0" y="82" width="${W}" height="38" fill="${C.water}"/><line x1="0" y1="82" x2="${W}" y2="82" stroke="${C.waterEdge}" stroke-width="1.6"/>` +
    marbles +
    `<path d="M22,70 L198,70 L182,98 L38,98 Z" fill="${C.foil}" stroke="${C.ink}" stroke-width="1.8"/><line x1="30" y1="78" x2="190" y2="78" stroke="${C.foilDark}" stroke-width="1.4"/>`;
  return svg(w, h, `0 0 ${W} ${H}`, body, `boot-${n}`);
}

/* ---------------------------------------------------------------- a bicycle pump */
/** a sewing needle with a red thread through its eye */
function needle(s = 80) {
  const body = `<path d="M18,76 L70,16" stroke="${C.foilDark}" stroke-width="5" stroke-linecap="round"/><path d="M18,76 L22,71" stroke="${C.ink}" stroke-width="3" stroke-linecap="round"/>` +
    `<ellipse cx="66" cy="21" rx="2.2" ry="5" transform="rotate(41 66 21)" fill="${C.white}" stroke="${C.ink}" stroke-width="1.4"/>` +
    `<path d="M66,21 C78,10 86,22 78,34 C70,46 58,44 56,58 C54,72 66,80 78,76" fill="none" stroke="${C.coral}" stroke-width="3.2" stroke-linecap="round"/>`;
  return svg(s, s, '0 0 90 90', body, 'nadel-und-faden');
}
/** a child (seen from behind) at the kerb: kind stop | left | right; a big arrow shows where the child looks */
function kerb(kind, s = 100) {
  let b = `<rect x="0" y="0" width="100" height="44" fill="${C.foil}"/><line x1="0" y1="20" x2="100" y2="20" stroke="${C.white}" stroke-width="2.4" stroke-dasharray="9 7"/>` +
    `<rect x="0" y="44" width="100" height="46" fill="${C.cream}"/><rect x="0" y="42" width="100" height="5" fill="${kind === 'stop' ? C.coral : C.ink}"/>` +
    `<circle cx="50" cy="56" r="8" fill="${C.ink}"/><rect x="41" y="64" width="18" height="17" rx="4" fill="${C.teal}"/><rect x="43" y="80" width="5" height="9" fill="${C.ink}"/><rect x="52" y="80" width="5" height="9" fill="${C.ink}"/>`;
  if (kind === 'left') b += `<path d="M78,22 L22,22" stroke="${C.coral}" stroke-width="7" stroke-linecap="round"/><path d="M32,10 L16,22 L32,34" fill="none" stroke="${C.coral}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`;
  if (kind === 'right') b += `<path d="M22,22 L78,22" stroke="${C.coral}" stroke-width="7" stroke-linecap="round"/><path d="M68,10 L84,22 L68,34" fill="none" stroke="${C.coral}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`;
  return svg(s, s * 0.9, '0 0 100 90', b, 'bord-' + kind);
}
function pump(s = 80) {
  const body = `<rect x="34" y="20" width="20" height="62" rx="4" fill="${C.coral}" stroke="${C.ink}" stroke-width="2"/>` +
    `<rect x="41" y="8" width="6" height="14" fill="${C.soft}" stroke="${C.ink}" stroke-width="1.6"/><rect x="24" y="2" width="40" height="9" rx="4" fill="${C.ink}"/>` +
    `<rect x="26" y="80" width="36" height="8" rx="2" fill="${C.ink}"/><path d="M54,70 C76,70 80,52 72,40" fill="none" stroke="${C.ink}" stroke-width="3.5"/><rect x="68" y="32" width="9" height="10" rx="2" fill="${C.soft}" stroke="${C.ink}" stroke-width="1.4"/>`;
  return svg(s, s, '0 0 90 90', body, 'luftpumpe');
}

/* ---------------------------------------------------------------- n sticker dots of a vote (rows of five) */
function dots(n, w = 150) {
  const r = 10, gap = 28, rows = Math.ceil(n / 5) || 1, W = 150, H = 12 + rows * gap;
  let s = '';
  for (let i = 0; i < n; i++) s += `<circle cx="${17 + (i % 5) * gap}" cy="${20 + Math.floor(i / 5) * gap}" r="${r}" fill="${C.coral}" stroke="${C.ink}" stroke-width="1.4"/>`;
  return svg(w, (w * H) / W, `0 0 ${W} ${H}`, s, `punkte-${n}`);
}

/* ---------------------------------------------------------------- a tooth to colour; the sun and the moon */
const tooth = (s = 30) => svg(s, s, '0 0 40 40', `<path d="M8,6 C14,2 18,6 20,7 C22,6 26,2 32,6 C38,11 35,20 32,25 C30,30 30,37 27,37 C24,37 24,28 20,28 C16,28 16,37 13,37 C10,37 10,30 8,25 C5,20 2,11 8,6 Z" fill="${C.white}" stroke="${C.ink}" stroke-width="2"/>`, 'zahn');
const sun = (s = 34) => svg(s, s, '0 0 40 40', `<circle cx="20" cy="20" r="9" fill="${C.gold}" stroke="${C.ink}" stroke-width="1.6"/>` + [0, 45, 90, 135, 180, 225, 270, 315].map((a) => { const r1 = 13, r2 = 18, c = Math.cos((a * Math.PI) / 180), d = Math.sin((a * Math.PI) / 180); return `<line x1="${f1(20 + r1 * c)}" y1="${f1(20 + r1 * d)}" x2="${f1(20 + r2 * c)}" y2="${f1(20 + r2 * d)}" stroke="${C.gold}" stroke-width="3" stroke-linecap="round"/>`; }).join(''), 'sonne');
const moon = (s = 34) => svg(s, s, '0 0 40 40', `<path d="M24,5 C14,7 9,15 10,23 C11,31 19,37 28,35 C21,32 17,26 17,19 C17,12 20,8 24,5 Z" fill="${C.moon}" stroke="${C.ink}" stroke-width="1.6"/>`, 'mond');

/* ---------------------------------------------------------------- the place mat: its four places, one shown in colour */
const MAT = { links: [16, 30, 22, 54], mitte: [44, 26, 52, 52], rechts: [102, 30, 22, 54], oben: [100, 6, 26, 18] };
function mat(place, s = 64) {
  const zone = (k, [x, y, w, h]) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${k === 'mitte' ? 24 : 5}" fill="${k === place ? C.coral : C.white}" stroke="${k === place ? C.ink : C.soft}" stroke-width="${k === place ? 2 : 1.4}" stroke-dasharray="${k === place ? '' : '4 3'}"/>`;
  const body = `<rect x="4" y="2" width="132" height="86" rx="8" fill="${C.tealSoft}" stroke="${C.teal}" stroke-width="2"/>` + Object.entries(MAT).map(([k, r]) => zone(k, r)).join('');
  return svg(s * 1.5, s, '0 0 140 90', body, 'matte-' + place);
}

/* ---------------------------------------------------------------- sowing: the soil in cut, four steps */
function sow(step, s = 110) {
  const W = 120, H = 100;
  let b = `<rect x="0" y="0" width="${W}" height="44" fill="${C.sky}"/><rect x="0" y="44" width="${W}" height="56" fill="${C.soil}"/><line x1="0" y1="44" x2="${W}" y2="44" stroke="${C.soilDark}" stroke-width="2"/>`;
  const hole = `<path d="M46,44 C48,64 72,64 74,44 Z" fill="${C.soilDark}"/>`;
  if (step === 'loch') b += hole + `<g transform="translate(64,4)"><path d="M0,0 L10,0 L10,26 C10,34 0,34 0,26 Z" fill="#F2C9A0" stroke="${C.ink}" stroke-width="1.5"/></g>`;
  if (step === 'samen') b += hole + `<ellipse cx="60" cy="54" rx="6" ry="4" fill="${C.seed}" stroke="${C.ink}" stroke-width="1.4"/><ellipse cx="86" cy="22" rx="6" ry="4" fill="${C.seed}" stroke="${C.ink}" stroke-width="1.4"/><path d="M84,28 L66,46" stroke="${C.soft}" stroke-width="1.6" stroke-dasharray="3 3"/>`;
  if (step === 'zudecken') b += `<path d="M40,44 C46,36 74,36 80,44 Z" fill="${C.soil}" stroke="${C.soilDark}" stroke-width="2"/><ellipse cx="60" cy="56" rx="6" ry="4" fill="${C.seed}" stroke="${C.ink}" stroke-width="1.4"/>`;
  if (step === 'giessen') b += `<path d="M40,44 C46,36 74,36 80,44 Z" fill="${C.soil}" stroke="${C.soilDark}" stroke-width="2"/>` + [[48, 22], [60, 30], [72, 20], [56, 12], [68, 8]].map(([x, y]) => `<path d="M${x},${y} C${x - 4},${y + 6} ${x + 4},${y + 6} ${x},${y} Z" fill="#6AA6CC" stroke="#3D7FA8" stroke-width="1.2"/>`).join('');
  return svg(s, (s * H) / W, `0 0 ${W} ${H}`, b, 'saeen-' + step);
}

/* ---------------------------------------------------------------- a telephone keypad (the child colours 1, 1, 2) */
function keypad(s = 150) {
  const keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '', '0', ''];
  let b = `<rect x="2" y="2" width="146" height="196" rx="16" fill="${C.cream}" stroke="${C.ink}" stroke-width="2.5"/>`;
  keys.forEach((k, i) => { if (!k) return; const x = 14 + (i % 3) * 44, y = 16 + Math.floor(i / 3) * 44; b += `<circle cx="${x + 18}" cy="${y + 18}" r="18" fill="${C.white}" stroke="${C.ink}" stroke-width="2"/><text x="${x + 18}" y="${y + 25}" text-anchor="middle" font-family="Nunito, Arial, sans-serif" font-weight="800" font-size="20" fill="${C.ink}">${k}</text>`; });
  return svg(s, (s * 200) / 150, '0 0 150 200', b, 'tastatur');
}

/* ---------------------------------------------------------------- a tree in winter: no leaves, snow on the ground */
function bareTree(s = 80) {
  const br = (x1, y1, x2, y2, w) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#6B4A2E" stroke-width="${w}" stroke-linecap="round"/>`;
  const body = `<ellipse cx="50" cy="92" rx="42" ry="6" fill="${C.white}" stroke="#C9D6E0" stroke-width="1.5"/>` +
    `<path d="M45,92 L46,52 L54,52 L55,92 Z" fill="#7A5535"/>` +
    br(50, 56, 28, 30, 5) + br(50, 56, 72, 28, 5) + br(50, 54, 50, 14, 5) + br(28, 30, 16, 22, 3) + br(28, 30, 30, 12, 3) +
    br(72, 28, 86, 20, 3) + br(72, 28, 70, 10, 3) + br(50, 30, 40, 18, 2.5) + br(50, 28, 60, 16, 2.5) + br(39, 43, 22, 44, 2.5) + br(61, 42, 80, 44, 2.5);
  return svg(s, s, '0 0 100 100', body, 'kahler-baum');
}
/* ---------------------------------------------------------------- a heap of leaves (a hedgehog sleeps in it) with Zzz */
function leafPile(s = 70) {
  const leaves = [[22, 70, '#D9822B'], [40, 64, '#C0392B'], [58, 66, '#E9B949'], [76, 70, '#A0522D'], [32, 56, '#E9B949'], [52, 52, '#D9822B'], [68, 56, '#C0392B'], [46, 42, '#A0522D']]
    .map(([x, y, c]) => `<ellipse cx="${x}" cy="${y}" rx="13" ry="7" fill="${c}" stroke="${C.ink}" stroke-width="1.2" transform="rotate(${(x * 7) % 50 - 25} ${x} ${y})"/>`).join('');
  const body = `<path d="M8,80 C14,46 86,46 92,80 Z" fill="#B5743A"/>` + leaves +
    `<text x="74" y="30" font-family="Nunito, Arial, sans-serif" font-weight="800" font-size="16" fill="${C.teal}">z</text><text x="82" y="20" font-family="Nunito, Arial, sans-serif" font-weight="800" font-size="13" fill="${C.teal}">z</text>`;
  return svg(s, s, '0 0 100 100', body, 'laubhaufen');
}
/* ---------------------------------------------------------------- flying south: a sun and an arrow down to it */
function south(s = 70) {
  const body = `<circle cx="64" cy="66" r="16" fill="${C.gold}" stroke="${C.ink}" stroke-width="1.6"/>` +
    [0, 45, 90, 135, 180, 225, 270, 315].map((a) => { const c = Math.cos((a * Math.PI) / 180), d = Math.sin((a * Math.PI) / 180); return `<line x1="${f1(64 + 21 * c)}" y1="${f1(66 + 21 * d)}" x2="${f1(64 + 28 * c)}" y2="${f1(66 + 28 * d)}" stroke="${C.gold}" stroke-width="3.5" stroke-linecap="round"/>`; }).join('') +
    `<path d="M10,14 C22,20 30,30 36,42" fill="none" stroke="${C.teal}" stroke-width="4" stroke-linecap="round"/><path d="M28,40 L38,46 L40,34" fill="none" stroke="${C.teal}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`;
  return svg(s, s, '0 0 100 100', body, 'zug-sueden');
}
/* ---------------------------------------------------------------- a heap of soil */
const soil = (s = 70) => svg(s, s, '0 0 100 100', `<path d="M8,82 C18,40 82,40 92,82 Z" fill="${C.soil}" stroke="${C.soilDark}" stroke-width="2"/>` + [[30, 66], [48, 56], [64, 70], [72, 60], [40, 74]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3" fill="${C.soilDark}"/>`).join(''), 'erde');


/* ---------------------------------------------------------------- the German review of 2026-12-16 */
/** a little child seen from above-front: head, hair, a coloured top (the children of the Sitzkreis) */
function kid(x, y, top, hair, k = 1) {
  return `<g transform="translate(${x} ${y}) scale(${k})"><path d="M-9,14 C-9,4 9,4 9,14 Z" fill="${top}" stroke="${C.ink}" stroke-width="1.4"/>` +
    `<circle cx="0" cy="0" r="6.5" fill="#F3C9A4" stroke="${C.ink}" stroke-width="1.4"/><path d="M-6.5,-1 C-6,-8 6,-8 6.5,-1 C3,-4 -3,-4 -6.5,-1 Z" fill="${hair}"/></g>`;
}
/** the Sitzkreis (Morgenkreis): six children sitting round a round rug with a candle in the middle */
function sitzkreis(s = 100) {
  const tops = [C.coral, C.teal, C.gold, '#7FB3D5', '#9B7BC0', C.green], hairs = ['#5A3A22', '#2E2A26', '#C98B3A', '#5A3A22', '#2E2A26', '#8A5A3B'];
  const ring = [0, 1, 2, 3, 4, 5].map((i) => { const a = (Math.PI * 2 * i) / 6 - Math.PI / 2; return [50 + 36 * Math.cos(a), 54 + 26 * Math.sin(a)]; });
  const back = ring.map((p, i) => [p, i]).filter(([p]) => p[1] < 54), front = ring.map((p, i) => [p, i]).filter(([p]) => p[1] >= 54);
  const body = `<ellipse cx="50" cy="58" rx="40" ry="26" fill="#F4D9A8" stroke="${C.ink}" stroke-width="1.6"/><ellipse cx="50" cy="58" rx="28" ry="17" fill="none" stroke="#E0B873" stroke-width="3"/>` +
    back.map(([p, i]) => kid(p[0], p[1] - 8, tops[i], hairs[i], 1)).join('') +
    `<rect x="46" y="48" width="8" height="12" rx="1.5" fill="${C.white}" stroke="${C.ink}" stroke-width="1.2"/><path d="M50,40 C47,44 48,47 50,48 C52,47 53,44 50,40 Z" fill="${C.gold}" stroke="#C98B3A" stroke-width="0.8"/>` +
    front.map(([p, i]) => kid(p[0], p[1] - 4, tops[i], hairs[i], 1.15)).join('');
  return svg(s, s, '0 0 100 100', body, 'sitzkreis');
}
/** a plate with a fork on its left and a knife on its right (the table at mealtime) */
function tellerBesteck(s = 100) {
  const body = `<ellipse cx="50" cy="52" rx="30" ry="30" fill="${C.white}" stroke="${C.ink}" stroke-width="1.8"/><ellipse cx="50" cy="52" rx="20" ry="20" fill="none" stroke="#C9CED3" stroke-width="2"/>` +
    `<path d="M40,52 C42,44 58,44 60,52 C58,58 42,58 40,52 Z" fill="#E9B949" stroke="${C.ink}" stroke-width="1.2"/><circle cx="45" cy="51" r="1.4" fill="#C98B3A"/><circle cx="54" cy="50" r="1.4" fill="#C98B3A"/>` +
    `<g fill="#9AA1A8" stroke="${C.ink}" stroke-width="1.1"><rect x="10" y="44" width="5" height="40" rx="2.5"/><path d="M7,18 L7,36 C7,42 18,42 18,36 L18,18 L16,18 L16,32 L14,32 L14,18 L11,18 L11,32 L9,32 L9,18 Z"/>` +
    `<rect x="85" y="50" width="5" height="34" rx="2.5"/><path d="M85,52 L85,20 C93,24 94,40 90,52 Z"/></g>`;
  return svg(s, s, '0 0 100 100', body, 'teller-besteck');
}
/** a tree in blossom in spring: green leaves and white five-petal blossoms */
function bluetenbaum(s = 100) {
  const crown = [[50, 34, 24], [32, 44, 18], [68, 44, 18], [40, 26, 16], [60, 26, 16], [50, 50, 18]];
  const flower = (x, y) => [0, 72, 144, 216, 288].map((a) => { const r = (a * Math.PI) / 180; return `<circle cx="${(x + 3.4 * Math.cos(r)).toFixed(1)}" cy="${(y + 3.4 * Math.sin(r)).toFixed(1)}" r="2.7" fill="${C.white}" stroke="#B9B2A6" stroke-width="0.5"/>`; }).join('') + `<circle cx="${x}" cy="${y}" r="1.6" fill="${C.gold}"/>`;
  const spots = [[38, 22], [56, 18], [66, 32], [28, 40], [44, 38], [60, 46], [74, 48], [36, 54], [52, 60], [24, 52], [48, 28], [64, 58]];
  const body = `<path d="M45,92 L46,60 L54,60 L55,92 Z" fill="#7A5535"/><line x1="50" y1="64" x2="36" y2="52" stroke="#7A5535" stroke-width="4" stroke-linecap="round"/><line x1="50" y1="62" x2="64" y2="50" stroke="#7A5535" stroke-width="4" stroke-linecap="round"/>` +
    crown.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#7DBF6A"/>`).join('') +
    `<path d="M14,92 L86,92" stroke="#9CCB7C" stroke-width="4" stroke-linecap="round"/>` + spots.map(([x, y]) => flower(x, y)).join('');
  return svg(s, s, '0 0 100 100', body, 'bluetenbaum');
}
/** the small picture beside each line of the tree's checklist (the children cannot read the words yet) */
function obsIcon(kind, s = 22) {
  const leaf = (x, y, c, rot) => `<path d="M${x},${y + 8} C${x - 7},${y + 2} ${x - 4},${y - 7} ${x},${y - 9} C${x + 4},${y - 7} ${x + 7},${y + 2} ${x},${y + 8} Z" fill="${c}" stroke="${C.ink}" stroke-width="1" transform="rotate(${rot} ${x} ${y})"/>`;
  let b;
  if (kind === 'gruen') b = leaf(14, 13, '#5FA55A', -20) + leaf(26, 15, '#7DBF6A', 25);
  else if (kind === 'bunt') b = leaf(12, 14, '#D9822B', -25) + leaf(21, 12, '#C0392B', 5) + leaf(29, 16, '#E9B949', 30);
  else if (kind === 'keine') b = `<path d="M20,36 L20,20 M20,24 L11,12 M20,22 L29,10 M14,16 L9,15 M26,15 L31,16" stroke="#6B4A2E" stroke-width="2.4" stroke-linecap="round" fill="none"/>`;
  else if (kind === 'blueten') b = [0, 72, 144, 216, 288].map((a) => { const r = (a * Math.PI) / 180; return `<circle cx="${(20 + 7 * Math.cos(r)).toFixed(1)}" cy="${(20 + 7 * Math.sin(r)).toFixed(1)}" r="5.6" fill="${C.white}" stroke="${C.ink}" stroke-width="1"/>`; }).join('') + `<circle cx="20" cy="20" r="3.4" fill="${C.gold}" stroke="${C.ink}" stroke-width="0.8"/>`;
  else if (kind === 'fruechte') b = `<circle cx="14" cy="24" r="8" fill="#D9473B" stroke="${C.ink}" stroke-width="1.1"/><circle cx="27" cy="22" r="8" fill="#D9473B" stroke="${C.ink}" stroke-width="1.1"/><path d="M14,16 C15,11 19,8 21,6 C23,8 26,11 27,14" fill="none" stroke="#6B4A2E" stroke-width="1.6"/>` + leaf(23, 8, '#5FA55A', 60);
  else throw new Error('su-de-k-art: no checklist picture ' + kind);
  return svg(s, s, '0 0 40 40', b, 'baum-' + kind);
}
/** the Zuckerfest: a plate of sweets and dates under a crescent moon and a star */
function zuckerfest(s = 100) {
  const sweets = [[34, 66, '#E9B949'], [46, 62, '#F2784B'], [58, 63, '#E9B949'], [68, 68, '#C0392B'], [40, 72, '#7FB3D5'], [54, 71, '#9B7BC0'], [64, 75, '#E9B949']]
    .map(([x, y, c]) => `<path d="M${x - 6},${y + 4} L${x},${y - 5} L${x + 6},${y + 4} Z" fill="${c}" stroke="${C.ink}" stroke-width="1.1" stroke-linejoin="round"/>`).join('');
  const dates = [[30, 74], [72, 76]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="6" ry="3.6" fill="#7A4A2A" stroke="${C.ink}" stroke-width="1"/>`).join('');
  const body = `<path d="M38,10 C24,14 20,32 30,42 C36,48 46,48 52,44 C42,44 32,36 32,26 C32,18 34,13 38,10 Z" fill="${C.moon}" stroke="${C.ink}" stroke-width="1.6"/>` +
    `<path d="M66,12 L68.6,19.4 L76.4,19.6 L70.2,24.4 L72.4,32 L66,27.6 L59.6,32 L61.8,24.4 L55.6,19.6 L63.4,19.4 Z" fill="${C.moon}" stroke="${C.ink}" stroke-width="1.4" stroke-linejoin="round"/>` +
    `<ellipse cx="50" cy="76" rx="38" ry="14" fill="${C.white}" stroke="${C.ink}" stroke-width="1.8"/><ellipse cx="50" cy="74" rx="28" ry="8" fill="none" stroke="#C9CED3" stroke-width="1.6"/>` + sweets + dates;
  return svg(s, s, '0 0 100 100', body, 'zuckerfest');
}
/** a roll of clear sticky tape (Tesafilm) in its dispenser: the tape for a torn book page */
function tesafilm(s = 100) {
  const body = `<path d="M10,78 C10,62 22,56 40,56 L84,56 C90,56 92,60 92,66 L92,84 L10,84 Z" fill="${C.coral}" stroke="${C.ink}" stroke-width="1.8" stroke-linejoin="round"/>` +
    `<circle cx="42" cy="50" r="26" fill="#EAF2F6" stroke="${C.ink}" stroke-width="1.8"/><circle cx="42" cy="50" r="19" fill="none" stroke="#B9CDD8" stroke-width="1.4"/><circle cx="42" cy="50" r="12" fill="${C.cream}" stroke="${C.ink}" stroke-width="1.6"/>` +
    `<path d="M66,46 L86,52 L86,58 L64,56 Z" fill="#DCEBF7" stroke="#6AA6CC" stroke-width="1.2" opacity="0.95"/><path d="M84,50 L90,49 L90,57 L84,58 Z" fill="#9AA1A8" stroke="${C.ink}" stroke-width="1"/>` +
    `<path d="M86,50 L88,52 L86,54 L88,56 L86,58" fill="none" stroke="${C.ink}" stroke-width="0.9"/>`;
  return svg(s, s, '0 0 100 100', body, 'tesafilm');
}
/** a zebra crossing seen from above: wide white stripes across a grey road, a child in colour waiting on the pavement */
function zebraTop(s = 100) {
  const stripes = [0, 1, 2, 3, 4].map((i) => `<rect x="24" y="${25 + i * 9}" width="52" height="5.5" fill="${C.white}"/>`).join('');
  const body = `<rect x="0" y="0" width="100" height="20" fill="${C.cream}"/><rect x="0" y="20" width="100" height="50" fill="#8E9499"/>${stripes}` +
    `<rect x="0" y="70" width="100" height="20" fill="${C.cream}"/><rect x="0" y="68" width="100" height="3" fill="#B9B2A6"/><rect x="0" y="19" width="100" height="3" fill="#B9B2A6"/>` +
    `<circle cx="50" cy="74" r="4.6" fill="#F3C9A4" stroke="${C.ink}" stroke-width="1.1"/><path d="M45.4,73 C46,68 54,68 54.6,73 Z" fill="#5A3A22"/>` +
    `<path d="M43,89 C43,81 57,81 57,89 Z" fill="${C.coral}" stroke="${C.ink}" stroke-width="1.2"/><rect x="44" y="80" width="12" height="4" rx="2" fill="${C.gold}" stroke="${C.ink}" stroke-width="0.8"/>`;
  return svg(s, s * 0.9, '0 0 100 90', body, 'zebra-oben');
}

module.exports = { sitzkreis, tellerBesteck, bluetenbaum, obsIcon, zuckerfest, tesafilm, zebraTop, C, bareTree, leafPile, south, soil, shadowScene, boat, pump, needle, kerb, dots, tooth, sun, moon, mat, sow, keypad, svg };
