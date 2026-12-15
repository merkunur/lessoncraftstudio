/**
 * curr-en-tx2-art.js — the drawings of the English Texas batch TX2 (K-3 social studies, Daily Teaching System,
 * 2026-12-15; factory curr-en-tx2.js). Pure functions that return SVG markup; nothing here reads a picture or the cache
 * while the module loads (the server has no picture cache).
 *
 * The flags: the Texas flag as the Texas Government Code §3100.002 describes it (a blue vertical stripe one third of the
 * length, a white five-pointed star in its centre, a white stripe above a red stripe, each half the width, the flag
 * 2:3), the United States flag (13 stripes, 7 red and 6 white, the blue field over seven stripes). Objects (0 0 100 100):
 * fireworks, a light bulb, a traffic signal, a ballot box, a hand on the heart; after the Texas teacher's review
 * (2026-12-15): the Constitution as a rolled scroll with a quill pen in an inkpot, a bluebonnet, the whole country and
 * the whole of Texas each with joined hands (the pledges' "indivisible"), Texas with Austin named. Drawings of the S1
 * social studies pages are imported, never changed (dk-social-1-art.js): the Liberty Bell, the Lincoln Memorial,
 * Washington's quarter and Lincoln's penny, the school. The map of the United States carries Alaska and Hawaii in
 * insets; on the globe the United States is shaded green and Texas orange.
 *
 * The maps: the lower 48 with Canada and Mexico (data/social/dk-social-3-geo.js: Natural Earth, Albers equal-area; the
 * frame's projection is re-derived here and checked against its five cities), Texas drawn from its border (simplified
 * from the Red River, the Sabine, the Gulf coast, the Rio Grande and the straight lines of the panhandle), and the globe
 * of the Americas (data/social/globe-americas.js, orthographic, centre 80° W 12° N). Each map takes letters at real
 * places (lon, lat); every letter carries data-tx-mark="<place id>" so the gate reads which place a letter marks.
 */
'use strict';
const A1 = require('./dk-social-1-art.js');
const GEO = require('../../data/social/dk-social-3-geo.js');
const GLOBE = require('../../data/social/globe-americas.js');

const f1 = (n) => (Math.round(n * 10) / 10).toString();
const OUT = '#3A3530';
let uid = 0;
const svg = (w, h, vb, body, name, attrs = '') => `<svg xmlns="http://www.w3.org/2000/svg" width="${f1(w)}" height="${f1(h)}" viewBox="${vb}" style="display:block;overflow:hidden" data-lcs-prim="sk-art" data-tx-art="${name}"${attrs ? ' ' + attrs : ''}>${body}</svg>`;
const star = (cx, cy, r, fill, rot = -90) => {
  const p = [];
  for (let i = 0; i < 10; i++) { const a = ((rot + i * 36) * Math.PI) / 180, rr = i % 2 ? r * 0.382 : r; p.push(f1(cx + rr * Math.cos(a)) + ',' + f1(cy + rr * Math.sin(a))); }
  return `<polygon points="${p.join(' ')}" fill="${fill}"/>`;
};

