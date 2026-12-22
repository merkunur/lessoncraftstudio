/** Toetskaartjes van de blokken ‘Goed kijken en denken’ (groep 2), ‘Kleine speurneuzen’ (groep 3), ‘Aanwijzingen en redenen’
 *  (groep 4) en ‘Logicawerkplaats’ (groep 5). In groep 2 en 3 leest de leerkracht alles voor. Motor: _nl-check-kit.js, die elke
 *  puzzel zelf oplost: aanwijzingen met meer dan één oplossing worden geweigerd. */
'use strict';
const { batch, grid, mirror, svg, puzzel, puzzel2 } = require('./_nl-check-kit.js');
const KIT = require('../de-check-kit.js');

/* ------------------------------------------------ plaatjes (pad = het woord dat de leerkracht zegt) */
const W = { 'farm animals/goat': 'de geit', 'farm animals/cow': 'de koe', 'fruits/strawberry': 'de aardbei', 'fruits/cherry': 'de kersen', 'vehicles/van': 'het busje', 'vehicles/truck': 'de vrachtwagen',
  'insects and bugs/bee': 'de bij', 'insects and bugs/ladybug': 'het lieveheersbeestje', 'vegetables/corn': 'de maïs', 'vegetables/carrot': 'de wortel', 'fruits/apple': 'de appel', 'animals/cat': 'de kat', 'vehicles/car': 'de auto',
  'animals/dog': 'de hond', 'toys/ball': 'de bal', 'flowers/tulip': 'de tulp', 'fruits/pear': 'de peer', 'fruits/banana': 'de banaan', 'vehicles/bus': 'de bus', 'toys/kite': 'de vlieger', 'animals/duck': 'de eend',
  'vehicles/train': 'de trein', 'ocean life/fish': 'de vis', 'toys/robot': 'de robot', 'animals/pig': 'het varken', 'vehicles/boat': 'de boot', 'flowers/sunflower': 'de zonnebloem', 'flowers/rose': 'de roos', 'toys/doll': 'de pop',
  'animals/sheep': 'het schaap', 'fruits/orange': 'de sinaasappel', 'toys/teddy_bear': 'de knuffelbeer', 'vehicles/bicycle': 'de fiets', 'fruits/lemon': 'de citroen', 'animals/horse': 'het paard', 'fruits/pineapple': 'de ananas',
  'animals/elephant': 'de olifant', 'toys/blocks': 'de blokken', 'vehicles/airplane': 'het vliegtuig', 'vehicles/helicopter': 'de helikopter' };
const pic = (p) => { if (!W[p]) throw new Error('nl.math-checks: geen woord voor ' + p); return p + '=' + W[p]; };
const pics = (...l) => l.map(pic);
const EK = require('../en-check-items-k.js'), E2 = require('../en-check-items-g2.js');   // the picture rows only; every word is below
const knownRow = (g) => g.every((r) => r === '-' || r.every((c) => c === null || W[c]));

/* ------------------------------------------------ groep 2 */
const ANDERS = 'Kijk naar de rij. Welk plaatje hoort er niet bij?', NIEUW = 'Kijk naar de bovenste rij en naar de onderste rij. Welk plaatje is nieuw in de onderste rij?';
const diff = EK['K-039'].filter((it) => knownRow(it.grid)).map((it) => ({ q: ANDERS, fig: grid(it.grid), pics: pics(...it.pics) }))
  .concat([['animals/sheep', 'animals/horse', 1], ['fruits/pear', 'fruits/pineapple', 3], ['vehicles/car', 'vehicles/bicycle', 0], ['toys/blocks', 'toys/doll', 2]].map(([a, b, at]) => ({ q: ANDERS, fig: grid([[0, 1, 2, 3].map((i) => (i === at ? b : a))]), pics: pics(b, a) })));
const fresh = EK['K-397'].filter((it) => knownRow(it.grid)).map((it) => ({ q: NIEUW, fig: grid(it.grid), pics: pics(...it.pics) }));

// een lijn met plaatjes links en rechts ervan; niets is gespiegeld
const lijn = (l, r) => { const m = mirror(l, r, 44); return { key: 'lijn ' + m.key, html: () => m.html().replace(/;transform:scaleX\(-1\)/g, '') }; };
const LINKS = 'Welk plaatje staat links van de lijn?', RECHTS = 'Welk plaatje staat rechts van de lijn?';
const kant = [
  ['animals/cat', 'toys/ball', 'vehicles/car', 0], ['fruits/apple', 'animals/dog', 'toys/robot', 0], ['vehicles/bus', 'flowers/tulip', 'animals/duck', 0], ['toys/kite', 'fruits/banana', 'animals/pig', 0],
  ['vehicles/train', 'fruits/pear', 'animals/sheep', 1], ['flowers/rose', 'vehicles/boat', 'toys/doll', 1], ['animals/horse', 'fruits/lemon', 'vehicles/bicycle', 1], ['toys/blocks', 'flowers/sunflower', 'vehicles/truck', 1],
  ['animals/elephant', 'fruits/orange', 'vehicles/airplane', 0], ['fruits/pineapple', 'toys/teddy_bear', 'animals/cat', 0], ['flowers/sunflower', 'vehicles/car', 'fruits/strawberry', 0], ['vehicles/helicopter', 'animals/sheep', 'toys/ball', 0],
  ['fruits/banana', 'animals/duck', 'toys/teddy_bear', 1], ['vehicles/truck', 'fruits/orange', 'animals/elephant', 1], ['toys/robot', 'flowers/tulip', 'fruits/pineapple', 1], ['animals/pig', 'vehicles/airplane', 'flowers/rose', 1],
].map(([a, b, c, rechts]) => (rechts ? { q: RECHTS, fig: lijn([a, b], [c]), pics: pics(c, a, b) } : { q: LINKS, fig: lijn([a], [b, c]), pics: pics(a, b, c) }));
const HOOG = ['Welk plaatje staat bovenaan?', 'Welk plaatje staat in het midden?', 'Welk plaatje staat onderaan?'];
const rijen = [
  ['fruits/apple', 'animals/cat', 'toys/ball', 1], ['vehicles/car', 'flowers/tulip', 'animals/duck', 1], ['toys/robot', 'fruits/pear', 'vehicles/bus', 1], ['animals/pig', 'vehicles/boat', 'fruits/banana', 1],
  ['toys/kite', 'animals/dog', 'vehicles/train', 0], ['flowers/rose', 'fruits/orange', 'toys/doll', 0], ['animals/sheep', 'vehicles/bicycle', 'fruits/lemon', 2], ['fruits/strawberry', 'toys/blocks', 'animals/horse', 2],
  ['animals/elephant', 'vehicles/truck', 'fruits/pineapple', 1], ['toys/teddy_bear', 'flowers/sunflower', 'vehicles/airplane', 1], ['vehicles/helicopter', 'animals/dog', 'fruits/pear', 0], ['fruits/banana', 'toys/ball', 'animals/cat', 0],
  ['flowers/tulip', 'vehicles/car', 'animals/pig', 2], ['toys/kite', 'fruits/apple', 'vehicles/boat', 2],
].map(([a, b, c, at]) => { const l = [a, b, c]; return { q: HOOG[at], fig: grid([[a], [b], [c]], 38), pics: pics(l[at], ...l.filter((x, i) => i !== at)) }; });

// tel de plaatjes en kies het cijfer (les: tellen en getallen natrekken tot 10); de twee andere getallen lijken op het goede of liggen ernaast
const cijfer = (n) => ({ html: '<span style="font-family:Nunito,sans-serif;font-weight:800;font-size:30px;line-height:1.25;min-width:34px;text-align:center;display:inline-block">' + n + '</span>', choice: 'het getal ' + n });
const telItems = [['fruits/apple', 6, 9, 5], ['animals/duck', 4, 7, 5], ['toys/ball', 7, 1, 8], ['vehicles/car', 3, 8, 4], ['flowers/tulip', 9, 6, 8], ['animals/cat', 8, 3, 7], ['fruits/banana', 5, 2, 6], ['vehicles/boat', 10, 9, 1],
  ['animals/dog', 7, 4, 8], ['fruits/pear', 3, 8, 5], ['toys/robot', 9, 6, 7], ['animals/pig', 6, 5, 9], ['fruits/lemon', 8, 9, 3], ['vehicles/bicycle', 5, 6, 2], ['flowers/rose', 4, 1, 7], ['toys/kite', 10, 1, 8]]
  .map(([p, n, a, b]) => { const rows = []; for (let i = 0; i < n; i += 5) rows.push(Array(Math.min(5, n - i)).fill(p)); return { q: 'Tel de plaatjes. Welk getal hoort erbij?', fig: grid(rows, 30), opts: [n, a, b].map(cijfer) }; });
