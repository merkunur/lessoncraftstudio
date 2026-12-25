/**
 * _fi-lit-k-art.js: the drawings of the Finnish pages for esiopetus (batch fi-lit-k, Daily Teaching System, 2026-12-24). Scenes and
 * things without words come from the Norwegian sister batch (_no-lit-k-art.js, which stands on the Swedish, Dutch and French ones).
 * Finnish here: every name and question on a drawing, the book covers, and things of our own: a jetty, an old storehouse, a tree
 * stump, rain trousers, a newspaper, a tin of paint, a goal, a sore throat, the number six, the sign of the library.
 * Pure functions; library pictures are read only when a page is built.
 */
'use strict';
const NO = require('./_no-lit-k-art.js');
const { FA, A, T, OUT, sq, pics, floor, WHITE } = NO;
const { R, E, L, F, circ, f1, wall, yard } = FA;
const { P } = require('../../../data/literacy/fi-lit-k.js');
/** the children of the batch and the figures of the kit */
const LAPSET = { Aino: 'lea', Venla: 'jeanne', Leo: 'noe', Eetu: 'malo', Amina: 'awa', Sofia: 'ines', Omar: 'karim' };
const HODE = (n, px) => FA.HEAD(LAPSET[n], px);
/** a child that says something: the head and an empty bubble */
const taler = (n, px, w = 1.55) => { const no = Object.keys(NO.BARN).find((k) => NO.BARN[k] === LAPSET[n]); return NO.taler(no, px, w); };

/** the cat and a thing: the place in words that already carry their case, and the plain place word */
const PAIKKA = Object.fromEntries(Object.entries({
  'foran-kasse': ['laatikon edessä', 'edessä'], 'bak-kasse': ['laatikon takana', 'takana'], 'mellom-kasse': ['laatikoiden välissä', 'välissä'], 'ved-kasse': ['laatikon vieressä', 'vieressä'], 'paa-kasse': ['laatikon päällä', 'päällä'],
  'foran-tre': ['puun edessä', 'edessä'], 'bak-tre': ['puun takana', 'takana'], 'mellom-tre': ['puiden välissä', 'välissä'], 'ved-tre': ['puun vieressä', 'vieressä'],
  'under-bord': ['pöydän alla', 'alla'], 'paa-bord': ['pöydän päällä', 'päällä'], 'under-stol': ['tuolin alla', 'alla'], 'paa-stol': ['tuolin päällä', 'päällä'],
}).map(([id, [w, v]]) => [id, { w, v, d: NO.PLASS[id].d }]));

/** pictures that explain: the parts with a question for each; the points are those of the drawings */
const at = (thing, part) => NO.DELER[thing].deler[part].slice(0, 2);
const OSAT = {
  pyora: { w: 'pyörä', gen: 'pyörän', pic: 'toys/bicycle', deler: { ohjaustanko: [...at('sykkel', 'styret'), 'Mistä pidät kiinni, kun pyöräilet?'], satula: [...at('sykkel', 'setet'), 'Minkä päällä istut?'], poljin: [...at('sykkel', 'pedalen'), 'Mitä painat jalalla?'], rengas: [...at('sykkel', 'hjulet'), 'Mikä pyörii maata pitkin?'] } },
  kissa: { w: 'kissa', gen: 'kissan', pic: 'animals/cat', deler: { korva: [...at('katt', 'øret'), 'Millä kissa kuulee?'], silmä: [...at('katt', 'øyet'), 'Millä kissa näkee?'], häntä: [...at('katt', 'halen'), 'Mitä kissa voi heiluttaa takanaan?'], tassu: [...at('katt', 'poten'), 'Millä kissa astuu maahan?'] } },
  kotilo: { w: 'kotilo', gen: 'kotilon', pic: 'forest creatures/snail', deler: { kuori: [...at('snegle', 'huset'), 'Minkä sisään kotilo voi vetäytyä?'], tuntosarvi: [...at('snegle', 'følehornet'), 'Mitä kotilo ojentaa päästään?'], vartalo: [...at('snegle', 'kroppen'), 'Mikä liukuu maata pitkin ja jättää limaisen jäljen?'] } },
  mokki: { w: 'mökki', gen: 'mökin', pic: 'camping/cabin', deler: { katto: [...at('hytte', 'taket'), 'Mikä pitää sateen ulkona?'], savupiippu: [...at('hytte', 'pipa'), 'Mistä savu tulee ulos, kun takassa on tuli?'], ikkuna: [...at('hytte', 'vinduet'), 'Mistä voit katsoa ulos?'], ovi: [...at('hytte', 'døra'), 'Mistä kuljet sisään ja ulos?'] } },
};

