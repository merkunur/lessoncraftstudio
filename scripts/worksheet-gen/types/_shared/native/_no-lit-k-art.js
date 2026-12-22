/**
 * _no-lit-k-art.js: the drawings of the Norwegian pages for the oldest kindergarten children (batch no-lit-k, Daily Teaching
 * System, 2026-12-22): the three billy goats Bruse and the troll, Gullhår, a boathouse, an anorak, a lamb with a bottle, places of
 * a cat, clothes to colour, fish and a rowing boat, a bicycle with numbers, posters, book pages read from the left or the right.
 * Children and school scenes come from _fr-lit-k-art.js, the pancake and the play scenes from _sv-lit-k-art.js, cats and small
 * things from _nl-lit-k-art.js. Pure functions; library pictures are read only when a page is built.
 */
'use strict';
const NA = require('./_nl-lit-k-art.js');
const { FA, A, V2, SVB, T, OUT, stage, sq, svg, pics, src } = NA;
const { R, E, L, F, TX, circ, f1, ki, wall, yard } = FA;
const TEAL = T.teal, CORAL = T.coral, SKIN = '#F0C49B';
/** the children of the batch and the figures of the kit */
const BARN = { Nora: 'lea', Elle: 'jeanne', Aksel: 'noe', Jakub: 'malo', Amina: 'awa', Sara: 'ines', Jonas: 'karim' };

/* ================================================================ scenes: layers in a box 300 wide */
const GOAT = 'farm animals/goat', TROLL = 'sachunterricht/ogre', FLIP = 'transform:scaleX(-1)';
const hill = (H) => `<rect width="300" height="${f1(H)}" fill="#EAF5FA"/><path d="M150,${f1(H * 0.42)} L210,${f1(H * 0.12)} L300,${f1(H * 0.5)} V${f1(H)} H120 Z" fill="#B9C7CF"/><path d="M190,${f1(H * 0.22)} L210,${f1(H * 0.12)} L232,${f1(H * 0.22)} L218,${f1(H * 0.2)} L209,${f1(H * 0.25)} Z" fill="#FFFFFF"/><path d="M0,${f1(H * 0.6)} Q90,${f1(H * 0.46)} 180,${f1(H * 0.56)} T300,${f1(H * 0.5)} V${f1(H)} H0 Z" fill="#BFE0A8"/>`;
/** a wooden bridge over a brook: the ground on both sides, the water below */
const bridge = (H) => `<rect width="300" height="${f1(H)}" fill="#EAF5FA"/><path d="M0,${f1(H - 62)} H62 L74,${f1(H)} H0 Z M300,${f1(H - 62)} H238 L226,${f1(H)} H300 Z" fill="#BFE0A8" stroke="${OUT}" stroke-width="1.6"/><path d="M69,${f1(H - 24)} H231 L226,${f1(H)} H74 Z" fill="#8FCBE6"/>` + L(`M84,${f1(H - 13)} q12,-6 24,0 t24,0 M170,${f1(H - 9)} q12,-6 24,0`, '#FFFFFF', 2.6);
const planks = (H) => R(50, H - 68, 200, 11, '#C98F4C', 2, 2) + L(`M80,${f1(H - 68)} v11 M110,${f1(H - 68)} v11 M140,${f1(H - 68)} v11 M170,${f1(H - 68)} v11 M200,${f1(H - 68)} v11 M224,${f1(H - 68)} v11`, '#8A5A2B', 1.6);
const goatOn = (H, x, s) => [GOAT, x, H - 64 - s * 0.94, s, FLIP];
const gull = (o) => FA.person({ age: 'child', skin: 's1', hair: 'long', hairColor: 'blond', top: 'red', bottomColor: 'navy', ...o }).svg;
const bowl = (x, y, k) => `<g transform="translate(${x} ${y}) scale(${k})">` + E(0, -13, 20, 6, '#F6E7C1', 2 / k) + F('M-20,-13 Q-17,6 0,6 Q17,6 20,-13 Q0,-5 -20,-13 Z', '#5AA9D6', 2 / k) + '</g>';
const chair = (x, y, k, broken) => `<g transform="translate(${x} ${y}) scale(${k})">` + (broken ? `<g transform="rotate(-14)">${R(-16, -44, 6, 34, '#C98F4C', 1, 1.8 / k)}${R(-16, -14, 32, 6, '#C98F4C', 1, 1.8 / k)}</g>` + R(8, -5, 24, 5, '#C98F4C', 1, 1.8 / k) + `<g transform="rotate(40 -22 -4)">${R(-34, -6, 20, 5, '#C98F4C', 1, 1.8 / k)}</g>` : R(-16, -48, 6, 48, '#C98F4C', 1, 1.8 / k) + R(-16, -22, 32, 6, '#C98F4C', 1, 1.8 / k) + R(10, -16, 6, 16, '#C98F4C', 1, 1.8 / k) + R(-16, -44, 12, 15, '#E3C08E', 1, 1.6 / k)) + '</g>';
const bed = require('./_no-lit-k-art2.js').seng({ R, F, L, f1 });
const say = (x, y, w, h, d = 1) => F(`M${x + 8},${y} h${w - 16} q8,0 8,8 v${h - 16} q0,8 -8,8 h${-(w / 2 - 14)} l${d > 0 ? '-12,11 l-2,-11' : '2,11 l-16,-11'} h${-(w / 2 - 16)} q-8,0 -8,-8 v${-(h - 16)} q0,-8 8,-8 Z`, '#FFFFFF', 1.8);
const shelf = (x, y, w, n, seed = 0) => R(x, y, w, 5, '#A8743A', 1, 1.4) + Array.from({ length: n }, (_, i) => { const bw = (w - 6) / n, h = 20 + ((i * 7 + seed) % 4) * 3; return R(x + 3 + i * bw, y - h, bw - 1.4, h, ['#D9534F', '#4A7BD0', '#F4C542', '#2A9D8F', '#9B6BC7'][(i + seed) % 5], 1, 1.2); }).join('');
const boatBody = (x, y, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})">` + F('M-92,-18 Q-76,20 -50,20 H50 Q76,20 92,-18 Q0,-4 -92,-18 Z', '#C98F4C', 2.2 / k) + L('M-84,-6 Q0,8 84,-6 M-74,7 Q0,17 74,7', '#8A5A2B', 1.8 / k) + '</g>';
/** a life vest on a child that stands at x, y with size s */
const vest = (x, y, s) => { const w = 9.4 * s, t = y - 37 * s; return `<g>${F(`M${f1(x - w)},${f1(t)} Q${x},${f1(t + 5 * s)} ${f1(x + w)},${f1(t)} L${f1(x + w)},${f1(t + 17 * s)} H${f1(x - w)} Z`, '#F2784B', 1.8)}${L(`M${f1(x - w)},${f1(t + 11 * s)} H${f1(x + w)} M${x},${f1(t + 3 * s)} V${f1(t + 17 * s)}`, '#FFF3C4', 2.4)}</g>`; };

