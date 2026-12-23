#!/usr/bin/env node
/**
 * verify-fr-math-gaps.js — the gate of Batch fr-math-gaps (Daily Teaching System, French maths GS to CE2, 2026-12-22): 61 new
 * types and the French pages of 17 existing types (types/_shared/native/fr.math-gaps.js).
 *
 *   1 registry   every type loads with its French page, exercise type in the taxonomy, title <= 70 and unique in French, three
 *                level instructions, description 120-170, its teaching point
 *   2 pages      every copy (--seeds, 400 a level): one right option, no option twice, and the key = the value this gate works
 *                out itself from the printed line, the story or the drawing (sums, units, prices, times, plans, robots, solids,
 *                nets, balances); French typography; numbers inside the limits of the grade (CP 100, CE1 1 000, CE2 10 000, no ×
 *                in CP, no ÷ before CE2 except as a sign in CE1 stories); five copies that differ; three levels that differ
 *   3 tells      the place of the right option over all copies, the right option the only longest one
 *   3b review  what the native reviewer found by eye, measured on every copy: an answer printed further on, one order of answers
 *                on all copies, keys of the teacher = boxes of the child, a level line that names something the level does not ask,
 *                a colon after a calculation, elision before names, tips with numbers that are not on the copy, answers all the same, a row already in order, the same calculation twice, a calculation that the example of the page already does
 *   4 render     levels 1-3 x copies 1-2 through the print pipeline: lints, the type's verify, text cut off
 *   5 poisons    every check fed a broken page must fail; a clean page must pass
 *
 *   node scripts/worksheet-gen/qa/verify-fr-math-gaps.js [--seeds=400] [--copies=1,2] [--only=G3-170,…] [--no-render] [--no-poison]
 */
'use strict';
const fs = require('fs'), path = require('path');
const WG = path.join(__dirname, '..'), REPO = path.join(WG, '..', '..');
const cheerio = require(require.resolve('cheerio', { paths: [WG, REPO] }));
const { makeRng, instanceSeed } = require(path.join(WG, 'lib', 'rng.js'));
const { loadType } = require(path.join(WG, 'lib', 'load-types.js'));
const { resolveStrings, withLevelInstruction } = require(path.join(WG, 'i18n', 'strings.js'));
const args = process.argv.slice(2);
const opt = (k, d) => { const a = args.find((x) => x.startsWith('--' + k + '=')); return a ? a.slice(k.length + 3) : d; };
const SEEDS = Number(opt('seeds', '400')), ONLY = opt('only', '').split(',').filter(Boolean), NO_RENDER = args.includes('--no-render'), NO_POISON = args.includes('--no-poison');
const RV = opt('copies', '1,2').split(',').map(Number);
const seq = (p, a, b) => Array.from({ length: b - a + 1 }, (_, i) => `${p}-${a + i}`);
const NEW = [...seq('K', 160, 167), ...seq('G1', 904, 923), ...seq('G2', 151, 168), ...seq('G3', 170, 184)];
const SIB = Object.keys(require(path.join(WG, 'types', '_shared', 'native', 'fr.math-gaps.js')));
const ALL = [...NEW, ...SIB], IDS = ALL.filter((k) => !ONLY.length || ONLY.includes(k));
let fails = 0, pass = 0, sink = null; const seenMsg = new Map();
const ok = (c, msg) => { if (c) { pass++; return true; } if (sink) { sink.push(msg); return false; } fails++; const k = msg.replace(/ v\d+/, '').replace(/\d+/g, 'N'), n = (seenMsg.get(k) || 0) + 1; seenMsg.set(k, n); if (n === 1 && seenMsg.size <= 80) console.log('FAIL ' + msg); return false; };
const norm = (s) => String(s === undefined ? '' : s).replace(/[\u00ad\u2060]/g, '').replace(/\u202f/g, '').replace(/\s+/g, ' ').replace(/(\d) (?=\d{3}(?!\d))/g, '$1').trim();
const sum = (l) => l.reduce((a, b) => a + b, 0), J = (f) => JSON.parse(fs.readFileSync(f, 'utf8'));

/* ------------------------------------------------ 1. registry */
const types = {}; for (const id of IDS) { try { types[id] = loadType(id); } catch (e) { ok(false, `${id} does not load: ${e.message}`); } }
const G = path.join(REPO, 'frontend', 'content', 'teaching-graph');
function registry() {
  const STR = J(path.join(WG, 'i18n', 'strings.fr.json')), ADD = J(path.join(G, 'type-additions.json')).types, PTS = new Set([...J(path.join(G, 'extra-points.json')).points, ...J(path.join(G, 'points.json')).points].map((p) => p.tp || p.id));
  const TAX = fs.readFileSync(path.join(REPO, 'frontend', 'config', 'topics-taxonomy.json'), 'utf8'), titles = new Map(); for (const [id, s] of Object.entries(STR)) { const t = norm(s.title).toLowerCase(); titles.set(t, (titles.get(t) || []).concat(id)); }
  if (!ONLY.length) ok(NEW.length === 61 && SIB.length === 17, `${NEW.length} new types and ${SIB.length} French pages of existing types, 61 and 17 wanted`);
  for (const id of IDS) {
    const t = types[id]; if (!t) continue; const s = STR[id]; if (!ok(!!s, `${id}: no French strings`)) continue;
    ok(s.title.length <= 70 && titles.get(norm(s.title).toLowerCase()).length === 1, `${id}: title too long or used twice: ${s.title}`);
    ok(TAX.includes(`"${t.exerciseType}"`), `${id}: exercise type ${t.exerciseType} not in the taxonomy`);
    const lv = [1, 2, 3].map((l) => withLevelInstruction(resolveStrings(id, 'fr', t), id, l, 'fr').instruction);
    ok(new Set(lv).size === 3 && lv.every((x) => x && x.length <= 75), `${id}: the three level instructions: ${lv.join(' / ')}`);
    const sk = (t.skillSentence || {}).fr; ok(sk && sk.full.length >= 120 && sk.full.length <= 170 && sk.short, `${id}: description of ${sk ? sk.full.length : 0} characters`);
    if (NEW.includes(id)) { ok(String(t.onlyLocales) === 'fr', `${id}: languages ${t.onlyLocales}`); ok(ADD[id] && PTS.has(ADD[id]), `${id}: teaching point ${ADD[id]}`); }
  }
}

/* ------------------------------------------------ 2. what the gate works out itself */
const UNIT = { mm: 1, cm: 10, dm: 100, m: 1000, km: 1e6, g: 1, kg: 1000, t: 1e6, cL: 1, dL: 10, L: 100, min: 1, h: 60, '€': 100, c: 1, unités: 1, unité: 1, dizaines: 10, dizaine: 10, centaines: 100, centaine: 100, milliers: 1000, millier: 1000 };
/** the value of one side of an equation: numbers with units side by side are added, a comma is a decimal comma */
function val(side) {
  let s = norm(side).replace(/[[\]]/g, '').replace(/,(?=\d)/g, '.').replace(/ et (?=\d)/g, ' + ').replace(/, /g, ' + ').replace(/×/g, '*').replace(/÷/g, '/').replace(/−/g, '-').trim();
  s = s.replace(/(\d+(?:\.\d+)?) ?(mm|cm|dm|km|kg|cL|dL|min|unités?|dizaines?|centaines?|milliers?|m|g|t|L|h|€|c)(?![\p{L}])/gu, (m, n, u) => `(${n}*${UNIT[u]})`).replace(/\) ?(?=\()/g, ')+').replace(/(\d+(?:\.\d+)?) ?\/ ?(\d+)/g, '($1/$2)');
  if (!/^[\d.+\-*/() ]+$/.test(s)) return NaN; try { return Function(`return (${s})`)(); } catch (e) { return NaN; }
}
const same = (a, b) => Math.abs(a - b) < 1e-6;
const line = (s) => { const p = norm(s).replace(/[.]$/, '').split(/ = | → /).map(val); return p.length > 1 && p.every((x) => same(x, p[0])); };
const boxes = (s) => [...String(s).matchAll(/\[([^\]]*)\]/g)].map((m) => norm(m[1]));
const nums = (s) => (norm(s).match(/\d+(?:,\d+)?/g) || []).map((x) => Number(x.replace(',', '.')));
const ord = (s) => Number(/\d+/.exec(s)[0]);
const NBW = ['zéro', 'un', 'deux', 'trois', 'quatre', 'cinq', 'six', 'sept', 'huit', 'neuf', 'dix', 'onze', 'douze', 'treize', 'quatorze', 'quinze', 'seize'];
/** the number a French number name stands for */
function wordsToN(w) { let t = 0, cur = 0; for (const p of w.split('-')) { if (p === 'et') continue; const i = NBW.indexOf(p); if (i >= 0) cur += i; else if (/^vingts?$/.test(p)) cur += (cur % 100 === 4) ? 76 : 20; else if ({ trente: 1, quarante: 1, cinquante: 1, soixante: 1 }[p]) cur += { trente: 30, quarante: 40, cinquante: 50, soixante: 60 }[p]; else if (/^cents?$/.test(p)) cur = (cur || 1) * 100; else if (p === 'mille') { t += (cur || 1) * 1000; cur = 0; } else return NaN; } return t + cur; }
const DIR = { N: [0, -1], E: [1, 0], S: [0, 1], O: [-1, 0] }, RT = { N: 'E', E: 'S', S: 'O', O: 'N' }, LT = { N: 'O', O: 'S', S: 'E', E: 'N' };
/** where a robot stands after its program « 3 D 2 G 1 » */
function robot(st, prog) { let [x, y, d] = st.split(','); x = +x; y = +y; for (const k of prog.split(' ')) { if (k === 'D') d = RT[d]; else if (k === 'G') d = LT[d]; else { x += DIR[d][0] * k; y += DIR[d][1] * k; } } return [x, y, d]; }
/** every square the robot walks on */
const track = (st, prog) => { const p = prog.split(' '), out = []; let s = st; for (const k of p) { if (/\d/.test(k)) for (let i = 0; i < +k; i++) { s = robot(s, '1').join(','); out.push(s.slice(0, s.lastIndexOf(','))); } else s = robot(s, k).join(','); } return out.join(';'); };
/** the corners of the drawn figure */
const ptsOf = ($c) => { const e = $c.find('[data-fm-figure] polygon').first(); return e.length ? (e.attr('points').trim().split(/\s+/).length) : 0; };
/** every number a page prints or asks for, and the sums of two and of all in a row (a story may use the line above it) */
const pageNums = ($, rows) => { const l = [...new Set(rows.concat($('[data-c3-key]').map((i, e) => $(e).attr('data-c3-key')).get(), $('.fr-t').map((i, e) => $(e).text()).get()).flatMap((x) => nums(x)))]; return l; };
const SOL = { cube: [6, 8, 12], 'pavé': [6, 8, 12], 'pyramide à base carrée': [5, 5, 8], pyramide: [5, 5, 8], prisme: [5, 6, 9] };
/** folds a net of six cells by rolling a cube over them: the face each cell prints, null when a face is printed twice */
function rollNet(cells) { const key = (c) => c.join(','), S = new Set(cells.map(key)), out = {}; const go = (c, f) => { out[key(c)] = f.b; const { b, t, n, s, e, w } = f; for (const [q, g] of [[[c[0], c[1] + 1], { b: e, t: w, n, s, e: t, w: b }], [[c[0], c[1] - 1], { b: w, t: e, n, s, e: b, w: t }], [[c[0] + 1, c[1]], { b: s, t: n, n: b, s: t, e, w }], [[c[0] - 1, c[1]], { b: n, t: s, n: t, s: b, e, w }]]) if (S.has(key(q)) && !(key(q) in out)) go(q, g); }; go(cells[0], { b: 1, t: 6, n: 2, s: 5, e: 3, w: 4 }); return new Set(Object.values(out)).size === 6 && Object.keys(out).length === 6 ? out : null; }
const cellsOf = (s) => s.split(';').map((c) => c.split(',').map(Number)), pt = (s) => s.split(',').map((q) => q.split(' ').map(Number)), perim = (p) => sum(p.map((q, i) => Math.hypot(q[0] - p[(i + 1) % p.length][0], q[1] - p[(i + 1) % p.length][1])));
const plan = (s) => s.split('/').map((r) => r.split('').map(Number));
const WORLD = { // facts read once by the author; the page may ask nothing else
  unite: { m: /échelle|immeuble|arbre|cour|classe|bus|camion|piscine|girafe|maison|rue|avion|couloir|terrain|bateau|mur|porte|lampadaire|tente|tracteur/, cm: /gomme|crayon|stylo|cahier|livre|main|trousse|fourchette|feuille|ciseaux|doigt|escargot|papillon|cuillère|ardoise|règle|chaussure|souris|colle|tasse|brosse|clé|dé$/ },
};
const THINGS = { roule: /ballon|tambour|conserve|orange|buche|bûche|balle|bille|pomme|chapeau|cone|cône|boule|cylindre|gomme ronde|rouleau/, pointe: /chapeau|pyramide|cone|cône|tente/ };