const vesi = '<rect x="2" y="54" width="96" height="42" rx="6" fill="#6FB3D6"/>' + L('M12,66 q6,-4 12,0 t12,0 M58,84 q6,-4 12,0 t12,0', '#FFFFFF', 2.2);
/** words the library has no picture of */
const ORD = {
  kvist: NO.ORD.kvist,
  /* the neck and the hole of a guitar: one string sounds */
  kitarankieli: (px) => sq(px, R(2, 26, 96, 48, '#E0A45C', 8, 2.4) + circ(68, 50, 19, '#5A3A22', 2.2) + R(2, 34, 40, 32, '#7A4E2B', 0, 2) + L('M14,34 V66 M28,34 V66', '#D9CBB0', 2) + L('M2,40 H98 M2,47 H98 M2,61 H98', '#F6F1E4', 1.6) + L('M2,54 Q50,60 98,54 M2,54 Q50,48 98,54', '#D9534F', 2.6) + L('M56,20 L62,8 M68,18 V5 M80,20 L74,8', '#D9534F', 2.6)),
  /* the ear of a cup: the handle */
  kupinkorva: (px) => sq(px, E(42, 88, 34, 5, '#00000016', 0) + L('M70,42 Q92,40 90,56 Q88,72 66,70', OUT, 13) + L('M70,42 Q92,40 90,56 Q88,72 66,70', '#F0784A', 8) + F('M10,30 H74 V70 Q74,88 56,88 H28 Q10,88 10,70 Z', '#EEF1F3', 2.6) + E(42, 30, 32, 7, '#D5DCE0', 2.4) + F('M84,8 L92,8 L92,22 L97,22 L88,33 L79,22 L84,22 Z', '#D9534F', 1.8)),
  /* a small foam mat to sit on outdoors */
  istuinalusta: (px) => sq(px, E(50, 82, 44, 6, '#00000016', 0) + F('M22,36 H78 L94,74 H6 Z', '#4E9BC9', 2.6) + F('M6,74 H94 V82 H6 Z', '#2F6F96', 2.6) + L('M30,46 H70 M26,55 H74 M22,64 H78', '#A9D3EA', 2.4)),
  /* the driver beside the bus, the nurse of the kindergarten with a teddy bear */
  kuski: (px) => pics('kuski', px, [['vehicles/bus', 38, 40, 62]], FA.person({ age: 'adult', skin: 's3', hair: 'short', hairColor: 'black', top: 'blue', bottomColor: 'navy', x: 26, y: 98, s: 0.9 }).svg),
  hoitaja: (px) => pics('hoitaja', px, [['toys/teddy_bear', 58, 58, 40]], FA.person({ age: 'adult', skin: 's2', hair: 'short', hairColor: 'blond', top: 'teal', bottomColor: 'denim', x: 32, y: 98, s: 0.92 }).svg),
  /* a dry twig without leaves */
  risu: (px) => sq(px, L('M12,86 Q40,62 58,42 T90,12 M36,65 Q34,46 22,34 M50,51 Q68,52 80,44 M66,33 Q64,20 56,12 M28,44 l-12,2 M72,48 l8,10', OUT, 7.4) + L('M12,86 Q40,62 58,42 T90,12 M36,65 Q34,46 22,34 M50,51 Q68,52 80,44 M66,33 Q64,20 56,12 M28,44 l-12,2 M72,48 l8,10', '#A8743A', 3.8)),
  /* a jetty: planks on posts from the shore out over the lake */
  laituri: (px) => sq(px, '<rect x="2" y="6" width="96" height="60" rx="6" fill="#D8EEF8"/>' + vesi + F('M2,50 Q12,42 22,52 L30,96 H8 Q2,96 2,90 Z', '#9DBA7E', 2) + [42, 66, 88].map((x) => R(x, 60, 6, 24, '#7A5230', 0, 1.8)).join('') + R(14, 50, 84, 11, '#C98F4C', 1, 2.4) + L('M26,50 v11 M38,50 v11 M50,50 v11 M62,50 v11 M74,50 v11 M86,50 v11', '#8A5A2B', 1.8) + R(84, 34, 5, 17, '#7A5230', 1, 1.8)),
  /* an aitta: a small log storehouse without windows, on corner stones, with an overhanging gable */
  aitta: (px) => sq(px, '<rect x="2" y="86" width="96" height="10" rx="4" fill="#9DBA7E"/>' + [[18, 84], [50, 84], [82, 84]].map(([x, y]) => E(x, y, 8, 5, '#A9AFB6', 1.8)).join('') + R(14, 42, 72, 38, '#A8593A', 1, 2.4) + L('M14,52 H86 M14,61 H86 M14,70 H86', '#7A3C26', 1.8) + [12, 84].map((x) => [44, 53, 62, 71].map((y) => R(x - 3, y, 8, 7, '#8F4A2F', 2, 1.4)).join('')).join('') + F('M4,44 L50,10 L96,44 L90,49 L50,20 L10,49 Z', '#6B5B4D', 2.4) + F('M50,20 L84,43 H16 Z', '#B9683F', 1.8) + R(40, 52, 20, 28, '#6B4A2B', 1, 2.2) + circ(55, 67, 2, '#F4C542') + R(36, 80, 28, 5, '#A9AFB6', 1, 1.6)),
  /* a stump: the cut top with rings, the bark, the roots */
  kanto: (px) => sq(px, E(50, 88, 44, 7, '#9DBA7E', 0) + F('M20,38 V72 Q18,84 6,90 Q24,92 32,84 Q42,94 50,86 Q60,94 68,84 Q78,92 94,90 Q82,84 80,72 V38 Z', '#8A5A2B', 2.6) + L('M32,52 V74 M46,56 V80 M60,54 V78 M71,50 V70', '#6B4420', 2.2) + E(50, 38, 30, 13, '#E8C690', 2.6) + `<ellipse cx="50" cy="38" rx="19" ry="8" fill="none" stroke="#B98544" stroke-width="2"/><ellipse cx="50" cy="38" rx="9" ry="3.8" fill="none" stroke="#B98544" stroke-width="2"/>`),
  /* a slipper from the side */
  tossu: (px) => sq(px, E(50, 80, 42, 5, '#00000016', 0) + F('M8,58 Q8,40 26,40 Q34,40 40,48 Q62,52 82,56 Q94,60 93,72 Q92,78 84,78 H16 Q8,78 8,70 Z', '#5B8C5A', 2.6) + E(24, 45, 15, 6.4, '#F4E3C2', 2.2) + F('M8,70 H93 Q92,79 84,79 H16 Q8,79 8,70 Z', '#F4E3C2', 2.2) + circ(62, 56, 6.5, '#D9534F')),
  /* the number six on a card, with six dots to count */
  luku6: (px) => sq(px, R(12, 6, 76, 88, '#FFFDF5', 8, 2.8) + `<text x="50" y="62" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="800" font-size="62" fill="#D9534F">6</text>` + [0, 1, 2, 3, 4, 5].map((i) => circ(23 + i * 10.8, 80, 3.8, '#3D8DB5')).join('')),
  /* a newspaper: folded, a picture and lines, no words */
  /* the written side of a postcard: greeting on the left, stamp with a boat and the address on the right */
  postikortti: (px) => sq(px, F('M5,24 H95 V80 H5 Z', '#FBF6E8', 2.8) + L('M50,31 V74', '#B8AE9C', 1.8) + F('M74,29 H90 V47 H74 Z', '#8FCBE6', 1.8) + F('M76,40 H88 L85,44 H79 Z', '#D9573F', 1.2) + F('M82,32 V39 H77 Z', '#FFFFFF', 1.2) + L('M55,56 H89 M55,64 H89 M55,72 H80', '#8B8479', 2) + L('M11,36 q3,-4 6,0 t6,0 t6,0 t6,0 M11,46 q3,-4 6,0 t6,0 t6,0 t6,0 t6,0 M11,56 q3,-4 6,0 t6,0 t6,0 t6,0 M11,66 q3,-4 6,0 t6,0', '#3F5E8C', 2)),
  sanomalehti: (px) => sq(px, F('M16,16 L84,10 L90,84 L22,92 Z', '#D8D3C8', 2.2) + F('M10,14 L78,8 L84,82 L16,90 Z', '#FBF9F3', 2.6) + F('M17,20 L71,15 L72,25 L18,30 Z', '#3A3530', 1) + F('M20,37 L45,35 L47,59 L22,61 Z', '#8FCBE6', 1.8) + F('M22,61 L31,48 L38,55 L42,50 L47,59 Z', '#6FB05C', 1.2) + L('M51,35 L73,33 M52,41 L74,39 M52,47 L74,45 M53,53 L75,51 M53,59 L75,57 M23,68 L76,63 M24,74 L76,69 M24,80 L77,75', '#8B8479', 2.2)),
  /* an open tin of paint with a drip and a brush across */
  maalipurkki: (px) => sq(px, E(48, 88, 36, 5, '#00000016', 0) + F('M16,34 V82 Q48,96 80,82 V34 Z', '#C9CFD3', 2.6) + F('M16,46 V74 Q48,88 80,74 V46 Q48,60 16,46 Z', '#FFFFFF', 1.8) + E(48, 34, 32, 11, '#E9EDF0', 2.6) + E(48, 35, 26, 7.6, '#3D8DB5', 1.8) + F('M20,38 Q22,58 27,58 Q32,58 32,44 Z', '#3D8DB5', 1.6) + `<g transform="rotate(-28 62 22)">${R(56, 16, 40, 7, '#C98F4C', 3, 2)}${R(46, 14, 12, 11, '#8B9198', 1, 2)}${F('M46,13 H34 Q28,20 34,26 H46 Z', '#3D8DB5', 2)}</g>`),
  /* a football goal with its net */
  jalkapallomaali: (px) => sq(px, '<rect x="2" y="74" width="96" height="20" rx="4" fill="#9DBA7E"/>' + L('M18,30 V76 M30,30 V76 M42,30 V76 M54,30 V76 M66,30 V76 M78,30 V76 M10,40 H90 M10,51 H90 M10,62 H90', '#B9B2A6', 1.6) + L('M9,80 V26 H91 V80', OUT, 8) + L('M9,80 V26 H91 V80', '#FFFFFF', 4.6) + circ(66, 80, 9, '#FFFFFF') + F('M66,75 l4.6,3.4 l-1.8,5.4 h-5.6 l-1.8,-5.4 Z', OUT, 0)),
  /* a sore throat: a child with an open mouth, a red spot on the neck and an arrow to it */
  kurkkukipu: (px) => sq(px, F('M18,98 Q20,78 38,76 L38,62 H60 L60,76 Q78,78 80,98 Z', '#5AA9D6', 2.4) + F('M38,60 H60 V76 Q49,84 38,76 Z', '#F0C49B', 2.2) + circ(49, 38, 27, '#F0C49B') + F('M22,36 Q20,8 49,8 Q78,8 76,36 Q66,20 49,20 Q32,20 22,36 Z', '#8A5A2B', 2.4) + circ(39, 36, 2.8, OUT) + circ(59, 36, 2.8, OUT) + L('M33,29 L42,31 M65,29 L56,31', OUT, 2.2) + E(49, 51, 6.5, 7, '#8C2F2F', 2) + E(49, 70, 7, 5, '#E4605E', 0) + L('M96,70 H64 M72,63 L63,70 L72,77', T.coral, 4.6)),
  /* a big round button with four holes */
  nappi: (px) => sq(px, circ(50, 50, 38, '#E8A33D') + `<circle cx="50" cy="50" r="28" fill="none" stroke="#B5751C" stroke-width="3"/>` + [[41, 41], [59, 41], [41, 59], [59, 59]].map(([x, y]) => circ(x, y, 5, '#FFF8EA')).join('')),
};
/* a telephone with a short written message on it: a bubble with lines and a smile */
ORD.tekstiviesti = (px) => sq(px, R(24, 4, 52, 92, '#3A3530', 9, 2.4) + R(29, 13, 42, 70, '#EAF5FA', 2, 1.4) + F('M33,22 H67 V48 H46 L38,56 V48 H33 Z', '#FFFFFF', 2) + L('M38,29 H62 M38,36 H62 M38,43 H52', '#3D8DB5', 2.8) + F('M42,60 H67 V76 H42 Z', '#BFE0A8', 1.8) + L('M47,66 H62 M47,71 H57', '#4E8F4A', 2.4) + circ(50, 90, 2.6, '#FFFFFF'));
const ki = FA.ki, IHO = '#F0C49B', katko = (s) => s.replace('/>', ' stroke-dasharray="2.4 5.4"/>');
/* the open hand of the stop sign */
const SEISKASI = () => SORMI.map(([x, y, a, l, w]) => `<g transform="translate(${x} ${y}) rotate(${a})"><rect x="${-w / 2 - 1}" y="${-l}" width="${w + 2}" height="${l + 16}" rx="${w / 2 + 1}" fill="#FFFFFF" stroke="${OUT}" stroke-width="2.4"/></g>`).join('') + `<path d="M29,58 Q48,48 76,60 Q80,74 72,86 L68,98 H36 L33,88 Q22,78 29,58 Z" fill="#FFFFFF" stroke="${OUT}" stroke-width="2.4"/>` + '<path d="M31.5,60 Q50,50.5 73.6,61.4 L70,72 H34 Z" fill="#FFFFFF"/>';
Object.assign(ORD, {
  /* a wooden rowing boat with two oars, nobody in it */
  soutuvene: (px) => sq(px, '<rect x="2" y="8" width="96" height="46" rx="6" fill="#DDF0FA"/><path d="M2,42 Q26,30 50,40 T98,36 V56 H2 Z" fill="#A9CC8C"/><rect x="2" y="50" width="96" height="44" rx="6" fill="#6FB3D6"/>' + F('M8,50 Q20,78 36,80 H64 Q80,78 92,50 Q50,60 8,50 Z', '#C98F4C', 2.6) + F('M8,50 Q50,42 92,50 Q50,60 8,50 Z', '#8A5A2B', 2.2) + R(36, 47, 6, 9, '#E3B77C', 1, 1.6) + R(58, 47, 6, 9, '#E3B77C', 1, 1.6) + L('M14,60 Q50,70 86,60 M20,69 Q50,77 80,69', '#8A5A2B', 1.8) + L('M44,40 L20,84 M56,40 L80,84', OUT, 5.6) + L('M44,40 L20,84 M56,40 L80,84', '#E8C690', 3) + F('M23,76 L12,92 Q15,97 20,94 L28,79 Z M77,76 L88,92 Q85,97 80,94 L72,79 Z', '#E8C690', 2)),
  /* a ticket: a stub with a perforated edge and a star */
  paasylippu: (px) => sq(px, `<g transform="rotate(-10 50 50)">${F('M6,28 H94 V42 A8,8 0 0 0 94,58 V72 H6 V58 A8,8 0 0 0 6,42 Z', '#F4C542', 2.8)}${katko(L('M68,31 V70', '#8A6420', 2.4))}${F('M36,34 l4.6,10 l11,1.2 l-8.2,7.4 l2.4,10.8 l-9.8,-5.6 l-9.8,5.6 l2.4,-10.8 l-8.2,-7.4 l11,-1.2 Z', '#FFFDF5', 2)}${L('M76,42 H86 M76,50 H86 M76,58 H86', '#8A6420', 2.6)}</g>`),
  /* a hut of branches with a doorway */
  maja: (px) => sq(px, '<rect x="2" y="84" width="96" height="12" rx="5" fill="#9DBA7E"/>' + F('M50,16 L88,88 H12 Z', '#A8743A', 2.6) + L('M50,16 L24,88 M50,16 L74,88 M50,16 L84,82 M50,16 L16,82', '#7A5230', 3) + F('M50,42 L64,88 H36 Z', '#3A2A1C', 2.2) + L('M50,18 L42,4 M50,18 L58,4 M50,18 L50,2', '#7A5230', 4) + [[28, 58, -30], [22, 72, 20], [72, 56, 30], [79, 74, -20], [36, 38, 10], [64, 38, -10], [32, 80, 0], [70, 82, 0]].map(([x, y, a]) => `<g transform="translate(${x} ${y}) rotate(${a})">${E(0, 0, 8, 4.4, '#5FA052', 1.6)}</g>`).join('')),
  /* a small stone that shines */
  kivi: (px) => sq(px, E(50, 82, 34, 6, '#00000016', 0) + F('M18,64 Q18,40 40,34 Q66,28 80,48 Q90,66 78,78 Q50,88 26,80 Q18,74 18,64 Z', '#8FA7C4', 2.8) + F('M30,58 Q32,44 48,41 Q40,52 40,62 Z', '#E9F2FB', 0) + L('M58,64 L70,56 M62,72 L74,62', '#6B84A3', 2.4) + [[80, 22, 1.1], [22, 24, 0.8], [54, 14, 0.7]].map(([x, y, k]) => F(`M${x},${y - 12 * k} L${x + 3 * k},${y - 3 * k} L${x + 12 * k},${y} L${x + 3 * k},${y + 3 * k} L${x},${y + 12 * k} L${x - 3 * k},${y + 3 * k} L${x - 12 * k},${y} L${x - 3 * k},${y - 3 * k} Z`, '#F4C542', 1.6)).join('')),
  /* a boulder, far bigger than the child beside it */
  isokivi: (px) => sq(px, '<rect x="2" y="80" width="96" height="16" rx="5" fill="#9DBA7E"/>' + F('M4,86 Q2,40 26,20 Q48,4 66,20 Q80,34 78,86 Z', '#A9AFB6', 2.8) + F('M14,56 Q18,34 34,24 Q28,44 28,62 Z', '#C9CED4', 0) + L('M46,34 L54,48 L48,60 M62,58 L56,72', '#7F868E', 2.6) + F('M22,24 Q40,6 62,17 Q44,18 36,26 Q28,22 22,24 Z', '#7FAE62', 1.6) + ki('malo', { x: 88, y: 92, s: 0.52, turn: -1 })),
  /* a jacket whose zip is open */
  vetoketju: (px) => sq(px, F('M50,6 Q28,8 14,24 L8,94 H92 L86,24 Q72,8 50,6 Z', '#4E9BC9', 2.8) + F('M50,60 L30,12 Q50,24 70,12 Z', '#F7E3C0', 2.4) + L('M50,60 L30,12 M50,60 L70,12', OUT, 9) + katko(L('M50,60 L30,12 M50,60 L70,12', '#F4F1EA', 5.6)) + L('M50,60 V92', OUT, 10) + katko(L('M50,60 V92', '#F4F1EA', 6)) + R(43, 54, 14, 12, '#A9AFB6', 3, 2.2) + R(46, 64, 8, 18, '#D9534F', 3, 2.2)),
  /* a child who holds the stomach: it hurts */
  vatsa: (px) => sq(px, ki('noe', { x: 50, y: 142, s: 1.96, mood: 'sad', la: [-7, 7, -1, 9], ra: [7, 7, 1, 13] }) + L('M12,78 l9,3 l-6,5 l10,3 M88,78 l-9,3 l6,5 l-10,3', '#D9534F', 3.4)),
  /* an open hand held up: stop */
  seis: (px) => sq(px, R(4, 4, 92, 92, '#D9534F', 20, 2.8) + `<g transform="translate(14 13) scale(.72)">${SEISKASI()}</g>`),
  /* a tower of blocks */
  torni: (px) => sq(px, '<rect x="2" y="88" width="96" height="8" rx="3" fill="#E3CDA6"/>' + ['#D9534F', '#F4C542', '#4A7BD0', '#6FB05C', '#9B6BC7', '#F0883A'].map((c, i) => R(32 + [0, 2, -1, 2, 0, 1][i], 75.5 - i * 13.6, 22, 13, c, 2, 2.2)).join('') + L('M74,86 V16 M68,24 L74,14 L80,24', '#146B5E', 3.6)),
  /* a shoe seen from above, the laces in a knot */
  nauhat: (px) => sq(px, E(50, 90, 26, 5, '#00000016', 0) + F('M50,4 Q74,6 76,34 Q78,58 72,76 Q68,92 50,92 Q32,92 28,76 Q22,58 24,34 Q26,6 50,4 Z', '#4A7BD0', 2.8) + F('M38,44 H62 L64,70 Q64,84 50,84 Q36,84 36,70 Z', '#2F5296', 2.2) + F('M30,22 Q50,34 70,22 Q66,8 50,7 Q34,8 30,22 Z', '#FFFFFF', 2) + L('M34,44 L66,52 M66,44 L34,52 M34,56 L66,64 M66,56 L34,64', '#FFFFFF', 4) + L('M50,40 q-20,-16 -26,0 q-2,12 20,2 q22,-14 30,-2 q4,14 -18,4 q-14,-10 2,-16 q14,-2 6,14 M44,44 L18,62 M56,44 L84,60', OUT, 5.6) + L('M50,40 q-20,-16 -26,0 q-2,12 20,2 q22,-14 30,-2 q4,14 -18,4 q-14,-10 2,-16 q14,-2 6,14 M44,44 L18,62 M56,44 L84,60', '#F9F3E4', 3)),
  /* lockers of the cloakroom, each with its own sign */
  lokero: (px) => pics('lokero', px, [['clothing/jacket', 9, 28, 24], ['spring/rain_boots', 11, 66, 20], ['winter/coat', 38, 28, 24], ['camping/backpack', 40, 65, 21]], R(4, 6, 92, 88, '#C98F4C', 3, 2.8) + [[7, '#EAF5FA'], [36.5, '#FDF3DC'], [66, '#EDF5E4']].map(([x, c]) => R(x, 24, 27, 36, c, 1, 2) + R(x, 62, 27, 28, c, 1, 2)).join('') + circ(20.5, 15, 5.4, '#F4C542') + F('M50,9.4 l5.4,10.4 h-10.8 Z', '#6FB05C', 1.8) + R(74.6, 10, 10, 10, '#D9534F', 1, 1.8)),
  /* a camera */
  kamera: (px) => sq(px, F('M30,26 L36,14 H60 L66,26 Z', '#5E6670', 2.4) + R(8, 26, 84, 56, '#3F4750', 8, 2.8) + R(8, 38, 84, 30, '#5E6670', 0, 0) + circ(48, 53, 22, '#E9EDF0') + circ(48, 53, 15, '#2F6F96') + circ(43, 48, 4.4, '#CFE8F5') + R(74, 31, 11, 6, '#F4C542', 2, 1.6) + circ(18, 32, 3.6, '#D9534F')),
  /* a photograph of a child */
  valokuva: (px) => sq(px, `<g transform="rotate(5 50 50)">${R(12, 8, 76, 84, '#FFFFFF', 3, 2.8)}${R(19, 15, 62, 56, '#BFE3F2', 1, 2)}<svg x="20" y="16" width="60" height="54" viewBox="20 16 60 54">${ki('jeanne', { x: 50, y: 114, s: 1.42, mood: 'open' })}</svg></g>`),
  /* two hands hold up a picture somebody has made */
  nayta: (px) => sq(px, L('M20,98 V56 M80,98 V56', OUT, 15) + L('M20,98 V56 M80,98 V56', IHO, 10.6) + R(12, 10, 76, 52, '#FFFFFF', 2, 2.8) + circ(28, 24, 7, '#F4C542') + F('M12.6,60 V52 Q34,36 52,48 Q70,34 87.4,46 V60 Z', '#6FB05C', 1.6) + F('M56,46 V32 L66,22 L76,32 V44 Z', '#D9534F', 1.8) + E(20, 54, 9, 6.4, IHO, 2.2) + E(80, 54, 9, 6.4, IHO, 2.2)),
  /* a thought that has not come yet */
  ajatus: (px) => sq(px, F('M26,58 Q8,56 10,40 Q12,26 28,28 Q34,10 52,12 Q70,12 74,26 Q92,26 92,42 Q92,58 74,58 Q64,70 50,62 Q36,70 26,58 Z', '#FFFFFF', 2.8) + [34, 51, 68].map((x) => circ(x, 41, 4.4, '#3D8DB5')).join('') + circ(28, 76, 6.4, '#FFFFFF') + circ(18, 90, 4, '#FFFFFF')),
  /* a clay bowl in pieces on the floor */
  savipalat: (px) => sq(px, '<rect x="2" y="74" width="96" height="20" rx="4" fill="#E3CDA6"/>' + F('M12,46 L22,40 L30,50 L38,42 L44,56 L36,82 Q22,80 16,66 Z', '#C8794A', 2.6) + F('M56,44 L64,52 L72,42 L82,50 L88,46 Q88,68 72,82 L60,78 L52,60 Z', '#C8794A', 2.6) + F('M44,82 L52,72 L58,86 Z', '#B0673C', 2.2) + F('M30,92 L38,86 L44,94 Z', '#C8794A', 2) + L('M18,58 Q24,64 38,62 M60,62 Q72,68 84,58', '#F2D9B8', 3) + L('M24,30 L18,20 M50,28 V16 M76,30 L82,20', '#F0784A', 3.4)),
  /* a flower pot with earth and a sprout */
  ruukku: (px) => sq(px, E(50, 90, 30, 5, '#00000016', 0) + F('M24,42 H76 L69,86 Q68,90 62,90 H38 Q32,90 31,86 Z', '#C8794A', 2.8) + F('M18,28 H82 V44 H18 Z', '#D98B5C', 2.8) + E(50, 28, 32, 7, '#6B4420', 2.4)),
  /* a Finnish police officer: dark blue overalls, a reflecting band, POLIISI on the chest, a dark blue cap */
  poliisi: (px) => sq(px, F('M10,99 Q10,72 32,66 L42,62 H58 L68,66 Q90,72 90,99 Z', '#1F2D4A', 2.6) + F('M41,56 H59 V64 Q50,72 41,64 Z', IHO, 2) + F('M12.4,88 H87.6 V95 H11.4 Z', '#DCE6EA', 1.4) + F('M30,72 H70 V82 H30 Z', '#DCE6EA', 1.4) + `<text x="50" y="80.4" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="800" font-size="9.4" fill="#1F2D4A">POLIISI</text>` + L('M22,99 V84 M78,99 V84', '#0F1830', 1.8) + E(50, 39, 19, 21, IHO, 2.4) + E(30.4, 41, 3.4, 5, IHO, 2) + E(69.6, 41, 3.4, 5, IHO, 2) + F('M29.6,36 Q32,28 38,28 H62 Q68,28 70.4,36 L70,24 H30 Z', '#7A5230', 1.4) + F('M28,30 Q26,6 50,6 Q74,6 72,30 Q50,24 28,30 Z', '#1F2D4A', 2.6) + F('M28,30 Q50,22 72,30 Q80,34 78,38 Q50,28 22,38 Q20,34 28,30 Z', '#16213A', 2.2) + circ(50, 17, 4.6, '#DCE6EA') + circ(42.6, 40, 2.3, OUT) + circ(57.4, 40, 2.3, OUT) + L('M39,34.6 H46 M54,34.6 H61', '#5A3A22', 1.8) + L('M43.4,49 Q50,54.6 56.6,49', OUT, 2.2)),
});
/** clothes with a white inside, to colour by ear; the rain trousers have braces and a bib */
const PLAGG = { ...NO.PLAGG, kura: ['kurahousut', () => L('M38,20 L30,4 M62,20 L70,4', OUT, 5.4) + L('M38,20 L30,4 M62,20 L70,4', '#FFFFFF', 2) + L('M24,88 q8,10 17,1 M59,89 q9,9 17,-1', OUT, 2.6) + WHITE('M36,18 H64 L66,32 H73 L80,88 H56 L50,48 L44,88 H20 L27,32 H34 Z') + L('M27,32 H73', OUT, 1.8) + L('M50,33 V47 M30,60 q5,-3 10,0 M60,60 q5,-3 10,0', OUT, 1.4) + circ(39, 23, 2.2, '#FFFFFF') + circ(61, 23, 2.2, '#FFFFFF')] };
/** the sign of the library: an open book, white on blue */
const kirjasto = (px) => sq(px, R(6, 6, 88, 88, '#2F6FB0', 10, 2.6) + F('M50,34 Q34,22 16,28 V70 Q34,64 50,76 Q66,64 84,70 V28 Q66,22 50,34 Z', '#FFFFFF', 0) + L('M50,34 V76', '#2F6FB0', 3) + L('M23,38 Q34,35 44,41 M23,48 Q34,45 44,51 M23,58 Q34,55 44,61 M77,38 Q66,35 56,41 M77,48 Q66,45 56,51 M77,58 Q66,55 56,61', '#8FB4DB', 2.6));
const KIRJAT = [{ title: 'Karhu Otso', pic: 'forest creatures/bear', bg: '#2A9D8F' }, { title: 'Kuun luo', pic: 'space/rocket', bg: '#4A5FA5' }];
/** one thing, and many of it */
const EN = (w, px) => pics('en-' + w, px, [[P(w), 22, 22, 56]], ''), FL = (w, px) => pics('fl-' + w, px, [[P(w), 2, 4, 46], [P(w), 52, 8, 46], [P(w), 6, 52, 46], [P(w), 53, 53, 46]], '');