const SCENE = {
  /* De tre bukkene Bruse */
  'bukk-start': (H) => [hill(H), [GOAT, 6, H - 70, 60, FLIP], [GOAT, 62, H - 98, 90, FLIP], [GOAT, 148, H - 136, 130, FLIP]],
  'bukk-liten': (H) => [bridge(H), [TROLL, 96, H - 62, 66], planks(H), goatOn(H, 108, 48)],
  'bukk-mellom': (H) => [bridge(H), [TROLL, 100, H - 62, 66], planks(H), goatOn(H, 104, 78)],
  'bukk-stor': (H) => [bridge(H), planks(H), [TROLL, 170, H - 152, 88], goatOn(H, 52, 118)],
  'bukk-elv': (H) => [bridge(H), [TROLL, 176, H - 66, 62, 'transform:rotate(38deg)'], L(`M160,${f1(H - 26)} l-14,-12 M172,${f1(H - 34)} l-6,-15 M240,${f1(H - 30)} l12,-12`, '#4F9ED0', 3.4), planks(H), goatOn(H, 66, 118)],
  'bukk-seter': (H) => [hill(H), [GOAT, 4, H - 92, 88], [GOAT, 92, H - 62, 56], [GOAT, 158, H - 136, 130, FLIP], [28, 60, 128, 150, 262, 284].map((x, i) => L(`M${x},${f1(H - 6 - (i % 2) * 5)} l-3,-10 M${x},${f1(H - 6 - (i % 2) * 5)} l3,-10`, '#4E8F4A', 2.4)).join('')],
  /* Gullhår og de tre bjørnene */
  'gull-hus': (H) => [yard(H), ['camping/cabin', 150, H - 142, 138], gull({ x: 84, y: H - 10, s: 1.4, turn: 1, ra: [9, 0, 18, -4] })],
  'gull-grot': (H) => [wall(H, '#F9EFDD') + gull({ x: 62, y: H - 10, s: 1.4, turn: 1, ra: [9, 0, 18, -3] }) + R(96, H - 54, 194, 8, '#C98F4C', 2, 1.8) + R(106, H - 46, 7, 38, '#A8743A', 0, 1.4) + R(272, H - 46, 7, 38, '#A8743A', 0, 1.4) + bowl(122, H - 58, 0.7) + bowl(176, H - 60, 1.12) + bowl(246, H - 63, 1.6)],
  'gull-stol': (H) => [wall(H, '#F3EFFA') + chair(224, H - 10, 1.9) + chair(142, H - 10, 1.3) + chair(74, H - 12, 0.86, true) + gull({ x: 30, y: H - 10, s: 1.3, mood: 'open' })],
  'gull-seng': (H) => [wall(H, '#EAF5F2') + bed(150, H - 14, 2.1, false) + `<g transform="translate(96 ${f1(H - 74)}) rotate(-90)">${gull({ x: 0, y: 72, s: 1.36, mood: 'calm' })}</g>` + F(`M112,${f1(H - 88)} Q180,${f1(H - 98)} 238,${f1(H - 80)} V${f1(H - 40)} H112 Z`, '#7EA2E6', 2.2) + TX(66, H - 104, 'z', 20, TEAL) + TX(82, H - 118, 'z', 26, TEAL)],
  'gull-bjorn': (H) => [wall(H, '#EAF5F2'), ['camping/bear', 160, H - 148, 140], ['camping/bear', 78, H - 112, 104], ['camping/bear', 12, H - 78, 70]],
  'gull-lop': (H) => [yard(H), ['camping/cabin', 6, H - 146, 130], gull({ x: 212, y: H - 10, s: 1.4, turn: 1, mood: 'open', la: [-9, -4, -14, -12], ra: [9, -4, 14, -12], ll: [-6, 11, -13, 18], rl: [7, 10, 9, 20] }) + L(`M150,${f1(H - 50)} h20 M146,${f1(H - 34)} h20 M152,${f1(H - 18)} h16`, '#9A8F80', 2.6)],
  /* places with an inside voice or an outside voice */
  'sted-garderobe': (H) => [wall(H, '#F9EFDD') + R(20, H - 142, 260, 7, '#A8743A', 2, 1.6) + [60, 128, 196, 262].map((x) => circ(x, H - 132, 3, OUT)).join('') + R(20, H - 34, 128, 8, '#C98F4C', 2, 1.6) + R(28, H - 26, 6, 18, '#A8743A', 0, 1.2) + R(134, H - 26, 6, 18, '#A8743A', 0, 1.2) + ki('malo', { x: 224, y: H - 10, s: 1.35 }), ['clothing/raincoat', 34, H - 134, 56], ['clothing/jacket', 102, H - 134, 54], ['clothing/rain_boots', 62, H - 66, 34]],
  'sted-hvile': (H) => [wall(H, '#E3E8F2') + R(20, H - 30, 118, 14, '#7EA2E6', 6, 1.8) + R(164, H - 30, 118, 14, '#F2A0B5', 6, 1.8) + `<g transform="translate(24 ${f1(H - 42)}) rotate(-90)">${ki('noe', { x: 0, y: 84, s: 1.24, mood: 'calm' })}</g><g transform="translate(168 ${f1(H - 42)}) rotate(-90)">${ki('jeanne', { x: 0, y: 84, s: 1.24, mood: 'calm' })}</g>` + F(`M250,24 Q232,28 232,44 Q234,60 252,62 Q226,68 220,46 Q218,26 240,20 Q246,20 250,24 Z`, '#F7D774', 1.6)],
  'sted-ake': (H) => [`<rect width="300" height="${f1(H)}" fill="#DCEBF4"/><path d="M0,${f1(H - 96)} Q60,${f1(H - 84)} 104,${f1(H - 44)} Q140,${f1(H - 16)} 300,${f1(H - 14)} V${f1(H)} H0 Z" fill="#FFFFFF" stroke="${OUT}" stroke-width="1.4"/>` + L(`M44,${f1(H - 78)} Q88,${f1(H - 52)} 112,${f1(H - 24)} M30,${f1(H - 72)} Q74,${f1(H - 46)} 100,${f1(H - 18)}`, '#B9CBD8', 2) + ki('ines', { x: 160, y: H + 2, s: 1.5, turn: 1, mood: 'open', coat: 'orange', ra: [8, 0, 13, -6], la: [-8, 0, -13, -6] }), ['winter/sled', 116, H - 88, 87], ['winter/evergreen', 230, H - 100, 62]],
  'sted-fotball': (H) => [yard(H) + ki('karim', { x: 90, y: H - 10, s: 1.4, turn: 1, mood: 'open', rl: [7, 9, 17, 14] }) + `<path d="M212,${f1(H - 14)} V${f1(H - 104)} H292 V${f1(H - 14)}" fill="#FFFFFF" fill-opacity=".5" stroke="${OUT}" stroke-width="5"/>` + L(`M226,${f1(H - 102)} V${f1(H - 16)} M242,${f1(H - 102)} V${f1(H - 16)} M258,${f1(H - 102)} V${f1(H - 16)} M274,${f1(H - 102)} V${f1(H - 16)} M214,${f1(H - 80)} H290 M214,${f1(H - 56)} H290 M214,${f1(H - 32)} H290`, '#A79F93', 1.4), `<g transform="translate(128 ${f1(H - 48)}) scale(.34)">${circ(50, 50, 46, '#FFFFFF')}${F('M50,30 L68,44 L61,66 H39 L32,44 Z', OUT, 2)}${L('M50,30 V6 M68,44 L92,36 M61,66 L76,88 M39,66 L24,88 M32,44 L8,36', OUT, 5)}</g>`],
  'sted-bibliotek': (H) => [wall(H, '#F3EFFA') + R(150, H - 142, 140, 134, '#C98F4C', 2, 2) + `<rect x="156" y="${f1(H - 136)}" width="128" height="122" fill="#8A5A2B"/>` + shelf(156, H - 100, 128, 9, 1) + shelf(156, H - 58, 128, 9, 3) + shelf(156, H - 16, 128, 9, 2) + ki('awa', { x: 86, y: H - 10, s: 1.4, turn: 1, ra: [8, 3, 13, -1] }), ['classroom/book', 96, H - 66, 34]],
  'sted-skog': (H) => [yard(H), ['camping/pine_tree', 6, H - 144, 104], ['camping/pine_tree', 194, H - 152, 108], ki('jeanne', { x: 120, y: H - 10, s: 1.34, mood: 'open', ra: [8, -7, 9, -15] }) + ki('malo', { x: 184, y: H - 10, s: 1.34, turn: -1, mood: 'open' })],
  'sted-bok': (H) => [wall(H, '#F9EFDD') + FA.maitresse({ x: 96, y: H - 8, s: 1.02, turn: 1, ra: [9, 4, 17, -1] }) + ki('noe', { x: 196, y: H - 10, s: 1.3, turn: -1 }) + ki('awa', { x: 254, y: H - 10, s: 1.3, turn: -1 }), ['classroom/book', 108, H - 74, 38]],
  /* playing together, and asking for something */
  'lek-turas': (H) => [wall(H, '#EAF5F2') + ki('lea', { x: 58, y: H - 10, s: 1.36, turn: 1 }) + ki('karim', { x: 150, y: H - 10, s: 1.36, mood: 'open' }) + ki('jeanne', { x: 242, y: H - 10, s: 1.36, turn: -1 }) + say(160, 3, 50, 34, -1), `<g transform="translate(140 ${f1(H - 58)})">${E(10, 8, 13, 9, '#9AA0A6', 1.8)}</g>`],
  'lek-avbryt': (H) => [wall(H, '#F9EFDD') + ki('lea', { x: 58, y: H - 10, s: 1.36, mood: 'open' }) + ki('karim', { x: 150, y: H - 10, s: 1.36, mood: 'open' }) + ki('jeanne', { x: 242, y: H - 10, s: 1.36, mood: 'open' }) + say(20, 2, 46, 30) + say(128, 2, 46, 30) + say(226, 2, 46, 30, -1)],
  'lek-alene': (H) => [yard(H) + ki('ines', { x: 42, y: H - 10, s: 1.34, mood: 'sad' }) + ki('noe', { x: 178, y: H - 10, s: 1.34, turn: 1 }) + ki('awa', { x: 258, y: H - 10, s: 1.34, turn: -1 }), ['toys/ball', 202, H - 42, 32]],
  'lek-med': (H) => [yard(H) + ki('ines', { x: 60, y: H - 10, s: 1.34, turn: 1, mood: 'smile' }) + ki('noe', { x: 160, y: H - 10, s: 1.34, mood: 'smile' }) + ki('awa', { x: 254, y: H - 10, s: 1.34, turn: -1, mood: 'smile' }), ['toys/ball', 92, H - 44, 34]],
  'lytt-ser': (H) => [wall(H, '#F3EFFA') + ki('awa', { x: 86, y: H - 10, s: 1.4, turn: 1, mood: 'open' }) + say(100, 3, 60, 36, -1) + ki('malo', { x: 214, y: H - 10, s: 1.4, turn: -1, mood: 'smile' })],
  'lytt-bort': (H) => [wall(H, '#F3EFFA') + ki('awa', { x: 86, y: H - 10, s: 1.4, turn: 1, mood: 'open' }) + say(100, 3, 60, 36, -1) + ki('malo', { x: 214, y: H - 10, s: 1.4, turn: 1, back: true }), ['toys/car', 246, H - 42, 36]],
  /* small happenings */
  'hend-votter': (H) => [`<rect width="300" height="${f1(H)}" fill="#DCEBF4"/><path d="M0,${f1(H - 40)} Q150,${f1(H - 56)} 300,${f1(H - 40)} V${f1(H)} H0 Z" fill="#FFFFFF"/>` + ki('jeanne', { x: 112, y: H - 10, s: 1.42, mood: 'sad', coat: 'red' }), ['clothing/mitten', 214, H - 60, 44]],
  'hend-kjelke': (H) => [`<rect width="300" height="${f1(H)}" fill="#DCEBF4"/><path d="M0,${f1(H - 40)} Q150,${f1(H - 56)} 300,${f1(H - 40)} V${f1(H)} H0 Z" fill="#FFFFFF"/>` + ki('noe', { x: 84, y: H - 10, s: 1.42, turn: 1, mood: 'sad', coat: 'teal', ra: [9, 2, 19, 2] }), ['winter/sled', 130, H - 84, 96], F(`M126,${f1(H - 30)} Q160,${f1(H - 60)} 190,${f1(H - 44)} Q226,${f1(H - 58)} 246,${f1(H - 24)} Z`, '#FFFFFF', 1.8)],
  'hend-tarn': (H) => [wall(H, '#F9EFDD') + ki('malo', { x: 82, y: H - 10, s: 1.42, mood: 'sad' }), ['toys/blocks', 176, H - 62, 54], R(150, H - 26, 16, 16, '#D9534F', 1, 1.8) + R(238, H - 28, 16, 16, '#F4C542', 1, 1.8) + R(262, H - 24, 15, 15, '#4A7BD0', 1, 1.8)],
  'hend-morkt': (H) => [`<rect width="300" height="${f1(H)}" fill="#3C4A66"/>` + E(250, 30, 16, 16, '#F7D774', 0) + bed(168, H - 12, 1.9) + ki('awa', { x: 74, y: H - 10, s: 1.42, mood: 'sad' })],
  'lost-votter': (H) => [`<rect width="300" height="${f1(H)}" fill="#DCEBF4"/><path d="M0,${f1(H - 40)} Q150,${f1(H - 56)} 300,${f1(H - 40)} V${f1(H)} H0 Z" fill="#FFFFFF"/>` + ki('jeanne', { x: 90, y: H - 10, s: 1.42, turn: 1, mood: 'smile', coat: 'red', ra: [9, 2, 18, -1] }) + ki('malo', { x: 216, y: H - 10, s: 1.42, turn: -1, mood: 'smile', coat: 'teal', la: [-9, 2, -18, -1] }), ['clothing/mitten', 132, H - 72, 40]],
  'lost-kjelke': (H) => [`<rect width="300" height="${f1(H)}" fill="#DCEBF4"/><path d="M0,${f1(H - 40)} Q150,${f1(H - 56)} 300,${f1(H - 40)} V${f1(H)} H0 Z" fill="#FFFFFF"/>` + ki('noe', { x: 60, y: H - 10, s: 1.42, turn: -1, mood: 'open', coat: 'teal', ra: [9, 3, 19, 4] }) + ki('ines', { x: 268, y: H - 10, s: 1.42, turn: -1, mood: 'open', coat: 'orange', la: [-9, 3, -19, 4] }), ['winter/sled', 116, H - 84, 98]],
  'lost-tarn': (H) => [wall(H, '#F9EFDD') + ki('malo', { x: 74, y: H - 10, s: 1.42, turn: 1, mood: 'smile', ra: [9, 1, 18, -2] }) + ki('jeanne', { x: 234, y: H - 10, s: 1.42, turn: -1, mood: 'smile', la: [-9, 1, -18, -2] }), ['toys/blocks', 116, H - 84, 78]],
  'lost-morkt': (H) => [`<rect width="300" height="${f1(H)}" fill="#F6E7C1"/>` + E(250, 30, 16, 16, '#F7D774', 1.6) + bed(168, H - 12, 1.9) + ki('awa', { x: 74, y: H - 10, s: 1.42, mood: 'smile', ra: [8, 2, 14, -4] }), ['around the house/lamp', 246, H - 100, 50]],
  /* asking before a picture is shown */
  'vise-sporre': (H) => [wall(H, '#EAF5F2') + ki('ines', { x: 80, y: H - 10, s: 1.4, turn: 1, mood: 'open', ra: [9, 1, 18, -3] }) + say(92, 3, 50, 34, -1) + ki('malo', { x: 236, y: H - 10, s: 1.4, turn: -1, mood: 'smile' }), R(112, H - 68, 40, 32, '#FFFFFF', 2, 2) + `<g transform="translate(118 ${f1(H - 65)}) scale(.28)">${FA.sq(100, '')}</g>` + circ(132, H - 56, 6, '#F4C542') + L(`M120,${f1(H - 44)} q12,-9 24,0`, TEAL, 5)],
  'vise-ta': (H) => [wall(H, '#F9EFDD') + ki('ines', { x: 86, y: H - 10, s: 1.4, turn: 1, ra: [9, -2, 19, -8] }) + ki('malo', { x: 226, y: H - 10, s: 1.4, turn: -1, mood: 'sad', la: [-8, -6, -5, -14], ra: [8, -6, 5, -14] }), R(116, H - 84, 34, 24, OUT, 4, 1.8) + circ(133, H - 72, 7, '#8FCBE6')],
  /* rowing to the fishing ground */
  'ro-baat': (H) => [`<rect width="300" height="${f1(H)}" fill="#EAF5FA"/><path d="M0,${f1(H * 0.4)} L50,${f1(H * 0.18)} L96,${f1(H * 0.38)} L140,${f1(H * 0.24)} L196,${f1(H * 0.42)} H300 V${f1(H * 0.56)} H0 Z" fill="#B9C7CF"/><rect y="${f1(H * 0.52)}" width="300" height="${f1(H * 0.48)}" fill="#8FCBE6"/>` + ki('lea', { x: 118, y: H - 14, s: 1.3, mood: 'smile' }) + vest(118, H - 14, 1.3) + ki('noe', { x: 182, y: H - 14, s: 1.3, mood: 'smile' }) + vest(182, H - 14, 1.3) + boatBody(150, H - 30, 1.1) + L(`M206,${f1(H - 58)} L262,${f1(H - 12)} M94,${f1(H - 58)} L38,${f1(H - 12)}`, '#8A5A2B', 5) + L(`M14,${f1(H - 8)} q10,-6 20,0 t20,0 M240,${f1(H - 5)} q10,-6 20,0 t20,0`, '#FFFFFF', 3)],
};

