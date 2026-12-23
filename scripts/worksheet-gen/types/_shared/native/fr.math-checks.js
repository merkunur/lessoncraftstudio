/** Cartes d'évaluation des unités « Observer et réfléchir » (GS), « Petites enquêtes logiques » (CP), « Indices et
 *  raisonnements » (CE1) et « Atelier de logique » (CE2). GS et CP : l'adulte lit tout à voix haute. Moteur : _fr-check-kit.js.
 *  Chaque énigme a été résolue à la main : les indices ne laissent qu'une réponse. */
'use strict';
const { batch, hours, milliers, tuile, serre, grid, mirror, svg, drawn } = require('./_fr-check-kit.js');

/* ------------------------------------------------ images (chemin=mot dit par l'adulte) */
const W = { 'farm animals/goat': 'la chèvre', 'farm animals/cow': 'la vache', 'fruits/strawberry': 'la fraise', 'fruits/cherry': 'la cerise', 'vehicles/van': 'la camionnette', 'vehicles/truck': 'le camion',
  'insects and bugs/bee': 'l\'abeille', 'insects and bugs/ladybug': 'la coccinelle', 'vegetables/corn': 'le maïs', 'vegetables/carrot': 'la carotte', 'fruits/apple': 'la pomme', 'animals/cat': 'le chat', 'vehicles/car': 'la voiture',
  'animals/dog': 'le chien', 'toys/ball': 'le ballon', 'flowers/tulip': 'la tulipe', 'fruits/pear': 'la poire', 'fruits/banana': 'la banane', 'vehicles/bus': 'le bus', 'toys/kite': 'le cerf-volant', 'animals/duck': 'le canard',
  'vehicles/train': 'le train', 'ocean life/fish': 'le poisson', 'toys/robot': 'le robot', 'animals/pig': 'le cochon', 'vehicles/boat': 'le bateau', 'flowers/sunflower': 'le tournesol', 'flowers/rose': 'la rose', 'toys/doll': 'la poupée',
  'animals/sheep': 'le mouton', 'fruits/orange': 'l\'orange', 'toys/teddy_bear': 'l\'ours en peluche', 'vehicles/bicycle': 'le vélo', 'fruits/lemon': 'le citron', 'animals/horse': 'le cheval', 'fruits/pineapple': 'l\'ananas',
  'animals/elephant': 'l\'éléphant', 'toys/blocks': 'les cubes', 'vehicles/airplane': 'l\'avion', 'vehicles/helicopter': 'l\'hélicoptère',
  'music/drum': 'le tambour', 'music/guitar': 'la guitare', 'music/trumpet': 'la trompette', 'music/piano': 'le piano', 'winter/snowman': 'le bonhomme de neige', 'winter/mittens': 'les moufles', 'winter/sled': 'la luge', 'winter/coat': 'le manteau',
  'classroom/book': 'le livre', 'classroom/scissors': 'les ciseaux', 'classroom/pencil': 'le crayon à papier', 'classroom/crayon': 'le crayon de cire', 'beach/bucket': 'le seau', 'beach/seashell': 'le coquillage', 'beach/sandcastle': 'le château de sable', 'beach/sunglasses': 'les lunettes de soleil',
  'pets/hamster': 'le hamster', 'pets/parrot': 'le perroquet', 'pets/turtle': 'la tortue', 'pets/goldfish': 'le poisson rouge', 'vegetables/tomato': 'la tomate', 'vegetables/potato': 'la pomme de terre', 'vegetables/pumpkin': 'la citrouille', 'vegetables/broccoli': 'le brocoli' };
const pic = (p) => { if (!W[p]) throw new Error('fr.math-checks: pas de mot pour ' + p); return p + '=' + W[p]; };
const pics = (...l) => l.map(pic);
const EK = require('../en-check-items-k.js'), E1 = require('../en-check-items-g1.js'), E2 = require('../en-check-items-g2.js');
const knownRow = (g) => g.every((r) => r === '-' || r.every((c) => c === null || W[c]));

