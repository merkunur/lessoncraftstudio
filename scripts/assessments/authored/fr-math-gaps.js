'use strict';
/**
 * Les cartes des évaluations de maths pour les leçons ajoutées par fr-math-gaps (2026-12-22) : programme 2024 (cycle 2) et 2025
 * (cycle 1). La monnaie du CP reste en euros entiers. Versions A et B de même difficulté, la bonne réponse à des places
 * différentes. Les chemins du robot, les patrons de cube et les faces opposées sont calculés ici, jamais écrits à la main.
 */
const K = require('./kit.js');
const { calc, column, seq, text, choose, shape, solid, pic, purse, pay, money, die } = K;
const P = {};
const INK = '#3A3530', TEAL = '#146B5E', RED = '#D9433B', LINE = '#C8BFAE';
const ok = (c, m) => { if (!c) die(m); };

/* ------------------------------------------------------------------ le robot : départ, sens du nez, programme → chemin */
const D = [[0, -1], [1, 0], [0, 1], [-1, 0]];   // nord, est, sud, ouest (y vers le bas)
const run = (start, dir, prog) => { let [x, y] = start, d = dir; const path = [[x, y]]; for (const p of prog) { if (p === 'D') d = (d + 1) % 4; else if (p === 'G') d = (d + 3) % 4; else for (let i = 0; i < p; i++) { x += D[d][0]; y += D[d][1]; path.push([x, y]); } } return path; };
const say = (p) => (p === 'D' ? 'pivote à droite' : p === 'G' ? 'pivote à gauche' : 'avance de ' + p);
function robot(w, h, start, dir, good, others, at) {
  const path = run(start, dir, good), q = 34, X = (v) => 2 + v * q + q / 2;
  ok(path.every(([x, y]) => x >= 0 && y >= 0 && x < w && y < h), 'robot: hors du quadrillage');
  const key = JSON.stringify(path); for (const o of others) ok(JSON.stringify(run(start, dir, o)) !== key, 'robot: deux programmes justes');
  let s = ''; for (let i = 0; i < w; i++) for (let j = 0; j < h; j++) s += `<rect x="${2 + i * q}" y="${2 + j * q}" width="${q}" height="${q}" fill="#fff" stroke="${LINE}" stroke-width="1.4"/>`;
  const E = path[path.length - 1];
  s += `<rect x="${2 + E[0] * q}" y="${2 + E[1] * q}" width="${q}" height="${q}" fill="#F9D9A8" stroke="${LINE}" stroke-width="1.4"/><polyline points="${path.map(([x, y]) => X(x) + ',' + X(y)).join(' ')}" fill="none" stroke="${RED}" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="${X(E[0])}" cy="${X(E[1])}" r="6" fill="${RED}"/>`;
  s += `<g transform="translate(${X(start[0])} ${X(start[1])}) rotate(${dir * 90})"><rect x="-10" y="-8" width="20" height="19" rx="5" fill="#BFE0D8" stroke="${TEAL}" stroke-width="2"/><path d="M-6 -9 L0 -16 L6 -9 Z" fill="${RED}" stroke="${INK}" stroke-width="1.2"/></g>`;
  const fig = `<svg width="${w * q + 4}" height="${h * q + 4}" viewBox="0 0 ${w * q + 4} ${h * q + 4}">${s}</svg>`;
  const list = others.slice(); list.splice(at, 0, good);
  return choose(list.map((p) => ({ name: p.map(say).join(', '), html: `<span style="display:block;text-align:left;font-size:15.5px;line-height:1.38;padding:2px 4px">${p.map(say).join('<br>')}</span>` })), at, { one: 1, gap: 9, fig: () => fig });
}
const CHEMIN = 'Le nez rouge montre où le robot regarde. Entoure le programme qui lui fait suivre le chemin rouge.';