/* ================================================================ drawings in a square of 100: "d:<kind>-<id>" */
const CAT = 'animals/cat', floor = L('M2,93 H98', '#CDB892', 2.4);
const crateAt = (x, w, y = 44) => R(x, y + 8, w, 92 - y - 8, '#D9A860', 0, 2.2) + R(x - 3, y, w + 6, 9, '#B98544', 0, 2.2) + L(`M${x},${y + 24} h${w} M${x},${y + 37} h${w}`, '#A8743A', 1.8);
const treeAt = (x, k = 1) => `<g transform="translate(${x} 92) scale(${k})">` + R(-8, -50, 16, 50, '#A8743A', 2, 2.2) + `<path d="M0,-92 C24,-96 38,-80 30,-66 C36,-52 16,-44 0,-48 C-18,-44 -36,-52 -30,-66 C-38,-80 -22,-96 0,-92 Z" fill="#6FB05C" stroke="${OUT}" stroke-width="2.2"/></g>`;
const PLASS = {
  'foran-kasse': { w: 'foran kassa', v: 'foran', d: (px) => pics('foran-kasse', px, [[CAT, 25, 42, 54]], floor + crateAt(11, 78, 16)) },
  'bak-kasse': { w: 'bak kassa', v: 'bak', d: (px) => NA.poes('achter-kist', px) },
  'mellom-kasse': { w: 'mellom kassene', v: 'mellom', d: (px) => pics('mellom-kasse', px, [[CAT, 28, 48, 44]], floor + crateAt(5, 24, 54) + crateAt(71, 24, 54)) },
  'ved-kasse': { w: 'ved siden av kassa', v: 'ved siden av', d: (px) => NA.poes('naast-kist', px) },
  'paa-kasse': { w: 'på kassa', v: 'på', d: (px) => NA.poes('op-kist', px) },
  'foran-tre': { w: 'foran treet', v: 'foran', d: (px) => pics('foran-tre', px, [[CAT, 27, 47, 48]], floor + treeAt(50, 1)) },
  'bak-tre': { w: 'bak treet', v: 'bak', d: (px) => NA.poes('achter-boom', px) },
  'mellom-tre': { w: 'mellom trærne', v: 'mellom', d: (px) => pics('mellom-tre', px, [[CAT, 30, 52, 41]], floor + treeAt(17, 0.52) + treeAt(83, 0.52)) },
  'ved-tre': { w: 'ved siden av treet', v: 'ved siden av', d: (px) => NA.poes('naast-boom', px) },
  'under-bord': { w: 'under bordet', v: 'under', d: (px) => NA.poes('onder-tafel', px) },
  'paa-bord': { w: 'på bordet', v: 'på', d: (px) => NA.poes('op-tafel', px) },
  'under-stol': { w: 'under stolen', v: 'under', d: (px) => NA.poes('onder-stoel', px) },
  'paa-stol': { w: 'på stolen', v: 'på', d: (px) => NA.poes('op-stoel', px) },
};
const { P } = require('../../../data/literacy/no-lit-k.js');
/** a second meaning of a word: a bulb, a coin with a hole, a magazine; a note on a door */
const TO = {
  lyspaere: (px) => A.bulb(px),
  mynt: (px) => sq(px, circ(50, 50, 40, '#C9CFD3') + '<circle cx="50" cy="50" r="33" fill="none" stroke="#8B9198" stroke-width="2.4"/>' + circ(50, 50, 10, '#FFFFFF') + TX(26, 59, '1', 25, '#5B6068') + TX(74, 57, 'kr', 17, '#5B6068')),
  ukeblad: (px) => sq(px, F('M24,12 L80,8 L86,88 L30,94 Z', '#E3E7EA', 2) + R(16, 10, 62, 82, '#F2A0B5', 2, 2.4) + R(22, 16, 50, 13, '#D9534F', 2, 1.6) + R(22, 34, 50, 36, '#FFFFFF', 1, 1.6) + circ(47, 47, 9, SKIN) + F('M33,70 Q34,57 47,57 Q60,57 61,70 Z', TEAL, 1.6) + L('M24,77 H70 M24,84 H56', '#FFFFFF', 3.4)),
  lapp: (px) => sq(px, R(14, 2, 72, 96, '#B07A4E', 1, 2.4) + R(22, 10, 56, 34, '#9A6639', 1, 1.6) + R(22, 54, 56, 38, '#9A6639', 1, 1.6) + circ(79, 52, 3.6, '#F4C542') + R(30, 28, 38, 42, '#FFF9C9', 1, 2) + L('M36,38 H62 M36,47 H62 M36,56 H54', '#8B8479', 3) + circ(49, 29, 2.6, '#D9534F')),
  video: (px) => `<div data-svk-panel="1" style="position:relative;width:${px}px;height:${px}px;line-height:0;flex-shrink:0">${sq(px, R(4, 18, 92, 66, OUT, 6, 2) + R(10, 24, 80, 54, '#EAF5FA', 2, 0) + circ(50, 82, 1.6, '#FFFFFF') + R(70, 60, 18, 16, '#F9EFDD', 2, 1.4))}<div style="position:absolute;left:${f1(px * 0.24)}px;top:${f1(px * 0.25)}px;width:${f1(px * 0.52)}px;height:${f1(px * 0.52)}px;overflow:hidden">${FA.gens('mamie', px * 0.52)}</div></div>`,
};
/** one thing, and many of it */
const EN = (w, px) => pics('en-' + w, px, [[P(w), 22, 22, 56]], ''), FL = (w, px) => pics('fl-' + w, px, [[P(w), 2, 4, 46], [P(w), 52, 8, 46], [P(w), 6, 52, 46], [P(w), 53, 53, 46]], '');
/** the questions of the story hand */
const HV = { hvem: SVB.personSign, hvor: SVB.pinSign, naar: SVB.sunMoonSign, hva: NA.ICON.bangSign, folte: NA.ICON.heartSign };
/** three sizes of one thing, for the smallest, the middle one and the biggest */
const SIZE = { s: 0.46, m: 0.7, l: 0.98 };
const sized = (p, name) => (id, px) => { const k = SIZE[id] * 100; return pics(name + id, px, [[p, 50 - k / 2, 94 - k, k]], floor); };
const inSize = (d) => (id, px) => sq(px, floor + d(SIZE[id]));
const WHITE = (d, w = 2.8) => F(d, '#FFFFFF', w);
/** clothes with a white inside, to colour by ear */
const PLAGG = {
  lue: ['lue', () => circ(50, 16, 10, '#FFFFFF') + WHITE('M18,66 Q16,24 50,24 Q84,24 82,66 Z') + WHITE('M12,64 H88 V84 H12 Z') + L('M28,66 V82 M42,66 V82 M58,66 V82 M72,66 V82', OUT, 1.6)],
  skjerf: ['skjerf', () => WHITE('M22,18 Q50,34 78,18 L84,38 Q50,58 16,38 Z') + WHITE('M56,44 L76,40 L82,88 H60 Z') + L('M64,88 v8 M70,88 v8 M76,88 v8', OUT, 2.4) + L('M58,60 L78,58 M60,74 L80,72', OUT, 1.6)],
  votter: ['votter', () => ['M8,84 V44 Q8,20 24,20 Q40,20 40,44 V50 Q48,42 50,50 Q50,60 40,66 V84 Z', 'M92,84 V44 Q92,20 76,20 Q60,20 60,44 V50 Q52,42 50,50 Q50,60 60,66 V84 Z'].map((d) => WHITE(d)).join('') + L('M8,72 H40 M60,72 H92', OUT, 1.8)],
  jakke: ['regnjakke', () => WHITE('M32,24 L22,28 L5,80 L19,85 L29,56 V90 H71 V56 L81,85 L95,80 L78,28 L68,24 Z') + WHITE('M34,26 Q32,6 50,6 Q68,6 66,26 Q58,34 50,34 Q42,34 34,26 Z') + L('M50,34 V90 M34,70 H44 M56,70 H66', OUT, 1.8)],
  genser: ['genser', () => WHITE('M34,18 Q50,28 66,18 L79,24 L95,80 L81,85 L71,54 V90 H29 V54 L19,85 L5,80 L21,24 Z') + L('M29,82 H71 M34,18 Q50,34 66,18 M8,73 L21,78 M92,73 L79,78', OUT, 1.8)],
  stovler: ['støvler', () => ['M10,18 H34 V62 Q48,66 48,80 V86 H10 Z', 'M56,18 H80 V62 Q94,66 94,80 V86 H56 Z'].map((d) => WHITE(d)).join('') + L('M10,28 H34 M56,28 H80 M10,79 H48 M56,79 H94', OUT, 1.8)],
};
/** words from a book that the library has no picture of */
const ORD = {
  anorakk: (px) => sq(px, F('M30,26 L8,50 L17,65 L27,57 V92 H73 V57 L83,65 L92,50 L70,26 Z', '#D9534F', 2.4) + F('M32,28 Q28,4 50,4 Q72,4 68,28 Q60,38 50,38 Q40,38 32,28 Z', '#D9534F', 2.4) + F('M39,25 Q38,12 50,12 Q62,12 61,25 Q56,31 50,31 Q44,31 39,25 Z', '#8C2F2B', 1.8) + L('M50,32 V48', '#FFFFFF', 2.4) + L('M45,34 l-3,12 M55,34 l3,12', '#FFF3C4', 2) + R(33, 52, 34, 26, '#B8403C', 2, 2.2) + F('M33,52 H67 V60 L50,66 L33,60 Z', '#D9534F', 2) + circ(50, 62, 2, '#FFF3C4') + L('M27,86 H73', '#FFF3C4', 2)),
  naust: (px) => sq(px, `<rect y="70" width="100" height="26" fill="#8FCBE6"/><path d="M0,72 H100 V64 Q60,58 0,66 Z" fill="#9DBA7E"/>` + F('M14,40 L46,12 L78,40 V72 H14 Z', '#C23B34', 2.4) + F('M8,42 L46,8 L84,42 L79,47 L46,17 L13,47 Z', '#5B6068', 2) + R(28, 38, 36, 34, '#4A3024', 0, 2) + F('M28,38 L20,44 V76 L28,72 Z M64,38 L72,44 V76 L64,72 Z', '#A02F29', 1.8) + F('M34,58 Q46,64 58,58 L55,78 Q46,82 37,78 Z', '#C98F4C', 2.2) + L('M46,62 V80 M36,67 Q46,72 56,67', '#8A5A2B', 1.8) + L('M4,88 q6,-4 12,0 t12,0 M66,90 q6,-4 12,0 t12,0', '#FFFFFF', 2.6)),
  kopplam: (px) => pics('kopplam', px, [['farm animals/lamb', 26, 26, 70]], floor + F('M4,18 L20,10 L32,32 L16,41 Z', '#FFFFFF', 2.2) + F('M8,23 L22,16 L32,32 L16,41 Z', '#F3F1EA', 0) + L('M4,18 L20,10 L32,32 L16,41 Z', OUT, 2.2) + F('M21,39 L28,35.4 L31,42 Q30,47 26,46 Z', '#E8B04A', 1.8)),
  kvist: (px) => sq(px, L('M8,86 Q40,66 88,16', OUT, 8) + L('M8,86 Q40,66 88,16', '#A8743A', 4.6) + L('M38,66 Q34,46 42,34 M58,48 Q74,48 84,42', OUT, 5.4) + L('M38,66 Q34,46 42,34 M58,48 Q74,48 84,42', '#A8743A', 2.8) + [[42, 28, -8], [88, 40, 74], [90, 12, 40], [30, 58, -60], [64, 60, 130]].map(([x, y, r]) => `<g transform="translate(${x} ${y}) rotate(${r})">${F('M0,8 Q-9,-2 0,-12 Q9,-2 0,8 Z', '#7CC576', 1.8)}</g>`).join('')),
  fjaere: (px) => NA.pics('fjaere', px, [['beach/seashell', 10, 66, 22], ['beach/starfish', 66, 68, 22]], `<rect width="100" height="100" rx="8" fill="#EAF5FA"/><rect y="34" width="100" height="22" fill="#8FCBE6"/><path d="M0,54 Q50,46 100,56 V92 Q100,100 92,100 H8 Q0,100 0,92 Z" fill="#E3D2AC"/>` + L('M12,44 q6,-4 12,0 t12,0 M58,42 q6,-4 12,0 t12,0', '#FFFFFF', 2.4) + F('M44,88 q4,-14 14,-10 q10,-6 12,8 Z', '#9AA0A6', 1.8) + F('M30,64 q3,-9 9,-6 q7,-3 8,5 Z', '#9AA0A6', 1.8)),
};
const HJERTE = 'M50,88 Q8,58 12,34 Q16,16 32,18 Q45,20 50,34 Q55,20 68,18 Q84,16 88,34 Q92,58 50,88 Z';
const TEGN = {
  varm: (px) => sq(px, F(HJERTE, '#E4605E', 2.6) + L('M50,8 V2 M18,12 L14,6 M82,12 L86,6 M6,40 H0 M94,40 H100', '#F4A93A', 3.4)),
  sar: (px) => sq(px, F(HJERTE, '#A9C6DA', 2.6) + L('M50,34 L42,48 L56,58 L47,72 L50,86', OUT, 3.4)),
  inne: (px) => FA.voix('parler', px),
  ute: (px) => svg(px, px, '-14 -4 124 116', FA.VOIX.crier.d()),
  film: (px) => sq(px, R(8, 20, 84, 60, '#3A3530', 5, 2.4) + [0, 1, 2, 3, 4, 5].map((i) => R(13 + i * 13, 24, 7, 7, '#FFFFFF', 1, 0) + R(13 + i * 13, 69, 7, 7, '#FFFFFF', 1, 0)).join('') + R(16, 35, 68, 30, '#EAF5FA', 2, 0) + F('M42,40 L62,50 L42,60 Z', CORAL, 2)),
  lydbok: (px) => V2.headphones(px),
  boka: (px) => pics('boka', px, [['classroom/book', 6, 6, 88]], ''),
  /* a page in a book: a dot where the reading starts, an arrow the way it goes */
  venstre: (px) => sq(px, R(8, 8, 84, 84, '#FFFFFF', 4, 2.4) + [30, 48, 66].map((y) => L(`M24,${y + 6} H78`, '#B9B2A6', 4)).join('') + L('M26,20 H70 M62,13 L71,20 L62,27', CORAL, 4.4) + circ(20, 20, 6, '#6FB05C')),
  hoyre: (px) => sq(px, R(8, 8, 84, 84, '#FFFFFF', 4, 2.4) + [30, 48, 66].map((y) => L(`M22,${y + 6} H76`, '#B9B2A6', 4)).join('') + L('M74,20 H30 M38,13 L29,20 L38,27', CORAL, 4.4) + circ(80, 20, 6, '#6FB05C')),
  spor: (px) => SVB.askSign(px),
  ferdig: (px) => sq(px, circ(50, 50, 40, '#DDF3EC') + L('M30,52 L44,66 L72,36', TEAL, 9)),
};
/** fish with a white inside */
const fish = (px, n = '') => svg(px * 1.5, px, '0 0 150 100', `<path d="M18,50 Q50,8 98,40 L138,16 Q128,50 138,84 L98,60 Q50,92 18,50 Z" fill="#FFFFFF" stroke="${OUT}" stroke-width="3" stroke-linejoin="round"/>` + circ(42, 44, 4, OUT) + L('M62,34 Q74,50 62,66', OUT, 2.4) + (n ? TX(90, 60, n, 26, TEAL) : ''));
const wave = (px, w = 1.7) => svg(px * w, px, `0 0 ${f1(100 * w)} 100`, `<path d="M6,62 Q${f1(25 * w)},18 ${f1(50 * w)},56 Q${f1(75 * w)},94 ${f1(100 * w - 6)},44" fill="none" stroke="${OUT}" stroke-width="26" stroke-linecap="round"/><path d="M6,62 Q${f1(25 * w)},18 ${f1(50 * w)},56 Q${f1(75 * w)},94 ${f1(100 * w - 6)},44" fill="none" stroke="#FFFFFF" stroke-width="20" stroke-linecap="round"/>`);
const HODE = (n, px) => FA.HEAD(BARN[n], px);
/** a child that says something: the head and an empty bubble */
const taler = (n, px, w = 1.55) => `<div data-svk-panel="1" style="position:relative;width:${f1(px * w)}px;height:${px}px;line-height:0;flex-shrink:0"><div style="position:absolute;left:0;bottom:0">${HODE(n, px * 0.86)}</div><div style="position:absolute;right:0;top:0">${svg(px * 0.72, px * 0.6, '0 0 96 80', F('M12,4 H84 Q92,4 92,12 V48 Q92,56 84,56 H36 L14,74 L20,56 H12 Q4,56 4,48 V12 Q4,4 12,4 Z', '#FFFFFF', 2.6) + L('M22,22 H74 M22,38 H58', '#B9B2A6', 4))}</div></div>`;