/* ================================================================ flags (0 0 100 100: a flag on its pole) */
const TX_BLUE = '#002868', TX_RED = '#BF0A30', WHITE = '#FFFFFF';
const pole = '<rect x="6" y="6" width="4" height="90" rx="2" fill="#8A6A4A"/><circle cx="8" cy="6" r="3.4" fill="#D9B44A"/>';
function texasFlag() {
  const x = 10, y = 14, w = 84, h = 56;
  return pole + `<g data-tx-flag="texas"><rect x="${x}" y="${y}" width="${w}" height="${h / 2}" fill="${WHITE}"/><rect x="${x}" y="${y + h / 2}" width="${w}" height="${h / 2}" fill="${TX_RED}"/>` +
    `<rect x="${x}" y="${y}" width="${w / 3}" height="${h}" fill="${TX_BLUE}"/>${star(x + w / 6, y + h / 2, w / 6 * 0.75, WHITE)}` +
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="${OUT}" stroke-width="1.2"/></g>`;
}
function usFlag() {
  const x = 10, y = 14, w = 84, h = 56, sh = h / 13;
  let s = pole + '<g data-tx-flag="us">';
  for (let i = 0; i < 13; i++) s += `<rect x="${x}" y="${f1(y + i * sh)}" width="${w}" height="${f1(sh + 0.05)}" fill="${i % 2 ? WHITE : TX_RED}"/>`;
  const cw = w * 0.4, ch = sh * 7;
  s += `<rect x="${x}" y="${y}" width="${f1(cw)}" height="${f1(ch)}" fill="${TX_BLUE}"/>`;
  for (let r = 0; r < 5; r++) for (let c = 0; c < 6; c++) s += `<circle cx="${f1(x + 3.2 + c * (cw - 6.4) / 5)}" cy="${f1(y + 3 + r * (ch - 6) / 4)}" r="1.15" fill="${WHITE}"/>`;
  return s + `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="${OUT}" stroke-width="1.2"/></g>`;
}

/* ================================================================ objects (0 0 100 100) */
function fireworks() {
  const burst = (cx, cy, r, c) => Array.from({ length: 12 }, (_, i) => { const a = (i * 30 * Math.PI) / 180; return `<line x1="${f1(cx + Math.cos(a) * r * 0.25)}" y1="${f1(cy + Math.sin(a) * r * 0.25)}" x2="${f1(cx + Math.cos(a) * r)}" y2="${f1(cy + Math.sin(a) * r)}" stroke="${c}" stroke-width="2.6" stroke-linecap="round"/><circle cx="${f1(cx + Math.cos(a) * r)}" cy="${f1(cy + Math.sin(a) * r)}" r="2" fill="${c}"/>`; }).join('');
  return `<rect x="2" y="2" width="96" height="96" rx="12" fill="#1F2A4D"/>` + burst(32, 34, 22, '#F2C14E') + burst(70, 30, 18, '#F25C54') + burst(58, 68, 20, '#7FD1F7') +
    '<circle cx="14" cy="80" r="1.2" fill="#FFFFFF"/><circle cx="86" cy="62" r="1.2" fill="#FFFFFF"/><circle cx="20" cy="12" r="1.2" fill="#FFFFFF"/>';
}
function lightBulb() {
  return `<path d="M50,8 C29,8 18,24 18,40 C18,54 28,61 33,70 L67,70 C72,61 82,54 82,40 C82,24 71,8 50,8 Z" fill="#FFF1A8" stroke="${OUT}" stroke-width="2.4"/>` +
    `<path d="M40,68 L40,50 L46,42 L50,50 L54,42 L60,50 L60,68" fill="none" stroke="#C98A1A" stroke-width="2.2" stroke-linejoin="round"/>` +
    `<rect x="34" y="70" width="32" height="18" rx="3" fill="#B9C3CC" stroke="${OUT}" stroke-width="2"/><line x1="34" y1="76" x2="66" y2="76" stroke="${OUT}" stroke-width="1.4"/><line x1="34" y1="82" x2="66" y2="82" stroke="${OUT}" stroke-width="1.4"/>` +
    `<path d="M42,88 L58,88 L54,95 L46,95 Z" fill="#6E747A" stroke="${OUT}" stroke-width="1.6"/>` +
    ['M14,22 L6,16', 'M86,22 L94,16', 'M50,2 L50,-4', 'M12,44 L3,44', 'M88,44 L97,44'].map((d) => `<path d="${d}" stroke="#F2B233" stroke-width="3" stroke-linecap="round"/>`).join('');
}
function trafficSignal() {
  return `<rect x="46" y="76" width="8" height="22" fill="#5F646B"/><rect x="30" y="4" width="40" height="74" rx="8" fill="#2F3338" stroke="${OUT}" stroke-width="2"/>` +
    `<circle cx="50" cy="20" r="9.5" fill="#E03C31"/><circle cx="50" cy="41" r="9.5" fill="#F2B233"/><circle cx="50" cy="62" r="9.5" fill="#3FB56B"/>` +
    '<path d="M30,12 L20,16 L30,24 Z M30,33 L20,37 L30,45 Z M30,54 L20,58 L30,66 Z M70,12 L80,16 L70,24 Z M70,33 L80,37 L70,45 Z M70,54 L80,58 L70,66 Z" fill="#2F3338"/>';
}
function ballotBox() {
  return `<rect x="18" y="44" width="64" height="48" rx="4" fill="#4A7BD0" stroke="${OUT}" stroke-width="2.4"/><rect x="18" y="38" width="64" height="10" rx="3" fill="#2E4A7A" stroke="${OUT}" stroke-width="2.4"/>` +
    `<rect x="36" y="41" width="28" height="4" rx="2" fill="${OUT}"/><g transform="rotate(-8 50 26)"><rect x="36" y="8" width="28" height="34" fill="#FFFDF5" stroke="${OUT}" stroke-width="2"/>` +
    `<rect x="41" y="15" width="6" height="6" fill="none" stroke="${OUT}" stroke-width="1.4"/><path d="M42,18 L44,20 L47,15" fill="none" stroke="#3FB56B" stroke-width="2"/><line x1="50" y1="18" x2="59" y2="18" stroke="#737373" stroke-width="1.6"/>` +
    `<rect x="41" y="27" width="6" height="6" fill="none" stroke="${OUT}" stroke-width="1.4"/><line x1="50" y1="30" x2="59" y2="30" stroke="#737373" stroke-width="1.6"/></g>` +
    `<text x="50" y="76" text-anchor="middle" font-family="Baloo 2, cursive" font-weight="800" font-size="15" fill="#FFFFFF">VOTE</text>`;
}
function handOnHeart() {
  // a child from the shoulders up, the right hand flat on the left side of the chest, over the heart
  return `<rect x="2" y="2" width="96" height="96" rx="12" fill="#EAF2EE"/><path d="M14,98 Q14,66 50,62 Q86,66 86,98 Z" fill="#4A7BD0" stroke="${OUT}" stroke-width="2"/>` +
    `<rect x="43" y="50" width="14" height="14" fill="#E0AC7E"/><circle cx="50" cy="34" r="20" fill="#E0AC7E" stroke="${OUT}" stroke-width="2"/><path d="M30,30 Q34,10 50,12 Q68,10 70,30 Q60,20 50,22 Q40,20 30,30 Z" fill="#5A3A22"/>` +
    `<circle cx="43" cy="35" r="2" fill="${OUT}"/><circle cx="57" cy="35" r="2" fill="${OUT}"/><path d="M44,44 Q50,48 56,44" fill="none" stroke="${OUT}" stroke-width="1.8"/>` +
    `<path d="M26,98 L30,80 Q34,74 44,76 L66,78 Q72,79 71,84 Q70,88 64,87 L48,86" fill="#E0AC7E" stroke="${OUT}" stroke-width="2" stroke-linejoin="round"/>` +
    `<path d="M62,74 C62,70 66,69 68,72 C70,69 74,70 74,74 C74,78 68,81 68,82 C68,81 62,78 62,74 Z" fill="#E4574B" opacity="0.85"/>`;
}
/**
 * the Constitution (2026-12-15 review: the S1 notepad-and-pencil read as a notepad): a rolled parchment scroll, its
 * writing in brown lines under a bolder first line, beside a quill pen standing in an inkpot. Flat colour, outlines in a
 * darker shade of each fill, as the library draws.
 */
function constitutionScroll() {
  const lines = [[24, 58], [24, 52], [24, 56], [24, 50], [24, 57], [24, 46], [24, 54]].map(([x, x2], i) => `<line x1="${x}" y1="${36 + i * 7}" x2="${x2}" y2="${36 + i * 7}" stroke="#B08D57" stroke-width="2.2" stroke-linecap="round"/>`).join('');
  const roll = (y) => `<rect x="9" y="${y}" width="60" height="11" rx="5.5" fill="#E6C98C" stroke="#B8955A" stroke-width="1.4"/><ellipse cx="11" cy="${y + 5.5}" rx="3.6" ry="5.5" fill="#D4B272" stroke="#B8955A" stroke-width="1.2"/><circle cx="11" cy="${y + 5.5}" r="1.6" fill="#A8854C"/><ellipse cx="67" cy="${y + 5.5}" rx="3.6" ry="5.5" fill="#D4B272" stroke="#B8955A" stroke-width="1.2"/><circle cx="67" cy="${y + 5.5}" r="1.6" fill="#A8854C"/>`;
  return `<rect x="14" y="16" width="50" height="70" fill="#F7EACB" stroke="#C9AC72" stroke-width="1.4"/>` +
    '<path d="M22,28 q3,-4 6,0 t6,0 t6,0 t6,0 t6,0" fill="none" stroke="#7A5A2E" stroke-width="2.8" stroke-linecap="round"/>' + lines + roll(9) + roll(81) +
    // the inkpot and the quill pen dipped in it
    '<path d="M72,80 L92,80 L94,95 L70,95 Z" fill="#2F4C80" stroke="#22375E" stroke-width="1.4"/><rect x="74" y="75" width="16" height="6" rx="2" fill="#3E5F99" stroke="#22375E" stroke-width="1.2"/>' +
    '<path d="M95,6 C99,22 92,44 82,62 L79,66 C78,48 84,24 95,6 Z" fill="#FFFFFF" stroke="#B9B1A4" stroke-width="1.4"/><path d="M95,6 C88,30 83,52 79,70" fill="none" stroke="#8C8172" stroke-width="1.3"/>' +
    '<path d="M86,30 L91,27 M84,38 L90,36 M83,46 L88,45 M81,54 L86,54" stroke="#D3CCC0" stroke-width="1"/><line x1="79" y1="66" x2="81" y2="79" stroke="#2E2A26" stroke-width="2.4" stroke-linecap="round"/>';
}
/**
 * the bluebonnet, the state flower of Texas (Lupinus texensis): a spike of small blue pea flowers on a green stem,
 * smaller towards the top and white at the tip, with leaves of five fingers at its foot; a second, shorter spike behind.
 */
function bluebonnet() {
  const spike = (cx, base, top, w0, s) => {
    let out = `<path d="M${cx},96 L${cx},${top + 4}" stroke="#4F8A2E" stroke-width="${2.6 * s}" stroke-linecap="round"/>`;
    const rows = 8;
    for (let i = 0; i < rows; i++) {
      const y = base - i * ((base - top) / rows), w = w0 * (1 - i / (rows + 2));
      const white = i >= rows - 2;
      const fill = white ? '#F6F7FB' : '#3B5FC8', edge = white ? '#C9CEDC' : '#2A479E', spot = white ? '#FFFFFF' : '#DDE6FF';
      for (const dx of [-w / 2, 0, w / 2]) {
        if (dx === 0 && i % 2 === 0) continue;
        const r = 4.4 * s * (1 - i / (rows * 2.2));
        out += `<ellipse cx="${f1(cx + dx)}" cy="${f1(y)}" rx="${f1(r)}" ry="${f1(r * 0.86)}" fill="${fill}" stroke="${edge}" stroke-width="0.9"/><circle cx="${f1(cx + dx - r * 0.25)}" cy="${f1(y - r * 0.3)}" r="${f1(r * 0.36)}" fill="${spot}"/>`;
      }
    }
    return out;
  };
  const leaf = (x, y, a, len) => `<ellipse cx="${f1(x + Math.cos(a) * len / 2)}" cy="${f1(y + Math.sin(a) * len / 2)}" rx="${f1(len / 2)}" ry="${f1(len / 7)}" transform="rotate(${f1((a * 180) / Math.PI)} ${f1(x + Math.cos(a) * len / 2)} ${f1(y + Math.sin(a) * len / 2)})" fill="#6FAE45" stroke="#4F8A2E" stroke-width="0.9"/>`;
  const hand = (x, y, s) => [-150, -120, -90, -60, -30].map((d) => leaf(x, y, (d * Math.PI) / 180, 15 * s)).join('');
  return spike(34, 76, 30, 13, 0.85) + spike(56, 80, 10, 17, 1) + hand(26, 94, 0.9) + hand(62, 95, 1.05) + hand(44, 97, 0.8);
}
/** two hands joined in a handshake, sleeves from each side (the pledges' “indivisible”: joined, not split apart) */
function joinedHands() {
  return '<path d="M0,100 L0,82 L34,63 L42,74 L12,100 Z" fill="#4A7BD0" stroke="#33599E" stroke-width="1.4"/><path d="M100,100 L100,82 L66,63 L58,74 L88,100 Z" fill="#E4574B" stroke="#B83E34" stroke-width="1.4"/>' +
    '<path d="M66,62 C62,57 54,56 48,58 L46,66 C52,70 60,72 64,71 Z" fill="#8D5A3B" stroke="#6A4129" stroke-width="1.4"/>' +
    '<path d="M34,62 C38,58 44,56 50,57 L62,60 C64,61 64,64 62,64 L52,63 L60,66 C62,67 62,70 60,70 L50,69 L56,71 C58,72 57,75 55,75 L44,74 C40,73 37,70 36,68 Z" fill="#E9B98C" stroke="#B9835A" stroke-width="1.4" stroke-linejoin="round"/>' +
    '<path d="M58,57 C60,53 64,53 64,57 L62,62" fill="#8D5A3B" stroke="#6A4129" stroke-width="1.4" stroke-linejoin="round"/>';
}
/** the lower 48 whole (one green shape), fitted to the top of a 100 x 100 box */
function usWhole(x0, y0, w) {
  const k = w / 1000;
  return `<path d="${GEO.US.d}" transform="translate(${x0} ${y0}) scale(${k})" fill="#8CC56A" stroke="#4F8A2E" stroke-width="${f1(1.6 / k)}" stroke-linejoin="round"/>`;
}
/** “one Nation under God, indivisible”: the whole country and joined hands; “one state … one and indivisible”: Texas whole and joined hands */
const nationJoined = () => usWhole(4, 6, 92) + joinedHands();
const stateJoined = () => `<g transform="translate(14 0) scale(0.72)">${texasShape(100, 100, [], { star: false })}</g>` + joinedHands();

/** the S1 drawings, each in its own view box */
const s1 = {
  'liberty-bell': () => ['0 0 100 100', A1.libertyBell()],
  'lincoln-memorial': () => ['0 0 120 100', A1.memorialArt()],
  school: () => ['0 0 100 100', A1.schoolArt()],
  'quarter-penny': () => ['0 0 100 100', `<rect x="0" y="0" width="100" height="100" fill="#F4F6F8"/><g transform="translate(4 22)">${A1.quarterArt(26, 'txq' + (++uid))}</g><g transform="translate(52 30)">${A1.usCoin('penny', 21, 'txp' + uid)}</g>`],
};
const ART = {
  'texas-flag': { label: 'the Texas flag', draw: texasFlag },
  'us-flag': { label: 'the United States flag', draw: usFlag },
  fireworks: { label: 'fireworks', draw: fireworks },
  'light-bulb': { label: 'a light bulb', draw: lightBulb },
  'traffic-signal': { label: 'a traffic signal', draw: trafficSignal },
  'ballot-box': { label: 'a ballot box', draw: ballotBox },
  'hand-on-heart': { label: 'a hand over the heart', draw: handOnHeart },
  'liberty-bell': { label: 'the Liberty Bell', s1: true },
  'lincoln-memorial': { label: 'the Lincoln Memorial', s1: true },
  'scroll-quill': { label: 'a scroll and a quill pen (the Constitution)', draw: constitutionScroll },
  'quarter-penny': { label: 'a quarter and a penny (Washington and Lincoln)', s1: true },
  school: { label: 'a school', s1: true },
  'texas-shape': { label: 'the shape of Texas', draw: () => texasShape(100, 100, [], { star: false }) },
  'texas-austin': { label: 'Texas with its capital, Austin', draw: () => texasShape(100, 100, [], { star: true, label: 'Austin' }) },
  bluebonnet: { label: 'a bluebonnet', draw: bluebonnet },
  'nation-joined': { label: 'the whole United States and joined hands', draw: nationJoined },
  'state-joined': { label: 'all of Texas and joined hands', draw: stateJoined },
};
const isArt = (p) => /^art:/.test(String(p));
const artName = (p) => String(p).slice(4);
const artLabel = (p) => (ART[artName(p)] || {}).label;
function drawArt(p, px) {
  const n = artName(p), a = ART[n];
  if (!a) throw new Error('curr-en-tx2-art: no drawing ' + n);
  if (a.s1) { const [vb, body] = s1[n](); return svg(px, px, vb, body, n, 'preserveAspectRatio="xMidYMid meet"'); }
  return svg(px, px, '0 0 100 100', a.draw(), n);
}

/* ================================================================ the maps */
/** the projection of the S3 frame (Albers equal-area, 29.5° N / 45.5° N, centre 37.5° N 96° W), as its cities place it */
const F = GEO.FRAME, R = Math.PI / 180;
const AN = (Math.sin(F.lat1 * R) + Math.sin(F.lat2 * R)) / 2, AC = Math.cos(F.lat1 * R) ** 2 + 2 * AN * Math.sin(F.lat1 * R);
const AR0 = Math.sqrt(AC - 2 * AN * Math.sin(F.lat0 * R)) / AN;
function albersXY(lon, lat) { const r = Math.sqrt(AC - 2 * AN * Math.sin(lat * R)) / AN, t = AN * (lon - F.lon0) * R; return [(r * Math.sin(t) - F.minX) * F.uk, (-(AR0 - r * Math.cos(t)) - F.minY) * F.uk]; }
/** Texas (lon, lat), clockwise from the north-west corner of the panhandle */
const TEXAS = [[-103.04, 36.5], [-100.0, 36.5], [-100.0, 34.56], [-99.2, 34.4], [-98.1, 34.13], [-97.2, 33.83], [-96.6, 33.85], [-95.8, 33.86], [-95.2, 33.95], [-94.48, 33.64], [-94.04, 33.55],
  [-94.04, 33.02], [-94.04, 32.0], [-93.8, 31.4], [-93.55, 31.0], [-93.7, 30.6], [-93.72, 30.3], [-93.84, 29.7], [-94.7, 29.35], [-95.1, 29.0], [-95.7, 28.7], [-96.4, 28.4], [-96.9, 28.1], [-97.2, 27.7],
  [-97.35, 27.2], [-97.4, 26.6], [-97.15, 25.96], [-97.6, 26.05], [-98.2, 26.1], [-98.8, 26.4], [-99.1, 26.75], [-99.45, 27.3], [-99.5, 27.6], [-100.1, 28.2], [-100.4, 28.7], [-100.65, 29.1], [-101.0, 29.35],
  [-101.4, 29.77], [-102.0, 29.8], [-102.4, 29.8], [-102.7, 29.5], [-103.1, 28.98], [-103.4, 29.05], [-103.8, 29.3], [-104.2, 29.5], [-104.55, 29.75], [-104.7, 30.1], [-105.0, 30.7], [-105.4, 31.0], [-106.0, 31.4],
  [-106.3, 31.65], [-106.53, 31.78], [-106.62, 32.0], [-103.06, 32.0]];
/** the real places a letter may mark (lon, lat) */
const PLACES = {
  texas: { name: 'Texas', lon: -99.3, lat: 31.3 }, austin: { name: 'Austin', lon: -97.74, lat: 30.27, city: true }, dc: { name: 'Washington, D.C.', lon: -77.04, lat: 38.9, city: true },
  us: { name: 'the United States', lon: -89.0, lat: 40.6 }, canada: { name: 'Canada', lon: -98.0, lat: 50.6 }, mexico: { name: 'Mexico', lon: -102.2, lat: 24.6 },
  gulf: { name: 'the Gulf of Mexico', lon: -90.0, lat: 26.0, water: true }, houston: { name: 'Houston', lon: -95.37, lat: 29.76, city: true },
};
const letterDot = (x, y, L, id, r = 12) => `<g data-tx-mark="${id}" data-tx-letter="${L}"><circle cx="${f1(x)}" cy="${f1(y)}" r="${r}" fill="#FFFFFF" stroke="${OUT}" stroke-width="2"/><text x="${f1(x)}" y="${f1(y + r * 0.42)}" text-anchor="middle" font-family="Baloo 2, cursive" font-weight="800" font-size="${f1(r * 1.25)}" fill="${OUT}">${L}</text></g>`;
/**
 * the lower 48 with Canada and Mexico, Texas in orange; marks: [{ id (a PLACES key), letter }]; a city is a black dot
 * with its letter beside it (w x h px; the frame is cropped to the box round the lower 48)
 */
function usMapLetters(w, marks, o = {}) {
  const x0 = -10, y0 = -60, x1 = 1010, y1 = 700;
  const k = w / (x1 - x0), h = (y1 - y0) * k;
  const tx = (x, y) => [(x - x0) * k, (y - y0) * k];
  let s = `<rect x="${f1(x0)}" y="${f1(y0)}" width="${x1 - x0}" height="${y1 - y0}" fill="#CFE6F2"/>`;
  s += `<path d="${GEO.neighbours.CAN}" fill="#F1ECE0" stroke="${OUT}" stroke-width="1.6" stroke-linejoin="round" data-tx-land="canada"/>`;
  s += `<path d="${GEO.neighbours.MEX}" fill="#F1ECE0" stroke="${OUT}" stroke-width="1.6" stroke-linejoin="round" data-tx-land="mexico"/>`;
  s += `<path d="${GEO.US.d}" fill="#CFE3B4" stroke="${OUT}" stroke-width="2" stroke-linejoin="round" data-tx-land="us"/>`;
  for (const lk of Object.values(GEO.lakes)) s += `<path d="${lk.d || lk}" fill="#CFE6F2" stroke="${OUT}" stroke-width="1"/>`;
  s += `<path d="M${TEXAS.map(([a, b]) => albersXY(a, b).map(f1).join(',')).join(' L')} Z" fill="#F2A65A" stroke="${OUT}" stroke-width="2.2" stroke-linejoin="round" data-tx-land="texas"/>`;
  s += statesInsets();
  for (const m of marks) {
    const P = PLACES[m.id];
    let [x, y] = albersXY(P.lon, P.lat);
    if (P.city) { s += `<circle cx="${f1(x)}" cy="${f1(y)}" r="7" fill="${OUT}" stroke="#FFFFFF" stroke-width="2"/>`; x += m.dx != null ? m.dx : 26; y += m.dy != null ? m.dy : -16; }
    s += letterDot(x, y, m.letter, m.id, 24);
  }
  const vb = `${x0} ${y0} ${x1 - x0} ${y1 - y0}`;
  return { svg: svg(w, h, vb, s, 'us-map'), h };
}
/**
 * Alaska and Hawaii (2026-12-15 review: “Texas is one of the 50 states” beside a map of 48): each in a framed inset in
 * the Pacific corner of the map, as school maps draw them, green like the other states and named. Outlines simplified
 * by hand from the coast (lon, lat), Alaska from the Canadian border at Dixon Entrance round the Arctic and Bering
 * coasts to the Alaska Peninsula and back along the Gulf of Alaska and the panhandle; the five larger Hawaiian islands.
 */
const ALASKA = [[-130.0, 54.7], [-130.1, 56.1], [-132.0, 57.0], [-133.5, 58.4], [-135.2, 59.7], [-137.5, 59.0], [-139.0, 60.0], [-141.0, 60.3], [-141.0, 69.65],
  [-145.0, 70.1], [-150.0, 70.4], [-152.0, 70.8], [-156.8, 71.3], [-159.0, 70.8], [-162.0, 70.2], [-163.8, 69.0], [-166.2, 68.9], [-164.5, 67.6], [-163.7, 66.6], [-162.0, 66.1],
  [-163.8, 66.1], [-166.0, 66.3], [-168.0, 65.6], [-166.5, 64.6], [-164.8, 64.4], [-161.0, 64.4], [-160.8, 63.6], [-162.5, 63.4], [-164.5, 63.0], [-165.9, 61.5], [-164.5, 60.6],
  [-162.5, 59.9], [-161.9, 58.7], [-158.0, 58.7], [-157.5, 57.5], [-159.5, 56.0], [-162.5, 55.0], [-164.8, 54.4], [-161.5, 55.6], [-158.0, 56.6], [-155.5, 57.7], [-154.0, 59.0],
  [-151.9, 59.2], [-151.5, 60.5], [-150.0, 61.2], [-149.0, 59.9], [-148.0, 60.8], [-146.0, 60.6], [-144.0, 60.0], [-141.4, 59.9], [-139.6, 59.5], [-137.5, 58.6], [-136.6, 57.9],
  [-135.8, 57.2], [-134.6, 56.2], [-133.6, 55.4], [-132.0, 54.7]];
const HAWAII = [
  [[-155.9, 20.25], [-155.1, 20.0], [-154.8, 19.5], [-155.3, 19.1], [-155.68, 18.91], [-155.95, 19.3], [-156.06, 19.73]],
  [[-156.7, 20.95], [-156.25, 20.95], [-155.98, 20.72], [-156.25, 20.58], [-156.45, 20.78], [-156.68, 20.78]],
  [[-157.3, 21.22], [-156.72, 21.17], [-156.72, 21.06], [-157.3, 21.1]],
  [[-158.28, 21.58], [-157.98, 21.71], [-157.65, 21.32], [-158.1, 21.28]],
  [[-159.78, 22.15], [-159.33, 22.22], [-159.3, 21.92], [-159.6, 21.88]],
];
/** a lon/lat outline drawn into a box (x, y, w, h) with an even scale, the parallels shortened by cos(lat0) */
function fitOutline(rings, x, y, w, h, lat0) {
  const c = Math.cos(lat0 * R);
  const all = rings.flat();
  const lx = all.map((p) => p[0] * c), ly = all.map((p) => -p[1]);
  const bx0 = Math.min(...lx), bx1 = Math.max(...lx), by0 = Math.min(...ly), by1 = Math.max(...ly);
  const k = Math.min(w / (bx1 - bx0), h / (by1 - by0));
  const ox = x + (w - (bx1 - bx0) * k) / 2, oy = y + (h - (by1 - by0) * k) / 2;
  return rings.map((r) => 'M' + r.map(([lo, la]) => f1(ox + (lo * c - bx0) * k) + ',' + f1(oy + (-la - by0) * k)).join(' L') + ' Z').join(' ');
}
function statesInsets() {
  const box = (x, y, w, h, body, name, lab) => `<g data-tx-inset="${name}"><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#CFE6F2" stroke="${OUT}" stroke-width="3"/>${body}<text x="${x + 10}" y="${y + 30}" font-family="Nunito, sans-serif" font-weight="800" font-size="28" fill="${OUT}">${lab}</text></g>`;
  const land = (d, name) => `<path d="${d}" fill="#CFE3B4" stroke="${OUT}" stroke-width="2" stroke-linejoin="round" data-tx-land="${name}"/>`;
  return box(-10, 510, 196, 190, land(fitOutline([ALASKA], 2, 544, 172, 148, 62), 'alaska'), 'alaska', 'Alaska') +
    box(186, 604, 104, 96, land(fitOutline(HAWAII, 196, 640, 84, 52, 20.5), 'hawaii'), 'hawaii', 'Hawaii');
}
/** the inverse of the frame's projection: a point of the S3 frame back to (lon, lat) */
function albersLonLat(X, Y) {
  const a = X / F.uk + F.minX, b = -(Y / F.uk + F.minY);
  const y0 = AR0 - b, rho = Math.sqrt(a * a + y0 * y0), t = Math.atan2(a, y0);
  return [F.lon0 + t / AN / R, Math.asin((AC - (rho * AN) ** 2) / (2 * AN)) / R];
}
/** the lower 48 as (lon, lat), from the S3 outline */
const US48 = (GEO.US.d.match(/-?[\d.]+,-?[\d.]+/g) || []).map((p) => albersLonLat(...p.split(',').map(Number)));
/** the globe of the Americas (orthographic, centre 80° W 12° N); Texas in orange; marks as for the map */
function globeXY(lon, lat) {
  const l0 = GLOBE.header.lon0 * R, p0 = GLOBE.header.lat0 * R, l = lon * R, p = lat * R, G = GLOBE.header.R;
  return [500 + G * Math.cos(p) * Math.sin(l - l0), 500 - G * (Math.cos(p0) * Math.sin(p) - Math.sin(p0) * Math.cos(p) * Math.cos(l - l0))];
}
/**
 * where each letter sits on the globe (2026-12-15 review: the letters of the United States, Canada and Mexico stood
 * 15-20 px apart on one green mass): the United States letter on the Great Plains north of Texas, the Canada letter
 * far up in Canada, the Mexico letter in southern Mexico, so a letter clearly sits on its own country
 */