/* -------------------------------------------------------------------------------------- patrons : plier six carrés */
/** six carrés [x, y] → les faces du cube (vecteurs) ou null si deux carrés se recouvrent */
function fold(cells) {
  const has = (x, y) => cells.findIndex((c) => c[0] === x && c[1] === y), seen = {}, neg = (v) => v.map((a) => -a);
  const go = (i, n, r, u) => { if (seen[i]) return; seen[i] = n; const [x, y] = cells[i]; let k;   // n : la face, r : vers la droite, u : vers le bas
    if ((k = has(x + 1, y)) >= 0) go(k, r, neg(n), u); if ((k = has(x - 1, y)) >= 0) go(k, neg(r), n, u);
    if ((k = has(x, y + 1)) >= 0) go(k, u, r, neg(n)); if ((k = has(x, y - 1)) >= 0) go(k, neg(u), r, n); };
  go(0, [0, 0, 1], [1, 0, 0], [0, 1, 0]);
  ok(Object.keys(seen).length === cells.length, 'patron en deux morceaux');
  return new Set(Object.values(seen).map(String)).size === 6 ? seen : null;
}
const cellsOf = (rows) => rows.flatMap((r, y) => r.split('').map((c, x) => (c === '.' ? null : [x, y, c]))).filter(Boolean);
const netSvg = (rows, q, c = '#BFE0D8') => { const C = cellsOf(rows), W = Math.max(...rows.map((r) => r.length)); return `<svg width="${W * q + 4}" height="${rows.length * q + 4}">${C.map(([x, y, t]) => `<rect x="${2 + x * q}" y="${2 + y * q}" width="${q}" height="${q}" fill="${c}" stroke="${TEAL}" stroke-width="2"/>${/[A-Z]/.test(t) && t !== 'X' ? `<text x="${2 + (x + 0.5) * q}" y="${2 + (y + 0.5) * q + 7}" text-anchor="middle" font-family="'Baloo 2'" font-weight="800" font-size="20" fill="${INK}">${t}</text>` : ''}`).join('')}</svg>`; };
const patron = (nets, c) => { const good = nets.map((n) => { const C = cellsOf(n); ok(C.length === 6, 'six carrés'); return !!fold(C); }); ok(good.filter(Boolean).length === 1, 'patron : ' + good); return choose(nets.map((n, i) => ({ name: 'assemblage ' + (i + 1), html: `<span style="display:flex;align-items:center;justify-content:center;width:150px;height:104px">${netSvg(n, 25, c)}</span>` })), good.indexOf(true), { one: 1, gap: 16 }); };
const enFace = (rows, ask, ans) => { const C = cellsOf(rows), F = fold(C), i = C.findIndex((c) => c[2] === ask), j = Object.keys(F).find((k) => F[k].every((v, z) => v === -F[i][z])); ok(C[j][2] === ans, 'en face de ' + ask + ' : ' + C[j][2]); return (ctx) => K.card(`<div class="fa-row" style="gap:14px;padding-top:18px">${netSvg(rows, 31)}<div class="fa-l" style="font-size:20px"><span>En face de ${ask} : </span>${ctx.box(ans)}</div></div>`); };

/* =============================================================================== GRANDE SECTION */
const trace = (s, figs, i, c) => choose(figs.map((f, k) => shape(f, { px: f === 'carré' ? 46 : 54, c: (c + k) % 4 })), i, { gap: 9, fig: () => solid(s, { px: 96, c }).html });
P['frk-solides-assemblages|K:faces-of-solids'] = { cols: 2, instr: 'On trempe le dessous du solide dans la peinture, puis on le pose sur une feuille. Entoure la forme qui reste.',
  A: [trace('cube', ['disque', 'carré', 'triangle'], 1, 0), trace('cylindre', ['triangle', 'carré', 'disque'], 2, 2)], B: [trace('cône', ['disque', 'triangle', 'carré'], 0, 1), trace('pavé', ['disque', 'triangle', 'rectangle'], 2, 3)] };

/* =============================================================================== CP */
P['fr1-espace-figures-planes|1:code-a-path'] = { cols: 1, instr: CHEMIN,
  A: [robot(5, 4, [0, 3], 1, [3, 'G', 2], [[2, 'G', 3], [3, 'D', 2]], 1)], B: [robot(5, 4, [4, 0], 3, [3, 'G', 2], [[3, 'D', 2], [2, 'G', 3]], 2)] };