/** what a thing measures, weighs or holds: every item read by the author; the page may ask nothing else */
const REPERE = {
  'une gomme': '4 cm', 'une voiture': '4 m', 'une cuillère': '15 cm', 'une fourmi': '1 cm', 'un lit': '2 m', 'un bus': '12 m', 'une trousse': '20 cm', 'un crayon neuf': '18 cm', 'la largeur d’une porte': '1 m', 'un livre': '25 cm',
  'un sachet de levure': '10 g', 'un paquet de sucre': '1 kg', 'une lettre': '20 g', 'une fraise': '15 g', 'un chat': '4 kg', 'un vélo': '10 kg', 'un crayon': '5 g', 'une pomme': '150 g', 'un élève de CE1': '25 kg', 'une pastèque': '5 kg',
  'la longueur d’une voiture': '4 m', 'la longueur d’une fourmi': '1 cm', 'la hauteur d’une table': '70 cm', 'la longueur d’un bus': '12 m', 'la longueur d’un crayon neuf': '18 cm', 'la taille d’un élève de CE1': '1 m 25 cm', 'la distance parcourue à pied en 1 heure': '4 km', 'la longueur d’une feuille de cahier': '22 cm', 'la hauteur d’une girafe': '5 m',
  'Un livre a 2 cm d’épaisseur. Une pile de 10 livres mesure à peu près…': '20 cm', 'On met bout à bout 5 crayons de 18 cm. La file mesure à peu près…': '90 cm', 'Un grand pas mesure 1 m. Pour traverser la cour, on fait 30 pas. La cour mesure à peu près…': '30 m', 'Une marche d’escalier a 20 cm de haut. Un escalier de 10 marches monte à peu près de…': '2 m', 'Un carreau du sol mesure 30 cm de côté. Dix carreaux à la suite mesurent à peu près…': '3 m', 'Une porte mesure 2 m. Une maison avec un étage mesure à peu près…': '6 m',
  'l’épaisseur d’un livre de 200 pages': '15 mm', 'la hauteur d’une chaise': '90 cm', 'la taille d’un adulte': '17 dm', 'la longueur d’un moustique': '6 mm', 'la largeur d’un ongle': '1 cm', 'la distance parcourue à pied en une heure': '4 km', 'la distance de Paris à Marseille': '800 km', 'la hauteur de la tour Eiffel': '330 m', 'l’altitude du mont Blanc': '4800 m', 'la longueur d’un camion': '15 m', 'la longueur d’un terrain de football': '100 m',
  'Le couloir de l’école mesure 25 km.': '25 m', 'Nous avons fait 150 m de voiture pour aller en vacances dans une autre région.': '150 km', 'Mon crayon neuf mesure 18 mm.': '18 cm', 'La porte de la classe mesure 2 cm de haut.': '2 m', 'Ma gomme mesure 4 m de long.': '4 cm', 'Un grain de riz mesure 6 cm.': '6 mm', 'La girafe mesure 5 dm de haut.': '5 m',
  'une cuillère à soupe': '1 cL', 'un verre': '20 cL', 'une grande brique de jus de fruits': '1 L', 'une grande bouteille d’eau': '1 L', 'une petite bouteille d’eau': '50 cL', 'un bol': '35 cL', 'un seau': '10 L', 'une baignoire': '150 L', 'un arrosoir': '8 L',
  'une feuille de papier': '5 g', 'un cartable plein': '4 kg', 'un œuf': '60 g', 'une orange': '200 g', 'une plaquette de beurre': '250 g', 'un enfant de 8 ans': '26 kg', 'une brique de lait': '1 kg', 'un dictionnaire': '2 kg', 'un sac de pommes de terre': '5 kg', 'un vélo d’enfant': '11 kg', 'un trombone': '1 g',
  'la longueur de la cour de l’école': 'moins de 1 km', 'la hauteur d’un immeuble de dix étages': 'moins de 1 km', 'la longueur de la Loire': 'plus de 1 km', 'la longueur d’un stade': 'moins de 1 km', 'un tour de vélo de trois heures': 'plus de 1 km', 'la distance entre Paris et Bordeaux': 'plus de 1 km', 'la longueur d’un train': 'moins de 1 km', 'un trajet de deux heures en voiture': 'plus de 1 km',
};
const HEAVY = ['la plume', 'le crayon', 'la gomme', 'le champignon', 'la fraise', 'le citron', 'l’orange', 'le livre', 'la noix de coco', 'l’ananas', 'le tambour', 'la citrouille'], heavyOf = (s) => HEAVY.indexOf(s.trim().toLowerCase());
const ORDERM = (s) => { const m = /^(.*?) est plus \[(lourde?|légère|léger)\] que (.*?)\.$/.exec(s); if (!m) return false; const a = heavyOf(m[1]), b = heavyOf(m[3]); if (a < 0 || b < 0) return false; const f = /^(la |l’orange)/i.test(m[1]); return (/lourd/.test(m[2]) ? a > b : a < b) && /(lourde|légère)$/.test(m[2]) === f; };
/** the hours (of a twelve-hour clock) at which a moment of the day can be, and its place in the day */
const DAYS = [['Je me lève.', [6, 7]], ['Je prends mon petit déjeuner.', [7, 8]], ['La classe commence.', [8, 9]], ['C’est la récréation du matin.', [10]], ['Je déjeune.', [0, 1]], ['L’après-midi, je retourne en classe.', [1, 2]], ['Je goûte après l’école.', [4, 5]], ['Je dîne avec ma famille.', [7]], ['Je me couche.', [8, 9]]];
const MOMENT = (s) => (DAYS.find(([x]) => x === norm(s)) || [])[1], DAY = (s) => { const i = DAYS.findIndex(([x]) => x === norm(s)); return i < 0 ? null : i; };
const partOK = (s, o) => { const i = DAY(s); return /matin/.test(o) ? i <= 3 : /après-midi/.test(o) ? i >= 5 && i <= 6 : /soir/.test(o) ? i >= 7 : true; };
const FAB = (s, n) => (/^J’ai (\d+) carrés?\. Pour un cube/.test(s) ? n[0] + n[1] === 6 : /^Pour un pavé, il faut aussi/.test(s) ? n[0] === 6 : false);
/** the building or the street a question about the town asks for */
function town(q, tw, V, H, nc) {
  const bare = (s) => s.replace(/^(de l’|de la |du |des |le |la |les |l’)/, ''), at = (s) => { const i = tw.findIndex((x) => bare(x) === bare(s)); return i < 0 ? null : [Math.floor(i / nc), i % nc]; }, get = (r, c) => (r < 0 || c < 0 || c >= nc ? undefined : tw[r * nc + c]); let m;
  if ((m = /^Quel lieu est entre (.*) et (.*) \?$/.exec(q))) { const a = at(m[1]), b = at(m[2]); return a && b && (a[0] === b[0] || a[1] === b[1]) ? get((a[0] + b[0]) / 2, (a[1] + b[1]) / 2) : undefined; }
  if ((m = /^Quelle rue passe entre (.*) et (.*) \?$/.exec(q))) { const a = at(m[1]), b = at(m[2]); if (!a || !b) return undefined; return a[0] === b[0] && Math.abs(a[1] - b[1]) === 1 ? V[Math.min(a[1], b[1])] : a[1] === b[1] && Math.abs(a[0] - b[0]) === 1 ? H[Math.min(a[0], b[0])] : undefined; }
  if ((m = /^Quel lieu est juste à droite (.*) sur le plan \?$/.exec(q))) { const a = at(m[1]); return a ? get(a[0], a[1] + 1) : undefined; }
  return undefined;
}

/** seats of the class: 12 names in 3 rows of 4, the first row at the board; the children look at the board */
const seatOf = (S, n) => { const i = S.indexOf(n); return i < 0 ? null : [Math.floor(i / 4), i % 4]; };
function place(q, S, key) { // → the names that fit the question
  const at = (r, c) => (r >= 0 && r < S.length / 4 && c >= 0 && c < 4 ? S[r * 4 + c] : null), last = Math.ceil(S.length / 4) - 1; let m;
  if ((m = /(devant|derrière|à gauche (?:de|d’)|à droite (?:de|d’)) ?(\p{Lu}\p{L}+) ?\?/u.exec(q))) { const p = seatOf(S, m[2]); if (!p) return null; const [r, c] = p; return [m[1] === 'devant' ? at(r - 1, c) : m[1] === 'derrière' ? at(r + 1, c) : /gauche/.test(m[1]) ? at(r, c - 1) : at(r, c + 1)]; }
  if ((m = /entre (\p{Lu}\p{L}+) et (\p{Lu}\p{L}+)/u.exec(q))) { const a = seatOf(S, m[1]), b = seatOf(S, m[2]); return [at((a[0] + b[0]) / 2, (a[1] + b[1]) / 2)]; }
  if (/premier rang/.test(q)) return [at(0, /fenêtre/.test(q) ? 3 : 0)]; if (/dernier rang/.test(q)) return [at(last, /lavabo/.test(q) ? 3 : 0)]; void key; return null;
}
const AUTH = { // sentences whose truth is a fact of geometry or measure, written out here on their own
  'Dans un rectangle, les côtés opposés ont la même longueur.': 1, 'Un triangle peut avoir deux angles droits.': 0, 'Un rectangle a un seul angle droit.': 0, 'Un triangle rectangle a un angle droit.': 1, 'Une figure à quatre côtés a toujours quatre angles droits.': 0, 'Un carré a quatre côtés de même longueur.': 1, 'Le milieu partage un segment en deux parties égales.': 1, 'Tous les rectangles ont quatre côtés de même longueur.': 0,
  'Un pavé a 8 sommets.': 1, 'Une boule a une face plane.': 0, 'Un cylindre a 12 arêtes.': 0, 'Les faces latérales d’une pyramide sont des triangles.': 1, 'Toutes les pyramides ont une base carrée.': 0, 'Un cube est un pavé particulier.': 1,
  'Le plus gros objet est toujours le plus lourd.': 0, '1 kg de plumes a la même masse que 1 kg de sable.': 1, 'Dans une somme, on peut changer l’ordre des termes.': 1, 'Une différence est le résultat d’une addition.': 0, 'Un crayon est plus long que 1 m.': 0, 'Un adulte est plus grand que 1 m.': 1,
};
function truth(s) { s = norm(s); if (s in AUTH) return !!AUTH[s]; let m; const n = nums(s);
  if ((m = /^(.+?), c’est (plus long|plus court|plus lourd|la même longueur) que (.+?)\.?$/.exec(s))) { const a = val(m[1]), b = val(m[3]); return m[2] === 'plus long' || m[2] === 'plus lourd' ? a > b : m[2] === 'plus court' ? a < b : same(a, b); }
  if (/^Un bus mesure/.test(s)) return val(/\d+ c?m/.exec(s)[0]) >= 9000; if (/^Un lit d’adulte/.test(s)) return val(/\d+ c?m/.exec(s)[0]) >= 1800; if (/^Une fourmi/.test(s)) return false; if (/^Une règle d’écolier/.test(s)) return [20, 30].includes(n[0]);
  if (/est compris entre/.test(s)) return n[1] < n[0] && n[0] < n[2]; if (/est inférieur à/.test(s)) return n[0] < n[1]; if ((m = /^Si un nombre est supérieur à (\d+), il commence par/.exec(s))) return false; if (/est supérieur à/.test(s)) return n[0] > n[1];
  if ((m = /^Deux paquets de (\d+) g pèsent (\d+) kg/.exec(s))) return 2 * m[1] === 1000 * m[2]; if (/^Dans \d+ − \d+, la somme est/.test(s)) return false; if (/^Le double de/.test(s)) return n[0] === n[1] && n[1] === n[2]; if (/^La différence entre/.test(s)) return n[0] - n[1] === n[2];
  if (/ = /.test(s)) return line(s); return null; }
const fits = (q, k) => { const w0 = 0; void w0; const w = { boule: /roule de tous|Je roule de tous|aucune arête et aucun sommet|ni sommet ni arête/, 'cône': /pointe et je peux rouler|une seule face pla[nt]e?/, cylindre: /deux faces (rondes|en forme de disque|planes en forme de disque)/, cube: /faces carrées|toutes des carrés\.|12 arêtes de même longueur|Un dé a ma forme|Toutes mes faces sont des carrés/, 'pavé': /céréales|Mes faces sont des rectangles\.|pas toutes la même longueur|Ce ne sont pas toutes des carrés/, pyramide: /pointe et des faces en triangle|quatre triangles|faces sont des triangles/ }; const hit = Object.keys(w).filter((x) => w[x].test(q)); if (/pas toutes des carrés/.test(q) && hit.includes('cube')) hit.splice(hit.indexOf('cube'), 1); return hit.length === 1 && hit[0] === k; };