/* ------------------------------------------------ GS */
const diff = EK['K-039'].filter((it) => knownRow(it.grid)).map((it) => ({ q: 'Regarde la rangée. Quelle image est différente des autres ?', fig: grid(it.grid), pics: pics(...it.pics) }))
  .concat([['animals/cat', 'animals/dog', 2], ['fruits/banana', 'fruits/lemon', 0], ['vehicles/bus', 'vehicles/train', 3], ['toys/ball', 'toys/robot', 1]].map(([a, b, at]) => ({ q: 'Regarde la rangée. Quelle image est différente des autres ?', fig: grid([[0, 1, 2, 3].map((i) => (i === at ? b : a))]), pics: pics(b, a) })));
const fresh = EK['K-397'].filter((it) => knownRow(it.grid)).map((it) => ({ q: 'Regarde la rangée du haut et celle du bas. Quelle image est nouvelle en bas ?', fig: grid(it.grid), pics: pics(...it.pics) }));

// (fr-last, 2026-12-23) le tableau d'images : trois rangées, dans chacune toujours la même image, une case vide [rangée, colonne], une image étrangère au tableau
const tab = [
  [['music/drum', 'music/guitar', 'music/trumpet'], 2, 1, 'music/piano'], [['winter/snowman', 'winter/mittens', 'winter/sled'], 0, 0, 'winter/coat'],
  [['classroom/book', 'classroom/scissors', 'classroom/pencil'], 1, 2, 'classroom/crayon'], [['beach/bucket', 'beach/seashell', 'beach/sandcastle'], 1, 1, 'beach/sunglasses'],
  [['pets/hamster', 'pets/parrot', 'pets/turtle'], 2, 0, 'pets/goldfish'], [['vegetables/tomato', 'vegetables/potato', 'vegetables/pumpkin'], 0, 2, 'vegetables/broccoli'],
].map(([rows, r, c, out], i) => ({ q: 'Dans chaque rangée, c\'est toujours la même image. Quelle image va dans la case vide ?', fig: grid(rows.map((p, y) => [0, 1, 2].map((x) => (y === r && x === c ? '?' : p))), 32), pics: pics(rows[r], rows[(r + 1 + (i % 2)) % 3], out) }));
// le quadrillage : un modèle de neuf cases et trois quadrillages, un seul colorié aux mêmes places ('#' = case coloriée)
// (une image à part entière, pour que l'évaluation reconnaisse chaque quadrillage)
const nine = (k, px) => `<img alt="" style="width:${px}px;height:${px}px;display:block" src="data:image/svg+xml;base64,${Buffer.from(nineSvg(k, px)).toString('base64')}">`;
const nineSvg = (k, px) => `<svg xmlns="http://www.w3.org/2000/svg" width="${px}" height="${px}" viewBox="0 0 66 66" aria-hidden="true">${[...k].map((ch, i) => `<rect x="${3 + (i % 3) * 20}" y="${3 + Math.floor(i / 3) * 20}" width="20" height="20" fill="${ch === '#' ? '#146B5E' : '#FFFFFF'}" stroke="#8C8272" stroke-width="1.5"/>`).join('')}</svg>`;
const places = (k) => ['haut', 'milieu', 'bas'].map((n, y) => [n, [0, 1, 2].filter((x) => k[y * 3 + x] === '#').map((x) => ['à gauche', 'au centre', 'à droite'][x])]).filter((x) => x[1].length).map(([n, l]) => n + ' : ' + l.join(', ')).join(' ; ');
const nineP = (k) => drawn('neuf-' + [...k].map((c) => (c === '#' ? 1 : 0)).join(''), nine(k, 58)) + '=' + places(k);
const copie = [
  ['##.' + '#..' + '...', '.##' + '..#' + '...', '##.' + '.#.' + '...'], ['.#.' + '###' + '...', '.#.' + '##.' + '...', '...' + '###' + '.#.'],
  ['#..' + '##.' + '###', '..#' + '.##' + '###', '#..' + '##.' + '##.'], ['###' + '..#' + '..#', '###' + '#..' + '#..', '###' + '..#' + '...'],
  ['#.#' + '...' + '#.#', '#.#' + '.#.' + '#.#', '#.#' + '...' + '#..'], ['...' + '##.' + '##.', '...' + '.##' + '.##', '##.' + '##.' + '...'],
  ['#..' + '.#.' + '..#', '..#' + '.#.' + '#..', '#..' + '.#.' + '.#.'], ['.#.' + '.#.' + '###', '.#.' + '.#.' + '##.', '###' + '.#.' + '.#.'],
].map(([k, ...no]) => ({ q: 'Regarde le modèle. Quel quadrillage est colorié exactement comme le modèle ?', fig: { key: 'modele-' + k, html: () => `<div style="line-height:0;align-self:flex-start">${nine(k, 78)}</div>` }, pics: [k, ...no].map(nineP) }));