const unite = (t, p, u) => choose(['m', 'cm'], ['m', 'cm'].indexOf(u), { q: t, gap: 18, style: "font-family:'Baloo 2';font-size:23px;min-width:62px", fig: () => pic(p, 58) });
P['fr1-longueurs-et-heures|1:metre-and-centimetre'] = { cols: 2, instr: 'Pense à la vraie chose, pas au dessin. Entoure l\'unité qui convient : m ou cm.',
  A: [unite('Un crayon neuf mesure environ 17 …', 'classroom/pencil', 'cm'), unite('Un bus mesure environ 12 …', 'vehicles/bus', 'm')], B: [unite('Un camion mesure environ 10 …', 'vehicles/truck', 'm'), unite('Une banane mesure environ 18 …', 'fruits/banana', 'cm')] };
P['fr1-calculer-jusqu-a-100|1:mental-math-to-100#ajouter-9'] = { cols: 2, instr: 'Pour ajouter 9, ajoute 10, puis enlève 1. Écris le résultat.', A: [calc('46 + 9 = [55]'), calc('27 + 9 = [36]')], B: [calc('36 + 9 = [45]'), calc('67 + 9 = [76]')] };
const DESSIN = () => '<div style="width:100%;height:74px;box-sizing:border-box;border:2px dashed #C8BFAE;border-radius:12px;background:#fff"></div>';
P['fr1-problemes|1:equal-group-stories'] = { cols: 1, instr: 'Écoute l\'histoire. Dessine ou écris un calcul dans le cadre, puis écris la réponse.',
  A: [text('Il y a 3 boîtes. Dans chaque boîte, il y a 6 crayons. Combien de crayons y a-t-il en tout ?', { answer: '[18] crayons', pic: 'classroom/pencil', row: DESSIN })],
  B: [text('Il y a 5 assiettes. Dans chaque assiette, il y a 3 fraises. Combien de fraises y a-t-il en tout ?', { answer: '[15] fraises', pic: 'fruits/strawberry', row: DESSIN })] };
P['fr1-monnaie|1:change-money'] = { cols: 2, instr: 'Compte l\'argent. Commence par le billet. Écris combien cela fait.', A: [money([1000, 200, 200, 100], '[15] €', 1500), money([2000, 200, 100], '[23] €', 2300)], B: [money([1000, 200, 200, 200], '[16] €', 1600), money([2000, 100, 100], '[22] €', 2200)] };
const riche = (a, b) => { const s = (l) => l.reduce((k, x) => k + x, 0); ok(s(a) !== s(b), 'riche'); return choose([purse(a), purse(b)], s(a) > s(b) ? 0 : 1, { gap: 22 }); };
P['fr1-monnaie|1:coins#monnaie'] = { cols: 1, instr: 'Compte l\'argent des deux porte-monnaie. Entoure celui où il y a le plus d\'argent.',
  A: [riche([100, 100, 100, 100], [500, 100]), riche([500, 500, 200], [1000, 100])], B: [riche([500, 200], [200, 200, 100, 100]), riche([1000], [500, 200, 200, 200])] };
P['fr1-monnaie|1:change-money#payer'] = { cols: 1, instr: 'Paie exactement le prix. Entoure les billets et les pièces qu\'il te faut.',
  A: [pay(1700, [200, 1000, 2000, 500], [1000, 500, 200]), pay(2600, [500, 1000, 100, 2000], [2000, 500, 100])], B: [pay(2700, [2000, 1000, 200, 500], [2000, 500, 200]), pay(1600, [100, 2000, 500, 1000], [1000, 500, 100])] };
P['fr1-monnaie|1:change-money#rendre-la-monnaie'] = { cols: 2, instr: 'Pars du prix et avance jusqu\'à la somme donnée. Écris combien on te rend.',
  A: [text('Le ballon coûte 7 €. Tu donnes un billet de 10 €.', { answer: 'On te rend [3] €.', pic: 'toys/ball' }), text('La poupée coûte 16 €. Tu donnes un billet de 20 €.', { answer: 'On te rend [4] €.', pic: 'toys/doll' })],
  B: [text('Le cahier coûte 4 €. Tu donnes un billet de 10 €.', { answer: 'On te rend [6] €.', pic: 'classroom/notebook' }), text('Le robot coûte 18 €. Tu donnes un billet de 20 €.', { answer: 'On te rend [2] €.', pic: 'toys/robot' })] };