const MEERVOUD = { 'fruits/apple': 'appels', 'animals/duck': 'eenden', 'toys/ball': 'ballen', 'vehicles/car': 'auto’s', 'animals/cat': 'katten', 'fruits/pear': 'peren', 'flowers/tulip': 'tulpen', 'toys/robot': 'robots', 'vehicles/boat': 'boten', 'animals/dog': 'honden', 'fruits/banana': 'bananen', 'toys/kite': 'vliegers', 'animals/pig': 'varkens', 'fruits/lemon': 'citroenen' };
const groep = (p, n) => ({ get html() { return '<span style="display:grid;grid-template-columns:repeat(4,24px);gap:3px;width:105px;min-height:80px;align-content:center;justify-content:center;line-height:0">' + Array.from({ length: n }, () => KIT.picImg(p, 24)).join('') + '</span>'; }, choice: 'de groep van ' + n + ' ' + MEERVOUD[p] });
const meerItems = [['fruits/apple', 7, 4, 1], ['animals/duck', 5, 8, 0], ['toys/ball', 9, 6, 1], ['vehicles/car', 6, 4, 0], ['animals/cat', 8, 5, 1], ['fruits/pear', 3, 6, 0], ['flowers/tulip', 7, 9, 1], ['toys/robot', 6, 8, 0], ['vehicles/boat', 5, 3, 1], ['animals/dog', 7, 5, 0], ['fruits/banana', 4, 7, 1], ['toys/kite', 9, 7, 0], ['animals/pig', 6, 3, 1], ['fruits/lemon', 8, 6, 0]]
  .map(([p, a, b, meer]) => { const hi = Math.max(a, b), lo = Math.min(a, b), good = meer ? hi : lo, bad = meer ? lo : hi; return { q: 'Omcirkel de groep met ' + (meer ? 'MEER.' : 'MINDER.'), kind: meer ? 'meer' : 'minder', opts: [groep(p, good), groep(p, bad)] }; });
// de kleurcode: elk getal heeft een kleur; het woord staat erbij, zodat het blad ook in zwart-wit werkt
const TINT = { rood: '#D93A2B', blauw: '#2F6FC4', geel: '#F2C230', groen: '#3F9A4A' };
const verf = (w) => ({ html: '<span style="display:inline-flex;flex-direction:column;align-items:center;font-family:Nunito,sans-serif;font-weight:700;font-size:12px;line-height:1.3;color:#3A3530"><span style="width:28px;height:28px;border-radius:50%;border:2px solid #3A3530;box-sizing:border-box;background:' + TINT[w] + '"></span>' + w + '</span>', choice: w });
const codeFig = (code) => svg('kleurcode ' + JSON.stringify(code), 60 * code.length + 10, 76, code.map(([n, w], i) => '<circle cx="' + (35 + i * 60) + '" cy="22" r="17" fill="' + TINT[w] + '" stroke="#3A3530" stroke-width="2"/><text x="' + (35 + i * 60) + '" y="68" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="800" font-size="24" fill="#3A3530">' + n + '</text>').join(''));
const kleurItems = [
  [[[1, 'geel'], [2, 'rood'], [3, 'blauw'], [4, 'groen']], 3], [[[2, 'groen'], [5, 'geel'], [6, 'blauw'], [9, 'rood']], 6], [[[3, 'rood'], [4, 'blauw'], [7, 'groen'], [8, 'geel']], 8], [[[1, 'blauw'], [4, 'geel'], [5, 'rood'], [7, 'groen']], 7],
  [[[2, 'geel'], [3, 'groen'], [6, 'rood'], [8, 'blauw']], 2], [[[4, 'rood'], [6, 'geel'], [8, 'groen'], [9, 'blauw']], 9],
].map(([code, n]) => { const w = code.find((c) => c[0] === n)[1]; return { q: 'Kijk naar de kleurcode. Welke kleur krijgt een vlak met een ' + n + '?', fig: codeFig(code), opts: [w, ...code.map((c) => c[1]).filter((x) => x !== w)].map(verf) }; });

// een ding uit het echte leven en zijn vorm; het gewone blad laat de vorm kleuren, en dan staat er geen antwoord op het antwoordblad
const VORM = { cirkel: '<circle cx="28" cy="22" r="17"/>', rechthoek: '<rect x="6" y="8" width="44" height="28" rx="1"/>', driehoek: '<path d="M28 4 L48 39 L8 39 Z"/>' };
const vorm = (w) => ({ html: '<svg width="56" height="44" viewBox="0 0 56 44" aria-hidden="true"><g fill="#fff" stroke="#146B5E" stroke-width="3" stroke-linejoin="round">' + VORM[w] + '</g></svg>', choice: 'de ' + w });
const DING = require('../../../data/b5/2d-shapes.js').OBJECTS;
const vormItems = DING.filter((o) => !o.levelSet).map((o) => { const w = { circle: 'cirkel', rectangle: 'rechthoek' }[o.shape]; if (!w) throw new Error('nl.math-checks: ' + o.noun + ' ' + o.shape); return { q: 'Welke vorm heeft dit?', fig: grid([[o.theme + '/' + o.noun]], 72), opts: [w, ...Object.keys(VORM).filter((x) => x !== w)].map(vorm) }; });