/* ------------------------------------------------ CP */
const N = { one: 'une image', two: 'deux images', three: 'trois images' };
const rows1 = [
  [['fruits/apple', 'animals/cat', 'vehicles/car', 'toys/ball'], ['fruits/apple', 'animals/dog', 'vehicles/car', 'toys/ball'], 'one'],
  [['toys/kite', 'fruits/pear', 'animals/duck', 'vehicles/bus'], ['toys/robot', 'fruits/pear', 'animals/duck', 'vehicles/train'], 'two'],
  [['animals/pig', 'vehicles/boat', 'fruits/lemon', 'toys/doll'], ['animals/sheep', 'vehicles/boat', 'fruits/orange', 'toys/teddy_bear'], 'three'],
  [['vehicles/bicycle', 'toys/blocks', 'animals/horse', 'fruits/cherry'], ['vehicles/bicycle', 'toys/blocks', 'animals/cat', 'fruits/strawberry'], 'two'],
  [['animals/elephant', 'fruits/banana', 'vehicles/car', 'vehicles/truck'], ['animals/elephant', 'fruits/pineapple', 'vehicles/car', 'vehicles/truck'], 'one'],
  [['fruits/pear', 'vehicles/airplane', 'animals/dog', 'vehicles/train'], ['fruits/banana', 'vehicles/helicopter', 'animals/pig', 'vehicles/train'], 'three'],
  [['toys/robot', 'flowers/tulip', 'animals/duck', 'vehicles/van'], ['toys/robot', 'flowers/rose', 'animals/duck', 'vehicles/bus'], 'two'],
  [['animals/horse', 'fruits/orange', 'vehicles/boat', 'toys/ball'], ['animals/horse', 'fruits/orange', 'vehicles/boat', 'toys/doll'], 'one'],
];
const count1 = rows1.map(([a, b, n]) => ({ q: 'Compare les deux rangées. En bas, combien d\'images ont changé ?', fig: grid([a, '-', b], 32), right: N[n], wrong: Object.values(N).filter((x) => x !== N[n]), order: Object.values(N) }));
// la rangée et son image dans le miroir : l'ordre s'inverse, la case « ? » est une des trois places
const mir = [
  ['animals/duck', 'fruits/apple', 'vehicles/car', 0], ['animals/horse', 'flowers/tulip', 'vehicles/truck', 2], ['fruits/banana', 'animals/pig', 'vehicles/boat', 0], ['vehicles/bicycle', 'fruits/cherry', 'animals/elephant', 2],
  ['toys/robot', 'animals/dog', 'fruits/pear', 0], ['animals/sheep', 'vehicles/airplane', 'fruits/strawberry', 2],
].map(([a, b, c, at]) => { const turned = [c, b, a], right = turned[at], rest = [a, b, c].filter((x) => x !== right); return { q: 'La ligne en pointillés est un miroir. Quelle image va dans la case vide ?', fig: mirror([a, b, c], turned.map((x, i) => (i === at ? '?' : x))), pics: pics(right, ...rest) }; });
// trois fils emmêlés : a → la place du haut où arrive le fil de l'animal du bas (dessinés en code, chaque croisement est franc)
const COL = ['#3A3530', '#3A3530', '#3A3530'];
const MARK = [['du rond', '<circle r="11" fill="#FBE3D5" stroke="#146B5E" stroke-width="2.5"/>'], ['du carré', '<rect x="-10" y="-10" width="20" height="20" fill="#FBE3D5" stroke="#146B5E" stroke-width="2.5"/>'], ['du triangle', '<path d="M0 -12 L13 10 L-13 10 Z" fill="#FBE3D5" stroke="#146B5E" stroke-width="2.5"/>']];
const threads = (perm, q, right) => {
  // perm[i] = la place du haut (0..2) du fil qui part de la place i du bas ; deux étages : i → lanes[i] → perm[i]. Le passage
  // du milieu est choisi pour que les trois fils ne se coupent jamais au même point (jamais un renversement complet).
  const x = [40, 140, 240], turns = (l) => l.every((from, i) => perm[i] === 2 - from);
  const lanes = [[1, 2, 0], [2, 0, 1]].find((l) => !turns(l));
  const paths = perm.map((p, i) => `<path d="M${x[i]} 116 L${x[i]} 106 L${x[lanes[i]]} 66 L${x[p]} 26 L${x[p]} 18" fill="none" stroke="#fff" stroke-width="9" stroke-linejoin="round"/><path d="M${x[i]} 116 L${x[i]} 106 L${x[lanes[i]]} 66 L${x[p]} 26 L${x[p]} 18" fill="none" stroke="${COL[i]}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>`).join('');
  const t = (s, cx, cy, c) => `<circle cx="${cx}" cy="${cy}" r="12" fill="${c}" stroke="#146B5E" stroke-width="2.5"/><text x="${cx}" y="${cy + 5}" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="800" font-size="15" fill="#3A3530">${s}</text>`;
  return { q, fig: svg('fils-' + perm.join('') + q, 280, 142, paths + ['A', 'B', 'C'].map((s, i) => t(s, x[i], 14, '#FFFDF8')).join('') + MARK.map((m, i) => `<g transform="translate(${x[i]} 126)">${m[1]}</g>`).join('')), right, wrong: ['A', 'B', 'C'].filter((z) => z !== right), order: ['A', 'B', 'C'] };
};
const DE = ['de Lou', 'de Tom', 'de Nina', 'd\'Adam', 'de Rose', 'de Karim', 'de Zoé', 'de Paul', 'd\'Inès', 'de Hugo', 'de Maya', 'de Jules', 'd\'Emma', 'de Sami', 'de Lila'];
const fils = [];
for (const perm of [[2, 0, 1], [1, 2, 0], [2, 1, 0], [0, 2, 1], [1, 0, 2]]) for (const i of [0, 1, 2]) fils.push(threads(perm, 'Le cerf-volant ' + DE[fils.length] + ' part ' + MARK[i][0] + '. Suis le fil avec le doigt : où arrive-t-il ?', 'ABC'[perm[i]]));