/* ================================================================ posters: the picture says it, the words stand below for the adult */
const plakat = ({ pic, t }, w, h) => `<div data-svk-panel="1" data-nok-plakat="${pic}" style="box-sizing:border-box;width:${w}px;height:${h}px;background:#FFF6DA;border:2.5px solid ${OUT};border-radius:5px;display:flex;flex-direction:column;align-items:center;justify-content:space-evenly;overflow:hidden;padding:4px"><img src="${src(pic)}" alt="" data-svk-inpic="${pic}" style="width:${Math.round(Math.min(w * 0.8, h * 0.62))}px;height:${Math.round(h * 0.62)}px;object-fit:contain;display:block"><span style="display:block;font-family:'Baloo 2',cursive;font-weight:700;font-size:${Math.max(15, Math.round(h * 0.12))}px;line-height:1.15;color:${OUT};text-align:center;text-wrap:balance">${t}</span></div>`;

/* ================================================================ pictures that explain: parts with a line and a number */
const DELER = {
  sykkel: { w: 'sykkelen', pic: 'toys/bicycle', deler: { styret: [37, 22, 'Hva holder du i når du sykler?'], setet: [68, 33, 'Hva sitter du på?'], pedalen: [55, 66, 'Hva trår du på med foten?'], hjulet: [5.5, 68, 'Hva ruller rundt og rundt på bakken?'] } },
  katt: { w: 'katten', pic: 'animals/cat', deler: { øret: [28, 14, 'Hva hører katten med?'], øyet: [62, 33, 'Hva ser katten med?'], halen: [13, 67, 'Hva sitter bakerst på katten og kan svinge fram og tilbake?'], poten: [57, 93, 'Hva går katten på?'] } },
  snegle: { w: 'sneglen', pic: 'forest creatures/snail', deler: { huset: [60, 45, 'Hva kan sneglen krype inn i?'], følehornet: [25, 28, 'Hva strekker sneglen fram, øverst på hodet?'], kroppen: [70, 86, 'Hva glir langs bakken og lager et blankt spor?'] } },
  hytte: { w: 'hytta', pic: 'camping/cabin', deler: { taket: [30, 27, 'Hva holder regnet ute?'], pipa: [72, 16, 'Hvor kommer røyken ut når noen fyrer?'], vinduet: [66, 66, 'Hva kan du kikke ut gjennom?'], døra: [37, 82, 'Hvor går du inn og ut?'] } },
};
/** marks on top of a drawing 100 x 100: [x, y] of every part, the numbers stand left and right of it */
function platelinjer(spots, w, h, draw) {
  const left = spots.map(([x]) => x < 50), ys = {};
  [true, false].forEach((side) => { const a = spots.map((s, i) => i).filter((i) => left[i] === side).sort((p, q) => spots[p][1] - spots[q][1]); let last = -99; a.forEach((i) => { ys[i] = Math.max(last + 22, Math.min(88, Math.max(10, spots[i][1]))); last = ys[i]; }); for (let q = a.length - 1, top = 88; q >= 0; q--) { ys[a[q]] = Math.min(ys[a[q]], top); top = ys[a[q]] - 22; } });
  const marks = spots.map(([x, y], i) => { const l = left[i], ex = l ? -26 : 126; return L(`M${x},${y} L${l ? ex + 10 : ex - 10},${f1(ys[i])}`, CORAL, 2.2) + circ(x, y, 2.6, CORAL) + circ(ex, ys[i], 10, '#FFFFFF') + `<text x="${ex}" y="${f1(ys[i] + 5)}" text-anchor="middle" font-family="'Nunito',sans-serif" font-weight="800" font-size="14" fill="${OUT}">${i + 1}</text>`; }).join('');
  const k = h / 104, W0 = 180 * k;
  return `<div data-svk-panel="1" data-nok-plate="1" style="position:relative;width:${f1(W0)}px;height:${h}px;line-height:0;flex-shrink:0"><div style="position:absolute;left:${f1(40 * k)}px;top:${f1(2 * k)}px">${draw(100 * k)}</div><svg xmlns="http://www.w3.org/2000/svg" width="${f1(W0)}" height="${h}" viewBox="-40 -2 180 104" style="position:absolute;left:0;top:0">${marks}</svg></div>`;
}

