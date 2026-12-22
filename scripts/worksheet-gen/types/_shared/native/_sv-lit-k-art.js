/**
 * _sv-lit-k-art.js: the drawings of the Swedish förskoleklass pages of batch sv-lit-k (2026-12-21): the pancake tale, the
 * turnip, Swedish signs, picture steps, scenes for the picture talk, games, film frames, halves. Pure functions that return
 * markup; library pictures are placed only when a page is built. People are person() of dk-social-k-art.js.
 */
'use strict';
const TOK = require('../../../primitives/_tokens.js');
const S = require('../dk-social-k-art.js');
const T = TOK.color;
const OUT = S.OUT, f1 = S.f1, person = S.person, circ = S.circ, pathF = S.pathF;
const src = (p) => { const i = p.indexOf('/'); if (p.slice(0, i) === 'sachunterricht') return require('../../../lib/colour-art.js').pageArtUri('sachunterricht', p.slice(i + 1)); return require('../../../image-cache/resolve.js').fileUri(p.slice(0, i), p.slice(i + 1)); };
const svg = (w, h, vb, inner) => `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="${vb}" style="display:block" data-lcs-prim="ns-art">${inner}</svg>`;
const sq = (px, inner) => svg(px, px, '0 0 100 100', inner);
const R = (x, y, w, h, c, rx = 0, sw = 1.6) => `<rect x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}" rx="${rx}" fill="${c}"${sw ? ` stroke="${OUT}" stroke-width="${sw}"` : ''}/>`;
const E = (x, y, rx, ry, c, sw = 1.6) => `<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="${f1(rx)}" ry="${f1(ry)}" fill="${c}"${sw ? ` stroke="${OUT}" stroke-width="${sw}"` : ''}/>`;
const L = (d, c = OUT, w = 2, extra = '') => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${extra}/>`;
const F = (d, c, sw = 1.6) => `<path d="${d}" fill="${c}"${sw ? ` stroke="${OUT}" stroke-width="${sw}" stroke-linejoin="round"` : ''}/>`;
const at = (x, y, inner, extra = '') => `<g transform="translate(${f1(x)} ${f1(y)})${extra}">${inner}</g>`;

/* ================================================================ children */
const LOOKS = [
  { skin: 's1', hair: 'short', hairColor: 'blond', top: 'teal', bottomColor: 'denim' },
  { skin: 's4', hair: 'curly', hairColor: 'black', top: 'yellow', bottomColor: 'navy' },
  { skin: 's2', hair: 'pony', hairColor: 'brown', top: 'purple', bottomColor: 'grey' },
  { skin: 's6', hair: 'puffs', hairColor: 'black', top: 'orange', bottomColor: 'denim' },
  { skin: 's1', hair: 'long', hairColor: 'red', top: 'green', bottomColor: 'khaki' },
  { skin: 's3', hair: 'short', hairColor: 'dark', top: 'blue', bottomColor: 'brown' },
  { skin: 's2', hair: 'bun', hairColor: 'dark', top: 'pink', bottomColor: 'navy' },
  { skin: 's5', hair: 'short', hairColor: 'black', top: 'sky', bottomColor: 'grey' },
];
const look = (v) => LOOKS[((v % LOOKS.length) + LOOKS.length) % LOOKS.length];
const kid = (v, o) => person({ age: 'child', ...look(v), ...o }).svg;
const GUMMA = { age: 'elder', skin: 's1', hair: 'bun', hairColor: 'white', top: 'purple', bottom: 'skirt', bottomColor: 'red', apron: '#FFFFFF', glasses: true };
const GUBBE = { age: 'elder', skin: 's2', hair: 'bald', hairColor: 'grey', top: 'blue', bottomColor: 'brown', glasses: true };
const gumma = (px) => svg(px, px, '-31 -106 62 62', person({ ...GUMMA, x: 0, y: 0, s: 1 }).svg);
const gubbe = (px) => svg(px, px, '-31 -106 62 62', person({ ...GUBBE, x: 0, y: 0, s: 1 }).svg);
const barn = (px) => svg(px, px, '-23 -70 46 46', kid(2, { x: 0, y: 0, s: 1 }));

/* ================================================================ the pancake and the turnip */
/** one pancake seen from above; r = radius in the caller's units; face = the running pancake of the tale */
const cake = (x, y, r, face = true) => circ(x, y, r, '#E9B65C') + `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r * 0.8)}" fill="#F6D48A"/>` + [[-0.35, -0.42, 0.13], [0.42, 0.3, 0.15], [-0.45, 0.38, 0.1], [0.3, -0.5, 0.08]].map(([a, b, q]) => `<circle cx="${f1(x + a * r)}" cy="${f1(y + b * r)}" r="${f1(q * r)}" fill="#D99A4E" opacity="0.7"/>`).join('') +
  (face ? `<circle cx="${f1(x - r * 0.24)}" cy="${f1(y - r * 0.08)}" r="${f1(r * 0.1)}" fill="${OUT}"/><circle cx="${f1(x + r * 0.24)}" cy="${f1(y - r * 0.08)}" r="${f1(r * 0.1)}" fill="${OUT}"/>` + L(`M${f1(x - r * 0.26)},${f1(y + r * 0.22)} Q${f1(x)},${f1(y + r * 0.5)} ${f1(x + r * 0.26)},${f1(y + r * 0.22)}`, OUT, Math.max(1.4, r * 0.09)) : '');
const pancake = (px, face = true) => sq(px, cake(50, 50, 42, face));
/** pancakes on a plate, for the stories that end in food */
const pancakePlate = (px) => sq(px, E(50, 68, 46, 16, '#F7F4EE', 2) + E(50, 66, 32, 9, '#EDE6D8', 1) + [62, 55, 48].map((y) => E(50, y, 30, 9, '#E9B65C', 1.8) + E(50, y - 1.5, 25, 6, '#F6D48A', 0)).join('') + E(50, 46, 9, 4, '#C8344B', 1.4));
const turnipG = (x, y, s) => at(x, y, `<g transform="scale(${s})">` + F('M0,-20 Q-8,-52 -26,-58 Q-20,-34 -4,-20 Z', '#5FAF5B') + F('M0,-20 Q8,-54 28,-56 Q22,-32 4,-20 Z', '#5FAF5B') + F('M0,-20 Q-4,-60 2,-66 Q10,-44 4,-20 Z', '#7CC576') +
  F('M-34,2 Q-36,-22 0,-22 Q36,-22 34,2 Q32,26 8,32 Q2,38 0,46 Q-2,38 -8,32 Q-32,26 -34,2 Z', '#F6EBC8') + `<path d="M-34,1 Q-35,-22 0,-22 Q35,-22 34,1 Q18,8 0,5 Q-18,8 -34,1 Z" fill="#B878B4" stroke="${OUT}" stroke-width="1.6"/>` + L('M-20,16 q6,3 12,1 M6,22 q7,1 12,-3', '#D8C79A', 1.6) + '</g>');
