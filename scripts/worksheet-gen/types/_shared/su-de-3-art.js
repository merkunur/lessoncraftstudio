/**
 * su-de-3-art.js — the drawings in code of Batch SU-3 (German Sachunterricht Klasse 3, Daily Teaching System,
 * 2026-12-08): the five layers of a forest in cross-section, a cereal plant and a potato plant with numbered parts, an
 * eye seen from the front (and two small eyes with a small and a large pupil), pairs of bar magnets (Nordpol rot,
 * Südpol grün), the circuit symbols and simple circuits drawn with them, a bicycle with the parts the StVZO asks for, a
 * lorry turning right seen from above, a grid map with map signs, the nested map steps Ort → Europa, a timeline of
 * decades, the no-smoking sign (ISO 7010 P002) and an old washboard. Pure SVG strings; every drawing is stamped
 * data-s1-icon="<name>" (the SU-1 page check measures it inside its frame). Where a page asks about a drawing, the
 * drawing stamps what the gate reads (data-s3-*) and the geometry the gate checks is exported (PARTS, ZONE, MAPS).
 */
'use strict';
const TOK = require('../../primitives/_tokens.js');
const SK = require('./dk-social-k-art.js');

const T = TOK.color;
const INK = T.ink;
const f1 = (n) => (Math.round(n * 10) / 10).toString();
const svg = (w, h, vb, body, name) => `<svg xmlns="http://www.w3.org/2000/svg" width="${f1(w)}" height="${f1(h)}" viewBox="${vb}" style="display:block;overflow:hidden" data-lcs-prim="sk-art" data-s1-icon="${name}">${body}</svg>`;
const FONT = `font-family="'Baloo 2', cursive" font-weight="800"`;
const RED = '#C8102E', GREEN = '#2E8B4A';
/** a numbered (or lettered) tag: a white disc with the label, stamped with what it names */
const tag = (x, y, lab, attrs, r = 13) => `<g ${attrs}><circle cx="${f1(x)}" cy="${f1(y)}" r="${r}" fill="#FFFFFF" stroke="${INK}" stroke-width="2"/><text x="${f1(x)}" y="${f1(y + r * 0.42)}" text-anchor="middle" font-size="${Math.round(r * 1.25)}" ${FONT} fill="${INK}">${lab}</text></g>`;
/** a leader line from a tag to the point it names, with a dot at the point */
const lead = (x1, y1, x2, y2) => `<line x1="${f1(x1)}" y1="${f1(y1)}" x2="${f1(x2)}" y2="${f1(y2)}" stroke="${INK}" stroke-width="1.6"/><circle cx="${f1(x2)}" cy="${f1(y2)}" r="3" fill="${INK}"/>`;
const scale = (px, w) => px / w;