const GPLACES = { us: { lon: -96, lat: 41 }, texas: { lon: -99.3, lat: 31.3 }, canada: { lon: -74, lat: 53 }, mexico: { lon: -98.5, lat: 21 }, southamerica: { lon: -60, lat: -10 }, pacific: { lon: -125, lat: 10 }, atlantic: { lon: -42, lat: 26 }, gulf: { lon: -90, lat: 25.5 } };
/**
 * the globe: land in sand, the United States shaded green (the lower 48, Alaska and Hawaii) and Texas orange, the same
 * colours as the map of the United States, so the child sees which part of North America is our country
 */
function globeLetters(px, marks) {
  let s = `<circle cx="500" cy="500" r="498" fill="#9FD0EC" stroke="${OUT}" stroke-width="6"/>`;
  for (const ring of GLOBE.rings) s += `<path d="M${ring.pts.map((q) => q.map(f1).join(',')).join(' L')} Z" fill="#F1ECE0" stroke="${OUT}" stroke-width="3" stroke-linejoin="round"/>`;
  const gpath = (ring) => `M${ring.map(([a, b]) => globeXY(a, b).map(f1).join(',')).join(' L')} Z`;
  s += `<path d="${[US48, ALASKA, ...HAWAII].map(gpath).join(' ')}" fill="#8CC56A" stroke="${OUT}" stroke-width="3" stroke-linejoin="round" data-tx-land="us"/>`;
  s += `<path d="M${TEXAS.map(([a, b]) => globeXY(a, b).map(f1).join(',')).join(' L')} Z" fill="#F2A65A" stroke="${OUT}" stroke-width="3" data-tx-land="texas"/>`;
  for (const m of marks) { const P = GPLACES[m.id]; const [x, y] = globeXY(P.lon, P.lat); s += letterDot(x + (m.dx || 0), y + (m.dy || 0), m.letter, m.id, 46); }
  // a shine on the globe
  s += '<path d="M150,260 Q230,120 380,70" fill="none" stroke="#FFFFFF" stroke-width="14" stroke-linecap="round" opacity="0.55"/>';
  return svg(px, px, '0 0 1000 1000', s, 'globe');
}
/** Texas alone (w x h): its shape in orange, Austin a star (the capital), optional letter marks */
function texasShape(w, h, marks = [], o = { star: true }) {
  const pts = TEXAS.map(([a, b]) => albersXY(a, b));
  const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]);
  const bx0 = Math.min(...xs), bx1 = Math.max(...xs), by0 = Math.min(...ys), by1 = Math.max(...ys);
  const k = Math.min((w - 8) / (bx1 - bx0), (h - 8) / (by1 - by0));
  const ox = (w - (bx1 - bx0) * k) / 2, oy = (h - (by1 - by0) * k) / 2;
  const T2 = ([x, y]) => [ox + (x - bx0) * k, oy + (y - by0) * k];
  let s = `<path d="M${pts.map((p) => T2(p).map(f1).join(',')).join(' L')} Z" fill="#F2A65A" stroke="${OUT}" stroke-width="2" stroke-linejoin="round"/>`;
  const [ax, ay] = T2(albersXY(PLACES.austin.lon, PLACES.austin.lat));
  // Austin, the capital, a star only with its name beside it (an unnamed star reads as “our town”)
  if (o.star) s += star(ax, ay, Math.max(4, w / 22), '#BF0A30') + (o.label ? `<text x="${f1(ax - w * 0.05)}" y="${f1(ay + w * 0.035)}" text-anchor="end" font-family="Nunito, sans-serif" font-weight="800" font-size="${f1(w * 0.11)}" fill="${OUT}" stroke="#FFFFFF" stroke-width="${f1(w * 0.025)}" paint-order="stroke">${o.label}</text>` : '');
  for (const m of marks) { const P = PLACES[m.id]; const [x, y] = T2(albersXY(P.lon, P.lat)); s += letterDot(x, y, m.letter, m.id, 9); }
  return s;
}

