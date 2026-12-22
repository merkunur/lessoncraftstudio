/**
 * fr-math-gaps-problemes.js — the word problems of Batch fr-math-gaps (French maths, CP to CE2; Daily Teaching System,
 * 2026-12-22), written in French for these pages. f(rng) returns { s: story, e: the sum that solves it, k: the answer, a: the
 * answer sentence with [] for the number, steps? }. The gate computes e again and finds every number of e in the story.
 * Number ranges: programme de mathématiques du cycle 2 (BO n° 41, 31 octobre 2024): CP two steps up to 30, CE1 up to 1 000,
 * CE2 up to 10 000.
 */
'use strict';
const nf = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '\u202f');
const R = (r, a, b) => r.int(a, b);
/** CP : deux étapes additives, nombres jusqu'à 30 ; q = the question between the two steps */
const CP2 = [
  (r) => { const a = R(r, 14, 25), b = R(r, 3, 9), c = R(r, 2, 6); return a - b + c > 30 ? null : { s: `Il y a ${a} personnes dans le bus. À l’arrêt, ${b} personnes descendent et ${c} montent. Combien y a-t-il de personnes dans le bus maintenant ?`, e: `${a} − ${b} + ${c}`, p: [`${a} − ${b} = [${a - b}]`, `${a - b} + ${c} = [${a - b + c}]`], k: a - b + c, a: 'Il y a [] personnes dans le bus.' }; },
  (r) => { const a = R(r, 10, 18), b = R(r, 3, 8), c = R(r, 2, 6); return a + b > 30 ? null : { s: `Lina a ${a} images. Sa sœur lui donne ${b} images. Puis Lina donne ${c} images à Tom. Combien d’images a Lina maintenant ?`, e: `${a} + ${b} − ${c}`, p: [`${a} + ${b} = [${a + b}]`, `${a + b} − ${c} = [${a + b - c}]`], k: a + b - c, a: 'Lina a [] images.' }; },
  (r) => { const a = R(r, 12, 20), b = R(r, 2, 5), c = R(r, 2, 5); return b === c ? null : { s: `Il y a ${a} œufs dans le panier. Le matin, on mange ${b} œufs. Le soir, on mange ${c} œufs. Combien d’œufs reste-t-il ?`, e: `${a} − ${b} − ${c}`, p: [`${a} − ${b} = [${a - b}]`, `${a - b} − ${c} = [${a - b - c}]`], k: a - b - c, a: 'Il reste [] œufs.' }; },
  (r) => { const a = R(r, 8, 14), b = R(r, 3, 9), c = R(r, 2, 6); return a + b + c > 30 ? null : { s: `Dans la cour, ${a} enfants jouent au ballon et ${b} enfants jouent aux billes. ${c} enfants arrivent. Combien y a-t-il d’enfants dans la cour maintenant ?`, e: `${a} + ${b} + ${c}`, p: [`${a} + ${b} = [${a + b}]`, `${a + b} + ${c} = [${a + b + c}]`], k: a + b + c, a: 'Il y a [] enfants dans la cour.' }; },
  (r) => { const g = R(r, 9, 14), f = R(r, 8, 13), a = R(r, 2, 5); return g + f > 28 ? null : { s: `Dans la classe, il y a ${g} garçons et ${f} filles. Aujourd’hui, ${a} élèves sont absents. Combien y a-t-il d’élèves en classe ?`, e: `${g} + ${f} − ${a}`, p: [`${g} + ${f} = [${g + f}]`, `${g + f} − ${a} = [${g + f - a}]`], k: g + f - a, a: 'Il y a [] élèves en classe.' }; },
  (r) => { const a = R(r, 15, 26), b = R(r, 4, 9), c = R(r, 2, 7); return a + c > 30 ? null : { s: `Malo a ${a} billes. À la récréation, il en gagne ${c}, puis il en perd ${b}. Combien de billes a Malo à la fin ?`, e: `${a} + ${c} − ${b}`, p: [`${a} + ${c} = [${a + c}]`, `${a + c} − ${b} = [${a + c - b}]`], k: a + c - b, a: 'Malo a [] billes à la fin.' }; },
  (r) => { const a = R(r, 16, 28), b = R(r, 5, 10), c = R(r, 2, 6); return a - b - c < 2 ? null : { s: `La maîtresse a ${a} feutres. Elle en donne ${b} au groupe rouge et ${c} au groupe bleu. Combien de feutres lui reste-t-il ?`, e: `${a} − ${b} − ${c}`, p: [`${a} − ${b} = [${a - b}]`, `${a - b} − ${c} = [${a - b - c}]`], k: a - b - c, a: 'Il lui reste [] feutres.' }; },
  (r) => { const a = R(r, 10, 20), b = R(r, 3, 6), c = R(r, 3, 9); return b === c ? null : { s: `Un train de jouet a ${a} wagons. On enlève ${b} wagons, puis on en accroche ${c}. Combien le train a-t-il de wagons maintenant ?`, e: `${a} − ${b} + ${c}`, p: [`${a} − ${b} = [${a - b}]`, `${a - b} + ${c} = [${a - b + c}]`], k: a - b + c, a: 'Le train a [] wagons.' }; },
  (r) => { const a = R(r, 6, 12), b = R(r, 5, 9), c = R(r, 2, 6); return a === b ? null : { s: `Dans un vase, il y a ${a} tulipes et ${b} roses. ${c} fleurs sont fanées, on les enlève. Combien reste-t-il de fleurs dans le vase ?`, e: `${a} + ${b} − ${c}`, p: [`${a} + ${b} = [${a + b}]`, `${a + b} − ${c} = [${a + b - c}]`], k: a + b - c, a: 'Il reste [] fleurs.' }; },
  (r) => { const a = R(r, 11, 19), b = R(r, 2, 6), c = R(r, 2, 6); return b === c || a + b + c > 30 ? null : { s: `Le chat de Zoé a ${a} croquettes dans son bol. Zoé en ajoute ${b}, puis encore ${c}. Combien y a-t-il de croquettes dans le bol ?`, e: `${a} + ${b} + ${c}`, p: [`${a} + ${b} = [${a + b}]`, `${a + b} + ${c} = [${a + b + c}]`], k: a + b + c, a: 'Il y a [] croquettes dans le bol.' }; },
];
/** CP : ajouter 9 (nombres jusqu'à 100) */
const CP9 = [
  (r) => { const a = R(r, 23, 68); return { s: `Il y a ${a} livres sur l’étagère. On ajoute 9 livres. Combien y a-t-il de livres maintenant ?`, e: `${a} + 9`, k: a + 9, a: 'Il y a [] livres.' }; },
  (r) => { const a = R(r, 32, 78); return { s: `Zoé a ${a} perles. Son amie lui donne 9 perles. Combien de perles a Zoé ?`, e: `${a} + 9`, k: a + 9, a: 'Zoé a [] perles.' }; },
  (r) => { const a = R(r, 22, 39); return { s: `Dans le car, il y a ${a} élèves. 9 élèves montent. Combien y a-t-il d’élèves dans le car ?`, e: `${a} + 9`, k: a + 9, a: 'Il y a [] élèves dans le car.' }; },
  (r) => { const a = R(r, 24, 77); return { s: `Tom a ${a} cartes. Il gagne 9 cartes. Combien de cartes a-t-il maintenant ?`, e: `${a} + 9`, k: a + 9, a: 'Tom a [] cartes.' }; },
  (r) => { const a = R(r, 43, 86); return { s: `Le boulanger a fait ${a} croissants. Il en fait encore 9. Combien de croissants a-t-il faits en tout ?`, e: `${a} + 9`, k: a + 9, a: 'Il a fait [] croissants.' }; },
  (r) => { const a = R(r, 13, 48); return { s: `Jade saute ${a} fois à la corde, puis encore 9 fois. Combien de fois a-t-elle sauté ?`, e: `${a} + 9`, k: a + 9, a: 'Elle a sauté [] fois.' }; },
];
/** CP : enlever un petit nombre à des dizaines entières */
const CP10 = [
  (r) => { const d = R(r, 3, 8) * 10, n = R(r, 3, 8); return { s: `Dans la boîte, il y a ${d} bonbons. On en mange ${n}. Combien reste-t-il de bonbons ?`, e: `${d} − ${n}`, k: d - n, a: 'Il reste [] bonbons.' }; },
  (r) => { const d = R(r, 3, 9) * 10, n = R(r, 2, 9); return { s: `Un livre a ${d} pages. Il reste ${n} pages à lire à Sami. Combien de pages a-t-il déjà lues ?`, e: `${d} − ${n}`, k: d - n, a: 'Il a lu [] pages.' }; },
  (r) => { const d = R(r, 3, 6) * 10, n = R(r, 3, 9); return { s: `La fermière a ${d} œufs. Elle en vend ${n}. Combien d’œufs lui reste-t-il ?`, e: `${d} − ${n}`, k: d - n, a: 'Il lui reste [] œufs.' }; },
  (r) => { const d = R(r, 2, 6) * 10, n = R(r, 2, 8); return { s: `Hugo a ${d} images à coller. Il en a déjà collé ${n}. Combien d’images doit-il encore coller ?`, e: `${d} − ${n}`, k: d - n, a: 'Il doit encore coller [] images.' }; },
  (r) => { const d = R(r, 4, 9) * 10, n = R(r, 2, 9); return { s: `Sur le parking, il y a ${d} voitures. ${n} voitures partent. Combien reste-t-il de voitures ?`, e: `${d} − ${n}`, k: d - n, a: 'Il reste [] voitures.' }; },
  (r) => { const d = R(r, 2, 5) * 10, n = R(r, 2, 9); return { s: `Une corde mesure ${d} m. On en coupe ${n} m. Combien de mètres reste-t-il ?`, e: `${d} − ${n}`, k: d - n, a: 'Il reste [] m.' }; },
];
/** CE1 : une étape multiplicative et une étape additive */
const CE1M = [
  (r) => { const n = R(r, 3, 9), p = R(r, 2, 3), g = [20, 30, 50].find((x) => x > n * p); return { s: `Paul achète ${n} bouteilles de jus à ${p} € l’une. Il donne un billet de ${g} €. Combien lui rend-on ?`, e: `${g} − ${n} × ${p}`, p: [`${n} × ${p} = [${n * p}]`, `${g} − ${n * p} = [${g - n * p}]`], k: g - n * p, a: 'On lui rend [] €.' }; },
  (r) => { const n = R(r, 3, 6), p = R(r, 4, 10), c = R(r, 5, 18); return { s: `Au stade, ${n} équipes de ${p} joueurs sont déjà là. ${c} joueurs arrivent. Combien y a-t-il de joueurs maintenant ?`, e: `${n} × ${p} + ${c}`, p: [`${n} × ${p} = [${n * p}]`, `${n * p} + ${c} = [${n * p + c}]`], k: n * p + c, a: 'Il y a [] joueurs.' }; },
  (r) => { const n = R(r, 3, 8), p = 6, c = R(r, 2, 5); return { s: `La cuisinière ouvre ${n} boîtes de ${p} œufs. ${c} œufs sont cassés. Combien d’œufs peut-elle utiliser ?`, e: `${n} × ${p} − ${c}`, p: [`${n} × ${p} = [${n * p}]`, `${n * p} − ${c} = [${n * p - c}]`], k: n * p - c, a: 'Elle peut utiliser [] œufs.' }; },
  (r) => { const n = R(r, 2, 5), p = R(r, 5, 9), t = n * p + R(r, 6, 25); return { s: `Un album contient ${t} images. Emma remplit ${n} pages de ${p} images. Combien d’images lui reste-t-il à coller ?`, e: `${t} − ${n} × ${p}`, p: [`${n} × ${p} = [${n * p}]`, `${t} − ${n * p} = [${t - n * p}]`], k: t - n * p, a: 'Il lui reste [] images à coller.' }; },
  (r) => { const n = R(r, 4, 8), p = R(r, 5, 10), c = R(r, 6, 18); return { s: `Pour le spectacle, on installe ${n} rangées de ${p} chaises. On ajoute ${c} chaises au fond de la salle. Combien y a-t-il de chaises en tout ?`, e: `${n} × ${p} + ${c}`, p: [`${n} × ${p} = [${n * p}]`, `${n * p} + ${c} = [${n * p + c}]`], k: n * p + c, a: 'Il y a [] chaises.' }; },
  (r) => { const n = R(r, 3, 6), p = R(r, 3, 5), c = R(r, 6, 15); return { s: `À la librairie, Adam achète ${n} cahiers à ${p} € l’un et un livre à ${c} €. Combien paie-t-il en tout ?`, e: `${n} × ${p} + ${c}`, p: [`${n} × ${p} = [${n * p}]`, `${n * p} + ${c} = [${n * p + c}]`], k: n * p + c, a: 'Il paie [] €.' }; },
  (r) => { const n = R(r, 4, 9), p = R(r, 4, 6), c = R(r, 3, 9); return { s: `Le jardinier plante ${n} rangées de ${p} salades. Les lapins en mangent ${c}. Combien de salades reste-t-il ?`, e: `${n} × ${p} − ${c}`, p: [`${n} × ${p} = [${n * p}]`, `${n * p} − ${c} = [${n * p - c}]`], k: n * p - c, a: 'Il reste [] salades.' }; },
  (r) => { const n = R(r, 2, 4), p = R(r, 20, 45), c = R(r, 10, 30); return p % 5 ? null : { s: `Une école loue ${n} cars de ${p} places. Il reste ${c} places vides. Combien de personnes sont dans les cars ?`, e: `${n} × ${p} − ${c}`, p: [`${n} × ${p} = [${n * p}]`, `${n * p} − ${c} = [${n * p - c}]`], k: n * p - c, a: 'Il y a [] personnes dans les cars.' }; },
];
/** CE1 : combien de paquets de 10 pour en avoir assez ? n = nombre d'objets */
const CE1P = [
  (n) => [`Une directrice commande ${n} cahiers. Les cahiers sont vendus par paquets de 10. Combien de paquets doit-elle acheter pour en avoir assez ?`, 'Elle doit acheter [] paquets.'],
  (n) => [`Pour la fête de l’école, il faut ${n} chaises. Elles sont livrées par piles de 10. Combien de piles faut-il commander pour en avoir assez ?`, 'Il faut commander [] piles.'],
  (n) => [`Un cuisinier a besoin de ${n} œufs. Les œufs sont vendus par boîtes de 10. Combien de boîtes doit-il acheter pour en avoir assez ?`, 'Il doit acheter [] boîtes.'],
  (n) => [`Un crayon pour chacun des ${n} élèves ! Les crayons sont vendus par étuis de 10. Combien d’étuis faut-il acheter pour en avoir assez ?`, 'Il faut acheter [] étuis.'],
  (n) => [`Un fleuriste a besoin de ${n} roses. Les roses arrivent par bottes de 10. Combien de bottes doit-il commander pour en avoir assez ?`, 'Il doit commander [] bottes.'],
];
/** CE1 : 25 de chaque ; n = nombre de fois */
const CE1V = [
  (n) => [`${n} élèves collent chacun 25 gommettes. Combien de gommettes collent-ils en tout ?`, 'Ils collent [] gommettes.'],
  (n) => [`Un rouleau contient 25 étiquettes. Combien d’étiquettes y a-t-il dans ${n} rouleaux ?`, 'Il y a [] étiquettes.'],
  (n) => [`Un sac de ciment pèse 25 kg. Le maçon porte ${n} sacs dans la journée. Combien de kilogrammes porte-t-il en tout ?`, 'Il porte [] kg.'],
  (n) => [`Un escalier a 25 marches. Théo le monte ${n} fois. Combien de marches monte-t-il en tout ?`, 'Il monte [] marches.'],
  (n) => [`Dans un car, il y a 25 élèves. Combien d’élèves y a-t-il dans ${n} cars ?`, 'Il y a [] élèves.'],
];
/** CE2 : une étape, parties-tout et comparaison, nombres jusqu'à 10 000 */
const CE2C = [
  (r) => { const a = R(r, 12, 40) * 100 + R(r, 1, 9) * 10, d = R(r, 11, 39) * 10; return { s: `Samedi, le musée a reçu ${nf(a)} visiteurs. Dimanche, il en a reçu ${nf(d)} de plus. Combien de visiteurs a-t-il reçus dimanche ?`, e: `${nf(a)} + ${nf(d)}`, k: a + d, a: 'Dimanche, il a reçu [] visiteurs.' }; },
  (r) => { const a = R(r, 20, 60) * 100 + R(r, 1, 9) * 10, d = R(r, 12, 90) * 10; return { s: `Ce soir, le stade compte ${nf(a)} spectateurs. C’est ${nf(d)} de moins que la semaine dernière. Combien y avait-il de spectateurs la semaine dernière ?`, e: `${nf(a)} + ${nf(d)}`, k: a + d, a: 'Il y avait [] spectateurs.' }; },
  (r) => { const b = R(r, 11, 30) * 100 + R(r, 1, 9) * 10, a = b + R(r, 15, 60) * 10; return { s: `Le village de Bellerive a ${nf(a)} habitants. Le village de Montclair a ${nf(b)} habitants. Combien d’habitants Bellerive a-t-il de plus que Montclair ?`, e: `${nf(a)} − ${nf(b)}`, k: a - b, a: 'Bellerive a [] habitants de plus.' }; },
  (r) => { const t = R(r, 30, 80) * 100, a = R(r, 8, 25) * 100 + R(r, 1, 9) * 10; return { s: `Une médiathèque possède ${nf(t)} documents : ${nf(a)} sont des films et tous les autres sont des livres. Combien de livres possède-t-elle ?`, e: `${nf(t)} − ${nf(a)}`, k: t - a, a: 'Elle possède [] livres.' }; },
  (r) => { const a = R(r, 11, 39) * 100 + R(r, 1, 9) * 10, b = R(r, 11, 39) * 100 + R(r, 1, 9) * 10; return a === b ? null : { s: `Une ferme a récolté ${nf(a)} kg de pommes et ${nf(b)} kg de poires. Quelle masse de fruits a-t-elle récoltée en tout ?`, e: `${nf(a)} + ${nf(b)}`, k: a + b, a: 'Elle a récolté [] kg de fruits.' }; },
  (r) => { const a = R(r, 15, 48) * 100, d = R(r, 11, 60) * 10; return { s: `Une montagne mesure ${nf(a)} m de haut. Une autre mesure ${nf(d)} m de moins. Quelle est la hauteur de la deuxième montagne ?`, e: `${nf(a)} − ${nf(d)}`, k: a - d, a: 'Elle mesure [] m.' }; },
  (r) => { const a = R(r, 18, 60) * 10, d = R(r, 5, 17) * 10, b = a - d; return { s: `Un vélo coûte ${nf(a)} €. Il coûte ${nf(d)} € de plus qu’une trottinette. Combien coûte la trottinette ?`, e: `${nf(a)} − ${nf(d)}`, k: b, a: 'La trottinette coûte [] €.' }; },
  (r) => { const t = R(r, 40, 95) * 100, a = R(r, 12, 30) * 100, b = R(r, 5, 9) * 100; return t - a - b < 900 ? null : { s: `Un imprimeur doit imprimer ${nf(t)} affiches. Il en a déjà imprimé ${nf(a)}. Combien d’affiches doit-il encore imprimer ?`, e: `${nf(t)} − ${nf(a)}`, k: t - a, a: 'Il doit encore imprimer [] affiches.' }; },
];
/** CP : groupes égaux, une étape, nombres jusqu'à 30, sans le signe × (M.CP.31) ; t = tout (combien en tout) or parts (combien de groupes), n groups of u */
const grp = (t, n, u, s, a) => ({ t, f: (r) => { const [x, y] = r.pick(n.flatMap((i) => u.filter((j) => j !== i && i * j <= 30 && i * j >= 8).map((j) => [i, j]))); return { s: s(x, y, x * y), e: t === 'tout' ? `${x} × ${y}` : `${x * y} ÷ ${y}`, k: t === 'tout' ? x * y : x, a, n: x, u: y, free: 1 }; } });
const CPG = [
  grp('tout', [2, 3, 4], [5, 6, 7, 8], (n, u) => `Lina achète ${n} paquets de ${u} biscuits. Combien de biscuits a-t-elle ?`, 'Lina a [] biscuits.'),
  grp('tout', [3, 4, 5], [4, 5, 6], (n, u) => `Dans la classe, il y a ${n} tables. ${u} élèves sont assis à chaque table. Combien d’élèves y a-t-il ?`, 'Il y a [] élèves.'),
  grp('tout', [2, 3, 4], [5, 6, 7], (n, u) => `Un jardinier plante ${n} rangées de ${u} salades. Combien de salades plante-t-il ?`, 'Il plante [] salades.'),
  grp('tout', [3, 4, 5], [4, 5, 6], (n, u) => `Chaque jour, Malik lit ${u} pages de son livre. Combien de pages lit-il en ${n} jours ?`, 'Malik lit [] pages.'),
  grp('tout', [3, 4, 5], [2, 3, 4], (n, u) => `Sur le parking, il y a ${n} voitures. Dans chaque voiture, il y a ${u} personnes. Combien de personnes y a-t-il en tout ?`, 'Il y a [] personnes.'),
  grp('parts', [2, 3, 4, 5], [6], (n, u, t) => `Il y a ${t} œufs. On les range dans des boîtes de ${u} œufs. Combien de boîtes faut-il ?`, 'Il faut [] boîtes.'),
  grp('parts', [3, 5, 6], [4, 5], (n, u, t) => `La maîtresse fait des équipes de ${u} élèves. Il y a ${t} élèves. Combien d’équipes y a-t-il ?`, 'Il y a [] équipes.'),
  grp('parts', [2, 3, 4], [5, 6, 7], (n, u, t) => `Rose a ${t} perles. Il faut ${u} perles pour faire un bracelet. Combien de bracelets peut-elle faire ?`, 'Elle peut faire [] bracelets.'),
  grp('parts', [4, 5, 6], [2, 3, 4], (n, u, t) => `${t} enfants montent dans des barques. Il y a ${u} enfants dans chaque barque. Combien de barques faut-il ?`, 'Il faut [] barques.'),
  grp('parts', [3, 4, 5], [4, 5, 6], (n, u, t) => `La fleuriste a ${t} tulipes. Elle fait des bouquets de ${u} tulipes. Combien de bouquets fait-elle ?`, 'Elle fait [] bouquets.'),
];
module.exports = { CPG, CP2, CP9, CP10, CE1M, CE1P, CE1V, CE2C, nf };