/* =============================================================================== CE1 */
P['fr2-tables-addition|2:addition-tables-both-ways'] = { cols: 2, instr: 'Écris le nombre qui manque.', A: [calc('7 + [6] = 13'), calc('17 = 8 + [9]')], B: [calc('9 + [6] = 15'), calc('15 = 8 + [7]')] };
const seg = (mid) => `<svg width="230" height="62" viewBox="0 0 230 62"><path d="M20 38 H210 M20 29 V47 M210 29 V47" stroke="${INK}" stroke-width="2.6"/>${mid ? `<path d="M115 29 V47 M64 31 L70 45 M160 31 L166 45" stroke="${INK}" stroke-width="2.6"/>` : ''}<g font-family="'Baloo 2'" font-weight="800" font-size="19" fill="${INK}" text-anchor="middle"><text x="20" y="22">A</text><text x="210" y="22">B</text>${mid ? '<text x="115" y="22">M</text>' : ''}</g></svg>`;
const mark = (x, y, dx, dy) => `<path d="M${x + dx} ${y} V${y + dy} H${x}" fill="none" stroke="${RED}" stroke-width="2.4"/>`;
const rect = `<svg width="150" height="86" viewBox="0 0 150 86"><rect x="8" y="8" width="134" height="70" fill="#BFE0D8" stroke="${TEAL}" stroke-width="2.8"/>${mark(8, 8, 13, 13)}${mark(142, 8, -13, 13)}${mark(8, 78, 13, -13)}${mark(142, 78, -13, -13)}</svg>`;
const triRect = `<svg width="150" height="86" viewBox="0 0 150 86"><path d="M10 8 V78 H140 Z" fill="#F9D9A8" stroke="${TEAL}" stroke-width="2.8" stroke-linejoin="round"/>${mark(10, 78, 13, -13)}</svg>`;
const mot = (q, fig, opts, i) => choose(opts.map((o) => ({ name: o, html: o.replace(' ', '<br>') })), i, { q, fig: () => fig, one: 1, gap: 8, style: 'padding:6px 12px;font-size:17px;flex:0 0 auto;text-align:center' });
P['fr2-figures-solides|2:geometry-words'] = { cols: 2, instr: 'Regarde les codes de la figure. Entoure le mot juste.',
  A: [mot('M est le … du segment [AB].', seg(1), ['sommet', 'milieu', 'côté'], 1), mot('Cette figure est un …', triRect, ['rectangle', 'carré', 'triangle rectangle'], 2)],
  B: [mot('Cette figure est un …', rect, ['rectangle', 'triangle rectangle', 'losange'], 0), mot('A et B sont les … du segment [AB].', seg(0), ['côtés', 'angles', 'extrémités'], 2)] };
P['fr2-longueurs-masses|2:choose-units#metre-centimetre-kilometre'] = { cols: 2, instr: 'Pense à ce que vaut un mètre. Écris les nombres qui manquent.', A: [calc('1 m 63 cm = [163] cm', { free: 1, fs: 22 }), calc('285 cm = [2] m [85] cm', { free: 1, fs: 22 })], B: [calc('1 m 35 cm = [135] cm', { free: 1, fs: 22 }), calc('348 cm = [3] m [48] cm', { free: 1, fs: 22 })] };
P['fr2-longueurs-masses|2:mass-grams#gramme-et-kilogramme'] = { cols: 2, instr: 'Complète pour faire 1 kg. Souviens-toi : 1 kg = 1 000 g.', A: [calc('600 g + [400] g = 1 kg', { free: 1, fs: 22 }), calc('250 g + [750] g = 1 kg', { free: 1, fs: 22 })], B: [calc('700 g + [300] g = 1 kg', { free: 1, fs: 22 }), calc('750 g + [250] g = 1 kg', { free: 1, fs: 22 })] };
P['fr2-donnees-quadrillages|2:program-a-path'] = { cols: 1, instr: CHEMIN,
  A: [robot(6, 4, [0, 3], 0, [2, 'D', 3, 'D', 1], [[2, 'D', 3, 'G', 1], [2, 'G', 3, 'D', 1], [3, 'D', 2, 'D', 1]], 3)], B: [robot(6, 4, [5, 0], 2, [2, 'D', 3, 'G', 1], [[2, 'G', 3, 'D', 1], [2, 'D', 3, 'D', 1], [3, 'D', 2, 'G', 1]], 1)] };