/* ================================================================ the grid maps (a school, a classroom, a town) */
/**
 * a map seen from above on a grid of cols x rows cells (cell px); places: [{ id, r, c, label, icon (art or a library
 * picture is drawn by the factory) }], optional hall row (a hallway the child reads as "across the hall"), optional route
 * [[r, c], …] drawn as a dashed line through cell centres. Each place cell carries data-tx-cell="r,c" data-tx-place=id.
 */
function gridBase(cols, rows, cell, o = {}) {
  const w = cols * cell, h = rows * cell;
  let s = `<rect x="0" y="0" width="${w}" height="${h}" fill="${o.ground || '#F4F1EA'}" stroke="${OUT}" stroke-width="2"/>`;
  if (o.hallRow != null) s += `<rect x="0" y="${o.hallRow * cell}" width="${w}" height="${cell}" fill="#E6DBC6"/><text x="${w / 2}" y="${o.hallRow * cell + cell / 2 + 6}" text-anchor="middle" font-family="Nunito, sans-serif" font-weight="800" font-size="17" fill="#6E6556">hallway</text>`;
  if (o.streets) for (const [r0, c0, r1, c1] of o.streets) s += `<rect x="${c0 * cell}" y="${r0 * cell}" width="${(c1 - c0 + 1) * cell}" height="${(r1 - r0 + 1) * cell}" fill="#D3D6DA"/>`;
  if (o.grid) for (let c = 1; c < cols; c++) s += `<line x1="${c * cell}" y1="0" x2="${c * cell}" y2="${h}" stroke="#D9D2C3" stroke-width="1"/>`;
  if (o.grid) for (let r = 1; r < rows; r++) s += `<line x1="0" y1="${r * cell}" x2="${w}" y2="${r * cell}" stroke="#D9D2C3" stroke-width="1"/>`;
  if (o.route) {
    // the route runs from the edge of its first place to the edge of its last (the places cover their own cells): a dot
    // where it starts, an arrow where it ends
    const ctr = ([r, c]) => [c * cell + cell / 2, r * cell + cell / 2];
    const pts = o.route.map(ctr);
    const n = pts.length;
    const mid = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
    pts[0] = mid(pts[0], pts[1]);
    pts[n - 1] = mid(pts[n - 2], pts[n - 1]);
    const [x1, y1] = pts[n - 2], [x2, y2] = pts[n - 1];
    const L = Math.hypot(x2 - x1, y2 - y1) || 1, ux = (x2 - x1) / L, uy = (y2 - y1) / L;
    const tip = [x2 - ux * 2, y2 - uy * 2], base = [tip[0] - ux * 16, tip[1] - uy * 16];
    pts[n - 1] = base;
    s += `<g data-tx-route="${o.route.map((x) => x.join(',')).join(';')}"><polyline points="${pts.map((p) => p.map(f1).join(',')).join(' ')}" fill="none" stroke="#E4574B" stroke-width="5" stroke-dasharray="10 7" stroke-linecap="round" stroke-linejoin="round"/>` +
      `<circle cx="${f1(pts[0][0])}" cy="${f1(pts[0][1])}" r="7" fill="#E4574B" stroke="${OUT}" stroke-width="1.5"/>` +
      `<path d="M${f1(tip[0])},${f1(tip[1])} L${f1(base[0] - uy * 10)},${f1(base[1] + ux * 10)} L${f1(base[0] + uy * 10)},${f1(base[1] - ux * 10)} Z" fill="#E4574B" stroke="${OUT}" stroke-width="1.5"/></g>`;
  }
  return { w, h, s };
}
/**
 * a place outdoors on a school map (the playground; 2026-12-15 review: drawn as a room it read like the gym): green
 * ground with tufts of grass and no room box, and on the side of the hallway the building's wall with a door in it
 */