/* ------------------------------------------------ groep 3 */
const N = { 1: 'één plaatje', 2: 'twee plaatjes', 3: 'drie plaatjes' };
const rows1 = [
  [['animals/dog', 'fruits/apple', 'vehicles/bicycle', 'toys/kite'], ['animals/dog', 'fruits/apple', 'vehicles/boat', 'toys/kite']],
  [['flowers/tulip', 'farm animals/cow', 'toys/ball', 'vehicles/train'], ['flowers/tulip', 'animals/horse', 'toys/ball', 'vehicles/bus']],
  [['fruits/banana', 'toys/robot', 'animals/cat', 'vehicles/car'], ['fruits/pear', 'toys/doll', 'animals/cat', 'vehicles/truck']],
  [['vehicles/airplane', 'fruits/orange', 'animals/pig', 'toys/blocks'], ['vehicles/airplane', 'fruits/lemon', 'animals/pig', 'toys/teddy_bear']],
  [['animals/duck', 'flowers/rose', 'vehicles/van', 'fruits/cherry'], ['animals/duck', 'flowers/rose', 'vehicles/van', 'fruits/strawberry']],
  [['toys/doll', 'animals/sheep', 'fruits/pineapple', 'vehicles/helicopter'], ['toys/robot', 'animals/elephant', 'fruits/pineapple', 'vehicles/airplane']],
  [['vegetables/carrot', 'vehicles/bus', 'animals/horse', 'toys/ball'], ['vegetables/corn', 'vehicles/bus', 'animals/dog', 'toys/ball']],
  [['vehicles/boat', 'toys/teddy_bear', 'fruits/apple', 'animals/cat'], ['vehicles/boat', 'toys/teddy_bear', 'fruits/apple', 'animals/duck']],
];
const count1 = rows1.map(([a, b]) => { const n = a.filter((x, i) => x !== b[i]).length; return { q: 'Vergelijk de twee rijen. Hoeveel plaatjes zijn er onderaan veranderd?', fig: grid([a, '-', b], 32), right: N[n], wrong: Object.values(N).filter((x) => x !== N[n]), order: Object.values(N) }; });
// de rij en haar spiegelbeeld: de volgorde draait om; het lege vak is een van de drie plaatsen
const mir = [
  ['animals/horse', 'fruits/pear', 'vehicles/truck', 0], ['animals/duck', 'flowers/rose', 'vehicles/car', 2], ['vehicles/boat', 'animals/dog', 'fruits/strawberry', 0], ['toys/robot', 'fruits/banana', 'animals/sheep', 2],
  ['animals/elephant', 'flowers/tulip', 'vehicles/bicycle', 0], ['vehicles/airplane', 'animals/pig', 'fruits/apple', 2],
].map(([a, b, c, at]) => { const turned = [c, b, a], right = turned[at], rest = [a, b, c].filter((x) => x !== right); return { q: 'De stippellijn is een spiegel. Welk plaatje hoort in het lege vak?', fig: mirror([a, b, c], turned.map((x, i) => (i === at ? '?' : x))), flip: true, pics: pics(right, ...rest) }; });
// drie touwtjes door elkaar: van een vorm onderaan naar een letter bovenaan
const MARK = [['de cirkel', '<circle r="11" fill="#FBE3D5" stroke="#146B5E" stroke-width="2.5"/>'], ['het vierkant', '<rect x="-10" y="-10" width="20" height="20" fill="#FBE3D5" stroke="#146B5E" stroke-width="2.5"/>'], ['de driehoek', '<path d="M0 -12 L13 10 L-13 10 Z" fill="#FBE3D5" stroke="#146B5E" stroke-width="2.5"/>']];
const threads = (perm, q, right) => {
  // perm[i] = de plaats bovenaan (0..2) van het touwtje dat onderaan bij i begint; het midden is zo gekozen dat nooit drie touwtjes op één punt kruisen
  const x = [40, 140, 240], turns = (l) => l.every((from, i) => perm[i] === 2 - from), lanes = [[1, 2, 0], [2, 0, 1]].find((l) => !turns(l));
  const line = (p, i) => `M${x[i]} 116 L${x[i]} 106 L${x[lanes[i]]} 66 L${x[p]} 26 L${x[p]} 18`;
  const paths = perm.map((p, i) => `<path d="${line(p, i)}" fill="none" stroke="#fff" stroke-width="9" stroke-linejoin="round"/><path d="${line(p, i)}" fill="none" stroke="#3A3530" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>`).join('');
  const t = (s, cx, cy) => `<circle cx="${cx}" cy="${cy}" r="12" fill="#FFFDF8" stroke="#146B5E" stroke-width="2.5"/><text x="${cx}" y="${cy + 5}" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="800" font-size="15" fill="#3A3530">${s}</text>`;
  return { q, fig: svg('touwtjes-' + perm.join('') + q, 280, 142, paths + ['A', 'B', 'C'].map((s, i) => t(s, x[i], 14)).join('') + MARK.map((m, i) => `<g transform="translate(${x[i]} 126)">${m[1]}</g>`).join('')), right, wrong: ['A', 'B', 'C'].filter((z) => z !== right), order: ['A', 'B', 'C'] };
};
const WIE = ['Noor', 'Sem', 'Yara', 'Daan', 'Fenna', 'Bilal', 'Lotte', 'Milan', 'Aya', 'Jip', 'Roos', 'Amir', 'Saar', 'Tijn', 'Nora'];
const draden = [];
for (const perm of [[2, 0, 1], [1, 2, 0], [2, 1, 0], [0, 2, 1], [1, 0, 2]]) for (const i of [0, 1, 2]) draden.push(threads(perm, 'Het touwtje van ' + WIE[draden.length] + ' begint bij ' + MARK[i][0] + '. Volg het met je vinger. Bij welke letter kom je uit?', 'ABC'[perm[i]]));

/* ------------------------------------------------ groep 5: afronden (de bladen zelf zijn één grote opdracht) */
const getal = (n) => ({ html: '<span style="font-weight:800;font-size:19px;padding:0 6px">' + n + '</span>', choice: String(n) });
const rond = (n, op) => Math.floor(n / op + 0.5) * op;
const richting = [47, 62, 85, 31, 78, 54, 26, 93, 35, 71, 58, 14].map((n) => ({ q: 'Rond ' + n + ' af op het tiental. Ga je naar boven of naar beneden?', right: rond(n, 10) > n ? 'naar boven' : 'naar beneden', wrong: [rond(n, 10) > n ? 'naar beneden' : 'naar boven'], order: ['naar boven', 'naar beneden'] }));
const naar = [[50, 47, 43, 56], [30, 34, 24, 36], [80, 75, 74, 86], [60, 62, 66, 54], [40, 35, 46, 31], [70, 68, 76, 64], [20, 23, 27, 14], [90, 88, 95, 83]].map(([t, ...o]) => { if (rond(o[0], 10) !== t || o.slice(1).some((x) => rond(x, 10) === t)) throw new Error('nl.math-checks: afronden op ' + t); return { q: 'Welk getal rond je af op ' + t + '?', opts: o.map(getal) }; });
const rondItems = [[728, 10], [367, 10], [486, 10], [157, 10], [649, 10], [349, 100], [817, 100], [434, 100], [628, 100], [543, 100]].map(([n, op]) => { const k = rond(n, op), other = k > n ? k - op : k + op, anders = rond(n, op === 10 ? 100 : 10); return { kind: op === 10 ? 'tiental' : 'honderdtal', q: 'Rond ' + n + ' af op het ' + (op === 10 ? 'tiental' : 'honderdtal') + '.', opts: [k, other, anders].map(getal) }; });

/* ------------------------------------------------ groep 3: een lint gemeten met stokjes: goed, met een gat of over elkaar */
const MEET = ['Goed gemeten', 'Er zit een gat', 'Ze liggen over elkaar'];
const meetFig = (n, w, soort, at, kleur) => {
  const gat = Math.round(w * 0.45), len = n * w + (soort === 1 ? gat : soort === 2 ? -gat : 0), rek = (i) => 6 + i * w + (i > at ? (soort === 1 ? gat : soort === 2 ? -gat : 0) : 0);
  return svg('meten ' + [n, w, soort, at, kleur].join('-'), 250, 74, `<rect x="6" y="6" width="${len}" height="20" fill="${kleur}" stroke="#3A3530" stroke-width="1.5"/>` + Array.from({ length: n }, (_, i) => `<rect x="${rek(i) + 1}" y="${soort === 2 && i > at ? 46 : 36}" width="${w - 2}" height="14" rx="7" fill="${i % 2 ? '#F6C9A8' : '#A6CFC6'}" fill-opacity=".85" stroke="#3A3530" stroke-width="1.8"/>`).join(''));
};
const meetItems = [[5, 44, 0, 0, '#F2D98B'], [4, 50, 0, 0, '#C9B6E4'], [6, 38, 0, 0, '#F4B9C0'], [5, 42, 1, 1, '#C9B6E4'], [4, 48, 1, 2, '#F2D98B'], [5, 40, 1, 3, '#B9D7F0'], [5, 46, 2, 2, '#F4B9C0'], [4, 52, 2, 1, '#B9D7F0'], [6, 40, 2, 3, '#F2D98B']]
  .map(([n, w, soort, at, k]) => ({ q: 'Een lint is gemeten met stokjes. Kijk goed. Wat klopt?', fig: meetFig(n, w, soort, at, k), right: MEET[soort], wrong: MEET.filter((x) => x !== MEET[soort]), order: MEET }));

/* ------------------------------------------------ groep 5: een keersom in een verhaal; een tijd erbij of eraf (de uren als ‘uur’) */
const keerItems = [[4, 6, 'In elke doos zitten 6 eieren. Meester Tom koopt 4 dozen.', 'Hoeveel eieren koopt hij?', 'eieren'], [3, 8, 'In elke rij staan 8 stoelen. Er zijn 3 rijen.', 'Hoeveel stoelen zijn er samen?', 'stoelen'], [5, 7, 'Elke week heeft 7 dagen. De vakantie duurt 5 weken.', 'Hoeveel dagen is dat?', 'dagen'], [6, 4, 'Elke auto heeft 4 wielen. Op het plein staan 6 auto’s.', 'Hoeveel wielen zijn dat samen?', 'wielen'],
  [7, 3, 'In elk bosje zitten 3 tulpen. Lotte maakt 7 bosjes.', 'Hoeveel tulpen heeft ze nodig?', 'tulpen'], [4, 9, 'In elke zak zitten 9 knikkers. Omar heeft 4 zakken.', 'Hoeveel knikkers heeft hij?', 'knikkers'], [5, 8, 'Aan elke tafel zitten 8 kinderen. Er zijn 5 tafels.', 'Hoeveel kinderen zitten er samen?', 'kinderen'], [6, 7, 'Op elke plank staan 7 boeken. De kast heeft 6 planken.', 'Hoeveel boeken staan er in de kast?', 'boeken'],
  [3, 9, 'In elke la liggen 9 lepels. Er zijn 3 lades.', 'Hoeveel lepels zijn dat samen?', 'lepels'], [8, 4, 'In elk pak zitten 4 pakjes sap. Juf koopt 8 pakken.', 'Hoeveel pakjes sap koopt ze?', 'pakjes']].map(([a, b, v, q, w]) => ({ kind: 'keer', s: v, q, right: a * b + ' ' + w, wrong: [a + b + ' ' + w, a * b - b + ' ' + w] }));