/* =============================================================================== CE2 */
const ecrit = (n, opts, i) => choose(opts, i, { q: 'Quelle écriture convient pour ' + K.num(n) + ' ?', one: 1, gap: 12 });
P['fr3-nombres-jusqu-a-10000|3:thousand-bundled#plusieurs-ecritures'] = { cols: 1, instr: 'Un nombre s\'écrit de plusieurs façons. Entoure ou écris celle qui convient.',
  A: [ecrit(4608, ['46 dizaines et 8 unités', '46 centaines et 8 unités', '4 centaines et 68 unités'], 1), calc('cinq-mille-quarante-deux : [5 042]', { free: 1, fs: 22 })],
  B: [ecrit(6208, ['62 centaines et 8 unités', '6 centaines et 28 unités', '62 dizaines et 8 unités'], 0), calc('huit-mille-dix-neuf : [8 019]', { free: 1, fs: 22 })] };
const millier = (n) => { const a = Math.floor(n / 1000) * 1000; return seq(['[' + a + ']', n, '[' + (a + 1000) + ']']); };
P['fr3-nombres-jusqu-a-10000|3:compare-order-to-10000'] = { cols: 2, instr: 'Encadre le nombre entre deux milliers qui se suivent.', A: [millier(4729), millier(8150)], B: [millier(6380), millier(2904)] };
P['fr3-calcul-pose|3:mental-math-hundreds-tens#ajouter-19-soustraire-29'] = { cols: 2, instr: 'Calcule de tête. Passe par la dizaine entière la plus proche.', A: [calc('435 + 38 = [473]'), calc('584 − 29 = [555]')], B: [calc('347 + 28 = [375]'), calc('461 − 39 = [422]')] };
P['fr3-tables-multiplication|3:times-tables#tables-multiplication-3'] = { cols: 2, instr: 'Multiplie les deux nombres. Écris le résultat.', A: [calc('9 × 8 = [72]', { fs: 30 }), calc('9 × 3 = [27]', { fs: 30 })], B: [calc('9 × 9 = [81]', { fs: 30 }), calc('8 × 4 = [32]', { fs: 30 })] };
P['fr3-tables-multiplication|3:times-tables#produits-a-savoir-par-coeur'] = { cols: 2, instr: 'Écris le nombre qui manque. Tu connais ces produits par cœur.', A: [calc('3 × 25 = [75]'), calc('2 × [50] = 100')], B: [calc('4 × 25 = [100]'), calc('3 × [20] = 60')] };
const fois = (n, k, t, a, b, p) => { ok(p === '+' ? a === n * k && b === n + k : a * k === n && b === n - k, 'fois ' + n); return text(t, { answer: p === '+' ? `${k} fois plus : [${a}]     ${k} de plus : [${b}]` : `${k} fois moins : [${a}]     ${k} de moins : [${b}]` }); };
P['fr3-problemes-donnees|3:times-as-many#fois-plus-fois-moins'] = { cols: 1, instr: '« De plus » et « fois plus », ce n\'est pas pareil. Écris les deux nombres.',
  A: [fois(6, 3, 'Nina a 6 images. Combien en a son frère s\'il en a…', 18, 9, '+'), fois(15, 3, 'Malo a 15 billes. Combien en a sa sœur si elle en a…', 5, 12, '-')], B: [fois(7, 3, 'Awa a 7 perles. Combien en a son cousin s\'il en a…', 21, 10, '+'), fois(18, 3, 'Hugo a 18 cartes. Combien en a sa voisine si elle en a…', 6, 15, '-')] };