/* ------------------------------------------------ CE1 */
const KIND = { 'A picture is missing.': 'Une image manque.', 'Two pictures traded places.': 'Deux images ont échangé leurs places.', 'One picture changed into a new one.': 'Une image a été remplacée par une autre.' };
const rows2 = E2['G2-388'].filter((it) => knownRow(it.grid)).map((it) => ({ q: 'Compare la rangée du haut et celle du bas. Qu\'est-ce qui a changé ?', fig: grid(it.grid, 32), right: KIND[it.right], wrong: Object.values(KIND).filter((x) => x !== KIND[it.right]) }));
const more2 = [
  [['animals/cat', 'fruits/banana', 'vehicles/train', 'toys/robot'], ['animals/cat', 'fruits/banana', 'toys/robot', 'vehicles/train'], 1], [['flowers/rose', 'animals/dog', 'fruits/cherry', 'vehicles/bus'], ['flowers/rose', null, 'fruits/cherry', 'vehicles/bus'], 0],
  [['vehicles/boat', 'fruits/strawberry', 'animals/sheep', 'toys/kite'], ['vehicles/boat', 'fruits/strawberry', 'animals/horse', 'toys/kite'], 2], [['fruits/lemon', 'animals/elephant', 'toys/doll', 'vehicles/car'], ['toys/doll', 'animals/elephant', 'fruits/lemon', 'vehicles/car'], 1],
].map(([a, b, k]) => ({ q: 'Compare la rangée du haut et celle du bas. Qu\'est-ce qui a changé ?', fig: grid([a, '-', b], 32), right: Object.values(KIND)[k], wrong: Object.values(KIND).filter((x, i) => i !== k) }));
// deux chemins sur un quadrillage de rues : A en haut, B en bas ; un morceau de rue va d'un point au suivant
const roads = (who, a, b) => {
  const u = 34, ox = 34, oy = 20, P = ([c, r]) => `${ox + c * u},${oy + r * u}`;
  const line = (pts, col) => { const full = []; for (let i = 1; i < pts.length; i++) { const [x0, y0] = pts[i - 1], [x1, y1] = pts[i], n = Math.abs(x1 - x0) + Math.abs(y1 - y0); for (let k = i === 1 ? 0 : 1; k <= n; k++) full.push([x0 + Math.sign(x1 - x0) * k, y0 + Math.sign(y1 - y0) * k]); } return { n: full.length - 1, s: `<polyline points="${pts.map(P).join(' ')}" fill="none" stroke="${col}" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/>` + full.map((q) => `<circle cx="${ox + q[0] * u}" cy="${oy + q[1] * u}" r="4.5" fill="#fff" stroke="#3A3530" stroke-width="1.8"/>`).join('') }; };
  const A = line(a, '#146B5E'), B = line(b, '#E8743B'), end = (p, t) => `<circle cx="${ox + p[0] * u + (t === 'D' ? -17 : 17)}" cy="${oy + p[1] * u}" r="10" fill="#FFFDF8" stroke="#3A3530" stroke-width="2"/><text x="${ox + p[0] * u + (t === 'D' ? -17 : 17)}" y="${oy + p[1] * u + 5}" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="800" font-size="13" fill="#3A3530">${t === 'D' ? '▸' : '★'}</text>`;
  const lab = (pts, t, col, dy) => { const seg = pts.slice(1).map((q, i) => [pts[i], q]).filter(([p, q]) => p[1] === q[1] && p[1] === (dy < 0 ? Math.min : Math.max)(...pts.map((z) => z[1])))[0]; const mx = (seg[0][0] + seg[1][0]) / 2; return `<text x="${ox + mx * u}" y="${oy + seg[0][1] * u + dy}" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="800" font-size="15" fill="${col}">${t}</text>`; };
  const right = A.n === B.n ? 'Ils ont la même longueur.' : A.n < B.n ? 'le chemin vert' : 'le chemin orange', all = ['le chemin vert', 'le chemin orange', 'Ils ont la même longueur.'];
  return { q: who + ' va du départ à l\'arrivée. Compte les morceaux de rue. Quel chemin est le plus court ?', fig: svg('rues-' + JSON.stringify([a, b]), 280, 146, A.s + B.s + end(a[0], 'D') + end(a[a.length - 1], 'F') + lab([[0, 3.6], [1.2, 3.6]], 'départ', '#3A3530', 0) + lab([[4.8, 3.6], [6, 3.6]], 'arrivée', '#3A3530', 0)), right, wrong: all.filter((z) => z !== right), order: all };
};
const S = [0, 2], F = [6, 2];
const routes = [
  roads('Lina', [S, [0, 1], [6, 1], F], [S, [0, 3], [2, 3], [2, 2], [4, 2], [4, 3], [6, 3], F]), roads('Basile', [S, [0, 1], [6, 1], F], [S, [0, 3], [6, 3], F]),
  roads('Hana', [S, [0, 1], [2, 1], [2, 0], [4, 0], [4, 1], [6, 1], F], [S, [0, 3], [6, 3], F]), roads('Marius', [S, [0, 1], [1, 1], [1, 0], [5, 0], [5, 1], [6, 1], F], [S, [1, 2], [1, 3], [6, 3], F]),
  roads('Yasmine', [S, [1, 2], [1, 1], [6, 1], F], [S, [0, 3], [3, 3], [3, 2], [5, 2], [5, 3], [6, 3], F]), roads('Oscar', [S, [0, 1], [3, 1], [3, 0], [6, 0], F], [S, [0, 3], [2, 3], [2, 2], [4, 2], [4, 3], [6, 3], F]),
];
const g2 = [
  { q: 'Qui a le vélo ?', s: 'Ana, Tom et Zoé ont chacun un jouet : un vélo, une corde ou un ballon. Ana a la corde. Tom n\'a pas le ballon.', right: 'Tom', wrong: ['Ana', 'Zoé'] },
  { q: 'Qui a le bonnet vert ?', s: 'Lina, Paul et Rose ont chacun un bonnet : un rouge, un vert ou un bleu. Paul a le bonnet rouge. Rose n\'a pas le bonnet vert.', right: 'Lina', wrong: ['Paul', 'Rose'] },
  { q: 'Quel animal a Gabriel ?', s: 'Gabriel, Hana et Ivan ont chacun un animal : un chat, un chien ou un oiseau. Hana a l\'oiseau. Ivan n\'a pas le chat.', right: 'un chat', wrong: ['un chien', 'un oiseau'] },
  { q: 'Qui joue du piano ?', s: 'Jules, Kenza et Luc jouent chacun d\'un instrument : le piano, le tambour ou la guitare. Kenza joue de la guitare. Jules ne joue pas du piano.', right: 'Luc', wrong: ['Jules', 'Kenza'] },
  { q: 'Quel fruit a Marius ?', s: 'Marius, Nora et Oscar ont chacun un fruit : une pomme, une poire ou une prune. Nora a la prune. Oscar n\'a pas la poire.', right: 'une poire', wrong: ['une pomme', 'une prune'] },
  { q: 'Qui a le bateau ?', s: 'Sami, Lucie et Rayan ont chacun un jouet : un bateau, une voiture ou un train. Lucie a la voiture. Rayan n\'a pas le bateau.', right: 'Sami', wrong: ['Lucie', 'Rayan'] },
  { q: 'De quelle couleur est l\'écharpe d\'Ugo ?', s: 'Simon, Tess et Ugo ont chacun une écharpe : une jaune, une orange ou une violette. Simon a la jaune. Tess n\'a pas la violette.', right: 'violette', wrong: ['jaune', 'orange'] },
  { q: 'Qui a le livre qui parle des poissons ?', s: 'Yanis, Victor et Wendy ont chacun un livre. L\'un parle des poissons, un autre des abeilles et le dernier des renards. Le livre de Victor parle des abeilles. Le livre de Yanis ne parle pas des poissons.', right: 'Wendy', wrong: ['Yanis', 'Victor'] },
];