function outdoorCell(r, c, cell, hallRow) {
  const x = c * cell, y = r * cell;
  let s = `<rect x="${x + 1}" y="${y + 1}" width="${cell - 2}" height="${cell - 2}" fill="#BFE3A0"/>`;
  for (const [a, b] of [[0.12, 0.86], [0.82, 0.88], [0.1, 0.3], [0.9, 0.34], [0.5, 0.93]]) { const gx = x + a * cell, gy = y + b * cell; s += `<path d="M${f1(gx - 4)},${f1(gy)} L${f1(gx - 1)},${f1(gy - 6)} L${f1(gx)},${f1(gy)} L${f1(gx + 2)},${f1(gy - 7)} L${f1(gx + 4)},${f1(gy)}" fill="none" stroke="#6FA84A" stroke-width="1.6" stroke-linejoin="round"/>`; }
  if (hallRow != null && Math.abs(hallRow - r) === 1) {
    const wy = r > hallRow ? y : y + cell, dx = x + cell * 0.08, dw = cell * 0.22;
    s += `<line x1="${x}" y1="${wy}" x2="${f1(dx)}" y2="${wy}" stroke="${OUT}" stroke-width="4"/><line x1="${f1(dx + dw)}" y1="${wy}" x2="${x + cell}" y2="${wy}" stroke="${OUT}" stroke-width="4"/>` +
      `<rect x="${f1(dx)}" y="${f1(wy - 4)}" width="${f1(dw)}" height="8" rx="1.5" fill="#B5793F" stroke="${OUT}" stroke-width="1.4" data-tx-door="1"/>`;
  }
  return s;
}
/** the end arrow of a map key, pointing the way (dx, dy) the route's own arrow points on the map */
function keyArrow(dx, dy) {
  const L = Math.hypot(dx, dy) || 1, ux = dx / L, uy = dy / L, px = -uy, py = ux;
  const tip = [17 + ux * 6, 7 + uy * 6], b = [17 - ux * 6, 7 - uy * 6];
  return `<path d="M${f1(tip[0])},${f1(tip[1])} L${f1(b[0] + px * 7)},${f1(b[1] + py * 7)} L${f1(b[0] - px * 7)},${f1(b[1] - py * 7)} Z" fill="#E4574B" stroke="#3A3026" stroke-width="1.4"/>`;
}

module.exports = { ART, isArt, artName, artLabel, drawArt, svg, f1, OUT, usMapLetters, globeLetters, globeXY, texasShape, albersXY, albersLonLat, PLACES, GPLACES, TEXAS, ALASKA, HAWAII, gridBase, star, outdoorCell, keyArrow };