const turnip = (px) => sq(px, turnipG(50, 57, 0.8));
const both = (px) => svg(Math.round(px * 1.35), px, '0 0 135 100', cake(38, 56, 31) + turnipG(97, 57, 0.72));
const seed = (px) => sq(px, R(8, 60, 84, 32, '#8B5E3C', 6) + [[24, 72], [44, 80], [66, 70], [80, 82], [34, 86]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.6" fill="#6B4426"/>`).join('') + [[30, 30, -20], [50, 20, 15], [68, 34, 40], [48, 44, -8]].map(([x, y, a]) => `<ellipse cx="${x}" cy="${y}" rx="8" ry="5.4" transform="rotate(${a} ${x} ${y})" fill="#C98F4C" stroke="${OUT}" stroke-width="1.8"/>`).join(''));

/* ================================================================ panels: a scene 300 units wide, any height */
/** draw(H) returns svg units (300 wide, H high); pics = [[theme/noun, x, y, size, flip]] in the same units, laid over it */
function panel(w, h, draw) {
  const H = (300 * h) / w, k = w / 300, out = draw(H);
  const body = Array.isArray(out) ? out[0] : out, pics = Array.isArray(out) ? out[1] : [];
  const top = Array.isArray(out) && out[2] ? `<div style="position:absolute;left:0;top:0">${svg(w, h, `0 0 300 ${f1(H)}`, out[2])}</div>` : '';
  return `<div data-svk-panel="1" style="width:${w}px;height:${h}px;position:relative;overflow:hidden;border-radius:7px;line-height:0">${svg(w, h, `0 0 300 ${f1(H)}`, body)}${pics.map(([p, x, y, z, flip]) => `<img src="${src(p)}" alt="" data-svk-inpic="${p}" style="position:absolute;left:${f1(x * k)}px;top:${f1(y * k)}px;width:${f1(z * k)}px;height:${f1(z * k)}px;object-fit:contain${flip ? ';transform:scaleX(-1)' : ''}">`).join('')}${top}</div>`;
}
const meadow = (H, g = 40, sky = '#EAF5FA', grass = '#BFE0A8') => `<rect width="300" height="${f1(H)}" fill="${sky}"/><path d="M0,${f1(H - g - 8)} Q80,${f1(H - g - 22)} 160,${f1(H - g - 8)} T300,${f1(H - g - 10)} L300,${f1(H)} L0,${f1(H)} Z" fill="${grass}"/>`;
const room = (H, g = 34) => `<rect width="300" height="${f1(H)}" fill="#F7EEDD"/><rect y="${f1(H - g)}" width="300" height="${g}" fill="#E1CFAE"/><line x1="0" y1="${f1(H - g)}" x2="300" y2="${f1(H - g)}" stroke="#C9B48C" stroke-width="2"/>`;
const speed = (x, y, r) => L(`M${x - r - 26},${y - 8} h16 M${x - r - 32},${y + 2} h20 M${x - r - 26},${y + 12} h16`, '#9A8F80', 2.4);
const pan = (x, y, s, full) => at(x, y, `<g transform="scale(${s})">` + E(0, 0, 30, 8, '#4A4A4A', 2) + (full ? E(0, -1.5, 24, 5.4, '#F6D48A', 1.4) : E(0, -1, 24, 5, '#6A6A6A', 0)) + R(28, -3, 30, 5, '#4A4A4A', 2.5) + '</g>');
const stove = (x, y) => R(x, y - 58, 74, 58, '#8C9198', 3, 2) + R(x + 9, y - 42, 56, 30, '#5B6068', 3, 1.6) + R(x - 3, y - 64, 80, 7, '#5B6068', 2, 1.6);
const TALE = [
  { id: 'gradda', part: 'början', say: 'Gumman gräddar en stor, rund pannkaka åt sina hungriga barn.', draw: (H) => room(H) + stove(24, H - 20) + pan(56, H - 88, 0.95, true) + person({ ...GUMMA, x: 132, y: H - 18, s: 1.08, look: -1, la: [-12, 6, -24, -1] }).svg + kid(0, { x: 192, y: H - 14, s: 1.1, mood: 'open' }) + kid(3, { x: 232, y: H - 18, s: 1.0, look: -1 }) + kid(4, { x: 270, y: H - 13, s: 1.08, mood: 'open' }) },
  { id: 'rymmer', part: 'mitten', say: 'Pannkakan hoppar ur stekpannan och rullar ut genom dörren.', draw: (H) => [room(H) + R(196, H - 142, 74, 122, '#BFE3F2', 0, 3) + `<rect x="198" y="${f1(H - 60)}" width="70" height="39" fill="#A9D38F"/>` + R(268, H - 144, 12, 128, '#B07A4E', 0, 2) + person({ ...GUMMA, x: 62, y: H - 16, s: 1.08, mood: 'open', look: 1, la: [-10, -6, -16, -20], ra: [10, -4, 22, -14] }).svg + pan(116, H - 22, 0.8, false), [['sachunterricht/pannkaka-rullande', 158, H - 84, 84, false]]] },
  { id: 'tupp', part: 'mitten', say: 'Pannkakan rullar förbi tuppen.', draw: (H) => [meadow(H), [['sachunterricht/pannkaka-rullande', 34, H - 98, 92, false], ['farm animals/rooster', 184, H - 128, 104, true]]] },
  { id: 'anka', part: 'mitten', say: 'Pannkakan rullar förbi ankan vid dammen.', draw: (H) => [meadow(H) + E(222, H - 32, 78, 27, '#8FCBE6', 2), [['sachunterricht/pannkaka-rullande', 22, H - 100, 92, false], ['sachunterricht/anka-simmar', 166, H - 112, 112, true]]] },
  { id: 'back', part: 'mitten', say: 'Pannkakan sätter sig på grisens tryne för att komma över bäcken.', draw: (H) => [meadow(H, 58) + F(`M0,${f1(H - 44)} Q70,${f1(H - 54)} 150,${f1(H - 44)} T300,${f1(H - 46)} L300,${f1(H)} L0,${f1(H)} Z`, '#8FCBE6', 2) + L(`M20,${f1(H - 24)} q12,-6 24,0 t24,0 M216,${f1(H - 20)} q12,-6 24,0 t24,0`, '#FFFFFF', 3), [['farm animals/pig', 92, H - 130, 116, false]], cake(149, H - 74, 16) + L(`M96,${f1(H - 17)} q14,-7 28,0 t28,0 t28,0 t28,0`, '#5FA9CC', 4)] },
  { id: 'slut', part: 'slutet', say: 'Grisen äter upp pannkakan. Mums!', draw: (H) => [meadow(H), [['farm animals/pig', 92, H - 138, 122, false]], [[70, 26], [88, 14], [226, 24], [208, 12], [240, 12], [56, 12]].map(([x, y]) => `<circle cx="${x}" cy="${f1(H - y)}" r="4.4" fill="#E9B65C" stroke="${OUT}" stroke-width="1.2"/>`).join('') + L(`M222,${f1(H - 120)} q8,-12 16,0 M238,${f1(H - 104)} q10,-10 16,2`, T.coral, 3)] },
];
const talePanel = (id, w, h) => panel(w, h, TALE.find((x) => x.id === id).draw);

/* ================================================================ signs */
const pict = (x, y, s, dress, c = '#FFFFFF') => at(x, y, `<g transform="scale(${s})" fill="${c}"><circle cx="0" cy="-34" r="7"/>` + (dress ? '<path d="M-7,-25 h14 l9,30 h-7 v18 h-6 v-18 h-6 v18 h-6 v-18 h-7 Z"/>' : '<path d="M-11,-25 h22 v24 h-5 v-14 v38 h-5 v-22 h-2 v22 h-5 v-38 v14 h-5 Z"/>') + '</g>');
const SIGN = {
  utgang: { w: 'utgång', d: () => R(3, 22, 94, 56, '#12804A', 5, 2) + `<rect x="62" y="30" width="22" height="42" fill="#FFFFFF"/><g fill="none" stroke="#FFFFFF" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"><path d="M40,42 L36,54 L46,60 L42,70 M36,54 L28,62 L18,62 M40,42 L50,48 L57,42 M38,43 L28,44 L24,51"/></g><circle cx="43" cy="33" r="5.4" fill="#FFFFFF"/>` },
  toalett: { w: 'toalett', d: () => R(5, 8, 90, 84, '#1F5FA8', 6, 2) + pict(29, 62, 1.05, false) + pict(71, 62, 1.05, true) + '<rect x="48.6" y="20" width="2.8" height="62" fill="#FFFFFF"/>' },
  atervinning: { w: 'återvinning', d: () => R(5, 5, 90, 90, '#2F8F4E', 6, 2) + [0, 120, 240].map((a) => `<g transform="rotate(${a} 50 55)"><path d="M36,37 L45,22 Q50,15 55,22 L63,35" fill="none" stroke="#FFFFFF" stroke-width="9" stroke-linejoin="round"/><path d="M53,37 L73,33 L67,50 Z" fill="#FFFFFF" transform="rotate(8 63 40)"/></g>`).join('') },
  overgang: { w: 'övergångsställe', d: () => R(3, 3, 94, 94, '#0B5AA5', 6, 2) + '<path d="M50,8 L93,82 H7 Z" fill="#FFFFFF"/>' + [[17, 78], [35, 78], [53, 78], [71, 78]].map(([x]) => `<path d="M${x + 3},70 h9 l-3,10 h-10 Z" fill="#1A1A1A"/>`).join('') + '<circle cx="50" cy="26" r="5" fill="#1A1A1A"/><path d="M46,32 h8 l5,22 h-6 l6,14 h-6 l-7,-12 l-5,13 h-6 l5,-15 h-1 Z" fill="#1A1A1A"/><path d="M47,34 l-8,12 M53,34 l8,10" stroke="#1A1A1A" stroke-width="3.6" stroke-linecap="round"/>' },
  stopp: { w: 'stopp', d: () => `<path d="M30,3 H70 L97,30 V70 L70,97 H30 L3,70 V30 Z" fill="#FFFFFF" stroke="${OUT}" stroke-width="2"/><path d="M32,8 H68 L92,32 V68 L68,92 H32 L8,68 V32 Z" fill="#C8202F"/><text x="50" y="60" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-weight="700" font-size="29" fill="#FFFFFF" textLength="72" lengthAdjust="spacingAndGlyphs">STOP</text>` },
  hiss: { w: 'hiss', d: () => R(5, 5, 90, 90, '#1F5FA8', 6, 2) + '<path d="M30,28 l8,-14 l8,14 Z M54,14 h16 l-8,14 Z" fill="#FFFFFF"/><rect x="22" y="33" width="56" height="54" fill="none" stroke="#FFFFFF" stroke-width="4"/>' + pict(36, 69, 0.62, false) + pict(50, 69, 0.62, true) + pict(64, 69, 0.62, false) },
  cykel: { w: 'cykelbana', d: () => circ(50, 50, 47, '#0B5AA5') + '<circle cx="50" cy="50" r="43.5" fill="none" stroke="#FFFFFF" stroke-width="2"/><g fill="none" stroke="#FFFFFF" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="29" cy="60" r="12.5"/><circle cx="71" cy="60" r="12.5"/><path d="M29,60 L41,41 H63 L71,60 M41,41 L51,60 L63,41 M51,60 H71 M41,41 L38,34 H33 M63,41 L61,35 M56,35 H67"/></g>' },
  buss: { w: 'busshållplats', d: () => R(3, 26, 94, 48, '#0B5AA5', 5, 2) + '<rect x="6.5" y="29.5" width="87" height="41" rx="3" fill="none" stroke="#FFFFFF" stroke-width="1.8"/><path d="M20,36 H82 Q85,36 85,39 V60 H16 L17.5,40 Q18,36 20,36 Z" fill="#FFFFFF"/><g fill="#0B5AA5"><path d="M20,40 h6 v9 h-7 Z"/><rect x="29" y="40" width="9" height="9"/><rect x="41" y="40" width="9" height="9"/><rect x="53" y="40" width="9" height="9"/><rect x="65" y="40" width="9" height="9"/><rect x="77" y="40" width="5" height="9"/></g><circle cx="29" cy="61" r="6" fill="#FFFFFF" stroke="#0B5AA5" stroke-width="2"/><circle cx="70" cy="61" r="6" fill="#FFFFFF" stroke="#0B5AA5" stroke-width="2"/>' },
  hjalp: { w: 'första hjälpen', d: () => R(5, 5, 90, 90, '#12804A', 6, 2) + '<path d="M40,20 h20 v20 h20 v20 h-20 v20 h-20 v-20 h-20 v-20 h20 Z" fill="#FFFFFF"/>' },
  papper: { w: 'papperskorg', d: () => R(5, 5, 90, 90, '#1F5FA8', 6, 2) + pict(33, 64, 1.05, false) + '<path d="M60,54 h24 l-3.4,34 h-17.2 Z" fill="#FFFFFF"/><path d="M42,43 L58,42" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round"/><path d="M63,33 l8,-3 l5,6 l-4,8 l-9,-2 Z" fill="#FFFFFF"/>' },
};
const sign = (id, px) => sq(px, SIGN[id].d());

/* ================================================================ compound parts that the library has no picture of */
const snowPile = (px) => sq(px, `<rect x="2" y="2" width="96" height="96" rx="12" fill="#CFE6F3"/>` + F('M6,84 Q14,60 34,58 Q46,40 62,54 Q84,54 94,84 Z', '#FFFFFF', 2) + [[22, 20], [46, 14], [74, 24], [32, 40], [62, 34], [84, 44], [14, 46]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4" fill="#FFFFFF" stroke="#9DB9C9" stroke-width="1.4"/>`).join(''));
const football = (px) => { const p5 = (cx, cy, r, a0) => Array.from({ length: 5 }, (_, i) => { const a = a0 + (i * 2 * Math.PI) / 5; return `${f1(cx + r * Math.cos(a))},${f1(cy + r * Math.sin(a))}`; }).join(' '); return sq(px, `<clipPath id="fb"><circle cx="50" cy="50" r="43"/></clipPath>` + circ(50, 50, 44, '#FFFFFF') + `<g clip-path="url(#fb)"><polygon points="${p5(50, 50, 15, -Math.PI / 2)}" fill="#2B2B2B"/>` + [0, 1, 2, 3, 4].map((i) => { const a = -Math.PI / 2 + (i * 2 * Math.PI) / 5; return `<line x1="${f1(50 + 15 * Math.cos(a))}" y1="${f1(50 + 15 * Math.sin(a))}" x2="${f1(50 + 31 * Math.cos(a))}" y2="${f1(50 + 31 * Math.sin(a))}" stroke="#2B2B2B" stroke-width="2.4"/><polygon points="${p5(50 + 43 * Math.cos(a), 50 + 43 * Math.sin(a), 14, a + Math.PI)}" fill="#2B2B2B"/>`; }).join('') + `</g><circle cx="50" cy="50" r="44" fill="none" stroke="${OUT}" stroke-width="2.4"/>`); };
const chalk = (px) => sq(px, `<g transform="rotate(-32 50 50)">` + R(12, 28, 58, 14, '#F2A7C3', 4, 2) + R(28, 48, 58, 14, '#9CD3F0', 4, 2) + R(16, 68, 52, 14, '#F7E08A', 4, 2) + '</g>');

/** rubbish on the ground: a crumpled paper and an apple core */
const litter = (px) => sq(px, E(50, 86, 44, 7, '#E6DBC6', 0) + F('M10,70 L16,48 L32,42 L48,50 L54,68 L44,84 L22,84 Z', '#FFFFFF', 2.2) + L('M16,48 L30,60 L48,50 M30,60 L22,84 M30,60 L54,68', '#B8AFA2', 2) + F('M66,40 Q78,36 88,40 Q80,56 88,74 Q76,80 65,74 Q74,56 66,40 Z', '#FBF0CF', 2.2) + F('M64,40 Q77,30 90,40 Q77,46 64,40 Z', '#D9534F', 2) + F('M63,74 Q76,84 90,74 Q77,69 63,74 Z', '#D9534F', 2) + L('M77,35 L79,26', '#6B4426', 3.4));

/* ================================================================ picture steps (each picture holds what came before) */
const plate = (inner) => E(50, 72, 45, 17, '#F7F4EE', 2.2) + E(50, 70, 33, 11, '#EFE8DA', 1) + inner;
const cotton = F('M20,68 Q18,56 32,57 Q38,48 50,54 Q62,47 68,57 Q82,56 80,68 Q66,78 50,77 Q34,78 20,68 Z', '#FFFFFF', 1.8);
const seeds = [[32, 63], [42, 60], [50, 65], [60, 61], [68, 65], [38, 70], [56, 71]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="2.6" ry="1.9" fill="#8A4F2A"/>`).join('');
const sprouts = (h) => [28, 35, 42, 49, 56, 63, 70].map((x, i) => { const y = 64 - h - (i % 2) * 4; return L(`M${x},66 Q${x + (i % 2 ? 2 : -2)},${f1((66 + y) / 2)} ${x},${f1(y)}`, '#6BB36B', 2.2) + `<ellipse cx="${x - 3.4}" cy="${f1(y - 1)}" rx="4" ry="2.6" fill="#4FA34F" stroke="${OUT}" stroke-width="0.9"/><ellipse cx="${x + 3.4}" cy="${f1(y - 1)}" rx="4" ry="2.6" fill="#4FA34F" stroke="${OUT}" stroke-width="0.9"/>`; }).join('');
const drops = (pts) => pts.map(([x, y]) => F(`M${x},${y - 7} Q${x + 5.5},${y + 2} ${x},${y + 5} Q${x - 5.5},${y + 2} ${x},${y - 7} Z`, '#6FB7E0', 1.2)).join('');
const jug = (lvl, c, extra = '') => R(28, 22, 44, 66, '#EAF5FA', 6, 2.2) + (lvl ? `<rect x="29.6" y="${88 - lvl}" width="40.8" height="${lvl - 1.6}" rx="4" fill="${c}"/>` : '') + `<path d="M72,34 Q90,34 90,52 Q90,70 72,70" fill="none" stroke="${OUT}" stroke-width="4"/>` + extra;
const slice = (inner = '') => F('M16,40 Q12,20 32,22 Q50,14 68,22 Q88,20 84,40 L82,82 Q50,88 18,82 Z', '#C98F4C', 2.2) + `<path d="M22,40 Q20,27 34,28 Q50,21 66,28 Q80,27 78,40 L76,76 Q50,81 24,76 Z" fill="#F4DDB0"/>` + inner;
const butter = '<path d="M30,42 Q40,34 52,40 Q66,34 72,44 Q74,58 68,68 Q50,74 32,68 Q26,54 30,42 Z" fill="#FBE27A"/>';
const cheese = `<rect x="29" y="38" width="42" height="34" rx="2" fill="#F5B83D" stroke="${OUT}" stroke-width="1.6"/>` + [[40, 47, 3.4], [56, 60, 4], [60, 45, 2.6], [38, 62, 2.6]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#D99526"/>`).join('');
const gurka = [[42, 50], [58, 52], [50, 63]].map(([x, y]) => circ(x, y, 9, '#4E9B4A') + `<circle cx="${x}" cy="${y}" r="7" fill="#CFE8B4"/>` + [0, 1, 2].map((i) => `<circle cx="${f1(x + 3 * Math.cos(i * 2.1))}" cy="${f1(y + 3 * Math.sin(i * 2.1))}" r="1" fill="#8DB56C"/>`).join('')).join('');
const snowGround = '<rect x="0" y="0" width="100" height="100" rx="8" fill="#CFE6F3"/><path d="M0,84 Q50,76 100,84 V92 Q100,100 92,100 H8 Q0,100 0,92 Z" fill="#FFFFFF"/>';
const ball3 = (n) => (n >= 1 ? circ(50, 74, 19, '#FFFFFF') : '') + (n >= 2 ? circ(50, 46, 14, '#FFFFFF') : '') + (n >= 3 ? circ(50, 24, 10.5, '#FFFFFF') : '');
const snowFace = `<circle cx="46" cy="21" r="1.7" fill="${OUT}"/><circle cx="54" cy="21" r="1.7" fill="${OUT}"/><path d="M50,24 l14,2.5 l-14,2.5 Z" fill="#F2784B" stroke="${OUT}" stroke-width="1"/><circle cx="50" cy="41" r="1.9" fill="${OUT}"/><circle cx="50" cy="50" r="1.9" fill="${OUT}"/>` + R(38, 12, 24, 3.4, '#4A4A4A', 1, 1) + R(42, 1.5, 16, 11, '#4A4A4A', 1, 1) + L('M37,46 L20,34 M63,46 L80,34', '#7A5230', 2.6);
const STEP = {
  krasse1: () => plate(cotton) + drops([[34, 34], [50, 26], [66, 34], [42, 44], [60, 45]]),
  krasse2: () => plate(cotton + seeds) + `<g transform="translate(66 19) rotate(28)">` + R(-14, -12, 28, 24, '#F7E3B4', 2, 1.8) + '</g>' + [[46, 32], [52, 40], [42, 44], [56, 48]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="2.6" ry="1.9" fill="#8A4F2A"/>`).join(''),
  krasse3: () => plate(cotton + seeds + sprouts(4)),
  krasse4: () => plate(cotton + sprouts(26)) + `<g transform="translate(20 22) rotate(18)"><circle cx="-6" cy="-4" r="6" fill="none" stroke="#D9534F" stroke-width="3.4"/><circle cx="-6" cy="12" r="6" fill="none" stroke="#D9534F" stroke-width="3.4"/><path d="M0,0 L26,12 M0,8 L26,-3" stroke="#7D8790" stroke-width="4" stroke-linecap="round"/></g>`,
  saft1: () => jug(13, '#D9304F', `<g transform="translate(20 10) rotate(98)">` + R(-8, 0, 16, 18, '#D9304F', 3, 1.8) + R(-4, -10, 8, 11, '#D9304F', 1, 1.6) + '</g>') + L('M32,10 Q48,8 48,24 V74', '#D9304F', 3.4),
  saft2: () => jug(46, '#EE8296') + R(8, 6, 38, 9, '#9AA4AE', 3, 1.8) + R(37, 6, 12, 14, '#9AA4AE', 2, 1.8) + L('M43,22 V44', '#6FB7E0', 5),
  saft3: () => jug(46, '#EE8296', L('M62,4 L46,72', '#8B5E3C', 4.6) + E(45, 76, 5.4, 7.4, '#8B5E3C', 1.6) + L('M34,54 q14,7 30,0 M34,54 l1,6 M34,54 l6,-1', '#B33650', 2.4)),
  saft4: () => R(30, 34, 40, 54, '#EAF5FA', 4, 2.2) + '<path d="M31.6,48 h36.8 v34 q0,4.4 -4,4.4 h-28.8 q-4,0 -4,-4.4 Z" fill="#EE8296"/>' + L('M56,82 L68,12 L80,8', '#4A7BD0', 4.4),
  macka1: () => slice(), macka2: () => slice(butter) + `<g transform="translate(78 26) rotate(218)">` + R(-3.4, -20, 6.8, 26, '#C7CED6', 3, 1.6) + R(-3.4, 6, 6.8, 18, '#8B5E3C', 3, 1.6) + '</g>',
  macka3: () => slice(butter + cheese), macka4: () => slice(butter + cheese + gurka),
  sno1: () => snowGround + ball3(1), sno2: () => snowGround + ball3(2), sno3: () => snowGround + ball3(3), sno4: () => snowGround + ball3(3) + snowFace,
};
const step = (id, px) => sq(px, STEP[id]());

/* ================================================================ fairness: two pictures of one situation */
const swing = (x, H, body) => L(`M${x - 46},${f1(H - 14)} L${x - 26},${f1(H - 150)} M${x + 46},${f1(H - 14)} L${x + 26},${f1(H - 150)} M${x - 32},${f1(H - 150)} H${x + 32}`, '#8B5E3C', 5) + L(`M${x - 13},${f1(H - 150)} V${f1(H - 48)} M${x + 13},${f1(H - 150)} V${f1(H - 48)}`, '#7D8790', 2) + body + R(x - 17, H - 48, 34, 6, '#B07A4E', 2, 1.6);
const swinger = (v, x, H, mood) => kid(v, { x, y: H - 24, s: 0.92, mood, la: [-4, -8, -4, -20], ra: [4, -8, 4, -20], ll: [-3, 9, -5, 17], rl: [3, 9, 5, 17] });
const fruit = (x, y, c) => circ(x, y, 7, c) + L(`M${x},${y - 7} l1.5,-4`, '#6B4426', 1.8) + `<ellipse cx="${x + 5}" cy="${y - 9}" rx="4" ry="2" fill="#5FAF5B"/>`;
const fruits = (x, y, n, c) => E(x, y + 6, 36, 8, '#F7F4EE', 1.6) + Array.from({ length: n }, (_, i) => fruit(x + (n <= 3 ? (i - (n - 1) / 2) * 17 : (i < 3 ? (i - 1) * 17 : (i - 3.5) * 17)), n <= 3 ? y : i < 3 ? y : y - 13, c)).join('');
const stool = (x, y, h, w = 34) => R(x - w / 2, y - h, w, 6, '#B07A4E', 2, 1.6) + L(`M${x - w / 2 + 5},${y - h + 6} V${y} M${x + w / 2 - 5},${y - h + 6} V${y}`, '#8B5E3C', 5);
const shelf = (H, y) => R(34, y, 232, 7, '#B07A4E', 2, 1.6) + [[76, '#D9534F'], [88, '#4A7BD0'], [100, '#F4C542'], [196, '#6BB36B'], [208, '#8E6CC5'], [220, '#F2784B']].map(([x, c]) => R(x - 5, y - 26, 11, 26, c, 1, 1.4)).join('');
/** a whole slide: steps on the left, the chute runs out on the right */
const slide = (H) => R(196, H - 118, 7, 104, '#8C9198', 2, 1.6) + R(220, H - 118, 7, 104, '#8C9198', 2, 1.6) + [34, 54, 74, 94].map((q) => L(`M202,${f1(H - q)} H221`, '#8C9198', 4)).join('') + F(`M222,${f1(H - 104)} C246,${f1(H - 92)} 250,${f1(H - 26)} 294,${f1(H - 24)} L294,${f1(H - 14)} C236,${f1(H - 14)} 240,${f1(H - 78)} 222,${f1(H - 88)} Z`, '#F2784B', 2) + R(193, H - 104, 32, 6, '#B07A4E', 1, 1.6);
const FAIR = {
  gunga: (ok, v, m, o, g = m === 'calm' ? 'calm' : 'smile') => (H) => meadow(H) + swing(82, H, swinger(v, 82, H, g)) + L(`M140,${f1(H - 84)} H162 M155,${f1(H - 91)} L163,${f1(H - 84)} L155,${f1(H - 77)}`, T.coral, 4.5) + swing(224, H, swinger(ok ? v + 1 : v, 224, H, g)) + '' + kid(ok ? v : v + 1, { x: 281, y: H - 12, s: 0.82, mood: ok ? g : m, look: -1 }),
  frukt: (ok, v, m, o, g = m === 'calm' ? 'calm' : 'smile') => (H) => meadow(H, 40, '#FBF3E2', '#E6DBC6') + kid(v, { x: 78, y: H - 13, s: 1.6, mood: g }) + kid(v + 3, { x: 222, y: H - 13, s: 1.6, mood: ok ? g : m }) + R(14, H - 54, 272, 9, '#C9A66B', 3, 1.8) + R(26, H - 45, 10, 45, '#B07A4E', 0, 1.6) + R(264, H - 45, 10, 45, '#B07A4E', 0, 1.6) + fruits(78, H - 65, ok ? o.n : o.n + 2, o.c) + fruits(222, H - 65, ok ? o.n : o.n - 2, o.c),
  ko: (ok, v, m, o, g = m === 'calm' ? 'calm' : 'smile') => (H) => { const s = Math.max(1.12, Math.min(1.5, H / 138)); return meadow(H) + slide(H) +
    (ok ? [0, 1, 2].map((i) => kid(v + i, { x: 34 + i * 58, y: H - 14, s, mood: g, turn: 1 })).join('') : kid(v, { x: 30, y: H - 14, s, mood: m, turn: 1 }) + kid(v + 1, { x: 84, y: H - 14, s, mood: m, turn: 1 }) + kid(v + 2, { x: 160, y: H - 26, s, mood: g, turn: 1, la: [-14, 2, -19, 7], ra: [12, -3, 19, -5], ll: [-9, 10, -17, 17], rl: [8, 9, 12, 21] }) + L(`M104,${f1(H - 26 - 74 * s)} Q124,${f1(H - 44 - 74 * s)} 142,${f1(H - 24 - 74 * s)}`, T.coral, 4, ' stroke-dasharray="7 7"')); },
  pall: (ok, v, m) => (H) => room(H, 26) + shelf(H, H - 128) + person({ age: 'teen', ...look(v), x: 86, y: H - 14, s: 1.12, mood: 'smile', la: [-3, -12, -2, -25] }).svg + (ok ? stool(210, H - 12, 34) : '') + kid(v + 2, { x: 210, y: ok ? H - 47 : H - 14, s: 1.05, mood: ok ? 'smile' : m, ra: [3, -9, 2, -19] }),
  pall2: (ok, v, m) => (H) => room(H, 26) + shelf(H, H - 140) + (ok ? '' : stool(86, H - 12, 16)) + person({ age: 'teen', ...look(v), x: 86, y: ok ? H - 14 : H - 29, s: 1.12, mood: 'smile', la: [-3, -12, -2, -25] }).svg + stool(210, H - 12, ok ? 46 : 16) + kid(v + 2, { x: 210, y: ok ? H - 59 : H - 29, s: 1.0, mood: ok ? 'smile' : m, ra: [3, -9, 2, -19] }),
};
const fair = (kind, ok, w, h, v, m = 'sad', o = { n: 3, c: '#D9534F' }) => panel(w, h, FAIR[kind](ok, v, m, o));

/* ================================================================ two children, one says something (faces calm) */
const talkTwo = (w, h, v) => panel(w, h, (H) => meadow(H, 30, '#F7F1E6', '#E6DBC6') + kid(v, { x: 142, y: H + 14, s: (H + 4) / 72, mood: 'calm', turn: 1, ra: [9, 2, 15, -4] }) + kid(v + 1, { x: 240, y: H + 14, s: (H + 4) / 72, mood: 'calm', turn: -1 }) + F(`M14,${f1(H * 0.12)} H72 Q80,${f1(H * 0.12)} 80,${f1(H * 0.2)} V${f1(H * 0.36)} L90,${f1(H * 0.44)} L74,${f1(H * 0.44)} H14 Q8,${f1(H * 0.44)} 8,${f1(H * 0.36)} V${f1(H * 0.2)} Q8,${f1(H * 0.12)} 14,${f1(H * 0.12)} Z`, '#FFFFFF', 2.4) + [26, 44, 62].map((x) => `<circle cx="${x}" cy="${f1(H * 0.28)}" r="4" fill="${T.inkSoft}"/>`).join(''));

/* ================================================================ works of art and what they are made of */
const paper = (inner, bg = '#FFFFFF') => `<g transform="rotate(-2 50 50)">` + R(6, 12, 88, 76, bg, 2, 2) + inner + '</g>';
const brush = (x, y, a, c) => `<g transform="translate(${x} ${y}) rotate(${a})">` + R(-3, -40, 6, 46, '#C98F4C', 3, 1.6) + R(-3.6, 4, 7.2, 9, '#AEB7C0', 1, 1.4) + F('M-4,13 Q-6,24 0,32 Q6,24 4,13 Z', c) + '</g>';
const WORK = {
  malning: { w: 'en målning', m: 'vattenfärg och pensel', a: () => paper('<rect x="8" y="14" width="84" height="44" fill="#BFE0F2"/><path d="M8,58 Q30,48 52,58 T92,56 V86 H8 Z" fill="#8CC47A"/><circle cx="74" cy="28" r="9" fill="#F7C948" opacity="0.9"/><path d="M22,64 q10,-24 20,0 Z" fill="#D86A6A" opacity="0.85"/><path d="M50,72 q16,-6 32,2" stroke="#5B9BD5" stroke-width="7" fill="none" stroke-linecap="round" opacity="0.7"/>'), b: () => R(6, 34, 58, 46, '#F7F4EE', 4, 2) + [['#D9534F', 0, 0], ['#F4C542', 1, 0], ['#4A7BD0', 2, 0], ['#6BB36B', 0, 1], ['#8E6CC5', 1, 1], ['#F2784B', 2, 1]].map(([c, i, j]) => circ(16.5 + i * 18.5, 46.5 + j * 21, 7.6, c)).join('') + brush(80, 46, 14, '#4A7BD0') },
  klippbild: { w: 'en klippbild', m: 'papper, sax och lim', a: () => paper(F('M16,60 L34,34 L52,60 Z', '#D9534F') + R(20, 60, 28, 22, '#F4C542', 0) + R(30, 66, 9, 16, '#4A7BD0', 0) + F('M64,30 l5,10 l11,1 l-8,8 l2,11 l-10,-5 l-10,5 l2,-11 l-8,-8 l11,-1 Z', '#8E6CC5') + F('M58,80 L70,62 L88,80 Z', '#6BB36B'), '#FBF3E2'), pics: ['classroom/paper', 'classroom/scissors', 'classroom/glue'] },
  lera: { w: 'en figur av lera', m: 'lera', a: () => E(50, 88, 38, 6, '#E6DBC6', 0) + F('M22,84 Q14,58 34,52 Q30,34 44,30 Q42,20 50,20 Q58,20 56,30 Q70,34 66,52 Q86,58 78,84 Z', '#C1663B', 2.2) + circ(43, 40, 2.4, '#3A3530') + circ(57, 40, 2.4, '#3A3530') + L('M44,47 q6,5 12,0', OUT, 2) + L('M34,66 q-6,8 2,14 M66,66 q6,8 -2,14', '#8A4526', 2.4), b: () => F('M10,72 Q6,50 26,46 Q36,34 54,40 Q78,36 88,56 Q94,76 74,80 H26 Q12,80 10,72 Z', '#C1663B', 2.2) + L('M26,58 q10,-7 20,-2 M56,54 q12,-3 18,6', '#8A4526', 2.6) + circ(80, 82, 9, '#C1663B') },
  tryck: { w: 'ett potatistryck', m: 'potatis och färg', a: () => paper([[24, 32, '#D9534F'], [50, 32, '#F4C542'], [76, 32, '#D9534F'], [24, 66, '#F4C542'], [50, 66, '#D9534F'], [76, 66, '#F4C542']].map(([x, y, c]) => F(`M${x},${y - 11} l3.4,7 l7.8,0.8 l-5.6,5.4 l1.6,7.6 l-7.2,-3.8 l-7.2,3.8 l1.6,-7.6 l-5.6,-5.4 l7.8,-0.8 Z`, c, 0)).join('')), b: () => F('M8,54 Q8,36 30,36 Q50,36 50,56 Q48,78 28,78 Q8,76 8,54 Z', '#D8B06A', 2) + E(29, 57, 14, 15, '#F6E9BE', 1.4) + F('M29,48 l2.8,5.6 l6.2,0.7 l-4.5,4.3 l1.2,6 l-5.7,-3 l-5.7,3 l1.2,-6 l-4.5,-4.3 l6.2,-0.7 Z', '#D9534F', 1.2) + R(60, 46, 32, 34, '#F7F4EE', 4, 2) + `<rect x="62" y="56" width="28" height="22" rx="3" fill="#D9534F"/>` + E(76, 47, 16, 5, '#D9534F', 1.8) },
  halsband: { w: 'ett halsband', m: 'pärlor och snöre', pica: 'accessories/necklace', b: () => L('M10,26 q20,-16 34,2 t34,-2 q12,-4 14,8', '#8B5E3C', 3.4) + [[20, 56, '#D9534F'], [38, 66, '#F4C542'], [56, 54, '#4A7BD0'], [74, 64, '#6BB36B'], [28, 80, '#8E6CC5'], [48, 84, '#F2784B'], [68, 82, '#D9534F'], [86, 50, '#F4C542']].map(([x, y, c]) => circ(x, y, 8, c) + `<circle cx="${x}" cy="${y}" r="2.2" fill="${OUT}"/>`).join('') },
  tofs: { w: 'en garnboll', m: 'garn', a: () => circ(50, 54, 30, '#4A7BD0') + Array.from({ length: 26 }, (_, i) => { const a = (i / 26) * Math.PI * 2; return L(`M${f1(50 + 12 * Math.cos(a))},${f1(54 + 12 * Math.sin(a))} L${f1(50 + (35 + (i % 3) * 3) * Math.cos(a))},${f1(54 + (35 + (i % 3) * 3) * Math.sin(a))}`, i % 2 ? '#7EA2E6' : '#2F5BB0', 3.6); }).join('') + L('M50,22 Q54,8 62,5', '#2F5BB0', 3), b: () => circ(48, 54, 34, '#4A7BD0') + L('M20,42 Q48,24 78,40 M16,56 Q48,36 82,56 M20,70 Q48,50 78,68 M34,24 Q26,54 42,86 M58,23 Q70,54 56,87', '#2F5BB0', 2.6) + L('M76,76 Q92,84 88,96', '#4A7BD0', 4) },
  bat: { w: 'en träbåt', m: 'trä, hammare och spik', a: () => F('M8,62 H92 L78,86 H22 Z', '#C98F4C', 2.2) + L('M18,70 H84 M22,78 H80', '#9B6A35', 1.8) + R(47, 12, 6, 50, '#8B5E3C', 1) + F('M55,16 L84,54 H55 Z', '#FFFFFF', 2) + F('M45,22 L22,54 H45 Z', '#F6D9B0', 2), b: () => R(8, 62, 66, 12, '#C98F4C', 1, 2) + R(16, 78, 66, 12, '#D9A766', 1, 2) + `<g transform="translate(34 34) rotate(-38)">` + R(-4, -6, 8, 44, '#C8344B', 3, 1.8) + R(-18, -18, 34, 13, '#6E7780', 3, 1.8) + '</g>' + [[70, 18], [82, 26], [66, 38]].map(([x, y]) => L(`M${x - 5},${y} h10 M${x},${y} v18`, '#6E7780', 3)).join('') },
};
const work = (id, px) => sq(px, WORK[id].a());
const material = (id, px) => sq(px, WORK[id].b());

/* ================================================================ one big picture to talk about */
const crown = (x, y, r, season, night) => {
  const dim = (c) => (night ? { '#6BB36B': '#3E6F55', '#F3B9CF': '#8C7FA0', '#E08A3C': '#7C5B52', '#D9534F': '#6E4A56', '#F4C542': '#8B7A58' }[c] || c : c);
  if (season === 'vinter') return L(`M${x},${y + r * 0.9} V${y - r * 0.6} M${x},${y + r * 0.3} L${x - r * 0.8},${y - r * 0.5} M${x},${y + r * 0.1} L${x + r * 0.8},${y - r * 0.6} M${x - r * 0.42},${y - r * 0.12} L${x - r * 0.5},${y - r * 0.8} M${x + r * 0.42},${y - r * 0.26} L${x + r * 0.4},${y - r * 0.95}`, '#7A5230', r * 0.13) + L(`M${x - r * 0.82},${y - r * 0.6} L${x - r * 0.3},${y - r * 0.08} M${x + r * 0.82},${y - r * 0.7} L${x + r * 0.3},${y - r * 0.24}`, '#FFFFFF', r * 0.09);
  const main = { sommar: '#6BB36B', var: '#F3B9CF', host: '#E08A3C' }[season];
  const spots = { sommar: '#4F9A54', var: '#FFFFFF', host: '#D9534F' }[season];
  return [[0, 0, 0.72], [-0.6, 0.25, 0.52], [0.6, 0.22, 0.54], [-0.32, -0.42, 0.52], [0.36, -0.42, 0.54]].map(([a, b, q]) => circ(x + a * r, y + b * r, q * r, dim(main))).join('') + `<circle cx="${x}" cy="${y}" r="${f1(r * 0.7)}" fill="${dim(main)}"/>` + [[-0.5, 0.1], [0.1, -0.3], [0.5, 0.2], [-0.1, 0.35], [0.35, -0.5], [-0.35, -0.5], [0.72, -0.05]].map(([a, b]) => `<circle cx="${f1(x + a * r)}" cy="${f1(y + b * r)}" r="${f1(r * 0.1)}" fill="${dim(spots)}"/>`).join('');
};
const tree = (x, y, r, season, night) => R(x - r * 0.13, y - r * 1.2, r * 0.26, r * 1.2, night ? '#54433C' : '#8B5E3C', 0, 1.6) + crown(x, y - r * 1.75, r, season, night);
const treeSign = (season, px) => sq(px, `<rect x="2" y="2" width="96" height="96" rx="12" fill="${season === 'vinter' ? '#CFE6F3' : '#EAF5FA'}"/><path d="M2,82 H98 V86 Q98,98 86,98 H14 Q2,98 2,86 Z" fill="${{ vinter: '#FFFFFF', var: '#BFE0A8', sommar: '#8CC47A', host: '#D9C08A' }[season]}"/>` + tree(50, 86, 27, season));
const fir = (x, y, h, night) => R(x - h * 0.05, y - h * 0.16, h * 0.1, h * 0.16, '#7A5230', 0, 1.4) + [0, 1, 2].map((i) => F(`M${f1(x)},${f1(y - h + i * h * 0.2)} L${f1(x + h * (0.17 + i * 0.06))},${f1(y - h * 0.62 + i * h * 0.24)} H${f1(x - h * (0.17 + i * 0.06))} Z`, night ? '#2F5A4A' : '#3F8F5A')).join('');
const redHouse = (x, y, lit, night) => R(x, y - 74, 110, 74, night ? '#7A3A38' : '#B5413A', 0, 2) + F(`M${x - 10},${y - 74} L${x + 55},${y - 122} L${x + 120},${y - 74} Z`, night ? '#3F4450' : '#5B6068', 2) + `<rect x="${x}" y="${y - 74}" width="6" height="74" fill="#FFFFFF"/><rect x="${x + 104}" y="${y - 74}" width="6" height="74" fill="#FFFFFF"/>` + [16, 72].map((q) => R(x + q, y - 56, 24, 24, lit ? '#FFE27A' : '#DDEFF5', 0, 2.4) + L(`M${x + q + 12},${y - 56} v24 M${x + q},${y - 44} h24`, '#FFFFFF', 2)).join('') + R(x + 46, y - 42, 20, 42, '#F4EBD9', 0, 2);
const umbrella = (x, y, r, c) => L(`M${x},${y - r} V${y + r * 0.55}`, '#5A5A5A', 3) + F(`M${x - r},${y} Q${x - r},${y - r} ${x},${y - r} Q${x + r},${y - r} ${x + r},${y} Q${x + r * 0.66},${y - r * 0.24} ${x + r * 0.33},${y} Q${x},${y - r * 0.24} ${x - r * 0.33},${y} Q${x - r * 0.66},${y - r * 0.24} ${x - r},${y} Z`, c, 1.8);
const SEASON = { vinter: 'vinter', var: 'vår', sommar: 'sommar', host: 'höst' };
const GROUND = { vinter: '#FFFFFF', var: '#BFE0A8', sommar: '#8CC47A', host: '#D9C08A' };
/** the place: garden (a red house), forest (firs), lake (water and a jetty); two children; what the season brings */
function sceneInner(o, VW, VH) {
  const { season, place, v = 0, mood = 'smile', focus = false, night = false, rain = false, kids = true, lit = false } = o, g = VH * 0.62;
  const sky = night ? '#34466B' : rain ? '#B9C6CF' : { vinter: '#DCEBF4', var: '#DDF0FA', sommar: '#C6E8F8', host: '#E9EEF0' }[season];
  const gr = night ? '#46604F' : rain ? '#9DB98A' : GROUND[season];
  let s = `<rect width="${VW}" height="${VH}" fill="${sky}"/>`;
  if (night) s += [[60, 40], [150, 66], [250, 30], [360, 58], [450, 26], [600, 74], [320, 96]].map(([x, y]) => `<circle cx="${x * VW / 660}" cy="${y * VH / 400}" r="2.6" fill="#FFF3C4"/>`).join('') + `<circle cx="${VW * 0.84}" cy="${VH * 0.16}" r="${VH * 0.075}" fill="#FFF3C4" stroke="${OUT}" stroke-width="1.4"/>`;
  else if (rain) s += [0.2, 0.52, 0.82].map((q) => F(`M${VW * q - 52},${VH * 0.17} q-6,-26 24,-26 q10,-26 38,-14 q30,-8 32,20 q22,4 12,20 Z`, '#8493A0', 1.8)).join('');
  else s += circ(VW * 0.84, VH * 0.16, VH * 0.075, '#F7C948') + (season === 'vinter' ? '' : Array.from({ length: 8 }, (_, i) => { const a = i * Math.PI / 4, r = VH * 0.075; return L(`M${f1(VW * 0.84 + (r + 6) * Math.cos(a))},${f1(VH * 0.16 + (r + 6) * Math.sin(a))} L${f1(VW * 0.84 + (r + 16) * Math.cos(a))},${f1(VH * 0.16 + (r + 16) * Math.sin(a))}`, '#F2B233', 3); }).join(''));
  s += `<path d="M0,${f1(g)} Q${VW * 0.3},${f1(g - 16)} ${VW * 0.6},${f1(g)} T${VW},${f1(g - 6)} V${VH} H0 Z" fill="${gr}"/>`;
  const u = VH / 400;
  if (place === 'garden') s += `<g transform="translate(${VW * 0.33} ${g + 14}) scale(${u * 1.15})">` + redHouse(0, 0, lit, night) + '</g>' + tree(VW * 0.13, g + 60 * u, 62 * u, season, night);
  if (place === 'forest') s += [[0.07, 1.0], [0.3, 0.92], [0.42, 1.06], [0.64, 0.96], [0.93, 1.02]].map(([q, k]) => fir(VW * q, g + 26 * u, 190 * u * k, night)).join('') + tree(VW * 0.19, g + 66 * u, 58 * u, season, night);
  if (place === 'lake') s += F(`M${VW * 0.4},${g + 8} Q${VW * 0.7},${g - 6} ${VW},${g + 6} V${VH * 0.84} Q${VW * 0.62},${VH * 0.86} ${VW * 0.4},${g + 8} Z`, night ? '#2F4F73' : season === 'vinter' ? '#CFE3EE' : '#7FC0E0', 1.8) + (season === 'vinter' ? L(`M${VW * 0.58},${g + 34} l34,10 M${VW * 0.76},${g + 24} l30,16`, '#FFFFFF', 3) : L(`M${VW * 0.56},${g + 26} q10,-6 20,0 t20,0 M${VW * 0.78},${g + 44} q10,-6 20,0 t20,0`, '#FFFFFF', 3)) + tree(VW * 0.14, g + 60 * u, 62 * u, season, night) + (() => { const yb = VH * 0.9, yt = g + 26 * u, x0 = VW * 0.63, x1 = VW * 0.75, a0 = VW * 0.665, a1 = VW * 0.72, at2 = (q) => [a0 + (x0 - a0) * q, a1 + (x1 - a1) * q, yt + (yb - yt) * q]; return [0.02, 0.4, 0.75].map((q) => { const [l, rr, y] = at2(q); return [l, rr].map((x) => R(x - 3.4 * u, y - 4 * u, 6.8 * u, (15 + 12 * q) * u, night ? '#4A3A33' : '#7A5230', 1, 1.2)).join(''); }).join('') + F(`M${f1(x0)},${f1(yb)} L${f1(a0)},${f1(yt)} H${f1(a1)} L${f1(x1)},${f1(yb)} Z`, night ? '#6B554A' : '#C98F4C', 1.8) + [0.14, 0.3, 0.46, 0.62, 0.8].map((q) => { const [l, rr, y] = at2(q); return L(`M${f1(l)},${f1(y)} H${f1(rr)}`, night ? '#4A3A33' : '#8B5E3C', 1.6); }).join(''); })();
  // what the season brings, on the ground in front
  const y0 = VH * 0.93, sc = 0.9 * u;
  if (season === 'vinter' && !night) s += at(VW * 0.87, y0, `<g transform="scale(${sc})">` + circ(0, -24, 26, '#FFFFFF') + circ(0, -62, 19, '#FFFFFF') + circ(0, -92, 14, '#FFFFFF') + `<circle cx="-5" cy="-95" r="2" fill="${OUT}"/><circle cx="5" cy="-95" r="2" fill="${OUT}"/><path d="M0,-91 l17,3 l-17,3 Z" fill="#F2784B" stroke="${OUT}" stroke-width="1"/>` + L('M-18,-66 L-38,-84 M18,-66 L38,-84', '#7A5230', 3) + '</g>');
  if (season === 'var') s += [[0.045, 0.9, 1], [0.09, 0.955, 0], [0.15, 0.93, 1], [0.215, 0.965, 0], [0.8, 0.95, 1], [0.85, 0.9, 0], [0.9, 0.955, 1], [0.95, 0.91, 0]].map(([a, b, blue]) => { const x = VW * a, y = VH * b, r = 8.4 * u, c = blue ? '#5B7FD6' : '#FFFFFF', n = 6; return [-9, 9].map((d) => `<ellipse cx="${f1(x + d * u)}" cy="${f1(y + 1)}" rx="${f1(9 * u)}" ry="${f1(4.6 * u)}" fill="${blue ? '#4F7F4A' : '#6FA85C'}" stroke="${OUT}" stroke-width="1"/>`).join('') + L(`M${f1(x)},${f1(y)} v${f1(-18 * u)}`, blue ? '#7A5A4A' : '#4F9A54', 2.4) + Array.from({ length: n }, (_, i) => { const t = i * 2 * Math.PI / n; return `<ellipse cx="${f1(x + r * 0.78 * Math.cos(t))}" cy="${f1(y - 25 * u + r * 0.78 * Math.sin(t))}" rx="${f1(r * 0.62)}" ry="${f1(r * 0.42)}" transform="rotate(${i * 360 / n} ${f1(x + r * 0.78 * Math.cos(t))} ${f1(y - 25 * u + r * 0.78 * Math.sin(t))})" fill="${c}" stroke="${OUT}" stroke-width="1"/>`; }).join('') + `<circle cx="${f1(x)}" cy="${f1(y - 25 * u)}" r="${f1(r * 0.36)}" fill="${blue ? '#F7F4EE' : '#F4C542'}" stroke="${OUT}" stroke-width="0.8"/>`; }).join('');
  if (season === 'host') s += [[0.04, 0.88], [0.1, 0.94], [0.17, 0.88], [0.24, 0.95], [0.3, 0.9], [0.72, 0.95], [0.8, 0.9], [0.95, 0.94]].map(([a, b], i) => `<ellipse cx="${f1(VW * a)}" cy="${f1(VH * b)}" rx="${f1(9 * u)}" ry="${f1(5 * u)}" transform="rotate(${i * 40} ${f1(VW * a)} ${f1(VH * b)})" fill="${['#D9534F', '#E08A3C', '#F4C542'][i % 3]}" stroke="${OUT}" stroke-width="1.2"/>`).join('') + at(VW * 0.88, y0, `<g transform="scale(${sc})">` + R(-7, -26, 14, 26, '#F6EBD2', 4) + F('M-28,-24 Q-26,-54 0,-54 Q26,-54 28,-24 Z', '#A8683A', 2) + '</g>');
  if (season === 'sommar' && !night && !rain) s += at(VW * 0.88, y0 - 8, `<g transform="scale(${sc})">` + circ(0, -18, 24, '#FFFFFF') + `<path d="M0,-42 A24,24 0 0 1 24,-18 L0,-18 Z M0,6 A24,24 0 0 1 -24,-18 L0,-18 Z" fill="#D9534F"/>` + `<circle cx="0" cy="-18" r="24" fill="none" stroke="${OUT}" stroke-width="1.8"/></g>`);
  if (kids) {
    const warm = season === 'vinter' || season === 'host', hs = u * 1.75;
    const A = { ...look(v), top: 'red' }, B2 = { ...look(v + 3) }; if (B2.top === 'red') B2.top = 'blue';
    const c1 = warm || rain ? { coat: 'red' } : {}, c2 = warm || rain ? { coat: B2.top === 'orange' ? 'teal' : B2.top } : {};
    // focus: the child in red stands near and large; the other one is far away and turns its back
    const X = place === 'lake' ? (focus ? [0.38, 0.53] : [0.3, 0.46]) : focus ? [0.62, 0.79] : [0.5, 0.68], legs = season === 'sommar' && !rain ? 'shorts' : 'pants', s1 = focus ? u * 3 : hs, s2 = focus ? u * 1.25 : hs;
    const p1 = person({ age: 'child', ...A, ...c1, bottom: legs, x: VW * X[0], y: VH * (focus ? 0.975 : 0.95), s: s1, mood, ...(mood === 'sad' ? { tear: true, la: [-3, 9, -2, 18], ra: [3, 9, 2, 18] } : rain ? { ra: [6, -4, 7, -12] } : { ra: [9, 2, 15, -6] }) });
    s += person({ age: 'child', ...B2, ...c2, bottom: legs, x: VW * X[1], y: VH * (focus ? 0.86 : 0.95), s: s2, mood: 'smile', back: focus }).svg + p1.svg;
    if (mood === 'sad') { const h = p1.head(); s += [-1, 1].map((d) => L(`M${f1(h.x + d * h.r * 0.6)},${f1(h.y - h.r * 0.1)} L${f1(h.x + d * h.r * 0.2)},${f1(h.y - h.r * 0.32)}`, '#4A3024', h.r * 0.13)).join(''); }
    if (rain) s += umbrella(VW * X[0] + 21 * hs * 0.72, VH * 0.95 - 78 * hs, 34 * hs * 0.8, '#F4C542');
  }
  if (rain) s += Array.from({ length: 46 }, (_, i) => { const x = ((i * 0.7549) % 1) * VW, y = VH * 0.22 + ((i * 0.5698) % 1) * VH * 0.68; return L(`M${f1(x)},${f1(y)} l-6,20`, '#2F6F9E', 4); }).join('') + E(VW * 0.27, VH * 0.93, VW * 0.09, VH * 0.022, '#8FB9D0', 1.4);
  return s;
}
const bigScene = (o, w, h) => svg(w, h, `0 0 660 ${f1(660 * h / w)}`, sceneInner(o, 660, 660 * h / w));

/* ================================================================ film frames and games */
const frameStrip = (w, h, inner) => { const n = Math.floor(w / 20); return `<div data-svk-frame="1" style="width:${w}px;height:${h}px;position:relative;background:#3A3530;border-radius:5px;line-height:0"><div style="position:absolute;left:0;top:0">${svg(w, h, `0 0 ${w} ${h}`, Array.from({ length: n }, (_, i) => `<rect x="${f1((i + 0.5) * (w / n) - 4)}" y="3" width="8" height="6" rx="1.4" fill="#FFFFFF"/><rect x="${f1((i + 0.5) * (w / n) - 4)}" y="${h - 9}" width="8" height="6" rx="1.4" fill="#FFFFFF"/>`).join(''))}</div><div style="position:absolute;left:4px;top:12px">${inner(w - 8, h - 24)}</div></div>`; };
/** t = 0 … 1: how far the thing has come; everything else in the frame stands still */
const FILM = {
  snigel: { w: 'Snigeln kryper från stenen till bladet.', draw: (t) => (H) => [meadow(H) + F(`M10,${f1(H - 16)} Q12,${f1(H - 62)} 44,${f1(H - 62)} Q74,${f1(H - 58)} 78,${f1(H - 16)} Z`, '#9AA0A6', 2), [['spring/leaf', 232, H - 84, 62], ['forest creatures/snail', 40 + t * 150, H - 84, 74, true]]] },
  bat: { w: 'Båten seglar från bryggan till ön.', draw: (t) => (H) => [`<rect width="300" height="${f1(H)}" fill="#EAF5FA"/><rect y="${f1(H * 0.6)}" width="300" height="${f1(H * 0.4)}" fill="#8FCBE6"/>` + R(0, H * 0.6 - 6, 58, 9, '#B07A4E', 1) + R(10, H * 0.6 + 3, 7, 30, '#8B5E3C', 0) + R(42, H * 0.6 + 3, 7, 30, '#8B5E3C', 0) + F(`M232,${f1(H * 0.62)} Q264,${f1(H * 0.62 - 36)} 300,${f1(H * 0.62 - 20)} V${f1(H * 0.64)} Z`, '#8CC47A', 2) + fir(272, H * 0.62 - 22, 58), [['vehicles/sailboat', 42 + t * 120, H * 0.62 - 74, 84]]] },
  boll: { w: 'Bollen rullar nedför backen in i målet.', draw: (t) => (H) => { const y0 = H * 0.42, y1 = H - 22, x = 30 + t * 218, yy = y0 + (y1 - y0) * Math.min(1, x / 200); return `<rect width="300" height="${f1(H)}" fill="#EAF5FA"/><path d="M0,${f1(y0)} L200,${f1(y1)} H300 V${f1(H)} H0 Z" fill="#BFE0A8" stroke="${OUT}" stroke-width="1.8"/>` + L(`M226,${f1(y1)} V${f1(y1 - 62)} H292 V${f1(y1)}`, '#FFFFFF', 7) + L(`M226,${f1(y1)} V${f1(y1 - 62)} H292 V${f1(y1)}`, OUT, 2) + L([240, 254, 268, 281].map((q) => `M${q},${f1(y1 - 60)} V${f1(y1)}`).join(' ') + [46, 31, 16].map((q) => ` M228,${f1(y1 - q)} H290`).join(''), '#A8B2BA', 1.4) + circ(x, yy - 17, 16, '#D9534F') + `<path d="M${f1(x - 15)},${f1(yy - 20)} Q${f1(x)},${f1(yy - 10)} ${f1(x + 15)},${f1(yy - 20)}" fill="none" stroke="#FFFFFF" stroke-width="4"/>`; } },
  mus: { w: 'Musen springer från hålet till osten.', draw: (t) => (H) => [room(H) + F(`M6,${f1(H - 34)} V${f1(H - 74)} Q6,${f1(H - 100)} 32,${f1(H - 100)} Q58,${f1(H - 100)} 58,${f1(H - 74)} V${f1(H - 34)} Z`, '#4A3A30', 2), [['breakfast/cheese', 230, H - 82, 66], ['farm animals/mouse', 24 + t * 142, H - 82, 70, true]]] },
};
const film = (id, t, w, h) => frameStrip(w, h, (a, b) => panel(a, b, FILM[id].draw(t)));
const bush = (x, y, k = 1) => [[-26, -14, 18], [0, -22, 24], [26, -14, 18], [-12, -8, 18], [14, -8, 18]].map(([a, b, r]) => circ(x + a * k, y + b * k, r * k, '#5FAF5B')).join('') + `<rect x="${x - 34 * k}" y="${y - 14 * k}" width="${68 * k}" height="${14 * k}" fill="#5FAF5B"/>`;
const HIDE = [
  { id: 'blunda', say: 'En blundar och räknar vid trädet. De andra springer och gömmer sig.', draw: (v) => (H) => meadow(H) + R(48, H - 160, 34, 142, '#8B5E3C', 3, 2) + circ(64, H - 164, 44, '#6BB36B') + kid(v, { x: 66, y: H - 14, s: 1.3, back: true, la: [-3, -7, 6, -15], ra: [3, -7, -6, -15] }) + kid(v + 1, { x: 172, y: H - 16, s: 1.1, turn: 1, la: [-12, 0, -17, 7], ra: [12, -2, 17, -8], ll: [-10, 8, -19, 14], rl: [8, 9, 11, 21] }) + kid(v + 2, { x: 246, y: H - 18, s: 1.1, turn: 1, la: [-12, 0, -17, 7], ra: [12, -2, 17, -8], ll: [-10, 8, -19, 14], rl: [8, 9, 11, 21] }) },
  { id: 'ropa', say: 'Den som räknade vänder sig om och ropar: Nu kommer jag!', draw: (v) => (H) => meadow(H) + R(48, H - 160, 34, 142, '#8B5E3C', 3, 2) + circ(64, H - 164, 44, '#6BB36B') + kid(v, { x: 118, y: H - 14, s: 1.35, mood: 'open', la: [-9, -4, -10, -14], ra: [9, -4, 10, -14] }) + L(`M150,${f1(H - 100)} l16,-8 M152,${f1(H - 88)} h18 M150,${f1(H - 76)} l16,8`, T.coral, 4) + kid(v + 1, { x: 238, y: H - 24, s: 1.0 }) + bush(238, H - 12, 1.25) },
  { id: 'leta', say: 'Den som räknade går runt och letar.', draw: (v) => (H) => meadow(H) + kid(v + 1, { x: 236, y: H - 24, s: 1.0 }) + bush(236, H - 12, 1.25) + kid(v, { x: 92, y: H - 14, s: 1.35, turn: 1, ra: [9, -8, 4, -15], ll: [-5, 11, -10, 21], rl: [6, 11, 9, 21] }) + L(`M40,${f1(H - 12)} h1 M56,${f1(H - 8)} h1 M22,${f1(H - 8)} h1`, '#7A8F66', 6) },
  { id: 'hittad', say: 'Hittad! Nu får någon annan räkna.', draw: (v) => (H) => meadow(H) + bush(254, H - 12, 0.95) + kid(v, { x: 96, y: H - 14, s: 1.35, turn: 1, mood: 'smile', ra: [9, 0, 18, -3] }) + kid(v + 1, { x: 196, y: H - 14, s: 1.3, mood: 'smile', la: [-7, -8, -9, -18], ra: [7, -8, 9, -18] }) },
];
const hide = (id, w, h, v) => panel(w, h, HIDE.find((x) => x.id === id).draw(v));

/* ================================================================ whole and half */
/** a food or a shape cut by a line; off = 0 in the middle, else how far the cut is moved (a third of the way out) */
const CUT = {
  pannkaka: { w: 'pannkakan', s: () => circ(50, 50, 42, '#E9B65C') + '<circle cx="50" cy="50" r="36" fill="#F6D48A"/>', o: () => circ(50, 50, 42, '#FFFFFF'), R: 42, round: true },
  pizza: { w: 'pizzan', s: () => circ(50, 50, 42, '#D99A4E') + '<circle cx="50" cy="50" r="35" fill="#F5C542"/>' + [[34, 36], [62, 30], [68, 58], [40, 66], [52, 48], [26, 54]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" fill="#C8344B"/>`).join(''), R: 42, round: true },
  smorgas: { w: 'smörgåsen', s: () => R(10, 14, 80, 72, '#C98F4C', 10, 2) + '<rect x="16" y="20" width="68" height="60" rx="6" fill="#F5DE9A"/>', o: () => R(10, 14, 80, 72, '#FFFFFF', 0, 2), R: 40, rect: [10, 14, 80, 72] },
  choklad: { w: 'chokladkakan', s: () => R(6, 24, 88, 52, '#7A4A2A', 3, 2) + [28, 50, 72].map((x) => L(`M${x},27 V73`, '#5E3720', 1.6)).join('') + L('M9,50 H91', '#5E3720', 1.6), R: 44, rect: [6, 24, 88, 52] },
  ost: { w: 'ostskivan', s: () => R(14, 14, 72, 72, '#F5B83D', 3, 2) + [[34, 34, 6], [66, 62, 7], [62, 30, 4], [32, 68, 5]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#E09E2A"/>`).join(''), o: () => R(14, 14, 72, 72, '#FFFFFF', 0, 2), R: 36, rect: [14, 14, 72, 72] },
  kaka: { w: 'kakan', s: () => circ(50, 50, 40, '#C98F4C') + [[34, 36], [58, 32], [66, 56], [42, 62], [52, 48]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4.4" fill="#5E3720"/>`).join(''), R: 40, round: true },
};
const OUTL = { cirkel: { s: () => E(50, 50, 42, 42, '#FFFFFF', 2.4), round: true, R: 42 }, kvadrat: { s: () => R(12, 12, 76, 76, '#FFFFFF', 0, 2.4), rect: [12, 12, 76, 76] }, rektangel: { s: () => R(6, 24, 88, 52, '#FFFFFF', 0, 2.4), rect: [6, 24, 88, 52] }, oval: { s: () => E(50, 50, 45, 30, '#FFFFFF', 2.4), oval: [45, 30] } };
/** cut: 'v' | 'h' | 'd'; off: share of the half width the cut lies away from the middle (0 = two equal parts) */
function cutLine(sh, cut, off) {
  let a, b;
  if (sh.round || sh.oval) {
    const rx = sh.oval ? sh.oval[0] : sh.R, ry = sh.oval ? sh.oval[1] : sh.R;
    if (cut === 'd' && sh.round) { const n = Math.sqrt(1 - off * off) * rx, d = off * rx, k = Math.SQRT1_2; a = [50 + d * k - n * k, 50 + d * k + n * k]; b = [50 + d * k + n * k, 50 + d * k - n * k]; }
    else if (cut === 'h') { const y = 50 + off * ry, hx = Math.sqrt(1 - off * off) * rx; a = [50 - hx, y]; b = [50 + hx, y]; }
    else { const x = 50 + off * rx, hy = Math.sqrt(1 - off * off) * ry; a = [x, 50 - hy]; b = [x, 50 + hy]; }
  } else {
    const [x, y, w, h] = sh.rect;
    if (cut === 'h') { const q = y + h / 2 + off * h / 2; a = [x, q]; b = [x + w, q]; }
    else if (cut === 'd') { a = [x + Math.max(0, off) * w * 0.9, y]; b = off ? [x + w, y + h * 0.45] : [x + w, y + h]; }
    else { const q = x + w / 2 + off * w / 2; a = [q, y]; b = [q, y + h]; }
  }
  return `<path d="M${f1(a[0])},${f1(a[1])} L${f1(b[0])},${f1(b[1])}" stroke="#FFFFFF" stroke-width="7"/><path d="M${f1(a[0])},${f1(a[1])} L${f1(b[0])},${f1(b[1])}" stroke="${OUT}" stroke-width="2.6"/>`;
}
const cutFood = (id, cut, off, px) => sq(px, CUT[id].s() + cutLine(CUT[id], cut, off));
const cutShape = (id, cut, off, px) => sq(px, OUTL[id].s() + cutLine(OUTL[id], cut, off).replace('#FFFFFF" stroke-width="7"', '#FFFFFF" stroke-width="0"'));
const emptyPlate = (w, h) => svg(w, h, '0 0 120 60', E(60, 30, 57, 27, '#F7F4EE', 2) + E(60, 30, 40, 18, '#FFFFFF', 1));
/** a die with n pips; n = 0: an empty die to draw the roll in */
const die = (n, px) => sq(px, R(8, 8, 84, 84, '#FFFFFF', 16, 4) + ({ 0: [], 1: [[50, 50]], 2: [[30, 30], [70, 70]], 3: [[28, 28], [50, 50], [72, 72]], 4: [[30, 30], [70, 30], [30, 70], [70, 70]], 5: [[28, 28], [72, 28], [50, 50], [28, 72], [72, 72]], 6: [[30, 26], [70, 26], [30, 50], [70, 50], [30, 74], [70, 74]] }[n]).map(([x, y]) => `<circle cx="${x}" cy="${y}" r="8.6" fill="${OUT}"/>`).join(''));

/* ================================================================ children on the move (inside and outside) */
const MOVE = {
  hoppa: { w: 'hoppa', d: (H, v) => room(H, 26) + kid(v, { x: 150, y: H - 40, s: 1.55, la: [-8, -8, -11, -18], ra: [8, -8, 11, -18], ll: [-6, 8, -4, 16], rl: [6, 8, 4, 16] }) + L(`M112,${f1(H - 16)} h20 M168,${f1(H - 16)} h20 M130,${f1(H - 26)} v-8 M170,${f1(H - 26)} v-8`, T.coral, 4) },
  klappa: { w: 'klappa', d: (H, v) => room(H, 26) + kid(v, { x: 150, y: H - 12, s: 1.7, la: [-7, 7, 6.6, 7], ra: [7, 7, -5.4, 6] }) + L(`M118,${f1(H - 84)} l-12,-6 M182,${f1(H - 84)} l12,-6 M116,${f1(H - 72)} h-13 M184,${f1(H - 72)} h13`, T.coral, 4) },
  stampa: { w: 'stampa', d: (H, v) => room(H, 26) + kid(v, { x: 150, y: H - 14, s: 1.65, la: [-9, 5, -12, 15], ra: [9, 5, 12, 15], ll: [-9, 3, -9, 14] }) + L(`M104,${f1(H - 12)} l-12,-8 M106,${f1(H - 24)} l-10,-10 M118,${f1(H - 8)} h-14`, T.coral, 4) },
  lov: { w: 'hoppa i lövhögen', d: (H, v) => meadow(H, 40, '#EEF1F0', '#D9C08A') + kid(v, { x: 150, y: H - 54, s: 1.4, coat: 'teal', la: [-10, -7, -15, -15], ra: [10, -7, 15, -15], ll: [-7, 7, -6, 15], rl: [7, 7, 6, 15] }) + Array.from({ length: 40 }, (_, i) => { const x = 74 + ((i * 41) % 152), y = H - 10 - ((i * 23) % 100) / 100 * 36 * (1 - Math.abs(x - 150) / 90); return `<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="10" ry="5.6" transform="rotate(${(i * 47) % 180} ${f1(x)} ${f1(y)})" fill="${['#D9534F', '#E08A3C', '#F4C542'][i % 3]}" stroke="${OUT}" stroke-width="1.2"/>`; }).join('') },
  sno: { w: 'kasta en snöboll mot trädstammen', d: (H, v) => meadow(H, 40, '#DCEBF4', '#FFFFFF') + R(236, 0, 38, H - 26, '#8B5E3C', 0, 2) + circ(250, H - 96, 11, '#FFFFFF') + circ(262, H - 76, 7, '#FFFFFF') + kid(v, { x: 78, y: H - 14, s: 1.6, coat: 'red', turn: 1, ra: [10, -4, 18, -10] }) + circ(150, H - 104, 9, '#FFFFFF') + L(`M118,${f1(H - 98)} h16 M122,${f1(H - 108)} h12`, '#8FA6B5', 3) },
  pol: { w: 'kliva över pölen', d: (H, v) => meadow(H, 40, '#E4EDF2', '#BFE0A8') + E(152, H - 17, 62, 11, '#7FB4D4', 2) + kid(v, { x: 150, y: H - 24, s: 1.6, coat: 'yellow', la: [-10, 2, -17, 4], ra: [10, 2, 17, 4], ll: [-14, 7, -28, 21], rl: [14, 5, 28, 20], bottomColor: 'green' }) },
  spring: { w: 'springa runt trädet', d: (H, v) => meadow(H) + R(196, H - 130, 30, 112, '#8B5E3C', 0, 2) + circ(211, H - 134, 46, '#6BB36B') + E(200, H - 18, 86, 13, 'none', 0) + L(`M284,${f1(H - 24)} Q284,${f1(H - 8)} 204,${f1(H - 6)} Q150,${f1(H - 6)} 128,${f1(H - 12)}`, T.coral, 4, ' stroke-dasharray="9 8"') + kid(v, { x: 82, y: H - 18, s: 1.55, turn: -1, la: [-12, 0, -16, -7], ra: [12, 1, 17, 8], ll: [-8, 8, -11, 21], rl: [10, 8, 19, 13] }) },
};
/** inside there is one child in the middle: the picture shows only as much room as the child needs */
const move = (id, w, h, v) => { if (!['hoppa', 'klappa', 'stampa'].includes(id)) return panel(w, h, (H) => MOVE[id].d(H, v)); const vw = Math.max(170, Math.min(300, 160 * w / h)), H = vw * h / w; return `<div data-svk-panel="1" style="width:${w}px;height:${h}px;border-radius:7px;overflow:hidden;line-height:0">${svg(w, h, `${f1(150 - vw / 2)} 0 ${f1(vw)} ${f1(H)}`, MOVE[id].d(H, v))}</div>`; };

/* ================================================================ small signs */
const bulb = (px) => sq(px, L('M50,4 V12 M16,18 L22,24 M84,18 L78,24 M4,50 H12 M96,50 H88', '#F2B233', 4) + F('M50,16 Q78,18 78,46 Q78,58 66,68 V78 H34 V68 Q22,58 22,46 Q22,18 50,16 Z', '#FBE27A', 2.2) + R(37, 78, 26, 8, '#9AA4AE', 2) + R(41, 86, 18, 7, '#7D8790', 2));
const blocks10 = (w, h) => { const c = w / 5, r = h / 2; return svg(w, h, `0 0 ${w} ${h}`, Array.from({ length: 10 }, (_, i) => `<rect x="${f1((i % 5) * c + 1.2)}" y="${f1(Math.floor(i / 5) * r + 1.2)}" width="${f1(c - 2.4)}" height="${f1(r - 2.4)}" fill="#FFFFFF" stroke="${OUT}" stroke-width="2"/>`).join('')); };
const countSign = (kind, px) => sq(px, kind === 'alla' ? [[26, 32], [50, 32], [74, 32], [38, 62], [62, 62]].map(([x, y], i) => circ(x, y, 10, '#F2784B') + `<text x="${x}" y="${y + 5}" text-anchor="middle" font-family="'Baloo 2',cursive" font-weight="700" font-size="14" fill="#FFFFFF">${i + 1}</text>`).join('')
  : kind === 'vidare' ? R(8, 24, 40, 40, '#F2784B', 8, 2) + `<text x="28" y="54" text-anchor="middle" font-family="'Baloo 2',cursive" font-weight="700" font-size="30" fill="#FFFFFF">3</text>` + [[64, '4'], [86, '5']].map(([x, t]) => circ(x, 44, 10, '#2A9D8F') + `<text x="${x}" y="49" text-anchor="middle" font-family="'Baloo 2',cursive" font-weight="700" font-size="14" fill="#FFFFFF">${t}</text>`).join('') + L('M30,74 Q56,92 82,72 M82,72 l-10,0 M82,72 l-3,10', T.coral, 4)
    : R(8, 10, 66, 76, '#FFFFFF', 3, 2) + [[24, 30], [42, 30], [24, 50], [42, 50], [24, 70]].map(([x, y]) => L(`M${x},${y - 7} V${y + 7}`, '#4A7BD0', 4)).join('') + `<g transform="translate(74 66) rotate(28)">` + R(-5, -38, 10, 40, '#F4C542', 1, 1.8) + F('M-5,2 L0,14 L5,2 Z', '#F6D9B0') + '</g>');

module.exports = { GUMMA, GUBBE, T, OUT, svg, sq, look, kid, gumma, gubbe, barn, pancake, pancakePlate, turnip, both, seed, panel, TALE, talePanel, SIGN, sign, snowPile, football, chalk, litter, STEP, step, FAIR, fair, talkTwo, WORK, work, material, SEASON, treeSign, bigScene, FILM, film, frameStrip, HIDE, hide, CUT, OUTL, cutFood, cutShape, emptyPlate, die, MOVE, move, bulb, blocks10, countSign, src, person, umbrella };