/* ================================================================ the forest in cross-section */
/** the five layers, top down, and the band [y0, y1] each fills in the drawing */
const WALD_BANDS = { Baumschicht: [6, 130], Strauchschicht: [132, 200], Krautschicht: [202, 246], Moosschicht: [248, 272], Wurzelschicht: [274, 336] };
/** the forest in cross-section; letters = { layer: letter } (a letter disc at each layer's bracket) */
function wald(px, letters) {
  const fern = (x) => `<path d="M${x} 246 Q${x + 4} 226 ${x + 16} 212" fill="none" stroke="#3F7F34" stroke-width="2.4"/>` +
    [0, 1, 2, 3, 4].map((k) => { const t = 0.15 + k * 0.17, px2 = x + 16 * t * t + 8 * t, py = 246 - 34 * t; return `<path d="M${f1(px2)} ${f1(py)} l-9 -3 M${f1(px2)} ${f1(py)} l8 -6" stroke="#5FA64B" stroke-width="2.6" stroke-linecap="round"/>`; }).join('');
  const roots = (x) => `<path d="M${x} 274 Q${x - 18} 296 ${x - 40} 318 M${x} 274 Q${x + 4} 300 ${x - 6} 330 M${x} 274 Q${x + 20} 292 ${x + 42} 312 M${x - 22} 296 l-14 4 M${x + 22} 292 l10 12" fill="none" stroke="#5C3A1E" stroke-width="3" stroke-linecap="round"/>`;
  let body = `<rect x="0" y="0" width="296" height="248" fill="#EAF4FB"/><rect x="0" y="274" width="296" height="62" fill="#9A6A42"/>` +
    // trunks and crowns (Baumschicht)
    `<rect x="58" y="80" width="16" height="170" fill="#7A5230"/><rect x="208" y="70" width="18" height="180" fill="#7A5230"/>` +
    `<circle cx="40" cy="80" r="30" fill="#3E8E41"/><circle cx="96" cy="78" r="30" fill="#3E8E41"/><circle cx="66" cy="62" r="44" fill="#3E8E41"/>` +
    `<circle cx="185" cy="72" r="30" fill="#4E9F48"/><circle cx="250" cy="74" r="32" fill="#4E9F48"/><circle cx="217" cy="52" r="46" fill="#4E9F48"/>` +
    // shrubs (Strauchschicht): stems down to the ground, then the leaves
    `<path d="M126 192 L122 248 M140 194 L141 248 M156 178 L160 248 M262 194 L259 248 M274 194 L277 248" fill="none" stroke="#6B4A2B" stroke-width="3.2" stroke-linecap="round"/>` +
    `<ellipse cx="135" cy="174" rx="36" ry="24" fill="#7DB85A"/><ellipse cx="160" cy="160" rx="26" ry="22" fill="#8CC566"/><ellipse cx="268" cy="176" rx="24" ry="22" fill="#7DB85A"/>` +
    `<circle cx="150" cy="166" r="3" fill="#2F3A66"/><circle cx="141" cy="178" r="3" fill="#2F3A66"/><circle cx="276" cy="170" r="3" fill="#2F3A66"/>` +
    // herbs (Krautschicht): ferns and wood anemones
    [24, 104, 170, 244].map(fern).join('') + [[136, 234], [150, 228], [284, 230], [92, 236]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" fill="#FFFFFF" stroke="#8A8A8A" stroke-width="1"/><circle cx="${x}" cy="${y}" r="1.8" fill="#F2C500"/>`).join('') +
    // moss and mushrooms (Moosschicht)
    `<rect x="0" y="248" width="296" height="26" fill="#6E9F3A"/>` + Array.from({ length: 25 }, (_, k) => `<circle cx="${6 + k * 12}" cy="252" r="6" fill="#7BB24A"/>`).join('') +
    `<rect x="147" y="258" width="6" height="12" fill="#F3E6CF"/><ellipse cx="150" cy="259" rx="12" ry="6" fill="#A0522D"/><rect x="262" y="260" width="5" height="10" fill="#F3E6CF"/><ellipse cx="264.5" cy="261" rx="9" ry="5" fill="#A0522D"/>` +
    // soil: roots, stones, an earthworm (Wurzelschicht)
    roots(66) + roots(217) + `<ellipse cx="130" cy="300" rx="10" ry="6" fill="#B9B4A9"/><ellipse cx="270" cy="322" rx="8" ry="5" fill="#B9B4A9"/>` +
    `<path d="M100 318 q8 -8 16 0 q8 8 16 0" fill="none" stroke="#E79A9A" stroke-width="4" stroke-linecap="round"/>`;
  for (const [layer, [y0, y1]] of Object.entries(WALD_BANDS)) {
    const m = (y0 + y1) / 2;
    body += `<path d="M298 ${y0 + 2} H305 V${y1 - 2} H298" fill="none" stroke="${INK}" stroke-width="1.8"/><line x1="305" y1="${f1(m)}" x2="314" y2="${f1(m)}" stroke="${INK}" stroke-width="1.8"/>` +
      tag(328, m, letters[layer], `data-s3-layer="${layer}"`, 12);
  }
  return svg(px, px * 336 / 344, '0 0 344 336', body, 'wald-schnitt');
}

/* ================================================================ a cereal plant and a potato plant, parts numbered */
/** where each part is drawn: the point its leader ends on (the gate measures the leaders against these) */
const GETREIDE_PARTS = { 'Ähre': [157, 40], Korn: [72, 74], Knoten: [143, 170], Halm: [154, 205], Blatt: [104, 229], Wurzel: [170, 340] };
const GETREIDE_TAGS = { 'Ähre': [272, 40], Korn: [28, 120], Knoten: [28, 170], Halm: [272, 205], Blatt: [28, 262], Wurzel: [272, 340] };
/** a cereal plant (side view): ear, one grain enlarged in a circle, stalk with two knots, two leaves, roots; nums = { part: number } */
function getreide(px, nums) {
  const grains = Array.from({ length: 12 }, (_, k) => { const y = 10 + k * 5.4, s = k % 2 ? 1 : -1; return `<ellipse cx="${150 + s * 6}" cy="${y}" rx="8" ry="5.6" fill="#E2B84A" stroke="#9C7A24" stroke-width="1" transform="rotate(${s * 28} ${150 + s * 6} ${y})"/>`; }).join('');
  let body = `<rect x="0" y="300" width="300" height="60" fill="#B98A5C"/><line x1="0" y1="300" x2="300" y2="300" stroke="#7A5230" stroke-width="2"/>` +
    `<path d="M150 300 L126 346 M150 300 L140 354 M150 300 L152 357 M150 300 L174 350 M150 300 L182 336 M138 324 L124 330 M163 322 L176 326" fill="none" stroke="#F1E6CF" stroke-width="2.4" stroke-linecap="round"/>` +
    `<line x1="150" y1="300" x2="150" y2="68" stroke="#C3A548" stroke-width="5" stroke-linecap="round"/>` +
    `<path d="M150 240 Q110 238 74 204 Q114 224 150 234 Z" fill="#9CBF4E" stroke="#6E8F2E" stroke-width="1.4"/>` +
    `<path d="M150 170 Q190 166 226 138 Q188 158 150 164 Z" fill="#9CBF4E" stroke="#6E8F2E" stroke-width="1.4"/>` +
    `<line x1="100" y1="60" x2="142" y2="40" stroke="#8A8A8A" stroke-width="1.6" stroke-dasharray="4 3"/><circle cx="72" cy="70" r="30" fill="#FFFFFF" stroke="#8A8A8A" stroke-width="1.8"/><ellipse cx="72" cy="72" rx="11" ry="17" fill="#E2B84A" stroke="#9C7A24" stroke-width="1.4"/><path d="M72 58 V86" stroke="#9C7A24" stroke-width="1.4"/>` + `<ellipse cx="150" cy="240" rx="7" ry="4.5" fill="#8A6E24"/><ellipse cx="150" cy="170" rx="7" ry="4.5" fill="#8A6E24"/>` + grains;
  for (const [part, [ex, ey]] of Object.entries(GETREIDE_PARTS)) { const [tx, ty] = GETREIDE_TAGS[part]; body += lead(tx + (tx < 150 ? 13 : -13), ty, ex, ey) + tag(tx, ty, nums[part], `data-s3-part="${part}"`); }
  return svg(px * 300 / 360, px, '0 0 300 360', body, 'getreide-pflanze');
}
const KARTOFFEL_PARTS = { 'Blüte': [186, 46], Frucht: [248, 104], Blatt: [112, 112], 'Stängel': [167, 145], Knolle: [276, 300], Wurzel: [152, 234] };
const KARTOFFEL_TAGS = { 'Blüte': [312, 44], Frucht: [312, 104], Blatt: [28, 100], 'Stängel': [28, 145], Knolle: [312, 300], Wurzel: [28, 240] };
/** a potato plant: flowers, green fruits, two compound leaves, the stem, tubers on runners and fine roots */
function kartoffel(px, nums) {
  const flower = (x, y) => [0, 1, 2, 3, 4].map((k) => { const a = (k * 72 - 90) * Math.PI / 180; return `<ellipse cx="${f1(x + 7 * Math.cos(a))}" cy="${f1(y + 7 * Math.sin(a))}" rx="6" ry="4" fill="#EDE4F7" stroke="#8C7BA8" stroke-width="0.9" transform="rotate(${k * 72} ${f1(x + 7 * Math.cos(a))} ${f1(y + 7 * Math.sin(a))})"/>`; }).join('') + `<circle cx="${x}" cy="${y}" r="3.4" fill="#F2C500"/>`;
  const leaf = (x0, y0, x1, y1) => { let s = `<line x1="${x0}" y1="${y0}" x2="${x1}" y2="${y1}" stroke="#4F8A3A" stroke-width="3"/>`; for (let k = 1; k <= 4; k++) { const t = k / 4, x = x0 + (x1 - x0) * t, y = y0 + (y1 - y0) * t; s += `<ellipse cx="${f1(x)}" cy="${f1(y - 7)}" rx="${k === 4 ? 10 : 8}" ry="5.5" fill="#5E9E45" stroke="#3E6F2E" stroke-width="0.9"/>` + (k < 4 ? `<ellipse cx="${f1(x)}" cy="${f1(y + 7)}" rx="8" ry="5.5" fill="#5E9E45" stroke="#3E6F2E" stroke-width="0.9"/>` : ''); } return s; };
  const tuber = (x, y, rx, ry) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#D8B26E" stroke="#8C6A2E" stroke-width="1.6"/><circle cx="${x - rx * 0.4}" cy="${y - 3}" r="1.8" fill="#8C6A2E"/><circle cx="${x + rx * 0.3}" cy="${y + 5}" r="1.8" fill="#8C6A2E"/><circle cx="${x + 2}" cy="${y - ry * 0.5}" r="1.6" fill="#8C6A2E"/>`;
  let body = `<rect x="0" y="200" width="340" height="180" fill="#9A6A42"/><line x1="0" y1="200" x2="340" y2="200" stroke="#6B4423" stroke-width="2"/>` +
    `<path d="M170 205 Q120 214 102 262 M170 205 Q232 222 244 278 M170 205 Q168 270 165 322" fill="none" stroke="#E8D7B0" stroke-width="2.4"/>` +
    tuber(100, 280, 30, 22) + tuber(245, 300, 32, 24) + tuber(165, 340, 28, 20) +
    `<path d="M170 205 L152 234 M170 205 L160 246 M170 205 L184 242 M170 205 L196 230" stroke="#F1E6CF" stroke-width="1.6" stroke-linecap="round"/>` +
    `<line x1="170" y1="200" x2="170" y2="66" stroke="#4F8A3A" stroke-width="6" stroke-linecap="round"/>` +
    leaf(170, 120, 104, 104) + leaf(170, 172, 240, 160) +
    `<path d="M170 110 Q200 96 230 96" fill="none" stroke="#4F8A3A" stroke-width="2.4"/><circle cx="234" cy="96" r="9" fill="#7FB03C" stroke="#4E7A22" stroke-width="1.2"/><circle cx="248" cy="104" r="8" fill="#7FB03C" stroke="#4E7A22" stroke-width="1.2"/><circle cx="236" cy="112" r="7" fill="#7FB03C" stroke="#4E7A22" stroke-width="1.2"/>` +
    `<path d="M170 70 L160 52 M170 70 L180 44 M170 70 L172 64" stroke="#4F8A3A" stroke-width="2"/>` + flower(158, 50) + flower(180, 44) + flower(172, 66);
  for (const [part, [ex, ey]] of Object.entries(KARTOFFEL_PARTS)) { const [tx, ty] = KARTOFFEL_TAGS[part]; body += lead(tx + (tx < 170 ? 13 : -13), ty, ex, ey) + tag(tx, ty, nums[part], `data-s3-part="${part}"`); }
  return svg(px * 340 / 380, px, '0 0 340 380', body, 'kartoffel-pflanze');
}

/* ================================================================ the eye */
const AUGE_PARTS = { Augenbraue: [214, 31], Wimpern: [143, 89], Lid: [132, 147], Iris: [206, 126], Pupille: [182, 121] };
const AUGE_TAGS = { Augenbraue: [336, 22], Wimpern: [24, 86], Lid: [24, 166], Iris: [336, 70], Pupille: [336, 196] };
/** an eye from the front: brow, upper lid with lashes, lower lid, eye white, iris, pupil; nums = { part: number } */
function auge(px, nums) {
  const q = (t, a, b, c) => (1 - t) * (1 - t) * a + 2 * t * (1 - t) * b + t * t * c;
  let lashes = '';
  for (let t = 0.14; t <= 0.87; t += 0.073) {
    const x = q(t, 100, 180, 260), y = q(t, 120, 60, 120), dx = 2 * (1 - t) * 80 + 2 * t * 80, dy = 2 * (1 - t) * -60 + 2 * t * 60;
    const L = Math.hypot(dx, dy), nx = dy / L, ny = -dx / L;
    lashes += `<line x1="${f1(x)}" y1="${f1(y)}" x2="${f1(x + nx * 14 - 2)}" y2="${f1(y + ny * 14)}" stroke="${INK}" stroke-width="2.2" stroke-linecap="round"/>`;
  }
  let body = `<rect x="60" y="4" width="240" height="196" rx="40" fill="#F6D7BF"/>` +
    `<path d="M95 48 Q180 8 265 44" fill="none" stroke="#6B4A2B" stroke-width="12" stroke-linecap="round"/>` +
    `<path d="M110 88 Q180 52 250 86" fill="none" stroke="#C98F6B" stroke-width="2.5"/><path d="M114 136 Q180 182 246 136" fill="none" stroke="#C98F6B" stroke-width="2.2"/>` +
    `<clipPath id="s3-augeclip"><path d="M100 120 Q180 60 260 120 Q180 175 100 120 Z"/></clipPath>` +
    `<path d="M100 120 Q180 60 260 120 Q180 175 100 120 Z" fill="#FFFFFF"/>` +
    `<g clip-path="url(#s3-augeclip)"><circle cx="180" cy="118" r="40" fill="#5B8DB8" stroke="#2F5A80" stroke-width="2"/><circle cx="180" cy="118" r="13" fill="#141414" data-s3-pupil="13"/><circle cx="189" cy="108" r="4.5" fill="#FFFFFF"/></g>` +
    `<path d="M100 120 Q180 60 260 120 Q180 175 100 120 Z" fill="none" stroke="${INK}" stroke-width="2.4"/>` + lashes;
  for (const [part, [ex, ey]] of Object.entries(AUGE_PARTS)) { const [tx, ty] = AUGE_TAGS[part]; body += lead(tx + (tx < 180 ? 13 : -13), ty, ex, ey) + tag(tx, ty, nums[part], `data-s3-part="${part}"`); }
  return svg(px, px * 212 / 360, '0 0 360 212', body, 'auge');
}
/** a small eye without labels; pupil 'klein' (bright light) or 'gross' (dark) */
function augeKlein(px, pupil) {
  const r = pupil === 'klein' ? 6 : 22;
  const body = `<path d="M10 50 Q80 0 150 50 Q80 100 10 50 Z" fill="#FFFFFF" stroke="${INK}" stroke-width="2.4"/>` +
    `<clipPath id="s3-ak-${pupil}"><path d="M10 50 Q80 0 150 50 Q80 100 10 50 Z"/></clipPath>` +
    `<g clip-path="url(#s3-ak-${pupil})"><circle cx="80" cy="50" r="30" fill="#7A5230" stroke="#4A3018" stroke-width="2"/><circle cx="80" cy="50" r="${r}" fill="#141414" data-s3-pupil="${r}"/><circle cx="${pupil === 'klein' ? 92 : 94}" cy="40" r="4" fill="#FFFFFF"/></g>`;
  return svg(px, px * 100 / 160, '0 0 160 100', body, 'auge-pupille-' + pupil);
}

/* ================================================================ magnets */
/** two bar magnets end to end; l = the pole at the right end of the left magnet, r = the pole at the left end of the
 *  right magnet (N red, S green, the letter on each half) */
function magnete(px, l, r) {
  const col = (p) => (p === 'N' ? RED : GREEN);
  const other = (p) => (p === 'N' ? 'S' : 'N');
  const bar = (x, a, b, endA, endB) => `<rect x="${x}" y="16" width="60" height="38" fill="${col(a)}" stroke="${INK}" stroke-width="2" ${endA}/><rect x="${x + 60}" y="16" width="60" height="38" fill="${col(b)}" stroke="${INK}" stroke-width="2" ${endB}/>` +
    `<text x="${x + 30}" y="44" text-anchor="middle" font-size="24" ${FONT} fill="#FFFFFF" ${endA}>${a}</text><text x="${x + 90}" y="44" text-anchor="middle" font-size="24" ${FONT} fill="#FFFFFF" ${endB}>${b}</text>`;
  const body = bar(8, other(l), l, '', 'data-s3-end="L"') + bar(172, r, other(r), 'data-s3-end="R"', '');
  return svg(px, px * 70 / 300, '0 0 300 70', body, `magnete-${l}${r}`);
}

/* ================================================================ circuit symbols and circuits */
/** one circuit symbol with short wires: batterie, lampe, schalter-auf, schalter-zu */
function zeichen(px, kind) {
  const w = (a, b, c, d) => `<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>`;
  let body = '';
  if (kind === 'batterie') body = w(6, 30, 44, 30) + w(56, 30, 94, 30) + `<line x1="44" y1="12" x2="44" y2="48" stroke="${INK}" stroke-width="2.6"/><line x1="56" y1="20" x2="56" y2="40" stroke="${INK}" stroke-width="7"/>`;
  if (kind === 'lampe') body = w(6, 30, 36, 30) + w(64, 30, 94, 30) + `<circle cx="50" cy="30" r="14" fill="#FFFFFF" stroke="${INK}" stroke-width="2.6"/><path d="M40 20 L60 40 M60 20 L40 40" stroke="${INK}" stroke-width="2.4"/>`;
  if (kind === 'schalter-auf') body = w(6, 36, 34, 36) + w(66, 36, 94, 36) + `<circle cx="34" cy="36" r="3.5" fill="${INK}"/><circle cx="66" cy="36" r="3.5" fill="${INK}"/>` + w(34, 36, 64, 14);
  if (kind === 'schalter-zu') body = w(6, 36, 34, 36) + w(66, 36, 94, 36) + `<circle cx="34" cy="36" r="3.5" fill="${INK}"/><circle cx="66" cy="36" r="3.5" fill="${INK}"/>` + w(34, 36, 66, 36);
  if (!body) throw new Error('su-de-3-art: no circuit symbol ' + kind);
  return svg(px, px * 0.6, '0 0 100 60', body, 'zeichen-' + kind);
}
/** a circuit drawn with the symbols: battery left, lamp at the top; variant zu (switch closed), auf (switch open),
 *  luecke (no switch, a gap in the bottom wire), ohne (no switch, wires all round). Every connecting part is stamped
 *  data-s3-e="x1 y1 x2 y2" (the gate follows the stamps round the loop). */
function stromkreis(px, variant) {
  const e = (x1, y1, x2, y2, inner = null) => `<g data-s3-e="${x1} ${y1} ${x2} ${y2}">${inner == null ? `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>` : inner}</g>`;
  let body = e(30, 20, 30, 60) + e(30, 60, 30, 100, `<line x1="30" y1="60" x2="30" y2="74" stroke="${INK}" stroke-width="3"/><line x1="12" y1="74" x2="48" y2="74" stroke="${INK}" stroke-width="2.6"/><line x1="21" y1="86" x2="39" y2="86" stroke="${INK}" stroke-width="7"/><line x1="30" y1="86" x2="30" y2="100" stroke="${INK}" stroke-width="3"/>`) + e(30, 100, 30, 140) +
    e(30, 20, 126, 20) + e(126, 20, 154, 20, `<circle cx="140" cy="20" r="14" fill="#FFFFFF" stroke="${INK}" stroke-width="2.6"/><path d="M130 10 L150 30 M150 10 L130 30" stroke="${INK}" stroke-width="2.4"/>`) + e(154, 20, 250, 20);
  if (variant === 'zu' || variant === 'auf') {
    body += e(250, 20, 250, 60) + `<circle cx="250" cy="60" r="3.5" fill="${INK}"/><circle cx="250" cy="100" r="3.5" fill="${INK}"/>` +
      (variant === 'zu' ? e(250, 60, 250, 100) : e(250, 100, 274, 68)) + e(250, 100, 250, 140) + e(250, 140, 30, 140);
  } else if (variant === 'luecke') body += e(250, 20, 250, 140) + e(250, 140, 156, 140) + e(130, 140, 30, 140);
  else if (variant === 'ohne') body += e(250, 20, 250, 140) + e(250, 140, 30, 140);
  else throw new Error('su-de-3-art: no circuit ' + variant);
  return svg(px, px * 160 / 290, '0 0 290 160', body, 'stromkreis-' + variant);
}

/* ================================================================ the bicycle */
const RAD_PARTS = { Klingel: [250, 66], Vorderlicht: [288, 100], 'Rücklicht': [62, 112], 'Pedalrückstrahler': [215, 211], 'Speichenrückstrahler': [331, 162] };
const RAD_TAGS = { Klingel: [214, 22], Vorderlicht: [372, 60], 'Rücklicht': [26, 70], 'Pedalrückstrahler': [150, 238], 'Speichenrückstrahler': [380, 140] };
/** a bicycle from the side with the parts the StVZO asks for; nums = { part: number } (null: no numbers); without =
 *  the one part left out (for «Was fehlt?») */
function fahrrad(px, nums, without = null) {
  const wheel = (cx) => `<circle cx="${cx}" cy="180" r="56" fill="none" stroke="#2F2F2F" stroke-width="7"/>` + Array.from({ length: 8 }, (_, k) => { const a = k * Math.PI / 4; return `<line x1="${cx}" y1="180" x2="${f1(cx + 52 * Math.cos(a))}" y2="${f1(180 + 52 * Math.sin(a))}" stroke="#9A9A9A" stroke-width="1.3"/>`; }).join('') + `<circle cx="${cx}" cy="180" r="5" fill="#6F6F6F"/>`;
  const fr = (a, b, c, d) => `<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" stroke="#2A6FB0" stroke-width="7" stroke-linecap="round"/>`;
  const P = {
    Klingel: `<circle cx="250" cy="72" r="7" fill="#D7DADF" stroke="${INK}" stroke-width="1.6"/><rect x="246" y="64" width="8" height="3" fill="#9A9A9A"/>`,
    Vorderlicht: `<line x1="262" y1="100" x2="273" y2="100" stroke="#555" stroke-width="3"/><rect x="272" y="93" width="16" height="13" rx="3" fill="#F4F4F4" stroke="${INK}" stroke-width="1.6"/><rect x="286" y="94" width="4" height="11" fill="#FFF2A8" stroke="${INK}" stroke-width="1"/>`,
    'Rücklicht': `<rect x="56" y="104" width="14" height="14" rx="2" fill="${RED}" stroke="${INK}" stroke-width="1.6"/>`,
    'Pedalrückstrahler': `<rect x="203" y="206" width="24" height="9" rx="2" fill="#4A4A4A"/><rect x="204" y="207.5" width="6" height="6" fill="#F2A900"/><rect x="220" y="207.5" width="6" height="6" fill="#F2A900"/>`,
    'Speichenrückstrahler': `<rect x="323" y="154" width="16" height="16" rx="3" fill="#F2A900" stroke="${INK}" stroke-width="1.4" transform="rotate(-25 331 162)"/>` +
      `<rect x="61" y="190" width="16" height="16" rx="3" fill="#F2A900" stroke="${INK}" stroke-width="1.4" transform="rotate(-25 69 198)"/>`,
  };
  let body = wheel(100) + wheel(300) +
    fr(195, 185, 100, 180) + fr(170, 100, 100, 180) + fr(195, 185, 170, 100) + fr(170, 100, 262, 104) + fr(195, 185, 268, 126) + fr(262, 104, 300, 180) +
    `<line x1="262" y1="104" x2="258" y2="78" stroke="#555" stroke-width="5"/><line x1="240" y1="78" x2="272" y2="74" stroke="#333" stroke-width="6" stroke-linecap="round"/>` +
    `<line x1="168" y1="100" x2="166" y2="90" stroke="#555" stroke-width="5"/><path d="M146 86 Q166 80 186 86 L184 92 L150 92 Z" fill="#333"/>` +
    `<line x1="168" y1="112" x2="70" y2="112" stroke="#777" stroke-width="3"/><line x1="96" y1="112" x2="100" y2="176" stroke="#777" stroke-width="2.4"/>` +
    `<circle cx="195" cy="185" r="13" fill="none" stroke="#555" stroke-width="3"/><line x1="195" y1="185" x2="215" y2="210" stroke="#555" stroke-width="4"/>` +
    `<path d="M195 172 L100 176 M195 198 L100 184" stroke="#777" stroke-width="1.6"/>`;
  for (const [k, s] of Object.entries(P)) if (k !== without) body += `<g data-s3-part="${k}">${s}</g>`;
  if (nums) for (const [part, [ex, ey]] of Object.entries(RAD_PARTS)) { if (part === without) continue; const [tx, ty] = RAD_TAGS[part]; body += lead(tx + (tx < ex ? 11 : -11), ty, ex, ey) + tag(tx, ty, nums[part], `data-s3-tag="${part}"`, 12); }
  return svg(px, px * 256 / 400, '0 0 400 256', body, without ? 'fahrrad-ohne-' + without : 'fahrrad');
}

/* ================================================================ a lorry turning right, seen from above */
/** the area the driver cannot see (right beside the cab and the front of the trailer, close in front, close behind) */
const ZONE = [[[194, 108], [244, 108], [244, 232], [194, 232]], [[138, 92], [196, 92], [196, 118], [138, 118]], [[138, 242], [196, 242], [196, 262], [138, 262]]];
/** where the children stand: one in the zone, three where the driver sees them */
const SPOTS = { zone: [214, 152], hinten: [30, 292], vorn: [96, 36], links: [30, 176] }; // hinten: far back on the left pavement
function lkw(px, letters) {
  const kid = ([x, y], l, k) => `<g data-s3-spot="${k}"><circle cx="${x}" cy="${y}" r="13" fill="#F2C500" stroke="${INK}" stroke-width="2"/><text x="${x}" y="${y + 5.5}" text-anchor="middle" font-size="16" ${FONT} fill="${INK}">${l}</text></g>`;
  const body = `<rect x="0" y="0" width="320" height="320" fill="#DDE3E6"/>` +
    `<rect x="60" y="0" width="140" height="320" fill="#8F9499"/><rect x="0" y="12" width="320" height="52" fill="#8F9499"/><rect x="200" y="64" width="28" height="256" fill="#E9B8A8"/>` +
    `<rect x="200" y="0" width="28" height="12" fill="#E9B8A8"/>` + [80, 120, 160, 200, 240, 280].map((y) => `<line x1="130" y1="${y}" x2="130" y2="${y + 22}" stroke="#FFFFFF" stroke-width="3"/>`).join('') +
    `<rect x="140" y="120" width="52" height="40" rx="4" fill="#3F6FD1" stroke="${INK}" stroke-width="2"/><rect x="146" y="122" width="40" height="8" fill="#BFD8EE"/>` +
    `<rect x="194" y="126" width="6" height="10" fill="#555"/><rect x="132" y="126" width="6" height="10" fill="#555"/>` +
    `<rect x="140" y="162" width="52" height="80" rx="2" fill="#F4EBD9" stroke="${INK}" stroke-width="2"/>` +
    `<circle cx="189" cy="123" r="3.5" fill="#F28C28"/><circle cx="189" cy="239" r="3.5" fill="#F28C28"/>` +
    `<path d="M166 108 V92 Q166 70 190 64 H214" fill="none" stroke="#F2C500" stroke-width="3" stroke-dasharray="6 5"/><path d="M214 64 l-8 -5 v10 z" fill="#F2C500"/>` +
    Object.entries(SPOTS).map(([k, p]) => kid(p, letters[k], k)).join('');
  return svg(px, px, '0 0 320 320', body, 'lkw-abbiegen');
}

/* ================================================================ a grid map with map signs */
/** the eight map signs (each drawn into a 36 x 36 cell around its centre) */
const ZEICHEN = {
  kirche: (x, y) => `<rect x="${x - 9}" y="${y - 2}" width="18" height="14" fill="#9A9A9A" stroke="${INK}" stroke-width="1.2"/><path d="M${x - 9} ${y - 2} L${x} ${y - 9} L${x + 9} ${y - 2} Z" fill="#7E7E7E"/><path d="M${x} ${y - 17} V${y - 9} M${x - 3} ${y - 14} H${x + 3}" stroke="${INK}" stroke-width="2"/>`,
  schule: (x, y) => `<path d="M${x - 12} ${y - 7} Q${x - 6} ${y - 10} ${x} ${y - 7} Q${x + 6} ${y - 10} ${x + 12} ${y - 7} V${y + 9} Q${x + 6} ${y + 6} ${x} ${y + 9} Q${x - 6} ${y + 6} ${x - 12} ${y + 9} Z" fill="#5B8DD8" stroke="${INK}" stroke-width="1.2"/><line x1="${x}" y1="${y - 7}" x2="${x}" y2="${y + 9}" stroke="${INK}" stroke-width="1.2"/>`,
  rathaus: (x, y) => `<rect x="${x - 11}" y="${y - 4}" width="22" height="15" fill="#E3C79B" stroke="${INK}" stroke-width="1.2"/><line x1="${x}" y1="${y - 4}" x2="${x}" y2="${y - 16}" stroke="${INK}" stroke-width="1.4"/><path d="M${x} ${y - 16} h9 v6 h-9 z" fill="${RED}"/>`,
  bahnhof: (x, y) => `<path d="M${x - 13} ${y - 5} H${x + 13} M${x - 13} ${y + 5} H${x + 13}" stroke="${INK}" stroke-width="2.2"/>` + [-10, -5, 0, 5, 10].map((d) => `<line x1="${x + d}" y1="${y - 8}" x2="${x + d}" y2="${y + 8}" stroke="${INK}" stroke-width="1.6"/>`).join(''),
  spielplatz: (x, y) => `<path d="M${x - 12} ${y + 11} L${x - 6} ${y - 11} L${x} ${y + 11} M${x} ${y + 11} L${x + 6} ${y - 11} L${x + 12} ${y + 11} M${x - 6} ${y - 11} H${x + 6}" fill="none" stroke="#2E8B4A" stroke-width="2.2"/><path d="M${x - 2} ${y - 11} V${y + 3} M${x + 2} ${y - 11} V${y + 3}" stroke="${INK}" stroke-width="1"/><rect x="${x - 4}" y="${y + 3}" width="8" height="3" fill="${INK}"/>`,
  wald: (x, y) => `<path d="M${x - 8} ${y - 12} L${x - 15} ${y + 6} H${x - 1} Z M${x + 7} ${y - 8} L${x} ${y + 11} H${x + 14} Z" fill="#2F6B30"/><rect x="${x - 9}" y="${y + 6}" width="2" height="5" fill="#5C3A1E"/><rect x="${x + 6}" y="${y + 11}" width="2" height="3" fill="#5C3A1E"/>`,
  see: (x, y) => `<ellipse cx="${x}" cy="${y}" rx="15" ry="10" fill="#7DB7E8" stroke="#2F6FA8" stroke-width="1.4"/><path d="M${x - 8} ${y} q4 -3 8 0 q4 3 8 0" fill="none" stroke="#FFFFFF" stroke-width="1.4"/>`,
  post: (x, y) => `<rect x="${x - 12}" y="${y - 10}" width="24" height="20" rx="3" fill="#F2C500" stroke="${INK}" stroke-width="1.2"/><circle cx="${x - 3}" cy="${y}" r="4.5" fill="none" stroke="${INK}" stroke-width="1.8"/><path d="M${x + 1} ${y - 2} L${x + 9} ${y - 6} V${y + 6} L${x + 1} ${y + 2}" fill="${INK}"/>`,
};
/** the place of each sign, [column, row] on an 8 x 6 grid (row 0 = north); three maps */
const MAPS = [
  { schule: [1, 1], kirche: [5, 1], rathaus: [5, 4], bahnhof: [1, 4], spielplatz: [3, 2], wald: [7, 0], see: [7, 4], post: [3, 5] },
  { schule: [2, 3], kirche: [2, 0], rathaus: [6, 3], bahnhof: [6, 0], spielplatz: [0, 5], wald: [0, 1], see: [4, 5], post: [4, 1] },
  { schule: [4, 2], kirche: [0, 2], rathaus: [4, 5], bahnhof: [7, 2], spielplatz: [1, 4], wald: [6, 5], see: [1, 0], post: [7, 0] },
];
const CELL = 36, GX = 14, GY = 14;
/** map m: the grid, the signs in their cells (each stamped with its column and row), a north arrow and the scale bar */
function ortskarte(px, m) {
  let body = `<rect x="${GX}" y="${GY}" width="${8 * CELL}" height="${6 * CELL}" fill="#F7F3E6" stroke="${INK}" stroke-width="2"/>`;
  for (let c = 1; c < 8; c++) body += `<line x1="${GX + c * CELL}" y1="${GY}" x2="${GX + c * CELL}" y2="${GY + 6 * CELL}" stroke="#C9C2AE" stroke-width="1"/>`;
  for (let r = 1; r < 6; r++) body += `<line x1="${GX}" y1="${GY + r * CELL}" x2="${GX + 8 * CELL}" y2="${GY + r * CELL}" stroke="#C9C2AE" stroke-width="1"/>`;
  for (const [k, [c, r]] of Object.entries(MAPS[m])) body += `<g data-s3-place="${k}" data-s3-col="${c}" data-s3-row="${r}">${ZEICHEN[k](GX + c * CELL + CELL / 2, GY + r * CELL + CELL / 2)}</g>`;
  body += `<path d="M330 66 L340 36 L350 66 L340 58 Z" fill="${INK}"/><text x="340" y="30" text-anchor="middle" font-size="18" ${FONT} fill="${INK}">N</text>` +
    `<rect x="${GX}" y="${GY + 6 * CELL + 14}" width="${CELL}" height="8" fill="${INK}"/><text x="${GX + CELL + 8}" y="${GY + 6 * CELL + 23}" font-size="15" ${FONT} fill="${INK}">= 100 m</text>`;
  return svg(px, px * 262 / 364, '0 0 364 262', body, 'ortskarte-' + m);
}
/** one map sign alone (for the legend) */
const kartenzeichen = (px, k) => svg(px, px, '0 0 36 36', ZEICHEN[k](18, 18), 'kartenzeichen-' + k);

/* ================================================================ the steps from Ort to Europa */
const STUFEN_FARBEN = ['#E8F1FA', '#E6F2E1', '#FBF1DA', '#F6E3DC', '#FFFFFF'];
/** five nested frames (0 = Europa, outermost … 4 = Ort, innermost), a number disc in each; nums[k] = the number */
function stufen(px, nums) {
  let body = '';
  for (let k = 0; k < 5; k++) {
    const x = 4 + 34 * k, y = 4 + 32 * k, w = 352 - 68 * k, h = 292 - 64 * k;
    body += `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="14" fill="${STUFEN_FARBEN[k]}" stroke="${INK}" stroke-width="2"/>` + tag(x + 17, y + 16, nums[k], `data-s3-stufe="${k}"`, 12);
  }
  body += `<path d="M178 152 L190 142 L202 152 V162 H178 Z" fill="#E8B4A0" stroke="${INK}" stroke-width="1.4"/>`;
  return svg(px, px * 300 / 360, '0 0 360 300', body, 'stufen');
}

/* ================================================================ a timeline of decades */
/** 1930 to 2030 in ten decades, each a band with a letter (A for the 1930s … J for the 2020s) */
function zeitleiste(px) {
  let body = '';
  for (let d = 0; d < 10; d++) {
    const x = 20 + d * 60;
    body += `<rect x="${x}" y="22" width="60" height="34" fill="${d % 2 ? '#EAF2E3' : '#FBF1DA'}" stroke="${INK}" stroke-width="1.4" data-s3-decade="${1930 + d * 10}"/>` +
      `<text x="${x + 30}" y="46" text-anchor="middle" font-size="20" ${FONT} fill="${INK}" data-s3-band="${1930 + d * 10}">${'ABCDEFGHIJ'[d]}</text>`;
  }
  for (let d = 0; d <= 10; d++) { const x = 20 + d * 60; body += `<line x1="${x}" y1="56" x2="${x}" y2="66" stroke="${INK}" stroke-width="2"/><text x="${x}" y="84" text-anchor="middle" font-size="14" ${FONT} fill="${INK}">${1930 + d * 10}</text>`; }
  body += `<line x1="20" y1="56" x2="620" y2="56" stroke="${INK}" stroke-width="2.4"/><path d="M620 56 l-10 -6 v12 z" fill="${INK}"/>`;
  return svg(px, px * 92 / 640, '0 0 640 92', body, 'zeitleiste');
}

/* ================================================================ signs and an old washboard */
/** the no-smoking sign (ISO 7010 P002): a white disc, red ring and bar over a cigarette */
function rauchverbot(px) {
  const body = `<circle cx="50" cy="50" r="44" fill="#FFFFFF" stroke="${RED}" stroke-width="10"/>` +
    `<rect x="22" y="50" width="44" height="9" fill="#FFFFFF" stroke="${INK}" stroke-width="2"/><rect x="66" y="50" width="12" height="9" fill="#2B2B2B"/><path d="M72 46 q-4 -8 2 -14 q6 -6 0 -14" fill="none" stroke="#8A8A8A" stroke-width="2.6"/>` +
    `<line x1="20" y1="20" x2="80" y2="80" stroke="${RED}" stroke-width="10"/>`;
  return svg(px, px, '0 0 100 100', body, 'rauchverbot');
}
/** an old wooden washboard in a washtub (the drawing of dk-social-k-art.js, framed as an SU-3 icon) */
const waschbrett = (px) => svg(px, px, '0 0 100 100', SK.obj('washboard'), 'waschbrett');

module.exports = { svg, f1, tag, lead, WALD_BANDS, wald, GETREIDE_PARTS, GETREIDE_TAGS, getreide, KARTOFFEL_PARTS, KARTOFFEL_TAGS, kartoffel,
  AUGE_PARTS, AUGE_TAGS, auge, augeKlein, magnete, zeichen, stromkreis, RAD_PARTS, RAD_TAGS, fahrrad, ZONE, SPOTS, lkw,
  ZEICHEN, MAPS, ortskarte, kartenzeichen, stufen, zeitleiste, rauchverbot, waschbrett, scale };