/** two picture instructions: sowing ryegrass in a bowl, packing a rucksack (each picture keeps what the one before added) */
const malja = (ylla, multa = 1) => E(50, 91, 32, 4.5, '#00000016', 0) + ylla + F('M12,56 H88 Q86,86 66,90 H34 Q14,86 12,56 Z', '#3D8DB5', 2.6) + (multa ? E(50, 56, 38, 8, '#6B4420', 2.2) : '');
const ruoho = (h) => L([18, 24, 30, 36, 42, 48, 54, 60, 66, 72, 78, 82].map((x, i) => `M${x},58 Q${x + (i % 3 - 1) * 3},${58 - h / 2} ${x + (i % 3 - 1) * 7},${58 - h + (i % 4) * 3}`).join(' '), '#4E9A47', 4);
const reppu = (sisus, kiinni) => E(50, 94, 34, 4, '#00000016', 0) + L('M38,36 V20 Q38,8 50,8 Q62,8 62,20 V36', OUT, 5) + sisus + R(18, 34, 64, 58, '#D9534F', 12, 2.6) + R(28, 60, 44, 24, '#B93F3B', 6, 2.2) + L('M36,68 H64', '#F4C542', 3) + (kiinni ? F('M16,24 Q50,12 84,24 V46 Q50,58 16,46 Z', '#B93F3B', 2.6) + R(46, 46, 8, 12, '#F4C542', 2, 1.8) : F('M18,38 Q50,28 82,38 Q50,48 18,38 Z', '#7A2A28', 2));
const evaat = R(26, 12, 26, 30, '#F4C542', 4, 2.4) + L('M26,22 H52', '#B5751C', 2.4), pullo = R(58, 10, 16, 32, '#5AA9D6', 5, 2.4) + R(61, 3, 10, 8, '#2F6F96', 2, 2);
const VAIHE = {
  rai1: () => malja(''), rai2: () => L('M30,12 l14,8', '#F0C49B', 9) + [[40, 28], [50, 24], [58, 32], [46, 38], [54, 42], [64, 42], [36, 42]].map(([x, y]) => E(x, y, 3, 1.8, '#E0A83C', 1)).join('') + malja('') + [[30, 55], [40, 58], [50, 54], [60, 58], [70, 55]].map(([x, y]) => E(x, y, 3, 1.8, '#E0A83C', 1)).join(''),
  rai3: () => [[28, 16], [44, 10], [60, 16], [74, 10], [36, 32], [52, 28], [68, 32]].map(([x, y]) => F(`M${x},${y} q-5,8 0,11 q5,-3 0,-11 Z`, '#5AA9D6', 1.6)).join('') + malja('') + [[30, 55], [40, 58], [50, 54], [60, 58], [70, 55]].map(([x, y]) => E(x, y, 3, 1.8, '#E0A83C', 1)).join(''),
  rai4: () => malja(ruoho(48), 0),
  reppu1: () => reppu(''), reppu2: () => reppu(evaat), reppu3: () => reppu(evaat + pullo), reppu4: () => R(12, 10, 76, 14, '#4E9BC9', 6, 2.4) + reppu('', true),
};
const DRAWN = {
  vaihe: (id, px) => (VAIHE[id] ? sq(px, VAIHE[id]()) : NO.DRAWN.stap(id, px)),
  ...NO.DRAWN,
  /* a movement: the middle of its scene, so the child is large enough in a small cell */
  liike: (id, px) => { const m = /<svg[\s\S]*<\/svg>/.exec(NO.scene('bev-' + id, 180, 100))[0]; if (!m.includes('width="180" height="100" viewBox="6 0 288 160"')) throw new Error('fi-lit-k: the movement picture has another size'); return `<div data-svk-panel="1" style="width:${px}px;height:${px}px;border-radius:8px;overflow:hidden;line-height:0">${m.replace('width="180" height="100" viewBox="6 0 288 160"', `width="${px}" height="${px}" viewBox="70 0 160 160"`)}</div>`; },
  barn: (id, px) => HODE(id, px), taler: (id, px) => taler(id, px, 1), plass: (id, px) => PAIKKA[id].d(px), ord: (id, px) => ORD[id](px), en: EN, fl: FL,
  plagg: (id, px) => sq(px, PLAGG[id][1]()), skilt: (id, px) => (id === 'kirjasto' ? kirjasto(px) : A.sign(id, px)),
  par: (id, px) => { const [x, y] = id.split('+').map((w) => (w.includes('=') ? w.slice(w.indexOf('=') + 1).replace(/^art:/, 'sachunterricht/') : P(w))), q = Math.round(px * 0.8), im = (z) => (/^d:/.test(z) ? DRAWN[/^d:(\w+)-/.exec(z)[1]](z.replace(/^d:\w+-/, ''), q) : pics('par', q, [[z, 4, 4, 92]], '')); return `<div data-svk-panel="1" style="display:flex;align-items:center;gap:6px;line-height:0;flex-shrink:0">${im(x)}<span data-dk-box style="font-family:'Nunito',sans-serif;font-weight:800;font-size:28px;line-height:34px;color:${T.ink}">+</span>${im(y)}</div>`; },
  /* the parts of a book, with a cover in Finnish */
  boka: (id, px) => { const [, d, i] = /^(\w+?)(\d)$/.exec(id); return NO.zonder(FA.livre(d, KIRJAT[i], Math.round(px * 0.84), px)); },
};
/* the fox and the bear share a field: a Finnish animal tale, six pictures */
const KETTU = 'animals/fox', KARHU = 'forest creatures/bear', VILJA = 'sachunterricht/weizen';
const pelto = (H, c = '#8A6440') => `<rect width="300" height="${f1(H)}" fill="#DDEFF8"/><path d="M0,${f1(H - 52)} Q150,${f1(H - 60)} 300,${f1(H - 52)} V${f1(H)} H0 Z" fill="${c}"/>` + L([40, 28, 15, 3].map((y) => `M0,${f1(H - y)} Q150,${f1(H - y - 7)} 300,${f1(H - y)}`).join(' '), '#6E4C2E', 1.8);
const niitty = (H) => `<rect width="300" height="${f1(H)}" fill="#EAF5FA"/><path d="M0,${f1(H - 48)} Q150,${f1(H - 60)} 300,${f1(H - 48)} V${f1(H)} H0 Z" fill="#BFE0A8"/>`;
/** a turnip: white root with a violet top, its leaves on or off */
const lehdet = (x, y, k) => `<g transform="translate(${x} ${f1(y)}) scale(${k})">` + [-26, 0, 26].map((a) => `<g transform="rotate(${a})">${F('M0,0 Q-9,-14 -5,-27 Q0,-34 5,-27 Q9,-14 0,0 Z', '#6FB05C', 2)}${L('M0,-2 V-24', '#4E8F4A', 1.4)}</g>`).join('') + '</g>';
const nauris = (x, y, k, leaf = 0) => (leaf ? lehdet(x, y - 14 * k, k * 0.8) : '') + `<g transform="translate(${x} ${f1(y)}) scale(${k})">` + F('M-17,-3 Q-17,-16 0,-16 Q17,-16 17,-3 Q16,12 4,16 L0,25 L-4,16 Q-16,12 -17,-3 Z', '#FFF8EA', 2.2) + F('M-17,-3 Q-17,-16 0,-16 Q17,-16 17,-3 Q0,3 -17,-3 Z', '#B565A7', 1.6) + '</g>';
const juuret = (x, y, k) => `<g transform="translate(${x} ${f1(y)}) scale(${k})">` + L('M0,-16 V-4 M0,-4 Q-10,4 -12,16 M0,-4 Q-3,8 -4,20 M0,-4 Q4,8 5,19 M0,-4 Q10,4 13,14 M-6,3 l-7,3 M6,4 l8,2', OUT, 6) + L('M0,-16 V-4 M0,-4 Q-10,4 -12,16 M0,-4 Q-3,8 -4,20 M0,-4 Q4,8 5,19 M0,-4 Q10,4 13,14 M-6,3 l-7,3 M6,4 l8,2', '#F2DDB0', 3.2) + '</g>';
Object.assign(NO.SCENE, {
  'fi-kk-metsa': (H) => [niitty(H), ['winter/evergreen', 4, H - 128, 78], ['winter/evergreen', 226, H - 122, 72], [KARHU, 66, H - 110, 100], [KETTU, 158, H - 88, 78]],
  'fi-kk-kylvo': (H) => [pelto(H), [KARHU, 22, H - 124, 100], [KETTU, 198, H - 104, 80], [[128, 66], [142, 74], [156, 62], [170, 72], [148, 52], [134, 48], [164, 46]].map(([x, y]) => E(x, H - y, 3.4, 2.6, '#F4C542', 1)).join('') + L([116, 140, 164, 188].map((x) => `M${x},${f1(H - 26)} v8`).join(' '), '#4E3420', 2.4)],
  'fi-kk-nauris': (H) => [pelto(H, '#A47E55'), [KARHU, 2, H - 118, 98], [KETTU, 222, H - 96, 76], [[104, 14, 1.0], [126, 12, 0.95], [115, 28, 0.9]].map(([x, y, k]) => lehdet(x, H - y, k)).join('') + [[176, 18], [208, 17], [192, 42]].map(([x, y]) => nauris(x, H - y, 0.86)).join('')],
  'fi-kk-vilja': (H) => [pelto(H, '#D9B45A'), ...[0, 1, 2, 3, 4].map((i) => [VILJA, 80 + i * 19, H - 104 + (i % 2) * 8, 78]), [KARHU, -4, H - 112, 94], [KETTU, 226, H - 88, 74]],
  'fi-kk-juuret': (H) => [pelto(H, '#A47E55'), [KARHU, 2, H - 118, 98], [KETTU, 224, H - 96, 76], [[106, 22], [128, 20], [117, 36]].map(([x, y]) => juuret(x, H - y, 0.9)).join(''), [VILJA, 146, H - 92, 80], [VILJA, 162, H - 96, 80], [VILJA, 178, H - 92, 80], F(`M176,${f1(H - 42)} h52 v8 h-52 Z`, '#C8443C', 1.6)],
  'fi-kk-leipa': (H) => ['<rect width="300" height="' + f1(H) + '" fill="#F8EEDD"/><rect y="' + f1(H - 18) + '" width="300" height="18" fill="#E3CDA6"/>', [KARHU, 6, H - 122, 100], [KETTU, 216, H - 100, 80], R(112, H - 54, 96, 9, '#C98F4C', 2, 2) + R(120, H - 45, 7, 36, '#A8743A', 0, 1.6) + R(193, H - 45, 7, 36, '#A8743A', 0, 1.6), ['bakery/bread', 128, H - 104, 62], L(`M142,${f1(H - 104)} q-6,-8 0,-15 M160,${f1(H - 106)} q-6,-8 0,-15 M178,${f1(H - 104)} q-6,-8 0,-15`, '#A9AFB6', 2.8)],
});
/* the game of peili: one stands with the back to the others, who move only while nobody looks */
const lapsi = (skin, hair, hairColor, top, o) => FA.person({ age: 'child', skin, hair, hairColor, top, bottomColor: 'navy', ...o }).svg;
NO.SCENE['fi-peili'] = (H) => [niitty(H), lapsi('s2', 'short', 'blond', 'teal', { x: 48, y: H - 12, s: 1.3, back: true }) + lapsi('s4', 'pigtails', 'black', 'yellow', { x: 164, y: H - 12, s: 1.2, turn: -1, la: [-12, 0, -17, 7], ra: [12, -2, 17, -8], ll: [-8, 10, -14, 20], rl: [8, 9, 11, 21] }) + lapsi('s3', 'short', 'brown', 'coral', { x: 240, y: H - 14, s: 1.2, turn: -1, la: [-9, -4, -14, -12], ra: [10, 2, 15, 10], ll: [-8, 10, -12, 21], rl: [6, 11, 9, 21] }) + L(`M276,${f1(H - 8)} V${f1(H - 40)}`, '#FFFFFF', 4)];
/** what small screens show (K-171): things that can happen, things somebody made up, advertisements (always a price tag and stars) */
const taivas = (H, c = '#DDF0FA') => `<rect width="300" height="${f1(H)}" fill="${c}"/>`, hinta = (x, y) => `<g transform="translate(${x} ${f1(y)}) rotate(-10)">` + F('M-26,0 L-10,-17 H30 V17 H-10 Z', '#F4C542', 2.4) + circ(-12, 0, 3, '#FFFFFF') + '<text x="12" y="10" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="800" font-size="27" fill="#3A3530">€</text></g>';
const kipina = (l) => l.map(([x, y, k = 1]) => F(`M${x},${f1(y - 13 * k)} L${x + 3.6 * k},${f1(y - 3.6 * k)} L${x + 13 * k},${f1(y)} L${x + 3.6 * k},${f1(y + 3.6 * k)} L${x},${f1(y + 13 * k)} L${x - 3.6 * k},${f1(y + 3.6 * k)} L${x - 13 * k},${f1(y)} L${x - 3.6 * k},${f1(y - 3.6 * k)} Z`, '#FFE27A', 1.6)).join('');
const kauppa = (H, c) => taivas(H, c) + L([-60, -36, -12, 12, 36, 60, 84, 108, 132, 156, 180, 204].map((a) => `M150,${f1(H / 2)} L${f1(150 + 260 * Math.cos(a / 180 * Math.PI * 1.4))},${f1(H / 2 + 260 * Math.sin(a / 180 * Math.PI * 1.4))}`).join(' '), '#FFFFFF', 9);
Object.assign(NO.SCENE, {
  'fi-tv-karhu': (H) => [taivas(H), ['sachunterricht/bjorn-sover', 62, H / 2 - 88, 176]],
  'fi-tv-kala': (H) => [taivas(H, '#A9D8EE') + L(`M30,${f1(H * 0.2)} q10,-8 20,0 t20,0 t20,0 M200,${f1(H * 0.84)} q10,-8 20,0 t20,0`, '#FFFFFF', 4) + circ(72, H * 0.36, 6, '#EAF7FD') + circ(60, H * 0.22, 4, '#EAF7FD'), ['animals/fish', 84, H / 2 - 66, 136]],
  'fi-tv-vene': (H) => [taivas(H) + `<rect y="${f1(H * 0.62)}" width="300" height="${f1(H * 0.4)}" fill="#6FB3D6"/>`, ['vehicles/boat', 78, H * 0.62 - 98, 144], L(`M40,${f1(H * 0.86)} q10,-7 20,0 t20,0 M210,${f1(H * 0.8)} q10,-7 20,0 t20,0`, '#FFFFFF', 4)],
  'fi-tv-hevonen': (H) => [niitty(H), ['farm animals/horse', 78, H - 168, 150]],
  'fi-tv-lumiukko': (H) => [taivas(H) + E(150, H - 6, 190, 40, '#FFFFFF', 0), ['winter/snowman', 82, H - 176, 142]],
  'fi-tv-sieni': (H) => [niitty(H), ['sachunterricht/karljohan', 38, H - 104, 84], ['forest creatures/hedgehog', 140, H - 142, 126]],
  'fi-tv-kissa': (H) => [taivas(H) + E(60, H - 40, 46, 16, '#FFFFFF', 0) + E(240, 40, 46, 16, '#FFFFFF', 0), ['insects and bugs/butterfly', 40, H / 2 - 108, 216], ['animals/cat', 92, H / 2 - 62, 122]],
  'fi-tv-orava': (H) => [niitty(H), ['camping/squirrel', 24, H - 162, 146], F(`M176,${f1(H - 186)} H284 V${f1(H - 108)} H204 L180,${f1(H - 88)} L186,${f1(H - 108)} H176 Z`, '#FFFFFF', 3) + L(`M192,${f1(H - 166)} H268 M192,${f1(H - 148)} H268 M192,${f1(H - 130)} H240`, '#3D8DB5', 5)],
  'fi-tv-talo': (H) => [niitty(H) + L(`M124,${f1(H - 62)} L104,${f1(H - 34)} L112,${f1(H - 10)} M176,${f1(H - 62)} L204,${f1(H - 42)} L198,${f1(H - 12)}`, OUT, 13) + L(`M124,${f1(H - 62)} L104,${f1(H - 34)} L112,${f1(H - 10)} M176,${f1(H - 62)} L204,${f1(H - 42)} L198,${f1(H - 12)}`, '#F0C49B', 8) + E(120, H - 8, 15, 6.5, '#D9534F', 2.4) + E(206, H - 10, 15, 6.5, '#D9534F', 2.4), [P('talo'), 80, H - 188, 140]],
  'fi-tv-pyora': (H) => [taivas(H) + `<rect y="${f1(H - 34)}" width="300" height="34" fill="#B9BEC4"/>`, [P('pyörä'), 70, H - 142, 160], ['animals/fish', 106, H - 196, 92]],
  'fi-tv-lehma': (H) => [taivas(H, '#33456B') + [[30, 30], [262, 44], [246, 150], [40, 130]].map(([x, y]) => circ(x, y, 3, '#FFF3B8')).join(''), ['camping/moon', 104, H - 100, 92], ['farm animals/cow', 84, 2, 116]],
  'fi-tv-hiiri': (H) => [niitty(H), ['forest creatures/mouse', 10, H - 184, 178], ['animals/elephant', 212, H - 84, 70]],
  'fi-tv-auto': (H) => [kauppa(H, '#F6C9A8'), [P('talo'), 8, H - 92, 74], [P('auto'), 74, H - 178, 176], hinta(250, 34) + kipina([[90, 34], [272, H - 34, 0.8]])],
  'fi-tv-keksi': (H) => [kauppa(H, '#F3B9C4'), ['bakery/cookie', 76, H / 2 - 74, 148], hinta(248, H - 36) + kipina([[62, 38, 1.2], [246, 44, 1.4], [50, H - 40]])],
  'fi-tv-nalle': (H) => [kauppa(H, '#BFD8F2'), ['toys/teddy_bear', 76, H / 2 - 78, 152], hinta(248, 38) + kipina([[52, 44, 1.3], [250, H - 44], [48, H - 36, 0.8]])],
  'fi-tv-kenka': (H) => [kauppa(H, '#CDE8B5'), [P('kenkä'), 84, H / 2 - 74, 150], L(`M14,${f1(H / 2 - 20)} H70 M4,${f1(H / 2 + 6)} H70 M20,${f1(H / 2 + 32)} H76`, '#D9534F', 7), hinta(248, 36) + kipina([[60, 34], [252, H - 38, 1.2]])],
  'fi-tv-mehu': (H) => [kauppa(H, '#FBE3A0'), ['breakfast/juice', 78, H / 2 - 78, 148], hinta(250, H - 40) + kipina([[52, 40, 1.2], [246, 40, 1.4], [46, H - 44]])],
  'fi-tv-reppu': (H) => [kauppa(H, '#D9CBEF'), [P('reppu'), 76, H / 2 - 78, 152], hinta(250, H - 38) + kipina([[54, 38, 1.4], [252, 40], [44, H - 40, 1.2]])],
});
/** the frame of a small screen, px wide */
DRAWN.ruutu = (id, px) => { const w = Math.round(px * 0.93), h = Math.round(px * 0.64); return NO.zonder(`<div style="box-sizing:border-box;width:${px}px;height:${Math.round(px * 0.74)}px;border-radius:${Math.round(px * 0.05)}px;background:${OUT};display:flex;align-items:center;justify-content:center;line-height:0"><div style="width:${w}px;height:${h}px;overflow:hidden;border-radius:3px;background:#FFFFFF">${id === 'tyhja' ? '' : NO.scene('fi-tv-' + id, w, h)}</div></div>`); };
/* the three signs of K-171: we can see it in the world (an eye), somebody made it up (a pencil and a wand of stars), somebody wants to sell it */
DRAWN.media = (id, px) => (id === 'totta' ? sq(px, F('M6,50 Q50,8 94,50 Q50,92 6,50 Z', '#FFFFFF', 3) + circ(50, 50, 20, '#3D8DB5') + circ(50, 50, 9.4, '#2B2622') + circ(43, 43, 4.4, '#FFFFFF')) : sq(px, id === 'keksitty' ? L('M22,84 L62,40', OUT, 11) + L('M22,84 L62,40', '#7A5AA6', 6) + F('M70,10 L76,26 L93,27 L80,38 L85,55 L70,46 L55,55 L60,38 L47,27 L64,26 Z', '#F4C542', 2.6) + circ(30, 40, 4, '#F0784A') + circ(86, 74, 4, '#3D8DB5') + circ(62, 74, 3, '#F0784A') : F('M8,50 L34,18 H92 V82 H34 Z', '#F4C542', 3) + circ(28, 50, 6, '#FFFFFF') + '<text x="62" y="69" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="800" font-size="52" fill="#3A3530">€</text>'));
/** an open hand seen from the palm: the five fingers stand apart, so that each can be coloured. id: v|o (thumb on the left or right) + the finger that is shown (1-5, 0 none) */
const SORMI = [[24, 66, -58, 25, 11.5], [35, 43, -17, 34, 10], [49, 39, -3, 39, 10], [63, 42, 11, 35, 9.6], [75, 50, 26, 27, 8.4]];
const kasi = (px, { oikea = false, mista = 0 } = {}) => { const v = px > 300 ? 0.8 : 1.7, yksi = ([x, y, a, l, w], i) => `<g transform="translate(${x} ${y}) rotate(${a})" data-fik-sormi="${i + 1}"><rect x="${-w / 2 - 1}" y="${-l}" width="${w + 2}" height="${l + 16}" rx="${w / 2 + 1}" fill="${mista === i + 1 ? '#F2784B' : '#FFFFFF'}" stroke="${OUT}" stroke-width="${v}"/></g>`;
  const b = SORMI.map(yksi).join('') + `<path d="M29,58 Q48,48 76,60 Q80,74 72,86 L68,98 H36 L33,88 Q22,78 29,58 Z" fill="#FFFFFF" stroke="${OUT}" stroke-width="${v}"/>` + '<path d="M31.5,60 Q50,50.5 73.6,61.4 L70,72 H34 Z" fill="#FFFFFF"/>';
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${px}" height="${px}" viewBox="0 0 100 100" data-svk-panel="1" style="display:block">${oikea ? `<g transform="translate(100 0) scale(-1 1)">${b}</g>` : b}</svg>`; };
DRAWN.kasi = (id, px) => kasi(px, { oikea: id[0] === 'o', mista: Number(id[1] || 0) });
/** the brown bear in three sizes, the biggest as high as the picture */
DRAWN.karhu = (id, px) => { const k = { s: 46, m: 70, l: 98 }[id]; return pics('karhu-' + id, px, [[KARHU, 50 - k / 2, 94 - k, k]], floor); };
const kupla = (x, y, w, h, d, sisus) => `<path d="M${x + d * 8},${y + h - 3} l${d * 12},14 l${d * -1},-15 Z" fill="#FFFFFF" stroke="${OUT}" stroke-width="1.8" stroke-linejoin="round"/>` + R(x - w / 2, y, w, h, '#FFFFFF', 13, 1.8) + sisus;
const rivit = (x, y, w) => L(`M${x - w / 2 + 10},${y + 11} H${x + w / 2 - 10} M${x - w / 2 + 10},${y + 20} H${x + w / 2 - 18}`, '#8B8479', 2.4);
const ylos = [9, -7, 11, -18], juoksu = { la: [-9, 3, -15, -5], ra: [9, 4, 17, -3], ll: [-7, 10, -16, 18], rl: [8, 9, 11, 21] };
const pallo = (x, y, k) => `<g transform="translate(${f1(x - 50 * k)} ${f1(y - 50 * k)}) scale(${k})">${circ(50, 50, 46, '#FFFFFF')}${F('M50,30 L68,44 L61,66 H39 L32,44 Z', OUT, 2)}${L('M50,30 V6 M68,44 L92,36 M61,66 L76,88 M39,66 L24,88 M32,44 L8,36', OUT, 5)}</g>`;
/** the red band across the chest shows who is it */
const nauha = (x, y, s) => L(`M${f1(x - 7.5 * s)},${f1(y - 37 * s)} L${f1(x + 7 * s)},${f1(y - 23 * s)}`, OUT, 7.4) + L(`M${f1(x - 7.5 * s)},${f1(y - 37 * s)} L${f1(x + 7 * s)},${f1(y - 23 * s)}`, '#E0322E', 4.6);
const maali = (H, x) => `<path d="M${x},${f1(H - 12)} V${f1(H - 108)} H${x + 84} V${f1(H - 12)}" fill="#FFFFFF" fill-opacity=".55" stroke="${OUT}" stroke-width="5"/>` + L([14, 28, 42, 56, 70].map((d) => `M${x + d},${f1(H - 106)} V${f1(H - 14)}`).join(' ') + ` M${x + 2},${f1(H - 84)} H${x + 82} M${x + 2},${f1(H - 60)} H${x + 82} M${x + 2},${f1(H - 36)} H${x + 82}`, '#A79F93', 1.4);
const asfaltti = (H) => `<rect width="300" height="${f1(H)}" fill="#EAF5FA"/><rect y="${f1(H - 52)}" width="300" height="52" fill="#C6C3BE"/>`;
const ruudukko = (H, n = 4) => Array.from({ length: n }, (_, i) => `<path d="M${116 + i * 34},${f1(H - 34)} h30 l4,26 h-32 Z" fill="none" stroke="#FFFFFF" stroke-width="3.4" stroke-linejoin="round"/>`).join('');
Object.assign(NO.SCENE, {
  /* Goldilocks: the three brown bears, small, middle and big */
  'fi-karhut': (H) => { const k = Math.min(1.12, H / 170); return [wall(H, '#EAF5F2'), [KARHU, 146, H - 150 * k - 4, 150 * k], [KARHU, 62, H - 108 * k - 4, 108 * k], [KARHU, 4, H - 72 * k - 4, 72 * k]]; },
  /* a child asks a grown-up: a bubble with a question mark */
  'fi-kysyy': (H) => [wall(H, '#EAF5F2') + FA.maitresse({ x: 206, y: H - 8, s: 1.14, turn: -1, la: [-7, 6, -13, 9] }) + ki('karim', { x: 104, y: H - 10, s: 1.5, turn: 1, mood: 'open', ra: [8, 3, 14, -3] }) + kupla(92, 4, 46, 36, 1, FA.TX(92, 32, '?', 28, T.teal))],
  /* one tells, the other has a hand up and waits */
  'fi-vuoro': (H) => [wall(H, '#F3EFFA') + ki('awa', { x: 98, y: H - 10, s: 1.5, turn: 1, mood: 'open', ra: [8, 3, 15, -2] }) + ki('malo', { x: 204, y: H - 10, s: 1.5, turn: -1, mood: 'smile', ra: ylos }) + kupla(92, 4, 58, 32, 1, rivit(92, 4, 58))],
  /* the one who holds the talking stone tells, the others listen */
  'fi-kivi': (H) => [wall(H, '#F9EFDD') + ki('lea', { x: 70, y: H - 10, s: 1.46, turn: 1, mood: 'smile' }) + ki('karim', { x: 150, y: H - 10, s: 1.46, mood: 'open', la: [-7, 7, -4, 5], ra: [7, 7, 4, 5] }) + ki('jeanne', { x: 230, y: H - 10, s: 1.46, turn: -1, mood: 'smile' }) + E(150, H - 54, 14, 9.4, '#7FB7D6', 2) + E(145, H - 58, 5, 2.6, '#D8EEF8', 0) + kupla(118, 4, 58, 32, 1, rivit(118, 4, 58))],
  /* the rest hour in the middle of the day: the curtains are drawn */
  'fi-lepo': (H) => [wall(H, '#EFEADB') + R(108, H - 122, 84, 58, '#FDF3C8', 1, 2.4) + F(`M104,${f1(H - 126)} H150 Q146,${f1(H - 92)} 148,${f1(H - 58)} H104 Z M196,${f1(H - 126)} H150 Q154,${f1(H - 92)} 152,${f1(H - 58)} H196 Z`, '#8FB9D0', 2.2) + L(`M118,${f1(H - 122)} V${f1(H - 60)} M132,${f1(H - 122)} V${f1(H - 60)} M168,${f1(H - 122)} V${f1(H - 60)} M182,${f1(H - 122)} V${f1(H - 60)}`, '#6E9BB5', 2) + L(`M98,${f1(H - 127)} H202`, '#7A5230', 5) + R(14, H - 30, 126, 15, '#7EA2E6', 6, 1.8) + R(160, H - 30, 126, 15, '#F2A0B5', 6, 1.8) + `<g transform="translate(18 ${f1(H - 44)}) rotate(-90)">${ki('noe', { x: 0, y: 94, s: 1.4, mood: 'calm' })}</g><g transform="translate(164 ${f1(H - 44)}) rotate(-90)">${ki('jeanne', { x: 0, y: 94, s: 1.4, mood: 'calm' })}</g>`],
  /* hippa: the one with the red band is it */
  'fi-hippa1': (H) => [yard(H) + ki('lea', { x: 72, y: H - 10, s: 1.75, turn: 1, mood: 'smile' }) + ki('noe', { x: 150, y: H - 10, s: 1.75, mood: 'smile', ra: ylos }) + ki('awa', { x: 228, y: H - 10, s: 1.75, turn: -1, mood: 'smile', la: [-8, 2, -19, -4] }) + L(`M190,${f1(H - 84)} q-7,16 -3,30 M190,${f1(H - 84)} q5,14 10,26`, '#E0322E', 6)],
  'fi-hippa2': (H) => [yard(H) + ki('noe', { x: 78, y: H - 12, s: 1.7, turn: 1, mood: 'open', ...juoksu, ra: [9, 1, 19, -3] }) + nauha(78, H - 12, 1.7) + ki('lea', { x: 168, y: H - 14, s: 1.6, turn: 1, mood: 'smile', ...juoksu }) + ki('awa', { x: 232, y: H - 18, s: 1.5, turn: 1, mood: 'smile', ...juoksu })],
  'fi-hippa3': (H) => [yard(H) + ki('noe', { x: 116, y: H - 12, s: 1.75, turn: 1, mood: 'open', ...juoksu, ra: [9, 1, 20, 1] }) + nauha(116, H - 12, 1.75) + ki('lea', { x: 186, y: H - 12, s: 1.75, turn: 1, mood: 'open', ...juoksu, la: [-8, 7, -11, 15] })],
  'fi-hippa4': (H) => [yard(H) + ki('lea', { x: 78, y: H - 12, s: 1.7, turn: 1, mood: 'open', ...juoksu, ra: [9, 1, 19, -3] }) + nauha(78, H - 12, 1.7) + ki('noe', { x: 168, y: H - 14, s: 1.6, turn: 1, mood: 'smile', ...juoksu }) + ki('awa', { x: 232, y: H - 18, s: 1.5, turn: 1, mood: 'smile', ...juoksu })],
  /* peili: the one at the front turns; the others move only when nobody looks */
  'fi-peili1': (H) => [yard(H) + L(`M176,${f1(H - 6)} L186,${f1(H - 40)}`, '#FFFFFF', 5) + ki('malo', { x: 66, y: H - 12, s: 1.75, back: true }) + ki('awa', { x: 208, y: H - 20, s: 1.65, turn: -1 }) + ki('noe', { x: 250, y: H - 10, s: 1.75, turn: -1 })],
  'fi-peili2': (H) => [yard(H) + L(`M238,${f1(H - 6)} L248,${f1(H - 40)}`, '#FFFFFF', 5) + ki('malo', { x: 66, y: H - 12, s: 1.75, back: true }) + ki('awa', { x: 152, y: H - 20, s: 1.65, turn: -1, mood: 'smile', la: [-12, 0, -17, 7], ra: [12, -2, 17, -8], ll: [-8, 10, -14, 20], rl: [8, 9, 11, 21] }) + ki('noe', { x: 212, y: H - 10, s: 1.75, turn: -1, mood: 'smile', la: [-9, -4, -14, -12], ra: [10, 2, 15, 10], ll: [-8, 10, -12, 21], rl: [6, 11, 9, 21] })],
  'fi-peili3': (H) => [yard(H) + L(`M250,${f1(H - 6)} L260,${f1(H - 40)}`, '#FFFFFF', 5) + ki('malo', { x: 66, y: H - 12, s: 1.75, turn: 1, mood: 'open', ra: [9, 1, 19, -2] }) + ki('awa', { x: 140, y: H - 20, s: 1.65, turn: -1, mood: 'calm', la: [-6, 8, -4, 16], ra: [6, 8, 4, 16] }) + ki('noe', { x: 200, y: H - 10, s: 1.75, turn: -1, mood: 'calm', la: [-6, 8, -4, 16], ra: [6, 8, 4, 16] })],
  'fi-peili4': (H) => [yard(H) + ki('malo', { x: 92, y: H - 12, s: 1.75, back: true }) + ki('awa', { x: 142, y: H - 12, s: 1.75, turn: -1, mood: 'smile', la: [-9, 1, -19, -1] }) + ki('noe', { x: 226, y: H - 14, s: 1.65, turn: -1, mood: 'open' })],
  /* hopscotch: chalk, stone, hop, the stone comes back */
  'fi-ruutu1': (H) => [asfaltti(H) + ruudukko(H, 3) + ki('jeanne', { x: 236, y: H - 10, s: 1.75, turn: -1, la: [-7, 9, -14, 17] }) + L(`M210,${f1(H - 52)} l-6,14`, '#F4C542', 6)],
  'fi-ruutu2': (H) => [asfaltti(H) + ruudukko(H) + ki('jeanne', { x: 76, y: H - 10, s: 1.75, turn: 1, ra: [9, 0, 18, -6] }) + `<path d="M116,${f1(H - 72)} Q176,${f1(H - 124)} 214,${f1(H - 34)}" fill="none" stroke="#F0784A" stroke-width="3.4" stroke-dasharray="8 7" stroke-linecap="round"/>` + E(216, H - 22, 9, 6, '#6B7280', 2)],
  'fi-ruutu3': (H) => [asfaltti(H) + ruudukko(H) + E(236, H - 22, 9, 6, '#6B7280', 2) + ki('jeanne', { x: 166, y: H - 26, s: 1.7, turn: 1, mood: 'open', la: [-10, -3, -18, -10], ra: [10, -3, 18, -10], rl: [6, 8, -1, 14] }) + L(`M146,${f1(H - 18)} h12 M172,${f1(H - 18)} h12`, '#F0784A', 3.4)],
  'fi-ruutu4': (H) => [asfaltti(H) + ruudukko(H) + ki('jeanne', { x: 82, y: H - 10, s: 1.75, mood: 'smile', ra: ylos }) + E(82 + 11 * 1.75 + 5, H - 106, 9, 6.4, '#6B7280', 2)],
  /* a child rows with a grown-up: a wooden boat, both in life jackets, the child holds the oars */
  'fi-soutu': (H) => [`<rect width="300" height="${f1(H)}" fill="#EAF5FA"/><path d="M0,${f1(H * 0.34)} Q40,${f1(H * 0.22)} 84,${f1(H * 0.32)} T170,${f1(H * 0.28)} T300,${f1(H * 0.3)} V${f1(H * 0.56)} H0 Z" fill="#A9CC8C"/><rect y="${f1(H * 0.5)}" width="300" height="${f1(H * 0.5)}" fill="#8FCBE6"/>` + FA.adulte({ x: 194, y: H + 3, s: 1.2, turn: -1 }) + NO.vest(194, H - 14, 1.56) + ki('lea', { x: 112, y: H - 14, s: 1.36, turn: 1, mood: 'smile', la: [-7, 5, -9, 11], ra: [7, 5, 9, 11] }) + NO.vest(112, H - 14, 1.36) + NO.boatBody(150, H - 30, 1.16) + `<rect y="${f1(H - 6)}" width="300" height="6" fill="#8FCBE6"/>` + L(`M126,${f1(H - 50)} L196,${f1(H - 8)} M98,${f1(H - 50)} L34,${f1(H - 8)}`, OUT, 7.4) + L(`M126,${f1(H - 50)} L196,${f1(H - 8)} M98,${f1(H - 50)} L34,${f1(H - 8)}`, '#C98F4C', 4.4) + L(`M10,${f1(H - 5)} q10,-6 20,0 t20,0 M232,${f1(H - 5)} q10,-6 20,0 t20,0`, '#FFFFFF', 3)],
  /* football: the ball between two, a pass, a shot, a goal */
  'fi-jalka1': (H) => [yard(H) + ki('karim', { x: 86, y: H - 12, s: 1.75, turn: 1, mood: 'smile' }) + ki('lea', { x: 214, y: H - 12, s: 1.75, turn: -1, mood: 'smile' }) + pallo(150, H - 24, 0.3)],
  'fi-jalka2': (H) => [yard(H) + ki('karim', { x: 76, y: H - 12, s: 1.75, turn: 1, rl: [8, 9, 18, 15] }) + ki('lea', { x: 232, y: H - 12, s: 1.75, turn: -1, mood: 'smile' }) + pallo(168, H - 24, 0.3) + L(`M122,${f1(H - 32)} h20 M118,${f1(H - 20)} h22`, '#F0784A', 3.6)],
  'fi-jalka3': (H) => [yard(H) + maali(H, 206) + ki('lea', { x: 90, y: H - 12, s: 1.75, turn: 1, mood: 'open', rl: [8, 9, 18, 14] }) + pallo(166, H - 44, 0.3) + L(`M126,${f1(H - 42)} h18 M124,${f1(H - 30)} h16`, '#F0784A', 3.6)],
  'fi-jalka4': (H) => [yard(H) + maali(H, 206) + pallo(248, H - 28, 0.3) + ki('karim', { x: 82, y: H - 12, s: 1.75, mood: 'smile', ra: ylos, la: [-9, -7, -11, -18] }) + ki('lea', { x: 150, y: H - 12, s: 1.75, mood: 'smile', ra: ylos, la: [-9, -7, -11, -18] })],
});
/* the fox and the bear grow with a high picture, so the field is not an empty sky */
for (const id of Object.keys(NO.SCENE).filter((k) => /^fi-kk-/.test(k))) { const f = NO.SCENE[id]; NO.SCENE[id] = (H) => { const g = Math.min(1.34, Math.max(1, H / 170)); return f(H).map((l) => (Array.isArray(l) && (l[0] === KARHU || l[0] === KETTU) ? [l[0], Math.max(-6, Math.min(306 - l[3] * g, l[1] + l[3] / 2 - l[3] * g / 2)), l[2] + l[3] - l[3] * g, l[3] * g, ...l.slice(4)] : l)); }; }
/** the part of a scene (300 wide) that has something in it, and the least height that keeps bubbles and flags off the heads */
const RAJA = {
  jemappelle: [58, 238, 152], pardon: [44, 268, 126], bonappetit: [30, 270, 126], merci: [52, 252, 126], atchoum: [54, 252, 126], anniversaire: [40, 262, 138], 'ruzie-bal': [62, 238, 126], dos: [52, 254, 152], 'ake-ned': [0, 296, 146],
  'gjem-ropa': [14, 298, 132], 'gjem-blunda': [14, 284, 126], 'gjem-leta': [56, 298, 126], 'gjem-hittad': [68, 300, 126], 'spill-dra': [0, 300, 104], 'spill-tau': [88, 212, 160], 'lek-hoppa hage': [30, 284, 126], 'spill-fotball': [40, 300, 126], 'spill-blink': [34, 300, 150], 'fi-peili': [16, 290, 122],
  'sted-garderobe': [16, 284, 152], 'sted-ake': [60, 296, 130], 'sted-fotball': [56, 298, 124], 'sted-bibliotek': [56, 294, 146], 'sted-skog': [6, 298, 150], 'sted-bok': [62, 286, 132], 'fi-lepo': [8, 294, 134],
  'lek-turas': [28, 272, 164], 'lek-avbryt': [16, 278, 158], 'lek-alene': [16, 286, 122], 'lek-med': [34, 280, 122], 'lytt-ser': [58, 242, 164], 'lytt-bort': [58, 286, 164], 'hend-votter': [80, 264, 126], 'hend-kjelke': [56, 252, 126], 'hend-tarn': [54, 282, 126], 'hend-morkt': [10, 296, 128], 'lost-votter': [60, 246, 126], 'lost-kjelke': [0, 300, 122], 'lost-tarn': [46, 262, 126], 'lost-morkt': [6, 300, 128], 'vise-sporre': [52, 264, 160], 'vise-ta': [58, 254, 126], 'fi-soutu': [20, 280, 138], 'bev-lov': [60, 236, 158], 'bev-spring': [34, 286, 176], 'bev-sno': [44, 262, 130],
  'fi-kysyy': [58, 250, 166], 'fi-vuoro': [56, 244, 160], 'fi-kivi': [38, 262, 160],
  ...Object.fromEntries(['fi-hippa1', 'fi-hippa2', 'fi-hippa4', 'fi-peili1', 'fi-peili2', 'fi-peili3', 'fi-jalka2'].map((k) => [k, [40, 274, 134]])), 'fi-hippa3': [66, 246, 136], 'fi-peili4': [58, 262, 140], 'fi-ruutu1': [104, 270, 134], 'fi-ruutu2': [44, 262, 140], 'fi-ruutu3': [104, 262, 150], 'fi-ruutu4': [48, 262, 140], 'fi-jalka1': [54, 246, 134], 'fi-jalka3': [56, 298, 134], 'fi-jalka4': [44, 298, 140],
};
/** one door for scenes: "s:<id>"; the drawings themselves carry no words. The picture shows the people, not the empty wall: it is cut to them, and a cell higher than that gets a lower picture */
const scene = (id, w, h) => {
  const q = RAJA[id]; if (!q) return NO.scene(id, w, h);
  const [x0, x1, hm] = q, vw = Math.min(300, Math.max(x1 - x0, hm * w / h)), H = Math.min(hm * 1.12, vw * h / w), hh = Math.round(H * w / vw), iw = Math.round(w * 300 / vw), left = Math.max(0, Math.min(300 - vw, (x0 + x1) / 2 - vw / 2));
  /* one svg with the part in its viewBox: nothing of the page stands outside its box */
  const k = iw / 300, osa = (NO.scene(id, iw, hh).match(/<svg[^>]*>[\s\S]*?<\/svg>|<img [^>]*>/g) || []).map((s) => {
    if (s.startsWith('<svg')) return `<g>${s.slice(s.indexOf('>') + 1, -6)}</g>`;
    const px = (n) => f1(parseFloat(new RegExp(n + ':(-?[\\d.]+)px').exec(s)[1]) / k);
    return `<image href="${/src="([^"]*)"/.exec(s)[1]}" data-svk-inpic="${(/data-svk-inpic="([^"]*)"/.exec(s) || [])[1] || ''}" x="${px('left')}" y="${px('top')}" width="${px('width')}" height="${px('height')}"/>`;
  }).join('');
  return `<div data-svk-panel="1" data-fik-kuva="${id}" style="position:relative;width:${w}px;height:${hh}px;border-radius:10px;overflow:hidden;line-height:0;flex-shrink:0"><svg data-lcs-story-panel="1" xmlns="http://www.w3.org/2000/svg" width="${w}" height="${hh}" viewBox="${f1(left)} 0 ${f1(vw)} ${f1(hh / k)}" style="display:block">${osa}</svg></div>`;
};
module.exports = { ...NO, NO, RAJA, LAPSET, HODE, taler, PAIKKA, OSAT, ORD, PLAGG, DRAWN, scene, KIRJAT, kasi, SORMI };
void f1;