// hoe vaak past het? (het tweede deel van de les; per versie één keersom en één deelsom, zodat steeds vermenigvuldigen niet lukt)
const deelverhaal = [[24, 6, 'Meester Tom heeft 24 eieren. In elke doos passen 6 eieren.', 'Hoeveel dozen heeft hij nodig?', 'dozen'], [40, 8, 'Er zijn 40 kinderen. Aan elke tafel zitten 8 kinderen.', 'Hoeveel tafels zijn er nodig?', 'tafels'], [42, 7, 'Er zijn 42 boeken. Op elke plank passen 7 boeken.', 'Hoeveel planken zijn er nodig?', 'planken'], [32, 4, 'Juf heeft 32 pakjes sap nodig. In elk pak zitten 4 pakjes.', 'Hoeveel pakken koopt ze?', 'pakken'],
  [27, 9, 'Omar heeft 27 knikkers. In elke zak doet hij 9 knikkers.', 'Hoeveel zakken heeft hij nodig?', 'zakken'], [35, 5, 'Er liggen 35 tulpen. In elke vaas zet Yara 5 tulpen.', 'Hoeveel vazen heeft ze nodig?', 'vazen'], [48, 6, 'Er zijn 48 spelers. In elk team zitten 6 spelers.', 'Hoeveel teams zijn dat?', 'teams'], [36, 4, 'Aan de auto’s in de garage zitten samen 36 wielen. Elke auto heeft 4 wielen.', 'Hoeveel auto’s zijn dat?', 'auto’s']]
  .map(([n, d, v, q, w]) => { if (n % d) throw new Error('nl.math-checks: ' + v); return { kind: 'deel', s: v, q, right: n / d + ' ' + w, wrong: [(n / d === d - 2 || n / d === d ? d + 1 : d) + ' ' + w, n - d + ' ' + w] }; });
const klok = (t) => Math.floor(t / 60) + ':' + String(t % 60).padStart(2, '0'), duur = (d) => [d >= 60 ? Math.floor(d / 60) + ' uur' : '', d % 60 ? d % 60 + ' minuten' : ''].filter(Boolean).join(' en ');
const tijdItems = [[3, 15, 90, 1], [8, 30, 105, 1], [9, 15, 150, 1], [1, 45, 45, 1], [3, 30, 75, 1], [5, 45, -90, 1], [11, 15, -75, 1], [6, 15, -150, 1], [4, 30, -105, 1], [10, 15, -45, 1]].map(([h, m, d]) => {
  const t = h * 60 + m, k = t + d, half = t - d;
  return { q: 'Het is ' + klok(t) + '. Hoe laat ' + (d > 0 ? 'is het over ' + duur(d) : 'was het ' + duur(-d) + ' geleden') + '?', right: klok(k), wrong: [k + (d > 0 ? -30 : 30), half].map(klok) };
});

/* ------------------------------------------------ groep 4: even en oneven, een deel van een groep, dagen tellen */
const evenItems = [46, 73, 28, 61, 94, 37, 52, 85, 70, 19, 64, 43].map((n) => ({ q: 'Is ' + n + ' even of oneven?', right: n % 2 ? 'oneven' : 'even', wrong: [n % 2 ? 'even' : 'oneven'], order: ['even', 'oneven'] }));
const DEEL = { 'De helft': 2, 'Een kwart': 4 };
const deelItems = [['Een kwart', 12, 'fruits/banana', 'de bananen'], ['Een kwart', 8, 'animals/duck', 'de eenden'], ['Een kwart', 16, 'fruits/lemon', 'de citroenen'], ['Een kwart', 20, 'flowers/tulip', 'de tulpen'], ['Een kwart', 12, 'fruits/apple', 'de appels'], ['Een kwart', 8, 'toys/ball', 'de ballen'], ['Een kwart', 16, 'animals/cat', 'de katten'], ['Een kwart', 20, 'fruits/pear', 'de peren'],
  ['De helft', 16, 'animals/cat', 'de katten'], ['De helft', 8, 'animals/duck', 'de eenden'], ['De helft', 12, 'fruits/apple', 'de appels'], ['De helft', 12, 'fruits/banana', 'de bananen'], ['De helft', 20, 'toys/ball', 'de ballen'], ['De helft', 16, 'flowers/tulip', 'de tulpen']].map(([w, n, p, d]) => {
  const per = n % 5 === 0 ? 5 : n % 4 === 0 ? 4 : n === 14 ? 7 : 3, k = n / DEEL[w], other = w === 'De helft' ? (n % 4 ? k - 1 : n / 4) : n / 2;
  const x = ' ' + d.slice(3);
  return { kind: w === 'De helft' ? 'helft' : 'kwart', q: 'Hoeveel is ' + w.toLowerCase() + ' van ' + d + '?', fig: grid(Array.from({ length: n / per }, () => Array(per).fill(p)), 30), right: k + x, wrong: [other + x, (k + 1 === other ? k + 2 : k + 1) + x] };
});
const dagItems = [['maandag 4 mei', 'het schoolreisje', '8 mei', 4], ['woensdag 11 juni', 'het zomerfeest', '14 juni', 3], ['dinsdag 7 oktober', 'de verjaardag van Noah', '15 oktober', 8], ['vrijdag 13 maart', 'de voorstelling', '20 maart', 7], ['donderdag 5 november', 'de sportdag', '11 november', 6], ['zaterdag 18 april', 'het bezoek aan oma', '23 april', 5], ['maandag 2 februari', 'de toets', '12 februari', 10], ['dinsdag 16 september', 'het uitstapje', '25 september', 9]].map(([v, w, d, n]) => {
  const a = Number(/\d+/.exec(v)[0]), b = Number(/\d+/.exec(d)[0]); if (b - a !== n) throw new Error('nl.math-checks: dagen ' + v + ' ' + d);
  return { s: 'Vandaag is het ' + v + '. Op ' + d + ' is ' + w + '.', q: 'Over hoeveel dagen is dat?', right: n + ' dagen', wrong: [(n + 1) + ' dagen', (n === 2 ? 4 : n - 1) + ' dagen'] };
});