// les évaluations de l'année : la fin du CP et le début du CE1, en euros entiers, d'autres sommes que dans l'évaluation de la séquence
P['year-1-math-end|fr1-monnaie|1:change-money'] = { cols: 2, instr: 'Compte l\'argent. Commence par le billet. Écris combien cela fait.', A: [money([1000, 500, 200], '[17] €', 1700), money([2000, 1000, 200], '[32] €', 3200)], B: [money([2000, 1000, 100], '[31] €', 3100), money([1000, 500, 200, 200], '[19] €', 1900)] };
P['year-2-math-beginning|fr1-monnaie|1:change-money#payer'] = { cols: 1, instr: 'Paie exactement le prix. Entoure les billets et les pièces qu\'il te faut.', A: [pay(3500, [200, 2000, 1000, 500, 100], [2000, 1000, 500])], B: [pay(3200, [500, 1000, 2000, 100, 200], [2000, 1000, 200])] };
P['fr3-grandeurs-monnaie|3:gram-kilogram-tonne'] = { cols: 1, instr: 'Écris les nombres qui manquent. Souviens-toi : 1 kg = 1 000 g et 1 t = 1 000 kg.', A: [calc('7 420 kg = [7] t [420] kg', { free: 1, fs: 21 }), calc('3 kg 200 g = [3 200] g', { free: 1, fs: 21 })], B: [calc('4 275 kg = [4] t [275] kg', { free: 1, fs: 21 }), calc('2 kg 600 g = [2 600] g', { free: 1, fs: 21 })] };
P['fr3-perimetre-figures|3:convert-and-order-quantities#metre-au-millimetre'] = { cols: 1, instr: 'Écris les nombres qui manquent.', A: [calc('326 cm = [3] m [2] dm [6] cm', { free: 1, fs: 20 }), calc('4 cm 7 mm = [47] mm', { free: 1, fs: 20 })], B: [calc('348 cm = [3] m [4] dm [8] cm', { free: 1, fs: 20 }), calc('6 cm 2 mm = [62] mm', { free: 1, fs: 20 })] };
const fr = (l) => { const v = l.replace(/[[\]{}]/g, '').replace(/−/g, '-').split('=').map((x) => Function('return ' + x)()); ok(Math.abs(v[0] - v[1]) < 1e-9, 'fraction ' + l); return calc(l, { free: 1 }); };
P['fr3-fractions|3:fractions-sums-of-unit-fractions#additionner-et-soustraire'] = { cols: 2, instr: 'Calcule. Les parts doivent avoir la même taille.', A: [fr('{3/8} + {2/8} = [5/8]'), fr('{1/3} + {1/9} = [4/9]')], B: [fr('{3/7} + {2/7} = [5/7]'), fr('{1/2} + {1/8} = [5/8]')] };
const U3 = 'fr3-multiplier-de-grands-nombres|';
P[U3 + '3:multiply-multiples-of-10#dix-cent-et-dizaines'] = { cols: 2, instr: 'Calcule de tête.', A: [calc('48 × 100 = [4 800]'), calc('8 × 30 = [240]')], B: [calc('64 × 100 = [6 400]'), calc('7 × 60 = [420]')] };
P[U3 + '3:clever-calculating#multiplier-par-4-et-par-8'] = { cols: 1, instr: 'Double, double encore, et encore. Écris les trois résultats.', A: [calc(['18 × 2 = [36]', '18 × 4 = [72]', '18 × 8 = [144]'], { fs: 23 })], B: [calc(['17 × 2 = [34]', '17 × 4 = [68]', '17 × 8 = [136]'], { fs: 23 })] };
P[U3 + '3:multiply-in-steps#dizaines-et-unites'] = { cols: 1, instr: 'Calcule la multiplication en deux morceaux.', A: [calc(['6 × 20 = [120]', '6 × 4 = [24]', '6 × 24 = [144]'], { fs: 23 })], B: [calc(['6 × 30 = [180]', '6 × 3 = [18]', '6 × 33 = [198]'], { fs: 23 })] };
P[U3 + '3:written-multiplication#par-un-chiffre'] = { cols: 2, instr: 'Calcule. Commence par les unités et n\'oublie pas la retenue.', A: [column(46, '×', 7), column(124, '×', 6)], B: [column(38, '×', 6), column(135, '×', 5)] };
const V3 = 'fr3-solides-patrons|';
const nom = (s, opts, i, c) => choose(opts, i, { grid: 1, gap: 7, fig: () => solid(s, { px: 92, c }).html });
P[V3 + '3:faces-edges-vertices#nommer-les-solides'] = { cols: 3, instr: 'Entoure le nom du solide.', A: [nom('pyramide', ['cône', 'pavé', 'pyramide'], 2, 0), nom('cylindre', ['cylindre', 'boule', 'cône'], 0, 1), nom('pavé', ['cube', 'pavé', 'pyramide'], 1, 2)], B: [nom('cône', ['pyramide', 'cône', 'cylindre'], 1, 3), nom('cube', ['pavé', 'pyramide', 'cube'], 2, 0), nom('boule', ['boule', 'cylindre', 'cône'], 0, 2)] };
const base = (s) => (s === 'pyramide' ? '<div class="fa-note" style="color:#3A3530">La base de cette pyramide est un carré.</div>' : '');   // sans la base écrite, le dessin vaut aussi pour une pyramide à base triangulaire
const NUM = { cube: { faces: 6, arêtes: 12, sommets: 8 }, pavé: { faces: 6, arêtes: 12, sommets: 8 }, pyramide: { faces: 5, arêtes: 8, sommets: 5 } };
const compte = (s, q, c) => (ctx) => K.card(`<div class="fa-row" style="gap:16px">${solid(s, { px: 104, c }).html}<div style="display:flex;flex-direction:column;gap:8px">${q.map((w) => `<div class="fa-l" style="font-size:20px;justify-content:flex-start">${ctx.box(NUM[s][w])}<span>${w}</span></div>`).join('')}</div></div>${base(s)}`);
P[V3 + '3:faces-edges-vertices#compter-et-deviner'] = { cols: 2, instr: 'Compte aussi ce que le dessin cache. Écris les nombres.', A: [compte('pavé', ['arêtes', 'sommets'], 2), compte('pyramide', ['faces', 'sommets'], 0)], B: [compte('cube', ['faces', 'arêtes'], 1), compte('pyramide', ['arêtes', 'sommets'], 3)] };
P[V3 + '3:cube-nets-and-tipping#patron-du-cube'] = { cols: 1, instr: 'Un seul assemblage se plie pour faire un cube. Entoure-le.',
  A: [patron([['XXX', 'XXX'], ['.X..', 'XXXX', '.X..'], ['XXXX', 'X..X']], '#BFE0D8')], B: [patron([['X...', 'XXXX', '...X'], ['XXXX', '.XX.'], ['XX.', 'XXX', '.X.']], '#F9D9A8')] };