/** the key of one item against the value worked out here ; $c = the card the item stands in */
function keyCheck(where, id, calc, key, opts, $it, $, rows) {
  const at = calc.indexOf(':'), k = at < 0 ? calc : calc.slice(0, at), raw = at < 0 ? '' : calc.slice(at + 1), rest = norm(raw), K = norm(key), F = (c, m) => ok(c, `${where}: ${norm(calc)} key « ${K} »: ${m}`), n = nums(rest), $c = $it.closest('.l2-card').length ? $it.closest('.l2-card') : $it.parent(), is = (v, m = '') => F(norm(v) === K, `${v} expected ${m}`), num = (v) => F(same(Number(K.replace(',', '.')), v), `${v} expected`), A = (a) => { const e = $c.find(`[${a}]`).first(); return e.length ? e.attr(a) : $(`[${a}]`).first().attr(a); };
  const bx = boxes(raw); if (k === 'eq' && $it.attr('data-c3-multi') !== undefined) { F(Number(bx[0]) === K.indexOf('1') + 1 && K.split('1').length === 2 && line(rest), 'the number of the strip'); return; } if (bx.length && !['tous'].includes(k)) F(bx.includes(K), 'the key is not in the line');
  const full = rest.replace(/[[\]]/g, ''), p = rest.split('|');
  switch (k) {
    case 'eq': case 'oie': case 'groupes': case 'groupes2': case 'mcdu': case 'virg': case 'rangs': case 'diz': case 'dd': case 'xdiz': case 'ouvert': case 'desordre': case 'paquets': {
      let s = rest.replace(/^\d+:(?=\d+ jetons)/, '').replace(/ et \[(\d+)\]$/, ' et [$1] unités').replace(/ : /, ' = ').replace(/ timbres| feuilles| jetons| crayons| boutons| perles/g, '').replace(/paquets? de 10|carnets de 10/g, 'dizaines').replace(/ paquets?/g, ' dizaines').replace(/\] dizaines/g, '] dizaines');
      if (k === 'paquets') { F(n[1] * 10 + n[2] === n[0] && n[2] < 10, 'packets of ten and single ones'); return; }
      if (k === 'dd') { const q = nums(s.replace(/^.*? : /, '')); const m = /^(4|8) × (\d+)/.exec(s); void m; const z = nums(s.replace(/^.*?(?: [:=]|\.) /, '')); F((/→/.test(s) ? z : q).every((x, i, l) => !i || x === 2 * l[i - 1]), 'every number is the double of the one before'); return; }
      if (k === 'xdiz') { const z = nums(s); F(z[0] * z[1] === z[5] && z[4] === z[2] * z[3], 'tens and product'); return; }
      F(line(s), 'the two sides are not equal'); return; }
    case 'pb': { const e = p[0], story = p.slice(1).join('|'), cent = /,\d\d$/.test(K); if (/<=/.test(e)) { const [a, b] = e.split('<='); is(val(a) <= val(b) ? 'oui' : 'non'); return; } const v = val(e); F(same(cent ? Number(K.replace(',', '.')) * 100 : Number(K.replace(',', '.')), v), `${v} expected`); F(v >= 0 && Number.isInteger(v), 'a whole number'); const W = nums(story).concat([...story.matchAll(/(\d+) (€|m|h|kg|km|L|dm) (?:et )?(\d+) ?(c|cm|min|g|m|cL|mm)?/g)].flatMap((q) => [q[1] * { '€': 100, m: 100, h: 60, kg: 1000, km: 1000, L: 100, dm: 10 }[q[2]] + +q[3]]), /carré/.test(story) ? [4] : [], ['G3-181', 'G3-183'].includes(id) ? pageNums($, rows) : [], (story.match(/[\p{L}]+/gu) || []).map((w) => NBW.indexOf(w.toLowerCase())).filter((x) => x > 0)); for (const x of nums(e)) F([1, 2, 7, 10, 100].includes(x) || W.some((y) => [1, 10, 60, 100, 1000].some((f) => same(y * f, x) || same(x * 10, y) || same(x * 100, y))) || W.some((y) => Math.floor(y / 10) === x || Math.floor(y / 100) === x), `${x} is not in the story`); F(/\?/.test(story) || /Écris /.test(story), 'a story without a question'); return; }
    case 'suite': { const s = rest.split(''), P = [2, 3, 4].find((q) => s.every((x, i) => i < q || x === s[i - q])); F(!!P, 'no repeating unit'); is(`perle ${{ A: 'rouge', B: 'bleue', C: 'jaune', D: 'verte' }[s[s.length - P]]}`); return; }
    case 'intrus': { const [a, b] = p; const d = b.split('').map((x, i) => (x === a[i] ? '0' : '1')).join(''); is(d); F(d.split('1').length === 2, 'one intruder'); for (let q = 2; q < 5; q++) for (let i = 0; i < b.length; i++) { const z = b.split(''); z[i] = [...new Set(b)].find((x) => x !== z[i]); if (z.every((x, j) => j < q || x === z[j - q])) F(d[i] === '1', `bead ${i + 1} would do as well`); } return; }
    case 'grandit': { const g = rest.match(/(.)\1*/g).map((x) => x.length); is(`${g[g.length - 1] + (g[g.length - 1] === g[g.length - 2] ? 1 : 0)} perles`); return; }
    case 'retourne': { const [a, b] = n; is(`${b} bleu${b > 1 ? 's' : ''} et ${a} rouge${a > 1 ? 's' : ''}`); return; }
    case 'jumelles': is(`${n[0]} et ${n[1]} – ${n[1]} et ${n[0]}`); return;
    case 'long': is(n[0] < n[1] ? 'plus court' : n[0] > n[1] ? 'plus long' : 'aussi long'); return;
    case 'ruban': { const s = Math.sign(n[0] - n[1]); if (id === 'G1-909') { is(s < 0 ? 'plus court' : 'plus long'); F(s !== 0, 'two equal ribbons'); } else F(K === norm(opts[s > 0 ? 0 : s < 0 ? 1 : 2]), 'the longest'); return; }
    case 'rang': { if (id === 'G1-905') { is(`${n[0]}${n[0] === 1 ? 'er' : 'e'}`); return; } const l = p[1].split(',').map(Number); num(1 + l.filter((x) => x < n[0]).length); F(new Set(l).size === l.length, 'two alike'); return; }
    case 'balance': { const b = A('data-fm-balance'); if (id === 'K-165') { const [l, r] = A('data-fm-on').split(','); is(b === 'l' ? `paquet ${l}` : b === 'r' ? `paquet ${r}` : 'même masse'); } else { const t = norm($c.text()), e = b === 'e'; const w = K.replace('lourde', 'lourd').replace('légère', 'léger'); F(w === (e ? 'même masse' : b === 'l' ? 'plus lourd' : 'plus léger'), 'the first thing stands on the left'); void t; } return; }
    case 'balances': { const m = {}; const [a, b] = p.map((q) => /(\p{L}+)([<>=])(\p{L}+)/u.exec(q)); m[a[1]] = 5; m[a[3]] = a[2] === '=' ? 5 : a[2] === '>' ? 3 : 7; m[b[3]] = b[2] === '=' ? m[b[1]] : b[2] === '>' ? m[b[1]] - 1 : m[b[1]] + 1; is(m[a[1]] > m[b[3]] ? `paquet ${a[1]}` : m[a[1]] < m[b[3]] ? `paquet ${b[3]}` : 'même masse'); return; }
    case 'cubes': if (id === 'K-167') { num(n[0]); return; } { const s = sum(plan(rest.split(':')[0]).flat()); num(s); return; }
    case 'roule': case 'pointe': is($it.find('[data-c3-opt]').map((i, e) => (THINGS[k].test($(e).attr('data-c3-opt')) ? 1 : 0)).get().join('')); return;
    case 'empreinte': is({ de: 'carré', colis: 'rectangle', livre: 'rectangle', tambour: 'disque', conserve: 'disque', buche: 'disque', pyramide: 'triangle' }[rest]); return;
    case 'devinette': case 'devine': F(fits(rest, K), 'the solid of the riddle'); return;
    case 'collection': num(n[0]); F($it.find('[data-fm-packs]').length === opts.length && $it.find('[data-c3-right="1"] [data-fm-packs]').attr('data-fm-packs') === K, 'the picture shows the number'); return;
    case 'devant': F(bx.length === 1 && n[1] === n[0] + (/personnes devant moi\./.test(rest) ? 1 : -1), 'one less than the rank'); return;
    case 'monrang': F(n[1] === n[0] + 1, 'one more than those in front'); return;
    case 'suite2': case 'suite3': { const s = [...p[0]], x = s[(n[n.length - 1] - 1) % s.length]; is({ '●': 'rond', '■': 'carré', '▲': 'triangle', '★': 'étoile' }[x] || x); return; }
    case 's51': { const [s, t] = [[...rest.split(':')[0]], rest.split(':')[1]]; const nm = { '●': 'rond', '■': 'carré', '▲': 'triangle', '★': 'étoile' }, m = /Le (\d+)e signe est une? (\p{L}+)\. Le (\d+)e signe est une? \[(\p{L}+)\]/u.exec(t); F(m && nm[s[(m[1] - 1) % s.length]] === m[2] && nm[s[(m[3] - 1) % s.length]] === m[4], 'the row of signs'); return; }
    case 'pas': { const m = /^(\d+)([+-])(\d+):(.*)$/.exec(rest); const l = nums(raw.slice(raw.indexOf(':') + 1).replace(/\u202f/g, '').replace(/[[\]]/g, ' ').replace(/(\d)\s+(?=\d{3})/g, '$1 | ')); F(l[0] === +m[1] && l.every((x, i) => !i || x - l[i - 1] === (m[2] === '+' ? 1 : -1) * m[3]), 'equal steps'); return; }
    case 'accel': { const m = /^(\d+)\+(\d+):(.*)$/.exec(rest), l = nums(m[3]); F(l.every((x, i) => i < 2 || x - l[i - 1] === l[i - 1] - l[i - 2] + 1), 'steps that grow by one'); return; }
    case 'accel9': { let x = n[0], d = n[1]; for (let i = 1; i < 9; i++) x += d++; num(x); return; }
    case 'chemin': { const v = val(rest); for (const o of opts) { const q = norm(o), t = /puis/.test(q) ? q.split(', puis ').map((z) => z.split(' = ')) : null, w = t ? (line(t[0].join(' = ')) && line(t[1].join(' = ')) ? val(t[1][1]) : NaN) : val(q); F(same(w, v) === (q === K), `« ${q} » gives ${w}`); } return; }
    case 'egal': case 'bon': { const v = val(rest); for (const o of opts) F(same(val(o), v) === (norm(o) === K), `« ${norm(o)} »`); return; }
    case 'vrai': case 'vf': case 'vfeq': case 'vfrac': { const t = truth(rest); F(t !== null, 'a sentence this gate does not know'); is(t ? (opts.includes('juste') ? 'juste' : 'vrai') : 'faux'); return; }
    case 'etape1': { const e = rest.split(' '); const hid = /\(/.test(rest) ? /\((.*)\)/.exec(rest)[1] : /[×÷]/.test(rest) ? /\d+ [×÷] \d+/.exec(rest)[0] : /^\d+ [+−] \d+/.exec(rest)[0]; is(hid); void e; return; }
    case 'unite': case 'unite2': { const w = rest; const U = K, R = { mm: /fourmi|pièce|épaisseur|moustique|riz|punaise/, km: /villes|Paris|trajet|Tour de France|fleuve|autoroute|voyage/, t: /éléphant|camion|baleine|autobus/, kg: /élève|ciment|chien|machine/, g: /lettre|yaourt|fraise|stylo/, m: id === 'G1-909' ? WORLD.unite.m : /arbre|natation|piscine|immeuble|cour|bus|couloir|classe|girafe|porte|terrain|rue|tableau/, cm: id === 'G1-909' ? WORLD.unite.cm : /verre|allumette|cahier|stylo|tabouret|livre|crayon|main|gomme|bouteille|chaussure|longueur d’une règle/ }; const hit = opts.filter((u) => R[u] && R[u].test(w)); F(hit.length === 1 && hit[0] === U, `units that fit: ${hit}`); return; }
    case 'mot': is({ 'Un serpent est ___ qu’une chenille.': 'plus long', 'Mon cahier est ___ de moi, sur la table.': 'près', 'La Lune est ___ de la Terre.': 'loin', 'La queue du lapin est ___ que la queue du chat.': 'plus courte' }[rest]); return;
    case 'repere': case 'km1': F(REPERE[rest] === K || (REPERE[rest] === undefined && false), `not in the list of facts of the gate (${K})`); return;
    case 'mesure': { num(n[0] / 10); return; }
    case 'croissant': F(n.join() === rows.filter((x) => x.startsWith('mesure:')).map((x) => Number(x.slice(7)) / 10).sort((a, b) => a - b).join(), 'the measured lengths in order'); return;
    case 'segments': is(p[1].split(',').map((x) => (+x === n[0] ? 1 : 0)).join('')); return;
    case 'motmasse': F(/plus \[(lourde?|légère|léger)\]/.test(rest) && ORDERM(rest), 'heavier or lighter'); return;
    case 'pesee': { const w = {}, cmp = p.slice(0, 2).map((q) => /^(.*?)([<>=])(.*)$/.exec(q)); w[cmp[0][1]] = 10; w[cmp[0][3]] = cmp[0][2] === '=' ? 10 : cmp[0][2] === '>' ? 8 : 12; const [a, , b] = [cmp[1][1], 0, cmp[1][3]]; if (a in w) w[b] = cmp[1][2] === '=' ? w[a] : cmp[1][2] === '>' ? w[a] - 1 : w[a] + 1; else w[a] = cmp[1][2] === '=' ? w[b] : cmp[1][2] === '>' ? w[b] + 1 : w[b] - 1; const m = /^(.*?) (est plus lourde? que|est plus (?:légère|léger) que|est aussi lourde? que|a la même masse que) (.*?)\.$/i.exec(p[2].replace(/^(.*?) et (.*?) ont la même masse/, '$1 a la même masse que $2')); const g = (x) => w[Object.keys(w).find((q) => q.toLowerCase() === x.toLowerCase())]; if (!F(m && g(m[1]) !== undefined && g(m[3]) !== undefined, 'the sentence')) return; const s = Math.sign(g(m[1]) - g(m[3])); is((/lourde? que/.test(m[2]) && !/aussi/.test(m[2]) ? s > 0 : /légère|léger/.test(m[2]) ? s < 0 : s === 0) ? 'vrai' : 'faux'); return; }
    case 'argent': is([5, 10, 20, 50, 100].includes(n[0]) ? 'billet' : 'pièce'); return;
    case 'somme': num(sum(n)); return;
    case 'cher': { const i = n[0] > n[1] ? 0 : 1; F(n[0] !== n[1] && norm(opts[i]) === K, 'the dearer thing'); return; }
    case 'moment': { const h = n[n.length - 1]; const H = MOMENT(rest.split('|')[0]); F(!!H && H.includes(h % 12), `hour ${h}`); if (opts.length) F(opts.filter((o) => { const z = /^(\d+) h/.exec(norm(o).replace(/^midi$/, '12 h')); return H && H.includes(z[1] % 12) && partOK(rest.split('|')[0], norm(o)); }).length === 1 && K.replace(/^midi$/, '12 h').startsWith(`${h % 12 || 12} h`), 'only one hour fits'); else F(new RegExp(`(^|[^\\d])${h} h`).test(K.replace(/midi$/, '12 h')), 'the clock of the row'); return; }
    case 'ordre': { if (id === 'G3-989') { const [a, b] = rest.split('×').map(Number), near = opts.filter((o) => { const q = nums(o)[0] / (a * b); return q > 0.5 && q < 2; }); F(near.length === 1 && norm(near[0]) === K, `${a * b}`); return; } const T = DAY(rest); F(T !== null, 'a moment this gate does not know'); const all = rows.filter((x) => x.startsWith('ordre:')).map((x) => DAY(norm(x.slice(6)))); num(1 + all.filter((x) => x < T).length); return; }
    case 'horloge': num(n[0]); return;
    case 'soleil': is(/moon|star/.test(rest) ? 'soir' : 'matin'); return;
    case 'solide': { const s = A('data-fm-solid'); is({ wuerfel: 'cube', quader: 'pavé', kugel: 'boule', zylinder: 'cylindre', kegel: 'cône' }[rest || s] || rest || s); return; }
    case 'boule': is($it.find('[data-c3-opt]').map((i, e) => (/orange|ballon|bille|balle|globe|cerise|boule/.test($(e).attr('data-c3-opt')) ? 1 : 0)).get().join('')); return;
    case 'objet': is([[/conserve|tambour|rouleau|bougie|verre|bûche/, 'cylindre'], [/ballon|orange|bille|globe|boule/, 'boule'], [/ dé$|cube/, 'cube'], [/chapeau|cornet|cône/, 'cône'], [/livre|colis|brique|boîte|céréales|valise|réfrigérateur|briquet|gomme/, 'pavé']].find(([r]) => r.test(rest))[1]); return;
    case 'faces': F(n[n.length - 1] === SOL[rest.split(':')[0]][0] || n.includes(SOL[rest.split(':')[0]][0]), 'number of faces'); return;
    case 'nature': is({ cube: 'carrés', 'pavé': 'rectangles', pyramide: 'triangles', cylindre: 'disques', 'cône': 'disques' }[rest.replace('nature:', '')]); return;
    case 'cachees': F(n[0] === 3 && n[1] === 3, 'three faces seen, three hidden'); return;
    case 'cachees9': { const s = rest.split(':')[0], q = nums(rest.slice(rest.indexOf(':'))), w = { cube: [3, 9], 'pavé': [3, 9], pyramide: [3, 5], tetra: [1, 5] }[s]; F(!!w && q[0] === w[0] && q[1] === w[1], 'the hidden edges and those that are seen'); return; }
    case 'arbre': { const l = A('data-fm-tree').split('x').map(Number); F(K === String(l.reduce((a, b) => a * b, 1)), 'the ends of the tree'); return; }
    case 'pasrouler': case 'planes': is($it.find('[data-c3-opt]').map((i, e) => (/cube|pavé|pyramide/.test($(e).attr('data-c3-opt')) ? 1 : 0)).get().join('')); return;
    case 'faces6': is(rest === 'cube' ? '6 carrés' : '4 rectangles et 2 carrés'); return;
    case 'fabrique': F(/^Pour un cube, il faut/.test(rest) ? n[0] === 6 && n.length === 1 : FAB(rest, n), 'what is needed'); return;
    case 'compte': { const s = A('data-fm-set'); num(rest === 'tout' ? s.length : s.split(rest).length - 1); F(s.length === 6, 'six faces'); return; }
    case 'enface': is({ devant: 'derrière', 'derrière': 'devant', dessus: 'dessous', dessous: 'dessus', gauche: 'à droite', droite: 'à gauche', 'à gauche': 'à droite', 'à droite': 'à gauche', 'le dessus': 'dessous' }[rest]); return;
    case 'patron': { const net = rollNet(cellsOf(rest)); is(net ? 'un cube' : 'rien'); return; }
    case 'patron6': is(rollNet(cellsOf(rest)) ? 'oui' : 'non'); return;
    case 'oppose': { const [a, b] = p, f = rollNet(cellsOf(a)); F(!!f, 'no net'); if (!f) return; const want = 7 - f[b], c = Object.keys(f).find((x) => f[x] === want), lab = 'ABCDE'[cellsOf(a).map((x) => x.join(',')).filter((x) => x !== b).indexOf(c)]; is(lab); return; }
    case 'squelette': case 'skel': { const s = /^s|\|1/.test(rest) || /boules/.test(rest); F(n[n.length - 1] === SOL[A('data-fm-skeleton') ? { w: 'cube' }[A('data-fm-skeleton')] || rest.split('|')[0].replace(/^[sa]:.*/, 'cube') : 'cube'][s ? 1 : 2], 'balls = corners, sticks = edges'); return; }
    case 'modele': is(rest); F($it.find('[data-c3-opt]').length === new Set(opts).size, 'a model twice'); return;
    case 'tour': if (id === 'G3-179') { F(n[n.length - 1] === sum(rest.split(':')[0].split(',').map(Number)), 'the sum of the sides'); const s = A('data-fm-sides'); F(s === undefined || rest.startsWith(s), 'the sides of the drawing'); } else { const l = rest.split(':')[0].split(','), all = $c.find('[data-c3-item]'), s = norm($c.text()); is(all.length > 1 ? l.slice().reverse()[all.index($it)] : /haut/i.test(s) ? l[l.length - 1] : /bas/i.test(s) ? l[0] : /milieu|entre/i.test(s) ? l[1] : '?'); } return;
    case 'alignes': { const c = A('data-fm-three').split(',').map(Number), a = Math.abs((c[2] - c[0]) * (c[5] - c[1]) - (c[4] - c[0]) * (c[3] - c[1])), L = Math.hypot(c[4] - c[0], c[5] - c[1]), h = a / L; is(h < 1.2 ? 'oui' : 'non'); F(h < 1.2 || h > 5, `${h.toFixed(1)} px off the line: cannot be seen`); return; }
    case 'avecAB': { const P = Object.fromEntries(A('data-fm-cloud').split(';').map((q) => { const [a, x, y] = q.split(':'); return [a, [+x, +y]]; })), d = (q) => Math.abs((P.B[0] - P.A[0]) * (q[1] - P.A[1]) - (P.B[1] - P.A[1]) * (q[0] - P.A[0])) / Math.hypot(P.B[0] - P.A[0], P.B[1] - P.A[1]); is(opts.map((o) => (d(P[o]) < 1.2 ? 1 : 0)).join('')); F(opts.every((o) => d(P[o]) < 1.2 || d(P[o]) > 5), 'a point that is nearly on the line'); return; }
    case 'place': { const S = A('data-fm-seats').split(','); const r = place(rest, id === 'G1-919' && S.includes('_') ? S.map((x) => (x === '_' ? '?' : x)) : S, K); F(!!r, 'a question this gate does not know'); if (r) F(r[0] === K || (r[0] === '?' && !S.includes(K)), `${r[0]} sits there`); if (r && opts.length) F(opts.every((o) => S.includes(o)), 'a name that is not in the class'); return; }
    case 'plan': if (id === 'G2-967') { const [g, r, c] = p; num(plan(g)[r][c]); return; } { const S = A('data-fm-seats').split(','); let m; if ((m = /^(\p{L}+) est plus près de la porte qu(?:e |’)(\p{L}+)/u.exec(rest))) { const d = (x) => { const [r, c] = seatOf(S, x); return Math.hypot((2 - r) * 70, c * 124 + 90); }; is(d(m[1]) < d(m[2]) ? 'vrai' : 'faux'); F(Math.abs(d(m[1]) - d(m[2])) > 60, 'too close to tell'); } else if ((m = /^(\p{L}+) est plus près de la fenêtre qu(?:e |’)(\p{L}+)/u.exec(rest))) { const a = seatOf(S, m[1]), b = seatOf(S, m[2]); is(a[1] > b[1] ? 'vrai' : 'faux'); F(a[1] !== b[1], 'the same column'); } else is({ 'Le coin lecture est à droite du tableau.': 'faux', 'Le lavabo est du côté de la porte.': 'faux' }[rest]); return; }
    case 'rangees': { const S = A('data-fm-seats').split(','), [a, b] = [p[0], p[1].split(':')[0]].map((x) => seatOf(S, x)[0]); num(a - b); F(a > b, 'nearer to the board'); return; }
    case 'robot': { const i = rest.indexOf('|'), [st, pr] = [rest.slice(0, i).split(':')[0], rest.slice(0, i).split(':')[1]], [x, y] = robot(st, pr), hit = rest.slice(i + 1).split(';').map((q) => q.split('=')).filter(([, c]) => c === `${x},${y}`); F(hit.length === 1 && hit[0][0] === K, `the robot stops at ${x},${y}`); return; }
    case 'pivot': { const [a, b] = rest, d = b === 'D' ? RT[a] : LT[a]; is({ N: 'vers le haut', S: 'vers le bas', E: 'vers la droite', O: 'vers la gauche' }[d]); return; }
    case 'chemin2': { const [st, pr] = rest.split(':'), say = (z) => z.split(' ').map((q) => (q === 'D' ? 'pivote à droite' : q === 'G' ? 'pivote à gauche' : `avance de ${q}`)).join(', '); is(say(pr)); const end = robot(st, pr); void end; F(opts.filter((o) => { const q = norm(o).split(', ').map((z) => (/droite/.test(z) ? 'D' : /gauche/.test(z) ? 'G' : /\d+/.exec(z)[0])).join(' '); return track(st, q) === track(st, pr); }).length === 1, 'another program walks the same way'); return; }
    case 'prog': { const [st, pr] = rest.split('|')[0].split(':'), i = Number(p[1]); const w = pr.split(' ').filter((x) => /\d/.test(x)); void w; is(pr.split(' ')[i]); return; }
    case 'arrivee': { const [st, pr] = p[0].split(':'), [x, y, d] = robot(st, pr); const V = A('data-fm-vs').split('|'), H = A('data-fm-hs').split('|'); void d; const nm = p[1] === 'v' ? V[x] : H[y]; F(norm(nm) === K.replace(/^(la |l’)/, ''), `${nm} expected`); return; }
    case 'ville': { const tw = A('data-fm-town').split('|').map(norm), V = A('data-fm-vs').split('|').map(norm), H = A('data-fm-hs').split('|').map(norm), nc = V.length + 1; const r = town(rest, tw, V, H, nc); F(r !== undefined, 'a question this gate does not know'); const b = (s) => s.replace(/^(la |l’|le )/, ''); if (r !== undefined) F(b(r) === b(K), `${r} expected`); return; }
    case 'couloir': { const U = A('data-fm-up').split(';').map((s) => norm(s.replace('- |', '').replace('-|', '').replace('|', ' ')).replace(/- /, '')), D = A('data-fm-down').split(';').map((s) => norm(s.replace('- |', '').replace('-|', '').replace('|', ' ')).replace(/- /, '')), bare = (s) => s.replace(/^(de l’|de la |du |des |le |la |les |l’)/, ''), find = (s) => { for (const [l, o] of [[U, D], [D, U]]) { const i = l.findIndex((x) => bare(x) === bare(s)); if (i >= 0) return [l, o, i]; } return null; }; let m, r; if ((m = /^En face (de la |de l’|des |du )(.*), il y a…$/.exec(rest))) { const f = find(m[2]); r = f && f[1][f[2]]; } else if ((m = /^Entre (.*) et (.*), il y a…$/.exec(rest))) { const a = find(m[1]), b = find(m[2]); r = a && b && a[0] === b[0] && Math.abs(a[2] - b[2]) === 2 ? a[0][(a[2] + b[2]) / 2] : null; } else if ((m = /La (\S+) porte à (gauche|droite) est celle…$/.exec(rest))) r = (m[2] === 'gauche' ? U : D)[['première', 'deuxième', 'troisième', 'quatrième', 'cinquième'].indexOf(m[1])]; else if (/Au bout du couloir, à gauche/.test(rest)) r = U[U.length - 1]; else if (/Au bout du couloir, à droite/.test(rest)) r = D[D.length - 1]; F(!!r && bare(r) === bare(K), `${r} is there`); return; }
    case 'blocs': num(n[0]); return;
    case 'cdu': { const m = nums(K); F(m[0] * 100 + m[1] * 10 + m[2] === n[0], 'hundreds, tens, ones'); return; }
    case 'plaques': { const s = rest.replace(/[[\]]/g, ''); F(line(s.replace(' timbres =', ' =').replace(/plaques?/, 'centaines').replace(/carnets? de 10|carnets?/, 'dizaines').replace(/timbres?$/, 'unités')), 'the parts make the number'); return; }
    case 'lots100': F(n[1] * 100 === n[0] - n[3] && n[3] < 100, 'hundreds and rest'); return;
    case 'rel': is(n[0] === n[1] ? 'égal à' : n[0] < n[1] ? 'inférieur à' : 'supérieur à'); return;
    case 'rel2': is(n[0] > n[1] ? 'supérieur' : n[0] < n[1] ? 'inférieur' : 'égal'); return;
    case 'entre': is(opts.map((o) => (nums(o)[0] > n[0] && nums(o)[0] < n[1] ? 1 : 0)).join('')); return;
    case 'cent': case 'mille': { const u = k === 'cent' ? 100 : 1000; F(n[0] % u === 0 && n[2] === n[0] + u && n[0] < n[1] && n[1] < n[2], 'the two borders'); return; }
    case 'devine2': { const hit = []; for (let x = 1; x <= 9999; x++) { const u = x % 10, d = Math.floor(x / 10) % 10; let m, y = true; if ((m = /compris entre (\d+) et (\d+)/.exec(rest)) && !(x > +m[1] && x < +m[2])) continue; if ((m = /supérieur à (\d+)/.exec(rest)) && !(x > +m[1])) continue; if ((m = /inférieur à (\d+)/.exec(rest)) && !(x < +m[1])) continue; if ((m = /unités est (\d)/.exec(rest)) && u !== +m[1]) continue; if ((m = /dizaines est (\d)/.exec(rest)) && d !== +m[1]) continue; if ((m = /centaines est (\d)/.exec(rest)) && Math.floor(x / 100) % 10 !== +m[1]) continue; if ((m = /(\d) dizaines? isolées? et (\d) unités? isolées?/.exec(rest)) && !(d === +m[1] && u === +m[2])) continue; if (/quatre chiffres pareils/.test(rest) && !(x > 999 && new Set(String(x)).size === 1)) continue; if (/trois chiffres pareils/.test(rest) && new Set(String(x)).size !== 1) continue; if (y) hit.push(x); } F(hit.length === 1 && hit[0] === Number(K), `numbers that fit: ${hit.slice(0, 4)}`); return; }
    case 'tous': { const l = nums(rest.slice(rest.indexOf(':'))); F(l.length === n[1] - n[0] - 1 && l.every((x, i) => x === n[0] + 1 + i), 'all numbers between'); return; }
    case 'course': { const [k0, l] = A('data-fm-riders').split(':'), nm = l.split(','), at = (x) => Number(k0) + nm.indexOf(x); let m; F((m = /^(\S+) est le \[(\d+)er?\] de la course/.exec(rest)) ? nm.includes(m[1]) && at(m[1]) === +m[2] : (m = /^Le (\d+)er? de la course s’appelle \[(\S+)\]/.exec(rest)) ? at(m[2]) === +m[1] : (m = /^Devant (\S+), il y a \[(\d+)\]/.exec(rest)) ? nm.includes(m[1]) && at(m[1]) - 1 === +m[2] : false, 'the rank in the race'); return; }
    case 'bande': { const b = A('data-fm-bar'), m = b.split(':'); void m; F(n.includes(Number(K)), 'numerator or denominator'); const B = $c.find('[data-fm-bar]').map((i, e) => $(e).attr('data-fm-bar')).get(); F(B.some((x) => x.startsWith(`${n[1]}:`)), 'the strip has as many parts as the denominator'); return; }
    case 'motfrac': { const m = /^(\d+)\/(\d+):(\d+) est le/.exec(rest); is(m[3] === m[1] ? 'numérateur' : 'dénominateur'); F(m[1] !== m[2], 'two equal numbers'); return; }
    case 'tarte': F(K === String(n[0] - n[1] - n[2]) || K === String(n[0]), 'what is left'); return;
    case 'jardin': num(n[1] / 2 + n[0]); return;
    case 'double': num(2 * n[0]); return;
    case 'moitie': num(n[0] / 2); return;
    case 'relier': { const [a, b] = K.split(' – '); F(!!b && (id === 'G3-171' || id === 'G2-163' ? same(val(a), val(b)) : [0.5, 2].includes(nums(a)[0] / nums(b)[0])), 'the two cards belong together'); return; }
    case 'dm': { const m = nums(rest); F(/double/.test(rest) ? (/^Le double/.test(rest) ? m[1] === 2 * m[0] : m[0] === 2 * m[1]) : (/^La moitié/.test(rest) ? m[0] === 2 * m[1] : m[1] === 2 * m[0]), 'double or half'); return; }
    case 'glisse': is(String(n[0] * 10)[$('[data-c3-item]').filter((i, e) => $(e).attr('data-fr-calc') === calc).index($it)]); return;
    case 'glisse2': { const [a, f, j] = rest.split('|').map(Number); is(String(a * f).padStart(4, '0')[j]); return; }
    case 'cmp': case 'cmpt': { const m = /^(.*?) \[([<>=])\] (.*)$/.exec(rest), a = val(m[1]), b = val(m[3]); is(a < b ? '<' : a > b ? '>' : '='); return; }
    case 'gkg': is(/cochon|vache|mouton|chien|élève|valise|vélo|pastèque|chat|sac|enfant|table|chaise|télévis|citrouille|cartable|bébé/.test(rest) ? 'kg' : 'g'); return;
    case 'poids': { const t = sum(rest.split('+').map(Number)); F(K === String(t) || K === String(Math.floor(t / 1000)) || K === String(t % 1000), `${t} g on the balance`); const on = $c.find('[data-fm-on]').length; void on; return; }
    case 'lourd': { const [g, w] = p.map((x) => x.split(',')); is(w[g.map(Number).indexOf(Math.max(...g.map(Number)))]); F(new Set(g).size === g.length, 'two alike'); return; }
    case 'poidspour': { const w = opts.map((o) => nums(o)[0]); num(Number(K)); F(sum(w.filter((_, i) => K[i] === '1')) === n[0], 'the weights make the mass'); return; }
    case 'pesees': { const l = rest.split(':')[0].split(',').map(Number), m = nums(rest.split(':')[1]); F(/différence/.test(rest) ? m[0] === Math.max(...l) - Math.min(...l) : m[0] === Math.max(...l) && m[1] === Math.min(...l), 'heaviest and lightest'); return; }
    case 'caisse': { const t = sum(n); F(K === String(Math.floor(t / 100)) || K === String(t % 100), `${t} c`); return; }
    case 'caisse0': num(sum(n)); return;
    case 'purses': { const [a, b] = p.map((x) => sum(x.split('+').map(Number))); F(a !== b && K.startsWith(a > b ? 'à gauche' : 'à droite') && val(/\((.*)\)/.exec(K)[1]) === Math.max(a, b), 'the richer purse'); return; }
    case 'payer': { const w = opts.map((o) => val(o)); F(sum(w.filter((_, i) => K[i] === '1')) === n[0], 'the coins make the price'); let c = 0; for (let m = 1; m < 1 << w.length; m++) if (sum(w.filter((_, i) => m >> i & 1)) === n[0]) c++; F(c === 1, `${c} ways to pay`); return; }
    case 'prix': F(same(val(K), n[0]) && opts.filter((o) => same(val(o), n[0])).length === 1, 'the price'); return;
    case 'fsa': case 'fas': { const s = SOL[p[0]], i = { 0: 0, 1: 1, 2: 2, f: 0, s: 1, a: 2 }[p[1]]; num(s[i]); return; }
    case 'fsa2': { const m = /^(Le|La) (cube|pavé|pyramide) a \[(\d+)\] (faces?|sommets?|arêtes?) de (plus|moins) que (?:le|la) (cube|pavé|pyramide)/.exec(rest); if (!F(!!m, 'the sentence')) return; const i = /^f/.test(m[4]) ? 0 : /^s/.test(m[4]) ? 1 : 2, d = SOL[m[2]][i] - SOL[m[6]][i]; F(d * (m[5] === 'plus' ? 1 : -1) === +m[3], 'the difference'); return; }
    case 'billet': F(val(K) === 100 * sum(n) && opts.length === 3, 'the note of the same value'); return;
    case 'echange': { const m = /(\d+) €, c’est .*? de (\d+) €/.exec(rest); num(Number(m[1]) / Number(m[2])); return; }
    case 'manqueuro': F(n[0] + n[2] === n[1], 'the euros that are missing'); return;
    case 'sacs': F($it.closest('.l2-card').find('[data-fm-bag]').length === n[0] && Number($it.closest('.l2-card').find('[data-fm-bag]').attr('data-fm-bag')) === n[1], 'the bags of the picture'); return;
    case 'parts': F(n[0] === n[1] * n[2] && Number(A('data-fm-loose')) === n[0], 'equal groups'); return;
    case 'rep': F(K === Array(n[0]).fill(n[1]).join(' + ') && opts.filter((o) => val(o) === n[0] * n[1]).length === 1, 'the repeated addition'); return;
    case 'dizu': F(n[0] + n[1] === 10 * n[2] + n[3] && n[3] < 10, 'one ten and ones'); return;
    case 'colonne': num(sum(n)); return;
    case 'cest': F(n[0] === n[1] + n[2], 'the whole and its parts'); return;
    case 'tetra': F(n.join() === (A('data-fm-solid') === 'penta' ? '6,10,6' : '4,6,4'), 'faces, edges, corners of the pyramid'); return;
    case 'motgeo': case 'motcercle': F({ segment: /De A à B, on trace/, milieu: /est à (\d+) cm de A et à \1 cm de B/, point: /petite croix/, centre: /Le point O/, rayon: /segment rouge/, 'diamètre': /segment bleu/, 'angle droit': /équerre/, sommet: /coin/, 'côté': /bord/ }[K].test(full), 'the word'); return;
    case 'angle': { const a = Number(A('data-fm-angle')); is(a === 90 ? 'angle droit' : a < 90 ? 'plus petit' : 'plus grand'); F(a === 90 || Math.abs(a - 90) >= 15, 'too close to a right angle'); return; }
    case 'figure': { const c = $c.find('[data-fm-corner]').length, t = $c.find('[data-fm-tick]').map((i, e) => $(e).attr('data-fm-tick')).get(); is(rest === 'cercle' ? ($c.find('[data-fm-figure] circle').length && !$c.find('[data-fm-figure] polygon').length ? 'cercle' : '?') : ptsOf($c) === 3 ? (c ? 'triangle rectangle' : 'triangle') : c === 0 && t.length === 4 ? 'losange' : c === 1 && t.length < 4 ? 'triangle rectangle' : c >= 1 && t.length === 4 && new Set(t).size === 1 ? 'carré' : 'rectangle'); return; }
    case 'prop': F(/^Le carré/.test(rest) ? n.join() === '4,4' : /^Le rectangle/.test(rest) ? n[0] === 4 : n[0] === 1, 'right angles and sides'); return;
    case 'codage': num(n[0]); return;
    case 'codage4': F(n[n.length - 1] === 4 * n[0], 'four equal sides'); return;
    case 'iso': F(n[2] === 2 * n[0] + n[1], 'two equal sides and the third'); return;
    case 'rubans': { const l = rest.split(':')[0].split(',').map(Number), m = nums(rest.split(':')[1]); F(m[0] === Math.max(...l) && m[1] === Math.min(...l), 'longest and shortest'); return; }
    case 'duree': case 'duree1': { const d = n[1] - n[0], u = /\[\d+\] h/.test(rest) && !/min/.test(rest) ? 60 : 1; F(/\[/.test(rest) ? val(/:(.*)$/.exec(rest)[1]) === d : Number(K) === d, `${d} minutes`); void u; return; }
    case 'duree2': F(val(/:(.*)$/.exec(rest)[1]) === n[0], `${n[0]} minutes`); return;
    case 'fin': F(val(K.replace(/^(\d+) h (\d+)$/, '$1 h $2 min').replace(/h$/, 'h')) === n[0] + n[1], `${n[0] + n[1]} minutes after midnight`); return;
    case 'pave': { const [a, b, c] = rest.split(':')[0].split('x').map(Number), m = nums(rest.slice(rest.indexOf(':'))); F(/étages/.test(rest) ? m[0] === a * b && m[1] === c : m[m.length - 1] === a * b * c, 'layers'); return; }
    case 'troue': { const [a, b, c] = rest.split(':')[0].split('x').map(Number), m = nums(rest.split(':')[1]); F(m[0] === a * b * c && m[1] < m[0] && m[1] >= m[0] - 4, 'the full cuboid and what is left'); return; }
    case 'plan2': is(p[0]); F(new Set(opts).size === opts.length, 'a plan twice'); return;
    case 'lettres': num(wordsToN(rest)); return;
    case 'etiquette': { const g = (o) => { const q = norm(o); if (/-/.test(q) || !/\d/.test(q)) return wordsToN(q); return val(q); }; is(opts.map((o) => (same(g(o), n[0]) ? 0 : 1)).join('')); F(K.split('1').length === 2, 'one wrong label'); return; }
    case 'trier': { const l = rest.split(':')[0].split(',').map(Number), m = nums(rest.split(':')[1]), up = /</.test(rest); F(m.length === l.length && m.every((x, i) => l.includes(x) && (!i || (up ? x > m[i - 1] : x < m[i - 1]))), 'in order'); return; }
    case 'avap': F(n[0] === n[1] - 1 && n[2] === n[1] + 1, 'before and after'); return;
    case 'chiffres': { const d = rest.split(':')[0].split(''), v = nums(rest.slice(rest.indexOf(':') + 1))[0], all = /petit/.test(rest) ? d.slice().sort() : d.slice().sort().reverse(); F(v === +all.join(''), 'smallest or largest'); return; }
    case 'x8': for (const o of opts) { const m = /^le double de (\d+) × (\d+)$/.exec(norm(o)), v = m ? 2 * m[1] * m[2] : val(o); F((v === 8 * n[0]) === (norm(o) === K), `« ${norm(o)} »`); } return;
    case 'mesurecm': num(Math.floor(n[0] / 10)); return;
    case 'mesuremm': num(n[0] % 10); return;
    case 'unitephrase': F({ 'Le trajet en voiture de Lille à Lyon : 690': 'km', 'La hauteur d’une bouteille : 30': 'cm', 'L’épaisseur de la mine d’un crayon : 2': 'mm', 'La longueur d’un autobus : 12': 'm', 'La hauteur d’une montagne : 2500': 'm', 'La largeur d’une main d’enfant : 6': 'cm', 'Une pomme pèse 150': 'g', 'Un chat pèse 4': 'kg', 'Un biscuit pèse 8': 'g', 'Une chaise pèse 3': 'kg', 'Une lettre pèse 20': 'g', 'Un chien pèse 18': 'kg' }[rest.replace(/ \[.*$/, '')] === K, 'the unit'); return;
    case 'perim': { const v = perim(pt(raw)); num(v); return; }
    case 'plusper': { const [a, b] = raw.split('|').map((x) => perim(pt(x))); is(a > b ? 'A' : 'B'); F(Math.abs(a - b) > 0.8, `the two outlines differ by ${Math.abs(a - b).toFixed(1)} cm only`); return; }
    case 'grad': { num(n[0]); const f = Number($c.find('[data-fm-vessel]').attr('data-fm-fill')); F(same(f, 10 * n[0]), `the jug is drawn at ${f} %`); return; }
    case 'manque': num(100 - 10 * n[0]); return;
    case 'somme2': F(same(Number(K.replace(',', '.')) * 100, n[0] + n[1]), 'the sum'); return;
    case 'diff2': F(same(Number(K.replace(',', '.')) * 100, n[0] - n[1]), 'the difference'); return;
    case 'courses': F(same(Number(K.replace(',', '.')) * 100, sum(n)), 'the total'); return;
    case 'diam': F(n[1] === 2 * n[0], 'twice the radius'); return;
    case 'etape': num(n[0] + 1); return;
    case 'case': case 'max': case 'min': case 'ligne': case 'trou3': case 'total': case 'texte': case 'textett': { const T = grid2($, $it, rows); F(!!T, 'no table'); if (!T) return; const v = T(k, rest); F(v === undefined || String(v) === K, `${v} in the table`); F(v !== undefined, 'a cell this gate cannot read'); return; }
    case 'egaltous': is(opts.map((o) => (val(o) === n[0] ? 1 : 0)).join('')); return;
    case 'prod': num(n[0] * n[1]); return;
    case 'partiel': num(n[0] * n[1]); return;
    case 'ordre': return;
    case 'foisplus': F(/plus/.test(rest) ? n[2] === n[0] * n[1] : n[2] * n[0] === n[1], 'times as many'); return;
    case 'plusfois': F(/fois plus/.test(rest) ? n[2] === n[0] * n[1] : /fois moins/.test(rest) ? n[2] * n[0] === n[1] : /de plus/.test(rest) ? n[2] === n[0] + n[1] : n[2] === n[1] - n[0], 'more or times'); return;
    case 'combi': { const m = nums(rest.slice(rest.indexOf(':'))); F(/titres/.test(rest) ? m[0] === n[0] && m[1] === n[1] : m[0] === n[0] && m[1] === n[1] && m[2] === n[0] * n[1] && m[3] === m[2], 'rows, columns, product'); return; }
    case 'deuxch': { const [d, q] = rest.split(':')[0].split('|'), l = d.split(''), w = l.flatMap((a) => l.filter((b) => q === '1' || b !== a).map((b) => a + b)); num(w.length); return; }
    case 'route': { const D = A('data-fm-route').split(',').map(Number), [a, b] = [n[0], Number(p[1].split(':')[0])]; F(nums(p[1].slice(p[1].indexOf(':')))[0] === sum(D.slice(a, b + 1)), 'the sum of the ways'); return; }
    case 'pailles': F(n[0] + n[1] === 12, 'twelve sticks in all'); return;
    case 'carres6': F(n.every((x, i) => i % 2 === 0 || x === 6 * n[i - 1]), 'six squares for each cube'); return;
    case 'de7': num(7 - n[0]); return;
    case 'patronpave': is('patron juste'); return;
    case 'voc': is(n[3] === n[2] ? (/ \+ /.test(rest) ? 'la somme' : 'la différence') : n[3] === n[0] || n[3] === n[1] ? 'un terme' : 'x'); return;
    case 'phrase': { const m = n; if (/^(La|Quelle est la) (somme de|différence entre)/.test(rest)) F(m[2] === (/somme/.test(rest) ? m[0] + m[1] : m[0] - m[1]), 'sum or difference'); else if (/^Une somme a deux termes/.test(rest)) F(m[2] === m[0] + m[1], 'sum'); else if (/^La somme est/.test(rest)) F(m[0] === m[1] + m[2], 'the other term'); else if (/^La différence est/.test(rest)) F(m[0] === m[1] - m[2], 'the other term'); else F(false, 'a sentence this gate does not know'); return; }
    case 'sd': { const m = nums(rest.slice(rest.indexOf(':'))); F(m[0] + m[1] === n[0] && m[0] - m[1] === n[1], 'sum and difference'); return; }
    default: F(false, 'a kind of question this gate does not know');
  }
}
/** the two-way table of G3-183 read from the page: the printed cells and the keys together */
function grid2($, $it, rows) {
  const R = [], tb = $it.closest('[data-fm-table]').length ? $it.closest('[data-fm-table]') : $('[data-fm-table]').first(); if (!tb.length) return null; tb.children('div').each((i, r) => R.push($(r).children('div').map((j, c) => { const b = $(c).find('[data-c3-key]').first(); return norm(b.length ? b.attr('data-c3-key') : $(c).text()); }).get()));
  void rows; const N = R.slice(1).map((r) => r.slice(1).map(Number));
  return (k, a) => { const q = a.split('|').map(Number); if (k === 'case' || k === 'trou3') { const v = N[q[0]] && N[q[0]][q[1]]; if (k === 'case') return v; const row = N[q[0]], tot = row[row.length - 1]; return tot - sum(row.slice(0, -1).filter((_, j) => j !== q[1])); }
    if (k === 'max') { const r = N[q[0]]; return R[0][1 + r.indexOf(Math.max(...r))]; } if (k === 'min') { const c = N.map((r) => r[q[0]]); return R[1 + c.indexOf(Math.min(...c))][0]; }
    if (k === 'ligne') return sum(N[Number(a.split(':')[0])]); if (k === 'total') { if (a === 't') return sum(N.slice(0, -1).map((r) => r[r.length - 1])); const r = N[Number(a.slice(1))]; return sum(r.slice(0, -1)); }
    const t = norm($('.fr-p').filter((i, e) => /\d+.*\d+.*\d+/.test($(e).text())).first().text()), m = nums(t); if (m.length < 3) return undefined; const M = [[m[0], m[1]], [m[0] + m[m.length - 1], m[1]]], i = a[0], j = a[1]; if (k === 'textett') return sum(M.flat()); const pick = (r) => (j === 't' ? sum(r) : r[+j]); return i === 't' ? pick([M[0][0] + M[1][0], M[0][1] + M[1][1]]) : pick(M[+i]); };
}

/* ------------------------------------------------ one page */
const TYPO = [[/[^\u00a0\u202f\s?!«(…][?!]/, 'no space before ? or !'], [/[^\s?!«(…][ ][?!;:]/, 'a space that can break before ? ! ; :'], [/['"]/, 'a straight quote'], [/« \S|\S »/, 'a space that can break inside « »'], [/\.\.\./, 'three full stops'], [/(^|[^\d,.\u202fE])1[ \u00a0](?!fois|bras)[\p{Ll}’-]{3,}s([^\p{L}]|$)/u, '1 with a plural'], [/(^|[\s«])(de|la|le|ne|je|se|que) (?!onze|oui|un\b|une\b)[aeiouéèêàâ][\p{Ll}]{2,}/u, 'a missing apostrophe'], [/\d [€%]/, 'a space that can break before €'], [/(^|[^\d,])\d{5,}|(^|[^\d.,])\d{4}(?![\d.,])/, 'a number of four figures without its thin space']];
const FORBID = /(^|[^a-zàâéèêëîïôùûçœ])(chattes?|pipes?)(?![a-zàâéèêëîïôùûçœ])/i, LIMIT = { K: 30, G1: 100, G2: 1000, G3: 10000 };
/** exercises done with the pencil only: the teacher page says what to look for */
const gradeOf = (id) => id.split('-')[0];
function checkPage(id, lv, v, html, extra, T) {
  const where = `${id} L${lv} v${v}`, $ = cheerio.load(html, null, false); ok($('[data-dk]').length === 1, `${where}: no page root`); ok(!$('[data-s1-slot]').length, `${where}: an open picture slot`);
  const c0 = $.root().clone(); c0.find('style').remove(); const all = norm(c0.text() + ' ' + $('[data-c3-opt]').map((i, e) => $(e).attr('data-c3-opt')).get().join(' ')); ok(!FORBID.test(all), `${where}: forbidden word`);
  ok(!/undefined|NaN|\[object|\{[A-Z]+\}|\*\*/.test(html.replace(/<style[\s\S]*?<\/style>/g, '')), `${where}: broken text`); ok(!/\[[^\]]*\]/.test(all.replace(/\[[A-Z]{2}\]/g, '')), `${where}: an answer in brackets`);
  $('.fr-t, .fr-p, svg text').each((i, e) => { if ($(e).find('.fr-t, .fr-p').length) return; const s = $(e).text().replace(/[\u00ad\u2060]/g, '').replace(/\n/g, ' '); if (!s.trim()) return; const m = TYPO.find(([re]) => re.test(s)); ok(!m, `${where}: ${m && m[1]}: ${m && s.slice(0, 60)}`); });
  const g = gradeOf(id), txt = c0.find('.fr-t, .fr-p').map((i, e) => ($(e).find('.fr-t, .fr-p').length ? '' : $(e).text())).get().join(' | '); for (const x of (txt.replace(/\u202f/g, '').match(/\d+/g) || [])) if (Number(x) > LIMIT[g]) { ok(false, `${where}: ${x} is beyond ${LIMIT[g]}`); break; }
  if (g === 'K' || g === 'G1') ok(!/[×÷]/.test(txt), `${where}: × or ÷ in ${g}`); if (g === 'G2') ok(!/÷/.test(txt), `${where}: ÷ in CE1`);
  const items = $('[data-c3-item]'), keys = [], sig = new Set(), pos = {}, rows = items.map((i, e) => $(e).attr('data-fr-calc') || '').get(); ok(items.length >= 1 || $('[data-lc-open], [data-fr-seyes]').length > 0, `${where}: nothing to do`);
  items.each((i, it) => {
    const $it = $(it), key = $it.attr('data-c3-key'), calc = $it.attr('data-fr-calc') || '', fam0 = calc.split(':')[0]; keys.push(calc + '=' + key); if (!ok(key !== undefined && key !== '', `${where}: an item without a key (${calc})`)) return;
    const o = $it.find('[data-c3-opt]').map((j, x) => $(x).attr('data-c3-opt')).get(), right = $it.find('[data-c3-right="1"]'), multi = $it.attr('data-c3-multi') !== undefined;
    if (o.length && !multi) {
      ok(right.length === 1, `${where}: ${right.length} right options (${calc})`); ok(new Set(o.map((x) => norm(x).toLowerCase())).size === o.length, `${where}: an option twice: ${o.join(' | ')}`); ok(norm(right.attr('data-c3-opt')) === norm(key), `${where}: the key ${key} is not the right option (${calc})`);
      if (o.length > 1) { const q = o.map(norm).indexOf(norm(key)); (pos[fam0 + o.length] = pos[fam0 + o.length] || []).push(q); if (T) { const fam = `${id}|${lv}|${fam0}|${o.length}`, a = (T.pos[fam] = T.pos[fam] || Array(o.length).fill(0)); a[q]++; (T.sets[fam] = T.sets[fam] || new Set()).add(o.join('|')); const z = (T.len[fam] = T.len[fam] || [0, 0]); z[1]++; if (o.filter((x) => x.length >= key.length).length === 1) z[0]++; } }
    } else if (o.length) ok(right.length >= 1 && right.length < o.length && right.length === key.split('1').length - 1, `${where}: ${right.length} of ${o.length} right (${calc})`);
    if (o.length || fam0 === 'pb') { const s = calc + '|' + o.slice().sort().join('|') + '|' + norm($it.closest('.l2-card').text()) + ($it.closest('.l2-card').find('svg').first().html() || ''); ok(!sig.has(s), `${where}: the same item twice (${norm(calc)})`); sig.add(s); }
    ok(!/(^|[^\d,])\[1\][ \u00a0](?!fois)\p{Ll}{3,}s([^\p{L}]|$)/u.test(calc), `${where}: 1 with a plural in ${norm(calc)}`);
    try { keyCheck(where, id, calc, key, o, $it, $, rows); } catch (e) { ok(false, `${where}: ${norm(calc)}: the gate stops: ${e.message}`); }
  });
  const x = norm(cheerio.load((extra || []).map((p) => p.bodyHtml).join(' '), null, false).root().text()); ok(x.length > 80, `${where}: no teacher page`); if (items.length) ok(/Corrigé/.test(x), `${where}: teacher page without the key`);
  ok(!/undefined|NaN|\[object|\{[A-Z]+\}|\*\*/.test(x), `${where}: broken text on the teacher page`); { const p1 = /(^|[^\d,.E])1 (?!fois|bras|sous|dans)\p{Ll}{3,}s(?!\p{L})/u.exec(x); ok(!p1, `${where}: 1 with a plural on the teacher page: ${p1 && p1[0]}`); }
  // an answer written before its letter was drawn stands under the letter of the row above
  for (const e of (((/Corrigé(.*?)(?:Ce qui compte|Conseil|$)/.exec(x) || [])[1]) || '').split(/(?=Exercice \d : )/)) { const l = e.replace(/^\s*Exercice \d : /, '').split(' · ').map((q) => /^\s*([a-l]\)|(rond|carré|triangle|étoile|losange) :)/.test(q)); ok(l.every(Boolean) || !l.some(Boolean), `${where}: the key has an answer without its letter: ${e.trim().slice(0, 60)}`); }
  return { keys, pos };
}
/* ------------------------------------------------ the seven checks of the native review (22 Dec) */
const VOWNAME = /(^|[\s«(])(de|que|ne|se|jusque|lorsque|puisque) (?=[AEIOUÉÈÊÎ]\p{Ll})/u, CALCOLON = /[+−×÷=]\s?\d[\d\s\u202f,]*\s?:(?!\d)/u;
const plainNums = (s) => (s.replace(/(\d)[\u202f\u00a0](?=\d{3}(?!\d))/g, '$1').match(/\d+(?:,\d+)?/g) || []);
const leafs = ($, root) => $(root).find('*').addBack().contents().filter((i, e) => e.type === 'text' && !$(e).closest('style').length).get();
/** words of a level line and what the page must have for them */
const LINE = [
  [/vrai|faux/i, ($, t) => /vrai/.test(t)], [/(?<!\p{L})relie/iu, ($, t) => /relie/i.test(t)], [/tableau/i, ($, t, h) => /data-fm-table|tableau/i.test(h)], [/horloge/i, ($, t) => /horloge/i.test(t)], [/problème|résou/i, ($, t) => /\?/.test(t)],
  [/durée|heure de fin/i, ($, t) => /(combien de temps|durée|\d h|finit)/i.test(t)], [/(?<!\p{L})rang/iu, ($, t) => /range|rang|numérote|écris 1 |\d(e|er|re)\b/i.test(t)], [/poids/i, ($, t) => /poids|pesée|balance/i.test(t)], [/(?<!\p{L})recul/iu, ($, t) => /recul|en arrière/i.test(t)],
  [/déplacement|(?<!\p{L})chemin/iu, ($, t) => /avance|pivote|chemin|tourne/i.test(t)], [/corrige/i, ($, t) => /corrige|fausse/i.test(t)], [/(?<!\p{L})place/iu, ($, t) => /place|repérer|écris son nom/i.test(t)], [/(?<!\p{L})trace/iu, ($, t) => /trace|dessine|termine|avec ta règle/i.test(t)], [/prolonge|continue/i, ($, t) => /continue|prolonge|avance de/i.test(t)],
  [/compare/i, ($, t) => /compar|<|plus (?:grand|lourd|long|court|cher|petit|de|élevé)|le plus|autant|on (?:en )?a ajouté/i.test(t)], [/choisis/i, ($, t) => $('[data-c3-opt]').length > 0 || /choisis| ou /i.test(t)], [/mesure/i, ($, t) => /mesure/i.test(t)], [/équerre/i, ($, t) => /équerre/i.test(t)], [/dessine/i, ($, t) => /dessine/i.test(t)], [/colorie/i, ($, t) => /colori/i.test(t)], [/estime/i, ($, t) => /estim|à peu près|environ|repère/i.test(t)], [/phrase/i, ($, t) => /\p{L}{3,} [^|]*…|\p{L}{3,} \p{L}+/u.test(t)], [/lettre/i, ($, t) => /lettre/i.test(t)], [/fraction/i, ($, t) => /fraction|\d/.test(t)], [/indice|devin/i, ($, t) => /je suis|suis-je|devin|indice/i.test(t)],
];
/** a number of a tip that is not printed on the copy must follow from numbers that are: a sum, a product, a rounding, tens and hundreds in it */
const ROUND = [0, 1, 2, 3, 5, 10, 60, 100, 1000];
function derived(n0, tip, have, leaf) {
  const N = (s) => Number(String(s).replace(',', '.')), n = N(n0); if (ROUND.includes(n)) return true;
  const pairs = (l) => l.some((a, i) => l.some((b, j) => (i !== j || a <= 1000) && [a + b, a - b, a * b].some((x) => Math.abs(x - n) < 1e-9)));
  const T0 = plainNums(tip); let known = T0.filter((x) => have.has(x)).map(N); for (let k = 0; k < 3; k++) known = [...new Set([...known, ...T0.map(N).filter((x) => ROUND.includes(x) || [...known, ...ROUND].some((a) => [...known, ...ROUND].some((b) => (known.includes(a) || known.includes(b)) && [a + b, a - b, a * b, b ? a / b : 0].some((y) => Math.abs(y - x) < 1e-9))) || known.some((a) => [10, 100, 1000].some((d) => Math.floor(a / d) === x || Math.round(a / d) * d === x || Math.ceil(a / d) * d === x) || Math.ceil(a) === x || Math.floor(a) === x))])];
  return known.includes(n) || leaf.some((s) => { const l = plainNums(s).map(N); return l.length > 1 && l.length < 5 && pairs(l); });
}
function reviewChecks(id, lv, v, html, extra, keys, line) {
  const $ = cheerio.load(html, null, false), out = [], secs = $('.fm-s').toArray();
  // 1. an answer that is printed further on
  const body = norm($('[data-dk]').clone().find('style').remove().end().text()), flat = (s) => norm(s).replace(/\s/g, '');
  $('[data-c3-item]').each((i, e) => { const calc = $(e).attr('data-fr-calc') || '', key = $(e).attr('data-c3-key') || ''; if ($(e).find('[data-c3-opt]').length) return;
    const line1 = calc.replace(/^[a-z0-9]+:/i, '').split('|')[0]; if (/\[/.test(line1) && /=/.test(line1) && !/ (le|la|les|une?) /.test(line1)) { const f = flat(line1.replace(/[[\]]/g, '')); if (f.length > 4 && flat($('.fr-t').map((j, x) => ($(x).children().length ? '' : $(x).text() + '|')).get().join('')).includes(f)) out.push(`printed elsewhere: ${norm(line1)}`); }
    const kn = plainNums(key); if (kn.length !== 1 || kn[0].length < 2 || kn[0] === '10' || !/^[\d\s\u202f,]+$/.test(key)) return;
    const card = $(e).closest('.l2-card'); if (!card.length) return; const all = card.find('*').addBack().contents().toArray(), at = all.findIndex((x) => $(x).closest('[data-c3-item]').is($(e))); let near = 0;
    const nodes = []; const walk = (x) => { if (x === e) { nodes.push('@'); return; } if (x.type === 'text') { nodes.push(x.data); return; } if (x.name === 'style' || x.name === 'svg') return; (x.children || []).forEach(walk); }; walk(card[0]); void all; void at; void near;
    const p = nodes.indexOf('@'); const after = nodes.slice(p + 1).join(' '), before = nodes.slice(0, p).join(' '); if (p >= 0 && plainNums(after).includes(kn[0]) && !plainNums(before).includes(kn[0]) && !/^(rang|chiffre|cmp)/.test(calc)) out.push(`printed further on in the same card: ${kn[0]} (${norm(calc).slice(0, 60)})`); });
  // 3. keys of the teacher = boxes of the child
  const perSec = secs.map((s) => { const items = $(s).find('[data-c3-item]').toArray(), g = new Set(); items.forEach((e) => { const o = $(e).closest('[data-fm-onekey]'), f = $(e).closest('[data-fm-frac]'); g.add(o.length ? o[0] : f.length ? f[0] : e); }); return g.size; });
  const kSec = secs.map((s, i) => (keys || []).filter((k) => parseInt(k[0], 10) === i + 1).length); if (perSec.join() !== kSec.join()) out.push(`keys and boxes: ${kSec.join('+')} keys, ${perSec.join('+')} answers`);
  // 8. an exercise whose answers are all the same, a row to put in order that already stands in order
  secs.forEach((s, i) => { const k = $(s).find('[data-c3-item]').map((j, e) => $(e).attr('data-c3-key')).get(); if (k.length > 2 && new Set(k).size === 1) out.push(`exercise ${i + 1}: every answer is « ${k[0]} »`); if (/^1\|2\|3(\|4)*$/.test(k.join('|'))) out.push(`exercise ${i + 1}: already in order`); });
  // 9. the same calculation asked twice on a page (the first answer gives the second); G1-907 level 1 builds 50 − 7 on 10 − 7 on purpose, two stories may share a step
  if (!['G1-907', 'G1-908', 'G2-159'].includes(id)) { const seen = {}; $('[data-fr-whole]').each((i, e) => { const k = norm($(e).attr('data-fr-whole')), a = /^(\S+) ([+−×÷]) (\S+) = .*?(\S+)$/.exec(k), b = a ? null : /^(\S+) = (\S+) ([+−×÷]) (\S+)$/.exec(k), q = a ? a.slice(1) : b ? [b[2], b[3], b[4], b[1]] : null; if (!q || /^[12]$/.test(q[2])) return; const w = q.join(' '); if (seen[w]) out.push(`the same calculation twice: ${w}`); seen[w] = 1; }); }
  // 10. a calculation of the page that its own example already does
  { const ex = ` ${norm($('.fr-p[data-fr-read]').filter((i, e) => !$(e).closest('.fm-s').length).map((i, e) => $(e).text()).get().join(' '))} `; $('[data-fr-calc]').each((i, e) => { const m = /^(?:eq|pb):\[?(\d+)\]?(?: €)? ([+−×÷]) \[?(\d+)\]?(?![\d,])/.exec(norm($(e).attr('data-fr-calc')).replace(/(\d) (?=\d{3})/g, '$1')); if (m && new RegExp(`${/[×÷]/.test(m[2]) ? '[^\\d,×÷]' : '[^\\d,+−×÷]'} ${m[1]} ${m[2] === '+' ? '[+]' : m[2]} ${m[3]} (?!${/[×÷]/.test(m[2]) ? '[×÷]' : '[+−×÷]'})`).test(ex)) out.push(`the example already does ${m[1]} ${m[2]} ${m[3]}`); }); }
  // 5, 6
  const x = norm(cheerio.load((extra || []).map((p) => p.bodyHtml).join(' '), null, false).root().text()), leaf = $('.fr-t, .fr-p').map((i, e) => ($(e).find('.fr-t, .fr-p').length ? '' : $(e).text())).get();
  for (const s of leaf.concat(x)) { if (CALCOLON.test(s)) out.push(`a colon after a calculation: ${s.match(CALCOLON)[0]}`); const m = VOWNAME.exec(s); if (m) out.push(`elision before a name: ${s.substr(m.index, 24)}`); }
  // 7
  const tip = ((/Conseil(.*?)(?:Corrigé|Ce qui compte|Objectif de|$)/.exec(x) || [])[1] || ''), have = new Set(plainNums(leaf.join(' | ') + ' | ' + $('svg text').map((i, e) => $(e).text()).get().join(' | ') + ' | ' + (keys || []).map((k) => k[1]).join(' | ') + ' | ' + $('[data-c3-opt]').map((i, e) => $(e).attr('data-c3-opt')).get().join(' | ')));
  const bad = plainNums(tip.replace(/(à peu près|environ) [\d\s]+|\d+ minutes environ/g, '')).filter((n) => !have.has(n) && !derived(n, tip, have, leaf)); if (bad.length) out.push(`tip with numbers that are not on the copy: ${bad.join(', ')} « ${tip.trim().slice(0, 90)} »`);
  // 4
  if (line) for (const [re, f] of LINE) if (re.test(line) && !f($, body, html)) out.push(`the level line says « ${line} », nothing on the page for ${re}`);
  return out;
}
/** 2. one order of answers on every copy: the keys of each exercise, copy by copy */
const secKeys = (html) => { const $ = cheerio.load(html, null, false); return $('.fm-s').toArray().map((s) => $(s).find('[data-c3-item]').map((i, e) => $(e).attr('data-c3-key')).get().join('|')); };
const frozen = (l) => (l[0] || []).map((k, i) => (k && k.includes('|') && l.every((c) => c[i] === k) ? `exercise ${i + 1}: ${k.slice(0, 60)}` : '')).filter(Boolean);
const levelLine = (id, lv) => { const s = withLevelInstruction(resolveStrings(id, 'fr', types[id]), id, lv, 'fr'); return s.instruction || ''; };
const build = (id, lv, v) => (types[id] || loadType(id)).build({ theme: null, difficulty: lv, locale: 'fr', unit: null }, { rng: makeRng(instanceSeed({ typeId: id, theme: null, difficulty: lv, seedEpoch: 1, variant: v, unit: null })), variant: v, seedVariant: v });
/** labels that always stand in the same order (vrai / faux, units from small to large, positions of a strip): the place says nothing */
const fixedSet = (T, f) => T.sets && T.sets[f] && T.sets[f].size === 1;
function tells(T) {
  for (const [f, p] of Object.entries(T.pos)) { const s = p.reduce((a, b) => a + b, 0); if (s < 200) continue; const m = Math.max(...p) / s, z = Math.min(...p) / s; ok(m < 1.6 / p.length && z > 0.4 / p.length, `tell: the right option of ${f} stands at ${p.map((x) => Math.round(100 * x / s) + ' %').join(' / ')}`); }
  for (const [f, [a, b]] of Object.entries(T.len)) if (b >= 200 && !fixedSet(T, f)) ok(a / b <= 0.67, `tell: in ${f} the right option is the only longest in ${Math.round(100 * a / b)} %`);
}
const sameOrder = (a, b) => Object.keys(a.pos).filter((f) => a.pos[f].length >= 4 && b.pos[f] && a.pos[f].join() === b.pos[f].join());

/* ------------------------------------------------ 5. poisons */
/** runs a check with its faults collected instead of counted */
const judge = (f) => { sink = []; try { f(); } finally { const s = sink; sink = null; return s; } }; // eslint-disable-line no-unsafe-finally
const bump = (k) => { const m = /\d+(?=\D*$)/.exec(k); return m ? k.slice(0, m.index) + (Number(m[0].replace(/\D/g, '')) + 1) + k.slice(m.index + m[0].length) : k === 'oui' ? 'non' : k + 'x'; };
function poisons() {
  let n = 0, missed = 0; const want = (name, l, re) => { n++; if (!l.length || (re && !l.some((m) => re.test(m)))) { missed++; ok(false, `poison not caught: ${name}${l.length ? ' (' + l[0].slice(0, 80) + ')' : ''}`); } };
  const kinds = new Set();
  for (const id of IDS) for (const lv of [1, 2, 3]) for (let v = 1; v <= 5; v++) {
    const r = build(id, lv, v), $ = cheerio.load(r.bodyHtml, null, false), list = $('[data-c3-item]').toArray();
    list.forEach((e, i) => { const calc = $(e).attr('data-fr-calc') || '', kind = calc.split(':')[0], o0 = $(e).find('[data-c3-opt]').length, tag = `${id}|${kind}|${o0 > 0}`; if (kinds.has(tag) || kinds.size > 5000) return; kinds.add(tag);
      const $2 = cheerio.load(r.bodyHtml, null, false), it = $2('[data-c3-item]').eq(i), key = it.attr('data-c3-key'), o = it.find('[data-c3-opt]');
      if (o.length && it.attr('data-c3-multi') === undefined) { const w = o.filter((j, x) => $2(x).attr('data-c3-right') !== '1').first(); o.filter((j, x) => $2(x).attr('data-c3-right') === '1').attr('data-c3-right', '0'); w.attr('data-c3-right', '1'); it.attr('data-c3-key', w.attr('data-c3-opt')); if (calc.includes(`[${key}]`)) it.attr('data-fr-calc', calc.replace(`[${key}]`, `[${w.attr('data-c3-opt')}]`)); }
      else if (o.length) { const b = key.split(''), a = b.indexOf('1'), z = b.indexOf('0'); b[a] = '0'; b[z] = '1'; it.attr('data-c3-key', b.join('')); $2(o[a]).attr('data-c3-right', '0'); $2(o[z]).attr('data-c3-right', '1'); }
      else { const k2 = bump(key); it.attr('data-c3-key', k2); if (calc.includes(`[${key}]`)) it.attr('data-fr-calc', calc.replace(`[${key}]`, `[${k2}]`)); }
      want(`wrong key of ${norm(calc)} (${id} L${lv} v${v})`, judge(() => checkPage(id, lv, v, $2.html(), r.extraPages, null)), / key « |the gate stops/); });
    if (v === 1) { const l = judge(() => checkPage(id, lv, v, r.bodyHtml, r.extraPages, null)); n++; if (l.length) { missed++; ok(false, `clean control ${id} L${lv}: ${l[0]}`); } }
  }
  const base = IDS.includes('G1-909') ? ['G1-909', 1] : [IDS[0], 1], r0 = build(base[0], base[1], 1), H = r0.bodyHtml, on = (name, h, re, ex = r0.extraPages, id = base[0]) => want(name, judge(() => checkPage(id, base[1], 1, h, ex, null)), re), put = (s) => H.replace(/<\/div>\s*$/, `<span class="fr-t">${s}</span></div>`);
  for (const [s, re] of [['Où est-il?', /no space before/], ['Où est-il ?', /can break before \? !/], ["l'arbre", /straight quote/], ['« oui »', /inside « »/], ['Attends...', /three full stops/], ['5 €', /before €/], ['1234', /thin space/], ['Combien de élèves', /apostrophe/], ['1 jetons', /1 with a plural/], ['une pipe', /forbidden/], ['undefined', /broken text/], ['un [mot]', /in brackets/], ['101', /beyond 100/], ['3\u00a0×\u00a02', /× or ÷/]]) on(`text « ${s} »`, put(s), re);
  on('1 with a plural on the teacher page', H, /1 with a plural on the teacher/, r0.extraPages.map((p) => ({ ...p, bodyHtml: p.bodyHtml.replace(/Conseil/, 'Conseil 1 groupes ') })));
  on('no teacher page', H, /no teacher page/, []); on('key moved by one letter', H, /without its letter/, r0.extraPages.map((p) => ({ ...p, bodyHtml: p.bodyHtml.replace(/a\)\s/, '') }))); on('open slot', put('<b data-s1-slot="x"></b>'), /open picture slot/);
  { const $ = cheerio.load(H, null, false), it = $('[data-c3-item]').filter((i, e) => $(e).find('[data-c3-opt]').length > 1).first(), o = it.find('[data-c3-opt]'); o.attr('data-c3-right', '1'); on('two right options', $.html(), /right options/); }
  { const $ = cheerio.load(H, null, false), o = $('[data-c3-item]').filter((i, e) => $(e).find('[data-c3-opt]').length > 1).first().find('[data-c3-opt]'); o.eq(0).attr('data-c3-opt', o.eq(1).attr('data-c3-opt')); on('an option twice', $.html(), /option twice/); }
  { const $ = cheerio.load(H, null, false), it = $('[data-c3-item]').filter((i, e) => $(e).find('[data-c3-opt]').length > 1).first(); it.after(it.clone()); on('an item twice', $.html(), /same item twice/); }
  { const $ = cheerio.load(H, null, false); $('[data-c3-item]').first().removeAttr('data-c3-key'); on('an item without key', $.html(), /without a key/); }
  on('unknown kind', H.replace(/data-fr-calc="[^"]*"/, 'data-fr-calc="zzz:1"'), /does not know/); { const z = loadType('G2-159').build({ theme: null, difficulty: 1, locale: 'fr', unit: null }, { rng: makeRng('p'), variant: 1, seedVariant: 1 }); want('÷ in CE1', judge(() => checkPage('G2-159', 1, 1, z.bodyHtml + '<span class="fr-t">8\u00a0÷\u00a02</span>', z.extraPages, null)), /÷ in CE1/); }
  want('tell: always first', judge(() => tells({ pos: { x: [300, 20, 20] }, len: {} })), /stands at/); want('tell: the longest', judge(() => tells({ pos: {}, len: { x: [250, 300] }, sets: { x: new Set(['a', 'b']) } })), /only longest/);
  n++; if (judge(() => tells({ pos: { x: [100, 95, 105] }, len: { x: [90, 300] }, sets: {} })).length) { missed++; ok(false, 'clean control of the tells'); }
  n++; if (!sameOrder({ pos: { a: [0, 1, 2, 0] } }, { pos: { a: [0, 1, 2, 0] } }).length || sameOrder({ pos: { a: [0, 1, 2, 0] } }, { pos: { a: [0, 1, 1, 0] } }).length) { missed++; ok(false, 'poison: same places'); }
  { // the seven checks of the review: each on a page of its own, broken in one place
    const P = (name, id, lv, re, f) => { if (!types[id]) return; const r = build(id, lv, 1), o = { html: r.bodyHtml, extra: r.extraPages, keys: r.meta.keys, line: levelLine(id, lv) }, run = (q) => reviewChecks(id, lv, 1, q.html, q.extra, q.keys, q.line); n++; const c = run(o); if (c.length) { missed++; ok(false, `clean control ${id} L${lv}: ${c[0]}`); } const q = f({ ...o }); want(name, run(q), re); };
    const body2 = (o, s) => ({ ...o, html: o.html.replace(/<\/div>\s*$/, `${s}</div>`) }), tail = (o, a, b) => ({ ...o, extra: o.extra.map((p) => ({ ...p, bodyHtml: p.bodyHtml.replace(a, b) })) });
    P('the answer printed further on', 'G3-173', 1, /printed (elsewhere|further on)/, (o) => { const $ = cheerio.load(o.html, null, false), it = $('[data-c3-item]').filter((i, e) => /^\d{2,}$/.test($(e).attr('data-c3-key'))).first(); it.closest('.l2-card').append(`<span class="fr-t">${it.attr('data-c3-key')} − 2</span>`); return { ...o, html: $.html() }; });
    P('an answer missing on the key', 'G3-173', 1, /keys and boxes/, (o) => ({ ...o, keys: o.keys.slice(1) }));
    P('a level line that names something else', 'G3-173', 1, /level line says/, (o) => ({ ...o, line: 'Mesure les segments avec ta règle.' }));
    P('a colon after a calculation', 'G3-173', 1, /a colon after a calculation/, (o) => body2(o, '<span class="fr-t">12 + 5 : il y en a 17</span>'));
    P('no elision before a name', 'G3-173', 1, /elision before a name/, (o) => body2(o, '<span class="fr-t">la note de Inès</span>'));
    P('a tip with a number that is not on the copy', 'G3-173', 1, /numbers that are not on the copy/, (o) => tail(o, /Conseil/, 'Conseil 8 713 '));
    P('every answer the same', 'G3-173', 1, /every answer is/, (o) => ({ ...o, html: o.html.replace(/data-c3-key="[^"]*"/g, 'data-c3-key="7"') }));
    P('the same calculation twice', 'G2-158', 2, /same calculation twice/, (o) => { let f = null; return { ...o, html: o.html.replace(/data-fr-whole="([^"]*)"/g, (m, k) => { f = f || k; return `data-fr-whole="${f}"`; }) }; });
    P('the calculation of the example', 'G2-158', 1, /the example already does/, (o) => ({ ...o, html: o.html.replace(/data-fr-calc="eq:[^"]*"/, 'data-fr-calc="eq:10 × 4 = [40]"') }));
    P('already in order', 'G3-182', 3, /already in order/, (o) => { let i = 0; return { ...o, html: o.html.replace(/data-c3-key="[^"]*"/g, () => `data-c3-key="${++i}"`) }; });
    n++; if (!frozen([['1|2'], ['1|2'], ['1|2']]).length || frozen([['1|2'], ['2|1'], ['1|2']]).length) { missed++; ok(false, 'poison: one order of answers on every copy'); }
  }
  console.log(`poisons: ${n} (${kinds.size} wrong keys, clean pages between), ${missed} missed`);
}

(async () => {
  registry(); console.log(`registry: ${IDS.length} types, ${fails} faults`);
  const T = { pos: {}, len: {}, sets: {} }; let built = 0;
  for (const id of IDS) { if (!types[id]) continue; const face = {};
    for (const lv of [1, 2, 3]) { const copies = new Set(), kk = [], sk = [], line0 = levelLine(id, lv);
      for (let v = 1; v <= SEEDS; v++) { let r; try { r = build(id, lv, v); } catch (e) { ok(false, `${id} L${lv} v${v}: ${e.message}`); continue; } built++; const c = checkPage(id, lv, v, r.bodyHtml, r.extraPages, T), t = norm(r.bodyHtml.replace(/<style[\s\S]*?<\/style>/g, '')); const rv = reviewChecks(id, lv, v, r.bodyHtml, r.extraPages, r.meta.keys, line0); pass += 7; for (const m of rv) ok(false, `${id} L${lv} v${v}: ${m}`); if (v <= 5) { copies.add(t); kk.push(c); sk.push(secKeys(r.bodyHtml)); } if (v === 1) face[lv] = t; }
      for (const m of frozen(sk)) ok(false, `${id} L${lv}: the same answers in the same order on every copy, ${m}`);
      ok(copies.size === 5, `${id} L${lv}: only ${copies.size} of five copies differ`); for (let i = 1; i < kk.length; i++) { const q = sameOrder(kk[i - 1], kk[i]); ok(!q.length, `${id} L${lv}: copies ${i} and ${i + 1} have the right options at the same places (${q})`); ok(!kk[i].keys.length || kk[i - 1].keys.join() !== kk[i].keys.join(), `${id} L${lv}: copies ${i} and ${i + 1} have the same key`); } }
    ok(new Set(Object.values(face)).size === 3, `${id}: two levels alike`); }
  tells(T); console.log(`pages: ${built} built, ${pass} checks, ${fails} faults`);
  if (!NO_POISON) poisons();
  for (const [k, n] of seenMsg) if (n > 1 && seenMsg.size < 60) console.log(`  x${n} ${k.slice(0, 130)}`);
  if (!NO_RENDER) {
    const puppeteer = require(require.resolve('puppeteer', { paths: [WG] })), { renderInstance } = require(path.join(WG, 'render', 'render-instance.js')), { runLints } = require(path.join(WG, 'qa', 'lints.js'));
    const OUTD = path.join(require('os').tmpdir(), 'verify-fr-math-gaps'); fs.mkdirSync(OUTD, { recursive: true });
    let browser = await puppeteer.launch({ headless: 'new' }), pg = await browser.newPage(), rendered = 0;
    const clipped = () => pg.evaluate(() => { const out = []; for (const el of document.querySelectorAll('main.ws-body *')) { if (el.closest('svg')) continue; const cs = getComputedStyle(el); if (cs.whiteSpace !== 'nowrap' || cs.display === 'inline' || !el.clientWidth) continue; if (el.scrollWidth > el.clientWidth + 2) out.push(`a one-line text cut off: "${(el.textContent || '').trim().slice(0, 50)}"`); } for (const e of document.querySelectorAll('main.ws-body svg text')) { const s = e.ownerSVGElement.getBoundingClientRect(), b = e.getBoundingClientRect(); if (b.left < s.left - 1.5 || b.right > s.right + 1.5 || b.top < s.top - 3 || b.bottom > s.bottom + 3) out.push(`a label cut at the edge of its drawing: "${e.textContent}"`); } for (const e of document.querySelectorAll('[data-fm-table]')) { const h = [...e.children].reduce((q, c) => q + c.getBoundingClientRect().height, 0); if (e.clientHeight > h + 3) out.push('a table taller than its rows'); } return out.slice(0, 3); });
    const strs = (id, lv) => withLevelInstruction(resolveStrings(id, 'fr', types[id]), id, lv, 'fr');
    const shot = async (id, lv, v) => renderInstance({ type: types[id], theme: null, unit: null, difficulty: lv, locale: 'fr', strings: strs(id, lv), variant: v, page: pg, outDir: OUTD, baseName: 'page' });
    try {
      for (const id of IDS) for (const lv of [1, 2, 3]) for (const v of RV) {
        let r, err; for (let go = 0; go < 3; go++) { err = null; try { r = await shot(id, lv, v); } catch (e) { err = e; if (!/clos|detach|crash/i.test(e.message)) break; try { await browser.close(); } catch (x) { /* gone */ } browser = await puppeteer.launch({ headless: 'new' }); pg = await browser.newPage(); continue; } break; }
        const w = `${id} L${lv} copy ${v} rendered`; if (err) { ok(false, `${w}: ${err.message}`); continue; } rendered++;
        [].concat(r.qa.lints || [], r.qa.verify || [], await clipped()).map((x) => (typeof x === 'string' ? x : JSON.stringify(x))).slice(0, 4).forEach((x) => ok(false, `${w}: ${x}`));
      }
      console.log(`render: ${rendered} pages`);
      if (!NO_POISON) {
        const id = IDS.includes('G3-181') ? 'G3-181' : IDS[0]; let killed = 0; await shot(id, 1, 1); const b0 = await pg.evaluate(() => document.querySelector('main.ws-body').innerHTML);
        const vfy = async () => [].concat(await types[id].verify(pg), await runLints(pg, { gradeBand: { K: 'K', G1: '1', G2: '2', G3: 'G3' }[gradeOf(id)] || 'G3' }), await clipped()).map((x) => (typeof x === 'string' ? x : JSON.stringify(x)));
        const c0 = await vfy(); ok(!c0.length, 'clean control of the rendered page: ' + c0[0]);
        const PR = async (name, fn, re) => { await pg.evaluate((h) => { document.querySelector('main.ws-body').innerHTML = h; }, b0); await pg.evaluate(fn); const got = await vfy(); if (ok(got.some((x) => re.test(x)), `poison not caught: ${name} (${got[0] || 'nothing'})`)) killed++; };
        await PR('stack too tall', () => { const d = document.createElement('div'); d.setAttribute('data-dk-box', ''); d.style.cssText = 'height:260px;width:100px;flex:none;background:#F5E9D2'; document.querySelector('[data-dk]').appendChild(d); }, /stack|below|body/);
        await PR('stack too short', () => { const r = document.querySelector('[data-dk]'); r.style.minHeight = '0'; [...r.children].filter((c) => c.tagName !== 'STYLE').slice(1).forEach((c) => c.remove()); }, /stack/);
        await PR('a text out of its card', () => { const c = document.querySelector('.l2-card .fr-t'); c.textContent = 'un texte beaucoup trop long pour tenir dans cette petite carte de la page de CE2, vraiment beaucoup trop long pour elle et pour toutes les autres'; }, /out of|cut off|overflow|clip/);
        await PR('a colour outside the palette', () => { document.querySelector('[data-dk] .fr-t').insertAdjacentHTML('beforeend', '<svg width="6" height="6" viewBox="0 0 6 6"><rect width="6" height="6" fill="#12AB56"/></svg>'); }, /palette|colou?r/);
        await PR('a label cut at the edge', () => { document.querySelector('[data-dk] .fr-t').insertAdjacentHTML('beforeend', '<svg width="30" height="20" viewBox="0 0 30 20"><text x="1" y="14" font-size="14" text-anchor="middle">24</text></svg>'); }, /label cut/);
        console.log(`poisons of the rendered page: ${killed} of 5 caught`);
      }
    } finally { try { await browser.close(); } catch (e) { /* closed */ } }
  }
  console.log(fails ? `verify-fr-math-gaps: ${fails} fault(s)` : 'verify-fr-math-gaps: all checks pass'); process.exit(fails ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