/* ------------------------------------------------ groep 4 */
const KIND = { 'A picture is missing.': 'Er is een plaatje weg.', 'Two pictures traded places.': 'Twee plaatjes zijn van plaats gewisseld.', 'One picture changed into a new one.': 'Eén plaatje is een ander plaatje geworden.' };
const WAT = 'Vergelijk de bovenste rij en de onderste rij. Wat is er veranderd?';
const rows2 = E2['G2-388'].filter((it) => knownRow(it.grid)).map((it) => ({ q: WAT, fig: grid(it.grid, 32), right: KIND[it.right], wrong: Object.values(KIND).filter((x) => x !== KIND[it.right]) }));
const more2 = [
  [['vehicles/bicycle', 'fruits/pear', 'animals/duck', 'toys/ball'], ['animals/duck', 'fruits/pear', 'vehicles/bicycle', 'toys/ball'], 1], [['animals/horse', 'flowers/tulip', 'vehicles/car', 'fruits/apple'], ['animals/horse', 'flowers/tulip', null, 'fruits/apple'], 0],
  [['toys/doll', 'vehicles/bus', 'fruits/orange', 'animals/cat'], ['toys/doll', 'vehicles/bus', 'fruits/orange', 'animals/dog'], 2], [['flowers/sunflower', 'toys/robot', 'animals/pig', 'vehicles/boat'], ['flowers/sunflower', 'toys/robot', 'vehicles/boat', 'animals/pig'], 1],
].map(([a, b, k]) => ({ q: WAT, fig: grid([a, '-', b], 32), right: Object.values(KIND)[k], wrong: Object.values(KIND).filter((x, i) => i !== k) }));
// twee wegen over een stratenplan: A bovenlangs, B onderlangs; een stukje straat gaat van het ene punt naar het volgende
const roads = (q, a, b) => {
  const u = 34, ox = 34, oy = 20, P = ([c, r]) => `${ox + c * u},${oy + r * u}`;
  const line = (pts, col) => { const full = []; for (let i = 1; i < pts.length; i++) { const [x0, y0] = pts[i - 1], [x1, y1] = pts[i], n = Math.abs(x1 - x0) + Math.abs(y1 - y0); for (let k = i === 1 ? 0 : 1; k <= n; k++) full.push([x0 + Math.sign(x1 - x0) * k, y0 + Math.sign(y1 - y0) * k]); } return { n: full.length - 1, s: `<polyline points="${pts.map(P).join(' ')}" fill="none" stroke="${col}" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/>` + full.map((p) => `<circle cx="${ox + p[0] * u}" cy="${oy + p[1] * u}" r="4.5" fill="#fff" stroke="#3A3530" stroke-width="1.8"/>`).join('') }; };
  const A = line(a, '#146B5E'), B = line(b, '#E8743B');
  const end = (p, t) => { const cx = ox + p[0] * u + (t === 'S' ? -17 : 17), cy = oy + p[1] * u; return `<circle cx="${cx}" cy="${cy}" r="10" fill="#FFFDF8" stroke="#3A3530" stroke-width="2"/><text x="${cx}" y="${cy + 5}" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="800" font-size="13" fill="#3A3530">${t}</text>`; };
  const lab = (pts, t, col, dy) => { const edge = (dy < 0 ? Math.min : Math.max)(...pts.map((z) => z[1])), seg = pts.slice(1).map((p, i) => [pts[i], p]).find(([p, r]) => p[1] === r[1] && p[1] === edge); return `<text x="${ox + (seg[0][0] + seg[1][0]) / 2 * u}" y="${oy + edge * u + dy}" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="800" font-size="15" fill="${col}">${t}</text>`; };
  const all = ['weg A', 'weg B', 'Ze zijn even lang.'], right = A.n === B.n ? all[2] : A.n < B.n ? all[0] : all[1];
  return { q, fig: svg('straten-' + JSON.stringify([a, b]), 280, 146, A.s + B.s + lab(a, 'A', '#146B5E', -8) + lab(b, 'B', '#B4501E', 18) + end(a[0], 'S') + end(a[a.length - 1], 'E')), right, wrong: all.filter((z) => z !== right), order: all };
};
const S = [0, 2], F = [6, 2], WEG = (wie) => wie + ' gaat van S naar E. Tel de stukjes straat. Welke weg is het kortst?';
const wegen = [
  roads(WEG('Fenna'), [S, [0, 1], [6, 1], F], [S, [0, 3], [2, 3], [2, 2], [4, 2], [4, 3], [6, 3], F]), roads(WEG('Milan'), [S, [0, 1], [2, 1], [2, 0], [4, 0], [4, 1], [6, 1], F], [S, [0, 3], [6, 3], F]),
  roads(WEG('Aya'), [S, [0, 1], [6, 1], F], [S, [0, 3], [6, 3], F]), roads(WEG('Jip'), [S, [0, 1], [1, 1], [1, 0], [5, 0], [5, 1], [6, 1], F], [S, [1, 2], [1, 3], [6, 3], F]),
  roads(WEG('Esra'), [S, [1, 2], [1, 1], [6, 1], F], [S, [0, 3], [3, 3], [3, 2], [5, 2], [5, 3], [6, 3], F]), roads(WEG('Tijn'), [S, [0, 1], [3, 1], [3, 0], [6, 0], F], [S, [0, 3], [2, 3], [2, 2], [4, 2], [4, 3], [6, 3], F]),
];
// een puzzel met één ding per kind: `vraag` is een kind (wat heeft het?) of een ding (wie heeft het?)
const raad = (s, kids, things, clues, q, vraag, zeg = (x) => x) => { const sol = puzzel(kids, things, clues), kid = kids.includes(vraag); const right = kid ? sol[vraag] : kids.find((k) => sol[k] === vraag); return { s, q, right: zeg(right), wrong: (kid ? things : kids).filter((x) => x !== right).map(zeg) }; };
const g2 = [
  raad('Noor, Sem en Yara hebben elk iets mee om te spelen: een bal, een springtouw of een step. Sem heeft de bal. Yara heeft de step niet.', ['Noor', 'Sem', 'Yara'], ['bal', 'springtouw', 'step'], [['Sem', 'ja', 'bal'], ['Yara', 'nee', 'step']], 'Wie heeft de step?', 'step'),
  raad('Daan, Lotte en Bilal eten elk iets op hun brood: kaas, pindakaas of jam. Lotte eet jam. Daan eet geen kaas.', ['Daan', 'Lotte', 'Bilal'], ['kaas', 'pindakaas', 'jam'], [['Lotte', 'ja', 'jam'], ['Daan', 'nee', 'kaas']], 'Wat eet Daan op zijn brood?', 'Daan'),
  raad('Fenna, Amir en Roos hebben elk een regenjas: een gele, een rode of een blauwe. Amir heeft de rode. Fenna heeft de gele niet.', ['Fenna', 'Amir', 'Roos'], ['geel', 'rood', 'blauw'], [['Amir', 'ja', 'rood'], ['Fenna', 'nee', 'geel']], 'Welke kleur heeft de regenjas van Fenna?', 'Fenna'),
  raad('Milan, Saar en Kofi zitten elk op een sport: zwemmen, turnen of voetbal. Kofi zit op turnen. Milan zit niet op zwemmen.', ['Milan', 'Saar', 'Kofi'], ['zwemmen', 'turnen', 'voetbal'], [['Kofi', 'ja', 'turnen'], ['Milan', 'nee', 'zwemmen']], 'Wie zit op zwemmen?', 'zwemmen'),
  raad('Jip, Aya en Tijn hebben elk een huisdier: een kat, een hond of een konijn. Aya heeft de hond. Jip heeft het konijn niet.', ['Jip', 'Aya', 'Tijn'], ['een kat', 'een hond', 'een konijn'], [['Aya', 'ja', 'een hond'], ['Jip', 'nee', 'een konijn']], 'Welk huisdier heeft Tijn?', 'Tijn'),
  raad('Nora, Levi en Esra maken elk muziek: op de piano, de gitaar of de trommel. Esra speelt gitaar. Nora speelt geen piano.', ['Nora', 'Levi', 'Esra'], ['piano', 'gitaar', 'trommel'], [['Esra', 'ja', 'gitaar'], ['Nora', 'nee', 'piano']], 'Wie speelt op de trommel?', 'trommel'),
  raad('Mees, Zeynep en Finn hebben elk fruit mee naar school: een appel, een peer of een banaan. Zeynep heeft de banaan. Finn heeft de peer niet.', ['Mees', 'Zeynep', 'Finn'], ['een appel', 'een peer', 'een banaan'], [['Zeynep', 'ja', 'een banaan'], ['Finn', 'nee', 'een peer']], 'Welk fruit heeft Mees mee?', 'Mees'),
  raad('Julia, Joris en Samira lezen elk een boek: over ridders, over haaien of over de ruimte. Joris leest over haaien. Samira leest niet over ridders.', ['Julia', 'Joris', 'Samira'], ['ridders', 'haaien', 'de ruimte'], [['Joris', 'ja', 'haaien'], ['Samira', 'nee', 'ridders']], 'Wie leest het boek over ridders?', 'ridders'),
];