P[V3 + '3:cube-nets-and-tipping#faces-opposees-et-pave'] = { cols: 2, instr: 'On plie ce patron de cube. Écris la lettre de la face opposée.', A: [enFace(['.E..', 'ABCD', '.F..'], 'A', 'C'), enFace(['E...', 'ABCD', '..F.'], 'E', 'F')], B: [enFace(['..E.', 'ABCD', '..F.'], 'B', 'D'), enFace(['.E..', 'ABCD', '...F'], 'F', 'E')] };

/* ------------------------------------------------- les évaluations de l'année : d'autres nombres que dans celles des séquences */
const planes = (s, n, c) => (ctx) => K.card(`<div class="fa-row" style="gap:16px">${solid(s, { px: 92, c }).html}<div class="fa-l" style="font-size:19px">${ctx.box(n)}<span>${n > 1 ? 'faces planes' : 'face plane'}</span></div></div>${base(s)}`);
P['year-1-math-middle|fr1-solides-suites-donnees|2:3d-faces-edges-vertices'] = { cols: 2, instr: 'Compte les faces planes du solide, même celles qui sont cachées. Écris le nombre.', A: [planes('cube', 6, 0), planes('cylindre', 2, 1)], B: [planes('pyramide', 5, 3), planes('cône', 1, 2)] };
P['year-2-math-middle|fr2-tables-addition|1:doubles-halves#tables-addition'] = { cols: 2, instr: 'Écris le double ou la moitié.', A: [calc('Le double de 35 : [70]'), calc('La moitié de 60 : [30]')], B: [calc('La moitié de 80 : [40]'), calc('Le double de 45 : [90]')] };
P['year-3-math-middle|fr3-nombres-jusqu-a-10000|3:thousand-bundled#plusieurs-ecritures'] = { cols: 1, instr: 'Un nombre s\'écrit de plusieurs façons. Entoure ou écris celle qui convient.',
  A: [ecrit(4709, ['4 centaines et 79 unités', '47 dizaines et 9 unités', '47 centaines et 9 unités'], 2), calc('trois-mille-quatre-vingts : [3 080]', { free: 1, fs: 22 })],
  B: [ecrit(5306, ['53 dizaines et 6 unités', '53 centaines et 6 unités', '5 centaines et 36 unités'], 1), calc('sept-mille-seize : [7 016]', { free: 1, fs: 22 })] };