const DRAWN = {
  ...NA.DRAWN,
  far: (id, px) => sq(px, FA.person({ age: 'adult', skin: 's2', hair: 'short', hairColor: 'brown', top: 'green', bottomColor: 'denim', x: 50, y: 98, s: 0.92 }).svg),
  barn: (id, px) => HODE(id, px), taler: (id, px) => taler(id, px, 1), plass: (id, px) => PLASS[id].d(px), ord: (id, px) => ORD[id](px), tegn: (id, px) => TEGN[id](px),
  to: (id, px) => TO[id](px), en: EN, fl: FL, hv: (id, px) => HV[id](px), aar: (id, px) => A.treeSign(id, px),
  par: (id, px) => { const [x, y] = id.split('+').map((w) => (w.includes('=') ? w.slice(w.indexOf('=') + 1) : P(w))), q = Math.round(px * 0.8), im = (z) => (/^d:/.test(z) ? DRAWN[/^d:(\w+)-/.exec(z)[1]](z.replace(/^d:\w+-/, ''), q) : `<img src="${src(z)}" alt="" data-svk-inpic="${z}" style="width:${q}px;height:${q}px;object-fit:contain;display:block">`); return `<div data-svk-panel="1" style="display:flex;align-items:center;gap:6px;line-height:0;flex-shrink:0">${im(x)}${svg(px * 0.24, px * 0.24, '0 0 100 100', L('M50,14 V86 M14,50 H86', OUT, 18))}${im(y)}</div>`; },
  /* a book cover: the picture tells which one, lines stand for the title */
  forside: (id, px) => { const [bg, ...q] = id.split('+'), pc = q.join('+'); return pics('forside', px, [[pc, 29, 38, 50]], R(14, 2, 74, 96, '#' + bg, 5, 2.4) + R(14, 2, 8, 96, '#00000033', 3, 0) + R(30, 11, 48, 20, '#FFFFFF', 4, 1.4) + L('M36,18 H72 M42,25 H66', '#8B8479', 2.6)); },
  boka: (id, px) => { const [, d, i] = /^(\w+?)(\d)$/.exec(id), c = [{ title: 'Bjørnen Bo', pic: 'camping/bear', bg: '#2A9D8F' }, { title: 'Til månen', pic: 'space/rocket', bg: '#4A5FA5' }][i]; return NA.zonder(FA.livre(d, c, Math.round(px * 0.84), px)); },
  bjorn: sized('camping/bear', 'bjorn-'), bukk: sized(GOAT, 'bukk-'), kopp: sized('kitchen tools/mug', 'kopp-'),
  skaal: inSize((k) => bowl(50, 92 - 6 * k * 2.2, k * 2.2)), stol: inSize((k) => chair(50, 92, k * 1.75)), seng: inSize((k) => bed(50, 92, k * 0.96)),
  plagg: (id, px) => sq(px, PLAGG[id][1]()), skilt: (id, px) => A.sign(id, px), lek: (id, px) => A.gamePic(id, px, px, 1),
};
const { vinterbilde } = require('./_no-lit-k-art2.js')({ FA, A, T, OUT, sq, SCENE, DRAWN });
/** one door for scenes: "s:<id>" */
const scene = (id, w, h) => {
  if (SCENE[id]) return stage(w, h, SCENE[id]);
  const m = /^(kake|gjem|bev|film|lek)-(.+)$/.exec(id);
  if (m) return { kake: () => A.talePanel(m[2], w, h), gjem: () => A.hide(m[2], w, h, 1), bev: () => A.move(m[2], w, h, 1), film: () => A.film(m[2], 0.5, w, h), lek: () => A.gamePic(m[2], w, h, 1) }[m[1]]();
  return NA.scene(id, w, h);
};
module.exports = { ...NA, NA, BARN, SCENE, PLASS, PLAGG, ORD, TEGN, DRAWN, scene, DELER, fish, wave, taler, HODE, plakat, platelinjer, vinterbilde, floor, WHITE, hill, boatBody, vest, gull };