/* ------------------------------------------------ groep 5 */
const VENN = (l, r) => { const t = (s, x, y) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="800" font-size="18" fill="#3A3530">${s}</text>`, lab = (s, x, a) => `<text x="${x}" y="15" text-anchor="${a}" font-family="Nunito,sans-serif" font-weight="800" font-size="13" fill="#146B5E">${s}</text>`;
  return svg('cirkels-' + l + r, 290, 128, `<rect x="2" y="22" width="286" height="102" rx="8" fill="#FFFDF8" stroke="#8A8276" stroke-width="2"/><circle cx="112" cy="73" r="44" fill="none" stroke="#146B5E" stroke-width="3"/><circle cx="168" cy="73" r="44" fill="none" stroke="#E8743B" stroke-width="3"/>` + t('A', 88, 79) + t('B', 140, 79) + t('C', 192, 79) + t('D', 262, 79) + lab(l, 6, 'start') + lab(r, 284, 'end')); };
const ZONES = ['A', 'B', 'C', 'D'];
const venn = (l, r) => ([thing, z]) => ({ q: 'Op welke plek hoort ' + thing + '?', fig: VENN(l, r), right: z, wrong: ZONES.filter((x) => x !== z), order: ZONES });
const g3v = [
  ...[['een zwaluw', 'B'], ['een slak', 'A'], ['een vliegtuig', 'C'], ['een stoel', 'D']].map(venn('Dieren', 'Kan vliegen')),
  ...[['een citroen', 'B'], ['een aardbei', 'A'], ['een kuikentje', 'C'], ['een olifant', 'D']].map(venn('Fruit', 'Geel')),
  ...[['een fiets', 'B'], ['een roeiboot', 'A'], ['een rolkoffer', 'C'], ['een kussen', 'D']].map(venn('Voertuigen', 'Heeft wielen')),
  ...[['een olifant', 'B'], ['een mier', 'A'], ['een flatgebouw', 'C'], ['een gum', 'D']].map(venn('Dieren', 'Heel groot')),
];
const g3a = [
  raad('Sem, Aya, Joris en Lotte hebben elk een huisdier: een kat, een hond, een vis of een vogel. Aya heeft de vogel. Sem heeft de kat niet en de vis ook niet. Lotte heeft de vis niet.', ['Sem', 'Aya', 'Joris', 'Lotte'], ['kat', 'hond', 'vis', 'vogel'], [['Aya', 'ja', 'vogel'], ['Sem', 'nee', 'kat', 'vis'], ['Lotte', 'nee', 'vis']], 'Wie heeft de vis?', 'vis'),
  raad('Noor, Finn, Esra en Kofi komen elk anders naar school: lopend, op de fiets, met de bus of op de step. Esra komt met de bus. Finn komt niet op de fiets en niet op de step. Noor komt niet op de fiets.', ['Noor', 'Finn', 'Esra', 'Kofi'], ['lopend', 'op de fiets', 'met de bus', 'op de step'], [['Esra', 'ja', 'met de bus'], ['Finn', 'nee', 'op de fiets', 'op de step'], ['Noor', 'nee', 'op de fiets']], 'Hoe komt Noor naar school?', 'Noor'),
  raad('Yara, Daan, Milan en Roos planten elk iets in de schooltuin: een tomaat, een pompoen, een radijs of een zonnebloem. Milan plant de radijs. Yara plant de tomaat niet en de pompoen ook niet. Roos plant de tomaat niet.', ['Yara', 'Daan', 'Milan', 'Roos'], ['een tomaat', 'een pompoen', 'een radijs', 'een zonnebloem'], [['Milan', 'ja', 'een radijs'], ['Yara', 'nee', 'een tomaat', 'een pompoen'], ['Roos', 'nee', 'een tomaat']], 'Wat plant Daan?', 'Daan'),
  raad('Fenna, Bilal, Jip en Nora hebben elk een trui: een rode, een blauwe, een groene of een gele. Jip heeft de groene. Fenna heeft de rode niet. Bilal heeft de rode niet en de blauwe ook niet.', ['Fenna', 'Bilal', 'Jip', 'Nora'], ['rood', 'blauw', 'groen', 'geel'], [['Jip', 'ja', 'groen'], ['Fenna', 'nee', 'rood'], ['Bilal', 'nee', 'rood', 'blauw']], 'Welke kleur heeft de trui van Fenna?', 'Fenna'),
  raad('Levi, Saar, Amir en Julia kiezen elk een spel: dammen, schaken, kaarten of memory. Saar kiest dammen. Amir kiest geen schaken en geen kaarten. Julia kiest geen schaken.', ['Levi', 'Saar', 'Amir', 'Julia'], ['dammen', 'schaken', 'kaarten', 'memory'], [['Saar', 'ja', 'dammen'], ['Amir', 'nee', 'schaken', 'kaarten'], ['Julia', 'nee', 'schaken']], 'Wie kiest schaken?', 'schaken'),
  raad('Mees, Zeynep, Tijn en Samira houden elk een spreekbeurt: over bijen, treinen, sterren of vulkanen. Tijn praat over sterren. Zeynep praat niet over bijen en niet over vulkanen. Mees praat niet over vulkanen.', ['Mees', 'Zeynep', 'Tijn', 'Samira'], ['bijen', 'treinen', 'sterren', 'vulkanen'], [['Tijn', 'ja', 'sterren'], ['Zeynep', 'nee', 'bijen', 'vulkanen'], ['Mees', 'nee', 'vulkanen']], 'Waarover gaat de spreekbeurt van Samira?', 'Samira'),
  raad('Lars, Hanna, Omar en Isa helpen elk in de klas: vegen, planten water geven, boeken opruimen of het bord schoonmaken. Omar ruimt de boeken op. Lars veegt niet en geeft de planten geen water. Isa veegt niet.', ['Lars', 'Hanna', 'Omar', 'Isa'], ['vegen', 'planten', 'boeken', 'bord'], [['Omar', 'ja', 'boeken'], ['Lars', 'nee', 'vegen', 'planten'], ['Isa', 'nee', 'vegen']], 'Wie veegt de klas?', 'vegen'),
];
const twee = (s, kids, a, b, ok, q, uit) => { const sol = puzzel2(kids, a, b, ok); const { right, all } = uit(sol); return { s, q, right, wrong: all.filter((x) => x !== right) }; };
const wie = (sol, i, x) => Object.keys(sol).find((k) => sol[k][i] === x);
const BAK = 'Noor, Daan en Yara hebben elk een huisdier met een eigen bakje. De dieren: een hond, een kat en een konijn. De bakjes: rood, blauw en geel. Noor heeft de hond. Het konijn heeft het gele bakje. Daan heeft het konijn niet. Het bakje van Noor is niet rood.';
const bak = (sol) => sol.Noor[0] === 'hond' && sol[wie(sol, 0, 'konijn')][1] === 'geel' && sol.Daan[0] !== 'konijn' && sol.Noor[1] !== 'rood';
const g3b = [
  twee(BAK, ['Noor', 'Daan', 'Yara'], ['hond', 'kat', 'konijn'], ['rood', 'blauw', 'geel'], bak, 'Welke kleur heeft het bakje van Daans huisdier?', (z) => ({ right: z.Daan[1], all: ['rood', 'blauw', 'geel'] })),
  twee(BAK, ['Noor', 'Daan', 'Yara'], ['hond', 'kat', 'konijn'], ['rood', 'blauw', 'geel'], bak, 'Wie heeft het konijn?', (z) => ({ right: wie(z, 0, 'konijn'), all: ['Noor', 'Daan', 'Yara'] })),
  twee('Sem, Aya en Joris gaan elk op iets anders naar de speeltuin. Ze hebben een fiets, een step en een skateboard. De kleuren zijn groen, rood en wit. Aya heeft de step. De fiets is groen. Joris heeft de fiets niet. De step is niet wit.', ['Sem', 'Aya', 'Joris'], ['fiets', 'step', 'skateboard'], ['groen', 'rood', 'wit'], (z) => z.Aya[0] === 'step' && z[wie(z, 0, 'fiets')][1] === 'groen' && z.Joris[0] !== 'fiets' && z[wie(z, 0, 'step')][1] !== 'wit', 'Welke kleur heeft het skateboard?', (z) => ({ right: z[wie(z, 0, 'skateboard')][1], all: ['groen', 'rood', 'wit'] })),
  twee('Fenna, Milan en Esra hebben elk een boterham en iets te drinken. Op de boterhammen zit kaas, jam of hummus. Ze drinken melk, water of thee. Milan eet kaas. Bij de jam hoort melk. Esra eet geen jam. Milan drinkt geen water.', ['Fenna', 'Milan', 'Esra'], ['kaas', 'jam', 'hummus'], ['melk', 'water', 'thee'], (z) => z.Milan[0] === 'kaas' && z[wie(z, 0, 'jam')][1] === 'melk' && z.Esra[0] !== 'jam' && z.Milan[1] !== 'water', 'Wat drinkt Esra?', (z) => ({ right: z.Esra[1], all: ['melk', 'water', 'thee'] })),
  twee('Lotte, Bilal en Finn hebben elk les op een andere dag: maandag, woensdag of vrijdag. Ze hebben zwemles, judo of dansles. Bilal zit op judo. Zwemles is op maandag. Finn heeft geen zwemles. Judo is niet op vrijdag.', ['Lotte', 'Bilal', 'Finn'], ['zwemles', 'judo', 'dansles'], ['maandag', 'woensdag', 'vrijdag'], (z) => z.Bilal[0] === 'judo' && z[wie(z, 0, 'zwemles')][1] === 'maandag' && z.Finn[0] !== 'zwemles' && z.Bilal[1] !== 'vrijdag', 'Op welke dag heeft Finn les?', (z) => ({ right: z.Finn[1], all: ['maandag', 'woensdag', 'vrijdag'] })),
  twee('Nora, Kofi en Saar zetten elk een bloem in een pot: een tulp, een roos of een zonnebloem. De potten zijn groot, middelgroot en klein. Kofi neemt de roos. De zonnebloem staat in de grote pot. Saar neemt de zonnebloem niet. De roos staat niet in de kleine pot.', ['Nora', 'Kofi', 'Saar'], ['tulp', 'roos', 'zonnebloem'], ['groot', 'middelgroot', 'klein'], (z) => z.Kofi[0] === 'roos' && z[wie(z, 0, 'zonnebloem')][1] === 'groot' && z.Saar[0] !== 'zonnebloem' && z.Kofi[1] !== 'klein', 'Hoe groot is de pot van Saar?', (z) => ({ right: z.Saar[1], all: ['groot', 'middelgroot', 'klein'] })),
];
const of = [
  raad('Noor, Levi en Samira komen elk op iets anders naar het plein: een fiets, een step of een skateboard. Levi heeft het skateboard. Noor heeft de fiets of het skateboard.', ['Noor', 'Levi', 'Samira'], ['fiets', 'step', 'skateboard'], [['Levi', 'ja', 'skateboard'], ['Noor', 'of', 'fiets', 'skateboard']], 'Wie heeft de step?', 'step'),
  raad('Daan, Isa en Tijn hebben elk een rugzak: een rode, een groene of een blauwe. Isa heeft de blauwe. Tijn heeft de blauwe of de rode.', ['Daan', 'Isa', 'Tijn'], ['rood', 'groen', 'blauw'], [['Isa', 'ja', 'blauw'], ['Tijn', 'of', 'blauw', 'rood']], 'Welke kleur heeft de rugzak van Daan?', 'Daan'),
  raad('Sem, Zeynep en Lars nemen elk een stuk fruit: een appel, een peer of een mandarijn. Sem neemt de appel. Lars neemt de appel of de mandarijn.', ['Sem', 'Zeynep', 'Lars'], ['appel', 'peer', 'mandarijn'], [['Sem', 'ja', 'appel'], ['Lars', 'of', 'appel', 'mandarijn']], 'Wie neemt de peer?', 'peer'),
  raad('Julia, Amir en Hanna tekenen elk een dier: een egel, een uil of een vos. Hanna tekent de egel. Amir tekent de egel of de vos.', ['Julia', 'Amir', 'Hanna'], ['een egel', 'een uil', 'een vos'], [['Hanna', 'ja', 'een egel'], ['Amir', 'of', 'een egel', 'een vos']], 'Welk dier tekent Julia?', 'Julia'),
  raad('Mees, Yara en Omar spelen elk iets in de pauze: tikkertje, hinkelen of voetbal. Omar gaat hinkelen. Mees gaat hinkelen of voetballen.', ['Mees', 'Yara', 'Omar'], ['tikkertje', 'hinkelen', 'voetbal'], [['Omar', 'ja', 'hinkelen'], ['Mees', 'of', 'hinkelen', 'voetbal']], 'Wie speelt tikkertje?', 'tikkertje'),
  raad('Aya, Jip en Lotte lezen elk iets: een strip, een sprookje of een dierenboek. Lotte leest het dierenboek. Jip leest de strip of het dierenboek.', ['Aya', 'Jip', 'Lotte'], ['een strip', 'een sprookje', 'een dierenboek'], [['Lotte', 'ja', 'een dierenboek'], ['Jip', 'of', 'een strip', 'een dierenboek']], 'Wat leest Aya?', 'Aya'),
];

/* ------------------------------------------------ groep 2: reeksen (het vervolg is niet altijd het eerste plaatje van de reeks) */
const REEKS = 'Kijk naar de reeks. Wat komt erna?';
const ab = (a, b, foil, kind) => ({ q: REEKS, kind, fig: grid([[...(kind === 'eerste' ? [a, b, a, b] : [a, b, a, b, a]), '?']], 34), pics: kind === 'eerste' ? pics(a, b, foil) : pics(b, a, foil) });
const reeksItems = [['animals/cat', 'toys/ball', 'vehicles/car'], ['fruits/apple', 'fruits/banana', 'animals/dog'], ['vehicles/bus', 'flowers/tulip', 'animals/duck'], ['animals/pig', 'toys/robot', 'fruits/pear'], ['animals/elephant', 'fruits/orange', 'toys/kite'], ['vehicles/truck', 'flowers/rose', 'animals/horse'], ['toys/teddy_bear', 'fruits/lemon', 'vehicles/boat'], ['vehicles/bicycle', 'animals/sheep', 'flowers/sunflower']].map((l) => ab(...l, 'eerste'))
  .concat([['animals/sheep', 'vehicles/boat', 'fruits/lemon'], ['toys/kite', 'animals/horse', 'flowers/rose'], ['fruits/strawberry', 'vehicles/train', 'toys/doll'], ['flowers/sunflower', 'toys/blocks', 'animals/elephant'], ['fruits/pineapple', 'animals/dog', 'vehicles/bus'], ['vehicles/airplane', 'fruits/pear', 'toys/robot'], ['animals/duck', 'toys/ball', 'fruits/apple'], ['vehicles/car', 'flowers/tulip', 'animals/cat']].map((l) => ab(...l, 'tweede')));
const abc = (l, n) => ({ q: REEKS, kind: 'abc', fig: grid([[...Array.from({ length: 6 + n }, (_, i) => l[i % 3]), '?']], n === 2 ? 23 : 27), pics: pics(l[n], ...l.filter((x, i) => i !== n)) });
const aabb = (a, b, n) => { const l = [a, a, b, b]; return { q: REEKS, kind: 'aabb', fig: grid([[...Array.from({ length: n }, (_, i) => l[i % 4]), '?']], n === 8 ? 23 : 27), pics: pics(l[n % 4], l[n % 4] === a ? b : a) }; };
const abcItems = [abc(['animals/dog', 'fruits/apple', 'vehicles/car'], 1), abc(['toys/ball', 'animals/duck', 'flowers/tulip'], 2), abc(['fruits/banana', 'vehicles/boat', 'animals/cat'], 1), abc(['vehicles/bus', 'fruits/pear', 'toys/robot'], 2), abc(['flowers/rose', 'animals/pig', 'toys/kite'], 1),
  abc(['animals/elephant', 'vehicles/truck', 'fruits/lemon'], 2), abc(['toys/teddy_bear', 'flowers/sunflower', 'animals/horse'], 1), abc(['fruits/pineapple', 'vehicles/bicycle', 'toys/doll'], 2), abc(['animals/sheep', 'fruits/orange', 'vehicles/train'], 1),
  aabb('animals/horse', 'fruits/lemon', 6), aabb('vehicles/bicycle', 'toys/doll', 8), aabb('fruits/orange', 'animals/sheep', 7), aabb('toys/teddy_bear', 'vehicles/truck', 6), aabb('flowers/sunflower', 'fruits/strawberry', 8),
  aabb('animals/dog', 'toys/ball', 6), aabb('vehicles/car', 'fruits/pear', 7), aabb('flowers/tulip', 'animals/duck', 8), aabb('fruits/banana', 'vehicles/boat', 6)];
const { picImg } = require('../de-check-kit.js');
const GROOT = 42, KLEIN = 21;
const stap = (p, px) => '<div class="fc-cell" style="width:46px;height:46px">' + picImg(p, px) + '</div>';
const maat = (p, s) => ({ pic: [p, s === 'grote' ? 46 : 23], choice: W[p].replace(' ', ' ' + s + ' ') });
const grootKlein = (p, start, kind) => { const other = start === GROOT ? KLEIN : GROOT, n = kind === 'eerste' ? 4 : 5, px = (i) => (i % 2 ? other : start), w = (x) => (x === GROOT ? 'grote' : 'kleine');
  return { q: REEKS, kind, fig: { key: 'groot-klein ' + [p, start, n].join('-'), html: () => '<div class="fc-grid"' + (n === 5 ? ' style="zoom:.88"' : '') + '><div class="fc-row">' + Array.from({ length: n }, (_, i) => stap(p, px(i))).join('') + '<div class="fc-cell fc-gap" style="width:46px;height:46px;font-size:20px">?</div></div></div>' }, opts: [maat(p, w(px(n))), maat(p, w(px(n + 1)))] }; };
const maatItems = [['animals/cat', GROOT, 'eerste'], ['toys/ball', KLEIN, 'eerste'], ['fruits/apple', GROOT, 'eerste'], ['animals/duck', KLEIN, 'eerste'], ['vehicles/car', GROOT, 'tweede'], ['flowers/tulip', KLEIN, 'tweede'], ['animals/pig', GROOT, 'tweede'], ['fruits/pear', KLEIN, 'tweede'],
  ['animals/elephant', GROOT, 'eerste'], ['toys/teddy_bear', KLEIN, 'eerste'], ['fruits/orange', GROOT, 'eerste'], ['animals/horse', KLEIN, 'eerste'], ['vehicles/truck', GROOT, 'tweede'], ['flowers/sunflower', KLEIN, 'tweede'], ['animals/dog', GROOT, 'tweede'], ['fruits/lemon', KLEIN, 'tweede']].map((l) => grootKlein(...l));

/* ------------------------------------------------ groep 5: de stip op de getallenlijn (een kaart naar boven, een kaart naar beneden); de klok op de minuut */
const lijnFig = (n, van, tot) => { const x = (v) => 24 + (v - van) / (tot - van) * 240, t = (s, cx) => '<text x="' + cx + '" y="58" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="800" font-size="15" fill="#3A3530">' + s + '</text>';
  return svg('lijn ' + [n, van, tot].join('-'), 288, 64, '<path d="M12 28 H276" stroke="#3A3530" stroke-width="2.5"/>' + Array.from({ length: 11 }, (_, i) => { const cx = 24 + i * 24, h = i % 10 ? (i === 5 ? 9 : 6) : 12; return '<path d="M' + cx + ' ' + (28 - h) + ' V' + (28 + h) + '" stroke="#3A3530" stroke-width="' + (i % 10 ? 1.6 : 2.6) + '"/>'; }).join('') + t(van, 24) + t(tot, 264) + '<circle cx="' + x(n) + '" cy="28" r="6.5" fill="#E8743B" stroke="#FFFFFF" stroke-width="1.5"/>'); };
const stipItems = (l, op, naam) => l.map((n) => { const van = Math.floor(n / op) * op, tot = van + op, r = rond(n, op); if (n - van === op / 2 || n === van) throw new Error('nl.math-checks: stip ' + n); return { q: 'Welk ' + naam + ' ligt het dichtst bij de stip?', kind: r === tot ? 'op' : 'af', fig: lijnFig(n, van, tot), opts: [r, r === tot ? van : tot].map(getal) }; });
const wijzers = (u, m) => { const p = (deg, r) => { const a = (deg - 90) * Math.PI / 180; return (66 + r * Math.cos(a)).toFixed(1) + ' ' + (66 + r * Math.sin(a)).toFixed(1); };
  return svg('klok ' + u + '-' + m, 132, 132, '<circle cx="66" cy="66" r="63" fill="#FFFFFF" stroke="#3A3530" stroke-width="3"/>' + Array.from({ length: 60 }, (_, i) => '<path d="M' + p(i * 6, 60) + ' L' + p(i * 6, i % 5 ? 56 : 52) + '" stroke="#3A3530" stroke-width="' + (i % 5 ? 1 : 2.2) + '"/>').join('')
    + Array.from({ length: 12 }, (_, i) => { const [x, y] = p((i + 1) * 30, 42).split(' ').map(Number); return '<text x="' + x + '" y="' + (y + 4.5).toFixed(1) + '" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="800" font-size="13" fill="#3A3530">' + (i + 1) + '</text>'; }).join('')
    + '<path d="M66 66 L' + p(u * 30 + m / 2, 30) + '" stroke="#3A3530" stroke-width="5" stroke-linecap="round"/><path d="M66 66 L' + p(m * 6, 55) + '" stroke="#C5532B" stroke-width="3" stroke-linecap="round"/><circle cx="66" cy="66" r="4" fill="#3A3530"/>'); };
const digi = (u, m) => (u > 12 ? u - 12 : u) + ':' + String(m).padStart(2, '0');
const minuutItems = [[7, 23], [2, 48], [10, 7], [4, 36], [8, 52], [1, 14], [11, 41], [5, 18], [9, 33], [3, 57], [1, 38], [2, 16], [3, 22], [4, 9], [5, 47], [6, 13], [6, 51], [7, 39], [8, 24], [9, 8], [10, 42], [11, 19]].map(([u, m]) => ({ q: 'Hoe laat is het?', kind: m < 30 ? 'voor half' : 'na half', fig: wijzers(u, m), right: digi(u, m), wrong: [m < 30 ? digi(u, m + 5) : digi(u + 1, m), digi(u, m < 30 ? m + 30 : m - 30)] }));

// groep 4: kwart over en kwart voor (bij kwart voor staat de kleine wijzer al bijna op het volgende uur)
const kwartItems = Array.from({ length: 12 }, (_, i) => i + 1).flatMap((u) => [15, 45].map((m) => ({ q: 'Hoe laat is het?', kind: m === 15 ? 'kwart over' : 'kwart voor', fig: wijzers(u, m), right: digi(u, m), wrong: m === 15 ? [digi(u, 45), digi(u + 1, 15)] : [digi(u + 1, 45), digi(u, 15)] })));

module.exports = batch({
  'K-046': { say: true, items: reeksItems }, 'K-047': { say: true, items: abcItems }, 'K-050': { say: true, items: maatItems },
  'G2-221': { items: stipItems([37, 48, 26, 69, 18, 87, 43, 62, 74, 31, 53, 92], 10, 'tiental') }, 'G3-323': { items: stipItems([270, 480, 160, 690, 380, 820, 540, 710, 230, 620], 100, 'honderdtal') },
  'G3-354': { items: minuutItems }, 'G2-250': { items: kwartItems },
  'K-008': { say: true, items: meerItems },
  'K-467': { say: true, items: telItems }, 'K-266': { say: true, items: kleurItems },
  'G1-574': { say: true, items: meetItems },
  'G3-371': { items: keerItems.concat(deelverhaal) }, 'G3-356': { items: tijdItems },
  'G3-387': { items: richting },
  'G3-390': { items: naar },
  'G3-391': { items: rondItems },
  'G2-352': { items: evenItems },
  'G2-233': { items: deelItems },
  'G2-312': { items: dagItems },
  'K-371': { say: true, items: vormItems },
  'K-065': { say: true, items: kant }, 'K-066': { say: true, items: rijen },
  'K-039': { say: true, items: diff }, 'K-397': { say: true, items: fresh },
  'G1-413': { say: true, items: count1 }, 'G1-415': { say: true, items: mir }, 'G1-423': { say: true, items: draden },
  'G2-388': { items: rows2.concat(more2) }, 'G1-422': { items: wegen }, 'G2-319': { items: g2 },
  'G3-353': { items: g3v }, 'G2-344': { items: of }, 'G3-378': { items: g3a }, 'G3-379': { items: g3b },
});