P['year-3-math-middle|fr3-perimetre-figures|3:convert-and-order-quantities#metre-au-millimetre'] = { cols: 1, instr: 'Écris les nombres qui manquent.', A: [calc('1 m 40 cm = [140] cm', { free: 1, fs: 20 }), calc('83 mm = [8] cm [3] mm', { free: 1, fs: 20 })], B: [calc('2 m 60 cm = [260] cm', { free: 1, fs: 20 }), calc('59 mm = [5] cm [9] mm', { free: 1, fs: 20 })] };
P['year-3-math-end|fr3-multiplier-de-grands-nombres|3:multiply-in-steps#dizaines-et-unites'] = { cols: 1, instr: 'Calcule la multiplication en deux morceaux.', A: [calc(['4 × 30 = [120]', '4 × 6 = [24]', '4 × 36 = [144]'], { fs: 23 })], B: [calc(['3 × 50 = [150]', '3 × 8 = [24]', '3 × 58 = [174]'], { fs: 23 })] };
const devine = (t, opts, i) => choose(opts, i, { q: t, gap: 10, style: "font-family:'Baloo 2';font-size:19px" });
P['year-3-math-end|fr3-solides-patrons|3:faces-edges-vertices#nommer-les-solides'] = { cols: 2, instr: 'Lis la devinette. Entoure le solide qui convient.',
  A: [devine('J\'ai six faces, et toutes sont des carrés. Qui\u00a0suis-je\u00a0?', ['le pavé', 'le cube', 'la pyramide'], 1), devine('J\'ai une seule face plane et une pointe. Qui\u00a0suis-je\u00a0?', ['le cylindre', 'la boule', 'le cône'], 2)],
  B: [devine('J\'ai deux faces planes, et toutes deux sont des disques. Qui\u00a0suis-je\u00a0?', ['le cylindre', 'le cône', 'la boule'], 0), devine('J\'ai une face carrée et quatre faces en triangle. Qui\u00a0suis-je\u00a0?', ['le cube', 'la pyramide', 'le pavé'], 1)] };
const barrer = (n, o) => (ctx) => K.card(`<div class="fa-row" style="gap:22px">${K.frame(n, o)}<div class="fa-l" style="font-size:23px"><span>${n} −</span>${ctx.box(o)}<span>=</span>${ctx.box(n - o)}</div></div>`);
P['placement-addition-subtraction-facts|fr1-nombres-jusqu-a-10|1:subtract-cross-out'] = { cols: 1, instr: 'Des points sont barrés. Écris la soustraction et son résultat.', A: [barrer(10, 4)], B: [barrer(10, 3)] };
P['year-3-math-middle|' + V3 + '3:faces-edges-vertices#compter-et-deviner'] = { cols: 2, instr: 'Compte aussi ce que le dessin cache. Écris les nombres.',
  A: [compte('pavé', ['faces', 'arêtes', 'sommets'], 0), compte('pyramide', ['faces', 'arêtes'], 2)], B: [compte('cube', ['sommets', 'faces'], 3), compte('pyramide', ['faces', 'arêtes', 'sommets'], 1)] };
P['year-3-math-middle|' + V3 + '3:cube-nets-and-tipping#patron-du-cube'] = { cols: 1, instr: 'Un seul assemblage se plie pour faire un cube. Entoure-le.',
  A: [patron([['XXXXX', 'X....'], ['XX..', 'XX..', '.XX.'], ['XX..', '.XXX', '...X']], '#F9D9A8')], B: [patron([['XX..', '.XX.', '..XX'], ['XXXX', 'XX..'], ['XXXXX', '..X..']], '#BFE0D8')] };
P['year-3-math-middle|fr3-grandeurs-monnaie|3:gram-kilogram-tonne'] = { cols: 1, instr: 'Écris les nombres qui manquent. Souviens-toi : 1 kg = 1 000 g et 1 t = 1 000 kg.', A: [calc('6 150 kg = [6] t [150] kg', { free: 1, fs: 21 }), calc('4 kg 500 g = [4 500] g', { free: 1, fs: 21 })], B: [calc('8 340 kg = [8] t [340] kg', { free: 1, fs: 21 }), calc('3 kg 700 g = [3 700] g', { free: 1, fs: 21 })] };
module.exports = { P: K.clearOfBadge(P) };
