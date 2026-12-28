/**
 * _da-lit-k-art.js: the drawings of the Danish pages for the børnehaveklasse (batch da-lit-k, Daily Teaching System, 2026-12-28).
 * Scenes and things without words come from the Finnish, Norwegian, Swedish, Dutch and French sister batches; here stand the
 * things that carry words or belong to Denmark: names, book covers, the questions of the parts, a Danish keyboard, the pancake,
 * Danish games and Danish posters. Pure functions; library pictures are read only when a page is built.
 */
'use strict';
const FI = require('./_fi-lit-k-art.js');
const { NO, FA, A, T, OUT, sq, pics, floor } = FI;
const { R, E, L, F, circ, f1, wall, yard, ki } = FA;
const { P } = require('../../../data/literacy/da-lit-k.js');
/** the children of the batch and the figures of the kit */
const BARN = { Alma: 'lea', Freja: 'jeanne', Oscar: 'noe', Noah: 'malo', Amina: 'awa', Sofie: 'ines', Yusuf: 'karim' };
const HODE = (n, px) => FA.HEAD(BARN[n], px);
/** a child that says something: the head and an empty bubble */
const taler = (n, px, w = 1.55) => { const no = Object.keys(NO.BARN).find((k) => NO.BARN[k] === BARN[n]); return NO.taler(no, px, w); };
/** the cat and a thing: the place in words, and the plain place word */
const STED = Object.fromEntries(Object.entries({
  'foran-kasse': ['foran kassen', 'foran'], 'bak-kasse': ['bag kassen', 'bag'], 'mellom-kasse': ['mellem kasserne', 'mellem'], 'ved-kasse': ['ved siden af kassen', 'ved siden af'], 'paa-kasse': ['oppe på kassen', 'på'],
  'foran-tre': ['foran træet', 'foran'], 'bak-tre': ['bag træet', 'bag'], 'mellom-tre': ['mellem træerne', 'mellem'], 'ved-tre': ['ved siden af træet', 'ved siden af'],
  'under-bord': ['under bordet', 'under'], 'paa-bord': ['oppe på bordet', 'på'], 'under-stol': ['under stolen', 'under'], 'paa-stol': ['oppe på stolen', 'på'],
}).map(([id, [w, v]]) => [id, { w, v, d: NO.PLASS[id].d }]));
/** pictures that explain: the parts with a question for each; the points are those of the drawings */
const at = (thing, part) => NO.DELER[thing].deler[part].slice(0, 2);
const DELE = {
  cykel: { w: 'cykel', gen: 'cyklens', pic: 'toys/bicycle', deler: { styr: [...at('sykkel', 'styret'), 'Hvad holder du fast i, når du cykler?'], sadel: [...at('sykkel', 'setet'), 'Hvad sidder du på?'], pedal: [...at('sykkel', 'pedalen'), 'Hvad træder du på med foden?'], hjul: [...at('sykkel', 'hjulet'), 'Hvad ruller hen ad vejen?'] } },
  kat: { w: 'kat', gen: 'kattens', pic: 'animals/cat', deler: { øre: [...at('katt', 'øret'), 'Hvad hører katten med?'], øje: [...at('katt', 'øyet'), 'Hvad ser katten med?'], hale: [...at('katt', 'halen'), 'Hvad kan katten svinge med bagtil?'], pote: [...at('katt', 'poten'), 'Hvad går katten på?'] } },
  snegl: { w: 'snegl', gen: 'sneglens', pic: 'forest creatures/snail', deler: { hus: [...at('snegle', 'huset'), 'Hvad kan sneglen gemme sig inde i?'], følehorn: [...at('snegle', 'følehornet'), 'Hvad strækker sneglen ud fra hovedet?'], krop: [...at('snegle', 'kroppen'), 'Hvad glider hen ad jorden og efterlader et slimet spor?'] } },
  hytte: { w: 'træhus', gen: 'træhusets', pic: 'camping/cabin', deler: { tag: [...at('hytte', 'taket'), 'Hvad dækker hele huset og holder regnen ude?'], skorsten: [...at('hytte', 'pipa'), 'Hvor kommer røgen ud, når der er ild i brændeovnen?'], vindue: [...at('hytte', 'vinduet'), 'Hvor kan du kigge ud?'], dør: [...at('hytte', 'døra'), 'Hvor går du ind og ud?'] } },
};
/** the Danish letter keys: the Swedish drawing with Æ and Ø beside L (Å stands beside P in both) */
const SVB = require('../sv-b-art.js'), DAK = { Ö: 'Æ', Ä: 'Ø' };
const KB_ROWS = SVB.KB_ROWS.map((r) => r.map((b) => DAK[b] || b));
const tastatur = (px) => { const k = SVB.keyboard(px); return { ...k, svg: k.svg.replace(/"[ÖÄ]"|>[ÖÄ]</g, (m) => m[0] + DAK[m[1]] + m[2]).replace(/"skift"/g, '"shift"').replace(/"mellanslag"/g, '"mellemrum"') }; };
/** covers for the parts of a book */
const BOEGER = [{ title: 'Bjørnen Bo', pic: 'forest creatures/bear', bg: '#2A9D8F' }, { title: 'På Månen', pic: 'space/rocket', bg: '#4A5FA5' }];
const EN = (w, px) => pics('en-' + w, px, [[P(w), 22, 22, 56]], ''), FL = (w, px) => pics('fl-' + w, px, [[P(w), 2, 4, 46], [P(w), 52, 8, 46], [P(w), 6, 52, 46], [P(w), 53, 53, 46]], '');
const pathOf = (w) => (w.includes('=') ? w.slice(w.indexOf('=') + 1).replace(/^art:/, 'sachunterricht/').replace(/__/g, ' ') : P(w));
/** words of our own: a heap of snow; a police officer whose jacket says POLITI; a mouth for å between o and a */
const DAORD = {
  sne: (px) => sq(px, F('M4,88 Q10,62 30,60 Q40,38 60,48 Q82,46 86,66 Q97,72 96,88 Z', '#F4FAFD', 2.8) + L('M24,74 Q34,66 44,70 M58,62 Q68,58 76,66', '#BFD9E6', 2.4) + [[18, 26], [46, 16], [76, 24], [62, 36], [30, 42]].map(([x, y]) => L(`M${x - 6},${y} H${x + 6} M${x - 3},${y - 5.2} L${x + 3},${y + 5.2} M${x + 3},${y - 5.2} L${x - 3},${y + 5.2}`, '#6FB3D6', 2.2)).join('')),
  politi: (px) => FI.ORD.poliisi(px).replace('POLIISI', 'POLITI'),
};
const MUND = { aa2: (px) => FI.mond('oo', px).replace(/rx="20" ry="22"/, 'rx="25" ry="25"').replace(/rx="11" ry="13"/g, 'rx="16.5" ry="16.5"').replace(/m11-13/g, 'm16-16') };
/** a price says kr. */
const kr = (s) => s.replace(/font-size="(\d+(?:\.\d+)?)"([^>]*)>€</g, (m, a, b) => `font-size="${Math.round(a * 0.62)}"${b}>kr.<`);
/** the slice is dark rye bread; the bowl grows cress: thin stems with two round leaves */
const RUG = (s) => s.replace(/#F4DDB0/g, '#A8794E').replace(/#C98F4C/g, '#5F3B20');
const KARSE = (px) => sq(px, E(50, 91, 32, 4.5, '#00000016', 0) + [17, 24, 31, 38, 45, 52, 59, 66, 73, 80, 85].map((x, i) => { const y = 24 + (i % 3) * 5, t = x + (i % 2 ? 2 : -2); return L(`M${x},60 Q${x},${y + 16} ${t},${y}`, '#8FBF6A', 2.6) + E(t - 3.4, y - 1.4, 3.6, 2.4, '#4E9A47', 1) + E(t + 3.4, y - 1.4, 3.6, 2.4, '#4E9A47', 1); }).join('') + F('M12,56 H88 Q86,86 66,90 H34 Q14,86 12,56 Z', '#3D8DB5', 2.6));
const DRAWN = {
  ...FI.DRAWN,
  vaihe: (id, px) => (id === 'rai4' ? KARSE(px) : /^macka/.test(id) ? RUG(FI.DRAWN.vaihe(id, px)) : FI.DRAWN.vaihe(id, px)),
  ord: (id, px) => (DAORD[id] || FI.ORD[id])(px), mond: (id, px) => (MUND[id] || ((q) => FI.mond(id, q)))(px), media: (id, px) => kr(FI.DRAWN.media(id, px)), ruutu: (id, px) => kr(FI.DRAWN.ruutu(id, px)),
  barn: HODE, taler: (id, px) => taler(id, px, 1), en: EN, fl: FL,
  par: (id, px) => { const [x, y] = id.split('+').map(pathOf), q = Math.round(px * 0.8), im = (z) => (/^d:/.test(z) ? DRAWN[/^d:(\w+)-/.exec(z)[1]](z.replace(/^d:\w+-/, ''), q) : pics('par', q, [[z, 4, 4, 92]], '')); return FI.DRAWN.par ? `<div data-svk-panel="1" style="display:flex;align-items:center;gap:${Math.round(px * 0.06)}px;line-height:0">${im(x)}<span data-dk-box style="font-family:'Nunito',sans-serif;font-weight:800;font-size:${Math.round(px * 0.26)}px;line-height:1;color:${T.ink}">+</span>${im(y)}</div>` : ''; },
  plass: (id, px) => STED[id].d(px),
  boka: (id, px) => { const [, d, i] = /^(\w+?)(\d)$/.exec(id); return NO.zonder(FA.livre(d, BOEGER[i], Math.round(px * 0.84), px)); },
};
/** the Danish sledge run: the child wears a helmet (a scene of our own; the Norwegian one stays as it is) */
const { vk } = require('./_no-lit-k-art2.js')({ FA, A, T, OUT, sq, SCENE: {}, DRAWN: {} });
const kaelk = () => L('M-36,10 H34 Q46,10 47,-3', OUT, 5.6) + L('M-36,10 H34 Q46,10 47,-3', '#C8443C', 3) + [-24, 20].map((x) => R(x - 2.5, -4, 5, 14, '#8A5A2B', 0, 1.6)).join('') + R(-36, -10, 72, 7, '#C98F4C', 3, 2);
NO.SCENE['da-kaelk'] = (H) => [`<rect width="300" height="${f1(H)}" fill="#DCEBF4"/><path d="M0,${f1(H - 104)} L262,${f1(H - 12)} H300 V${f1(H)} H0 Z" fill="#FFFFFF"/>` + L(`M-4,${f1(H - 105.4)} L262,${f1(H - 12)} H304`, OUT, 1.4), ['winter/evergreen', 232, H - 92, 60],
  `<g data-nok-ting="kjelke-ned" data-dak-hjelm="1" transform="translate(138 ${f1(H - 64)}) rotate(19.4)">` + kaelk() + vk('ines', { hat: null, helmet: '#F4C542', x: -10, y: 16.4, s: 1.12, turn: 1, mood: 'open', lean: -8, la: [-7, -7, -10, -16], ra: [8, -7, 12, -16], ll: [10, -3, 22, 4], rl: [12, -5, 25, 2] }) + '</g>' +
  L(`M20,${f1(H - 112)} L62,${f1(H - 97)} M8,${f1(H - 94)} L52,${f1(H - 82)} M34,${f1(H - 132)} L70,${f1(H - 119)}`, T.coral, 4) + [[186, 34, 6], [198, 42, 4.4], [204, 28, 5], [176, 26, 3.6]].map(([x, y, r]) => circ(x, H - y, r, '#FFFFFF')).join('')];
FI.RAJA['da-kaelk'] = FI.RAJA['ake-ned'];
/** the big picture by the lake: a child AND a grown-up; focus: the child stands near, the grown-up on the grass behind it */
const soebillede = (o, w, h) => {
  const VH = 660 * h / w, u = VH / 400, i = o.v || 0, sommer = o.season === 'sommar', barn = { ...A.look(i), top: 'red' }, X = o.focus ? [0.38, 0.54] : [0.29, 0.46];
  const voksen = FA.adulte({ x: 660 * X[1], y: VH * (o.focus ? 0.86 : 0.95), s: u * (o.focus ? 1.3 : 1.75), top: 'teal', bottom: 'pants', turn: -1, mood: 'smile', ...(sommer ? {} : { coat: 'teal' }) });
  const b = A.person({ age: 'child', ...barn, ...(sommer ? {} : { coat: 'red' }), bottom: sommer ? 'shorts' : 'pants', x: 660 * X[0], y: VH * (o.focus ? 0.975 : 0.95), s: u * (o.focus ? 3 : 1.75), mood: 'smile', ra: [9, 2, 15, -6] }).svg;
  return A.bigScene({ ...o, kids: false }, w, h).replace(/<\/svg>(?![\s\S]*<\/svg>)/, () => `<g data-dak-voksen="1">${voksen}</g>` + b + '</svg>');
};
/** a fifth film: the bus comes to the bus stop, its front first (the picture is turned round) */
const BUSFILM = (t) => (H) => [`<rect width="300" height="${f1(H)}" fill="#EAF5FA"/><path d="M0,${f1(H - 62)} Q90,${f1(H - 78)} 180,${f1(H - 64)} T300,${f1(H - 66)} V${f1(H - 30)} H0 Z" fill="#BFE0A8"/><rect y="${f1(H - 34)}" width="300" height="34" fill="#9AA0A6"/>` + L([10, 70, 130, 190, 250].map((x) => `M${x},${f1(H - 9)} h30`).join(' '), '#FFFFFF', 3) + R(262, H - 100, 5, 68, '#6B7280', 0, 1.4) + R(248, H - 122, 33, 33, '#F4C542', 4, 2) + R(254, H - 115, 21, 15, '#3A3530', 3, 0) + R(256.5, H - 112.5, 4.6, 5, '#F4C542', 0, 0) + R(262.4, H - 112.5, 4.6, 5, '#F4C542', 0, 0) + R(268.3, H - 112.5, 4.6, 5, '#F4C542', 0, 0) + circ(259.5, H - 99, 2.6, '#3A3530') + circ(269.5, H - 99, 2.6, '#3A3530'), [['vehicles/bus', 4 + t * 146, H - 104, 92]]];
const film = (id, t, w, h) => (id === 'bus' ? A.frameStrip(w, h, (a, b) => A.panel(a, b, BUSFILM(t)).replace(/(<img[^>]*style=")/, '$1transform:scaleX(-1);')) : A.film(id, t, w, h));
/** a poster whose words stand on lines of our own, in a size that fits */
const plakatDa = (q, w, h) => { const s = NO.plakat(q.l ? { ...q, t: q.l.join('<br>') } : q, w, h); return q.l ? s.replace(/width:(\d+)px;height:(\d+)px;object-fit/, (m, a, b) => `width:${Math.round(a * 0.84)}px;height:${Math.round(b * 0.84)}px;object-fit`).replace(/font-size:(\d+)px/, (m, a) => `white-space:nowrap;font-size:${Math.max(12, Math.round(a * 0.86))}px`) : s; };
const scene = FI.scene, SCENE = NO.SCENE;
module.exports = { ...FI, FI, BARN, STED, DELE, KB_ROWS, tastatur, HODE, taler, BOEGER, DRAWN, scene, SCENE, ki, soebillede, film, plakatDa };
void A; void sq; void floor; void R; void E; void L; void F; void circ; void f1; void wall; void yard; void OUT;