/* ------------------------------------------------ CE2 */
const VENN = (l, r) => { const t = (s, x, y) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="800" font-size="18" fill="#3A3530">${s}</text>`; const lab = (s, x, a) => `<text x="${x}" y="15" text-anchor="${a}" font-family="Nunito,sans-serif" font-weight="800" font-size="13" fill="#146B5E">${s}</text>`;
  return svg('cercles-' + l + r, 290, 128, `<rect x="2" y="22" width="286" height="102" rx="8" fill="#FFFDF8" stroke="#8A8276" stroke-width="2"/><circle cx="112" cy="73" r="44" fill="none" stroke="#146B5E" stroke-width="3"/><circle cx="168" cy="73" r="44" fill="none" stroke="#E8743B" stroke-width="3"/>` + t('A', 88, 79) + t('B', 140, 79) + t('C', 192, 79) + t('D', 262, 79) + lab(l, 6, 'start') + lab(r, 284, 'end')); };
const ZONES = ['A', 'B', 'C', 'D'];
const venn = (l, r, thing, z) => ({ q: 'Dans quelle zone va ' + thing + ' ?', fig: VENN(l, r), right: z, wrong: ZONES.filter((x) => x !== z), order: ZONES });
const g3v = [
  venn('Animaux', 'Très grandes choses', 'un éléphant', 'B'), venn('Animaux', 'Très grandes choses', 'une fourmi', 'A'), venn('Animaux', 'Très grandes choses', 'un immeuble', 'C'), venn('Animaux', 'Très grandes choses', 'une gomme', 'D'),
  venn('Fruits', 'Choses jaunes', 'un citron', 'B'), venn('Fruits', 'Choses jaunes', 'une fraise', 'A'), venn('Fruits', 'Choses jaunes', 'un poussin', 'C'), venn('Fruits', 'Choses jaunes', 'un éléphant', 'D'),
  venn('Animaux', 'Ce qui vole', 'une hirondelle', 'B'), venn('Animaux', 'Ce qui vole', 'un escargot', 'A'), venn('Animaux', 'Ce qui vole', 'un avion', 'C'), venn('Animaux', 'Ce qui vole', 'une chaise', 'D'),
];
const g3a = [
  { q: 'Qui a le poisson ?', s: 'Ana, Bilal, Carla et Dimitri ont chacun un animal : un chat, un chien, un poisson ou un oiseau. Ana a l\'oiseau. Bilal n\'a ni le chat ni le poisson. Carla n\'a pas le poisson.', right: 'Dimitri', wrong: ['Bilal', 'Carla'] },
  { q: 'Qui cueille la pomme ?', s: 'Éva, Farid, Gina et Hugo cueillent chacun un fruit : une pomme, une poire, une prune ou une cerise. Farid cueille la prune. Éva ne cueille ni la pomme ni la cerise. Hugo ne cueille pas la pomme.', right: 'Gina', wrong: ['Éva', 'Hugo'] },
  { q: 'De quelle couleur est le pull de Léo ?', s: 'Inès, Jean, Karim et Léo ont chacun un pull : un rouge, un bleu, un vert ou un jaune. Karim a le vert. Inès n\'a pas le rouge. Jean n\'a ni le rouge ni le bleu.', right: 'rouge', wrong: ['bleu', 'jaune'] },
  { q: 'Qui joue aux échecs ?', s: 'Max, Nina, Omar et Paula ont chacun leur jeu : les échecs, la marelle, le football ou les cartes. Nina joue à la marelle. Max ne joue ni aux échecs ni aux cartes. Paula ne joue pas aux échecs.', right: 'Omar', wrong: ['Max', 'Paula'] },
  { q: 'De quoi parle le livre de Quentin ?', s: 'Quentin, Rose, Sofia et Tim ont chacun un livre. L\'un parle des baleines, un autre des trains, un autre des étoiles et le dernier des insectes. Le livre de Sofia parle des étoiles. Le livre de Rose ne parle ni des baleines ni des insectes. Le livre de Tim ne parle pas des insectes.', right: 'des insectes', wrong: ['des baleines', 'des trains'] },
  { q: 'Qui vient à vélo ?', s: 'Adam, Vera, Willy et Yasmine viennent chacun à leur façon : à vélo, en bus, à trottinette ou à pied. Willy vient en bus. Adam ne vient ni à vélo ni à trottinette. Vera ne vient pas à vélo.', right: 'Yasmine', wrong: ['Adam', 'Vera'] },
  { q: 'Que plante Noé ?', s: 'Lou, Noé, Maya et Basile plantent chacun quelque chose : un haricot, un tournesol, une tomate ou une courge. Maya plante la tomate. Basile ne plante ni le haricot ni la courge. Lou ne plante pas le haricot.', right: 'un haricot', wrong: ['une courge', 'un tournesol'] },
];
const BOL = 'Anna, Hugo et Célia ont chacun un animal et une gamelle. Animaux : un chien, un chat, un lapin. Gamelles : une rouge, une bleue, une jaune. Anna a le chien. Le lapin a la gamelle jaune. Hugo n\'a pas le lapin. La gamelle d\'Anna n\'est pas rouge.';
const g3b = [
  { q: 'De quelle couleur est la gamelle de l\'animal d\'Hugo ?', s: BOL, right: 'rouge', wrong: ['bleue', 'jaune'] },
  { q: 'Qui a le lapin ?', s: BOL, right: 'Célia', wrong: ['Anna', 'Hugo'] },
  { q: 'De quelle couleur est l\'engin de Dana ?', s: 'Dana, Émile et Farah roulent chacun sur un engin d\'une couleur. Engins : un vélo, une trottinette, un skateboard. Couleurs : vert, rouge, blanc. Émile a la trottinette. Le vélo est vert. Dana n\'a pas le vélo. La trottinette n\'est pas blanche.', right: 'blanc', wrong: ['vert', 'rouge'] },
  { q: 'Que boit Ivan ?', s: 'Gaël, Hana et Ivan ont chacun une tartine et une boisson. Tartines : au fromage, à la confiture, au miel. Boissons : du lait, du jus, de l\'eau. Hana a la tartine au miel. Avec le fromage, on boit de l\'eau. Ivan n\'a pas la tartine au fromage. Hana ne boit pas de lait.', right: 'du lait', wrong: ['du jus', 'de l\'eau'] },
  { q: 'Quel jour joue Lila ?', s: 'Jean, Kim et Lila jouent chacun d\'un instrument, un jour différent. Instruments : la guitare, la flûte, le tambour. Jours : lundi, mercredi, vendredi. Kim joue de la flûte. On joue du tambour le lundi. Lila ne joue pas du tambour. Kim ne joue pas le vendredi.', right: 'vendredi', wrong: ['lundi', 'mercredi'] },
  { q: 'Quelle fleur plante Malo ?', s: 'Malo, Nina et Oscar plantent chacun une fleur dans un pot. Fleurs : une tulipe, une rose, un tournesol. Pots : un grand, un moyen, un petit. Nina plante la rose. Le tournesol va dans le grand pot. Oscar ne plante pas le tournesol.', right: 'un tournesol', wrong: ['une tulipe', 'une rose'] },
];
const ou = [
  { q: 'Qui a la trottinette ?', s: 'Lena, Mathis et Olga ont chacun un engin : un vélo, une trottinette ou un skateboard. Mathis a le skateboard. Lena a le vélo ou le skateboard.', right: 'Olga', wrong: ['Lena', 'Mathis'] },
  { q: 'De quelle couleur est le sac de Pia ?', s: 'Pia, Sacha et Jade ont chacun un sac : un rouge, un vert ou un bleu. Sacha a le bleu. Jade a le bleu ou le rouge.', right: 'vert', wrong: ['rouge', 'bleu'] },
  { q: 'Qui mange la poire ?', s: 'Tim, Aya et Noah mangent chacun un fruit : une pomme, une poire ou une banane. Tim mange la pomme. Aya mange la pomme ou la banane.', right: 'Noah', wrong: ['Tim', 'Aya'] },
  { q: 'Quel animal dessine Mila ?', s: 'Mila, Jonas et Élise dessinent chacun un animal : un chien, un chat ou un cheval. Élise dessine le chien. Jonas dessine le chien ou le cheval.', right: 'un chat', wrong: ['un chien', 'un cheval'] },
  { q: 'Qui joue au football ?', s: 'Lucas, Anissa et Emma ont chacun leur jeu : le football, la marelle ou le loup. Emma joue à la marelle. Anissa joue à la marelle ou au loup.', right: 'Lucas', wrong: ['Anissa', 'Emma'] },
  { q: 'Que lit Ben ?', s: 'Ben, Charlotte et Emre lisent chacun un livre : une bande dessinée, un conte ou un livre sur les animaux. Emre lit le livre sur les animaux. Charlotte lit la bande dessinée ou le livre sur les animaux.', right: 'un conte', wrong: ['une bande dessinée', 'un livre sur les animaux'] },
];
void E1;

module.exports = Object.assign(hours(['G3-325'], milliers), hours(['K-371'], tuile), hours(['K-643'], serre), hours(['G2-503', 'G2-252', 'G2-262'], (h) => h.replace(/>(\s*)([dcm])l(\s*)</g, '>$1$2L$3<').replace(/(\d[ \u00a0])([dcm])l\b/g, '$1$2L')), hours(['G1-148', 'G1-149', 'G1-233', 'G1-234', 'G1-235', 'G1-236', 'G2-249', 'G2-250']), batch({
  'K-039': { say: 'f', items: diff }, 'K-397': { say: 'f', items: fresh }, 'K-068': { say: 'f', items: tab }, 'K-286': { say: 'f', items: copie },
  'G1-413': { say: true, items: count1 }, 'G1-415': { say: true, items: mir }, 'G1-423': { say: true, items: fils },
  'G2-388': { items: rows2.concat(more2) }, 'G1-422': { items: routes }, 'G2-319': { items: g2 },
  'G3-353': { items: g3v }, 'G2-344': { items: ou }, 'G3-378': { items: g3a }, 'G3-379': { items: g3b },
}));
