#!/usr/bin/env node
/**
 * verify-fr-world-2.js: the gate of batch fr-world-2 (French CE1: « Questionner le monde » and « Histoire, géographie, EMC »;
 * Daily Teaching System, 2026-12-22): the 60 native pages of types/_shared/native/fr.world-2.js and the new types G2-063 to
 * G2-100 (G2-089 has five units).
 *
 *   node qa/verify-fr-world-2.js [--seeds=400] [--sweep=2] [--no-render] [--no-poison] [--only=G2-063,...] [--part=1/4] [--show=60]
 *
 *   1  registry  every type loads and prints French; the new ones refuse other languages; title at most 70 characters and used
 *                once in the French strings; three different level instructions; the skill sentence 40-95 characters
 *   2  pages     SEEDS seeds a level, read from the finished page and its page « Pour l'enseignant »: every answer is judged by
 *                qa/_fr-world-2-facts.js (read one by one, apart from the banks); order numbers follow SEQ; the letters stand where
 *                the thing is in the picture (PLACE); graphs, tables, balances, time lines, layers, climates, menus, packets, fields
 *                of shapes and robot programs are worked out from the page; the key names every answer of every part; the text is
 *                whole and French; copies 1 to 5 differ, the pair has other answer places
 *   3  tells     no answer to write stands in the title or in another part; every place holds the right answer in its share;
 *                « vrai » and « faux » are even
 *   4  render    SWEEP copies of every level through the type's own print check (behind the render slot), the heading unbroken
 *                and every text stands inside its own box (BOXES)
 *   -  rules     the classes of the native review of 2026-12-22, qa/_fr-world-2-rules.js (A to M), on every page read under 2
 *   5  poison    each check must fail on a page made wrong for it, and be quiet on the same page untouched
 */
'use strict';
const path = require('path'), WG = path.join(__dirname, '..');
const cheerio = require('cheerio'), { makeRng, instanceSeed } = require(path.join(WG, 'lib', 'rng.js')), { loadType } = require(path.join(WG, 'lib', 'load-types.js'));
const { resolveStrings, withLevelInstruction } = require(path.join(WG, 'i18n', 'strings.js'));
const { NATIVE, NEW } = require(path.join(WG, 'types/_shared/native/_fr-world-2-pages.js')), K = require(path.join(WG, 'types/_shared/native/_fr-world-2-kit.js'));
const { read, norm, low, PICS } = require('./_fr-world-2-read.js'), { FACTS, SEQ, PLACE } = require('./_fr-world-2-facts.js'), { regles } = require('./_fr-world-2-rules.js');
const args = process.argv.slice(2), opt = (k, d) => { const a = args.find((x) => x.startsWith('--' + k + '=')); return a ? a.slice(k.length + 3) : d; };
const SEEDS = Number(opt('seeds', 400)), SWEEP = Number(opt('sweep', 2)), ONLY = opt('only', '').split(',').filter(Boolean), [PA, PN] = opt('part', '1/1').split('/').map(Number);
const REG = { ...NATIVE, ...NEW }, IDS = Object.keys(REG).filter((x, i) => (!ONLY.length || ONLY.includes(x)) && i % PN === PA - 1);
let pass = 0; const fails = []; const ok = (c, m) => { if (c) pass++; else fails.push(m); return c; };
const unitsOf = (id) => (REG[id].units ? Object.keys(REG[id].units) : [null]);
const build = (t, lv, s, variant = s, unit = null) => t.build({ theme: null, difficulty: lv, locale: 'fr', unit }, { rng: makeRng(instanceSeed({ typeId: t.id, theme: null, unit, difficulty: lv, seedEpoch: 1, variant: s })), variant, seedVariant: s });

/* ---------------------------------------------------------------- what the page itself decides, worked out here a second time */
const JOUR = /^(lundi|mardi|mercredi|jeudi|vendredi) : /;
const EMBALLAGES = { 'une briquette de jus': 1, 'deux biscuits emballés un par un': 2, 'une compote en gourde à jeter': 1, 'trois bonbons emballés': 3, 'un sachet de chips': 1, 'de l’eau dans une gourde': 0, 'un gâteau dans une boîte': 0, 'une pomme (le trognon va au compost)': 0 };
const FAMILLE = { 'la pomme de terre': 1, 'les carottes': 0, 'la tomate': 0, 'la pomme': 0, 'le brocoli': 0, 'le riz': 1, 'les spaghettis': 1, 'le pain': 1, 'le poisson': 2, 'l’œuf': 2, 'les lentilles': 2, 'le poulet': 2, 'le yaourt': 3, 'le fromage': 3, 'le lait': 3, 'l’eau': 9 }, NOMFAM = ['légumes et fruits', 'féculents', 'viande, poisson, œufs, lentilles', 'produits laitiers'];
/** who lived first (Larousse, Musée de l'Homme) */
const VIE = ['Lucy', 'l’artiste de la grotte', 'Vercingétorix', 'Cléopâtre', 'Charlemagne', 'Jeanne d’Arc', 'Léonard de Vinci', 'Louis XIV', 'Louis Pasteur', 'Marie Curie'];
const FORME = { 'étoiles': 'M0,-11 L3,-3.6', lunes: 'M4,-10 A10', triangles: 'M0,-10 L10,8', croix: 'M-3.5,-10 L3.5', losanges: 'M0,-11 L9,0 L0', ronds: '<ellipse cx="0" cy="0" rx="9"', 'carrés': '<rect x="-8.5" y="-8.5"' };
const AIR = ['bon', 'moyen', 'dégradé', 'mauvais', 'très mauvais', 'extrêmement mauvais'];
const best = (L, f, sign = 1) => { const m = Math.max(...L.map((x) => sign * f(x))), w = L.filter((x) => sign * f(x) === m); return w.length === 1 ? w[0] : null; };
/** the graphs of a page: [[label, value], ...] for each frame, read from the bars and the scale */
function graphes(p) {
  const $ = cheerio.load(p.big); return $('svg').get().filter((v) => $(v).attr('viewBox') === '0 0 620 230').map((v) => {
    const T = $(v).find('text').get().map((e) => [Number($(e).attr('x')), Number($(e).attr('y')), $(e).text()]), max = Math.max(...T.filter((t) => t[0] === 60).map((t) => +t[2])), B = $(v).find('rect').get().filter((e) => /#2A9D8F|#F2784B/i.test($(e).attr('fill'))).map((e) => [Number($(e).attr('x')) + Number($(e).attr('width')) / 2, Number($(e).attr('height')) * max / 164]);
    return T.filter((t) => t[1] === 212).map((t) => { const b = B.find((x) => Math.abs(x[0] - t[0]) < 6); return [t[2], b ? Math.round(b[1]) : 0]; }); });
}
/** the time line in years: [[year, words], ...] */
function frise(p) {
  const $ = cheerio.load(p.big), v = $('svg').get().find((x) => $(x).attr('viewBox') === '0 0 620 150'), T = $(v).find('text').get().map((e) => [Number($(e).attr('x')), Number($(e).attr('y')), $(e).text()]), Y = T.filter((t) => t[1] === 130), words = T.filter((t) => t[1] < 90).map((t) => t[2]);
  const a = Y[0], b = Y[Y.length - 1], L = [...p.big.matchAll(/<path d="M([\d.]+),92 L\1,\d+"/g)].map((m) => Math.round(+a[2] + (m[1] - a[0]) * (b[2] - a[2]) / (b[0] - a[0]))); return L.map((y, i) => [y, words[i]]);
}
/* the robot: start, direction, walls, letters, base from the drawing; the tiles from the cards */
const STEP = { 0: [0, -1], 90: [1, 0], 180: [0, 1], 270: [-1, 0] }, W7 = 7, H5 = 5;
function terrain(p) {
  const cell = (x, y) => [Math.floor((x - 4) / 44), Math.floor((y - 4) / 44)], m = p.big.match(/translate\(([\d.]+) ([\d.]+)\) rotate\((\d+)\) scale\(0\.82\)/), base = p.big.match(/<ellipse cx="([\d.]+)" cy="([\d.]+)" rx="15"/);
  return { start: cell(+m[1], +m[2]), dir: +m[3], murs: [...p.big.matchAll(/<rect x="([\d.]+)" y="([\d.]+)" width="42" height="42"/g)].map((r) => cell(+r[1] + 21, +r[2] + 21).join()), base: base && cell(+base[1], +base[2]), let: Object.fromEntries(Object.entries(p.marks).map(([k, v]) => [k, cell(v[0][0] * 316, v[0][1] * 228)])) };
}
function marche(t, prog) { let [x, y] = t.start, d = t.dir; for (const k of prog) { if (k === 'A') { x += STEP[d][0]; y += STEP[d][1]; if (x < 0 || y < 0 || x >= W7 || y >= H5 || t.murs.includes([x, y].join())) return null; } else d = (d + (k === 'D' ? 90 : 270)) % 360; } return [x, y].join(); }
function plusCourt(t, goal) { let Q = [['', t.start, t.dir]]; const seen = new Set(); while (Q.length) { const N = []; for (const [pr] of Q) { if (marche(t, pr) === goal) return pr.length; for (const k of 'ADG') { const q = pr + k, at = marche(t, q); if (!at) continue; const d = [...q].reduce((a, c) => (a + (c === 'D' ? 1 : c === 'G' ? 3 : 0)) % 4, 0), s = at + d; if (!seen.has(s)) { seen.add(s); N.push([q]); } } } Q = N; } return -1; }
const tuiles = (p, it) => [...p.$.html(it.el).matchAll(/stroke="(#1F6F66|#B5492E|#2F5FA8)"/g)].map((m) => ({ '#1F6F66': 'A', '#B5492E': 'D', '#2F5FA8': 'G' }[m[1]])).join('');
const MOTS = { avance: 'A', 'pivote à droite': 'D', 'pivote à gauche': 'G' };

/** the answer that the page itself gives; undefined = the facts decide */
function calcul(p, it) {
  const { id, lv } = p, q = it.t || '', n = (s) => String(s), textes = p.blocks.map((b) => b.text).join(' ¶ ');
  if (id === 'G2-940' && ['ask', 'cell'].includes(it.kind)) {
    const G = graphes(p); let L; if (lv === 2) { const N = p.blocks.find((b) => b.kind === 'text').text.match(/\d+/g); L = [...new Set(N)].sort().map((x) => [x, N.filter((y) => y === x).length]); } else L = G[it.col === 'au CE1' ? 1 : 0]; const S = L.filter((x) => x[1]); let m;
    if (/la plus portée|le plus d’élèves/.test(q)) { const b = best(S, (x) => x[1]); return b ? b[0] : '?'; } if (/la plus grande pointure/.test(q)) return S[S.length - 1][0]; if (/la plus petite pointure/.test(q)) return S[0][0];
    if ((m = q.match(/(\d+) ou (plus|\d+)$/))) return n(S.filter((x) => (m[2] === 'plus' ? +x[0] >= +m[1] : [m[1], m[2]].includes(x[0]))).reduce((a, x) => a + x[1], 0)); if ((m = q.match(/la pointure (\d+)/))) return n((S.find((x) => x[0] === m[1]) || [0, 0])[1]); return '?'; }
  if (id === 'G2-585' && it.kind === 'ask' && lv === 2) { const V = Object.fromEntries(graphes(p)[0]); if (/le plus vite/.test(q)) return (best(Object.entries(V), (x) => x[1], -1) || ['?'])[0]; if (/^Combien/.test(q)) return n(V.laine); if (/différence/.test(q)) return V.laine - V.papier + ' gouttes'; if (/encore sec/.test(q)) return 'la ' + (best(Object.entries(V), (x) => x[1]) || ['?'])[0]; }
  if (id === 'G1-957' && it.kind === 'cell' && lv === 2) { const V = [...textes.matchAll(/(moineau|mésange|pinson|merle) (\d+)/g)].map((m) => [m[1], +m[2]]); if (V.length !== 4) return '?'; if (/nombreux/.test(q)) return (best(V, (x) => x[1]) || ['?'])[0]; return n(V.filter((x) => (/ensemble/.test(q) ? /moineau|mésange/.test(x[0]) : true)).reduce((a, x) => a + x[1], 0)); }
  if (id === 'G1-011' && (it.kind === 'cell' || (it.kind === 'ask' && lv === 2))) {
    const S = {}; for (const m of textes.matchAll(/(En|Au) (automne|hiver|printemps|été)(?:, nous avons vu)?(?: :)? ([^.]+)\./g)) S[m[2]] = m[3].split(/, | et /).map(norm);
    if (it.kind === 'cell') return S[it.col] ? (S[it.col].includes(q.split(' #')[0]) ? 'x' : 'vide') : '?'; const sp = [...new Set(p.items.filter((x) => x.kind === 'cell').map((x) => x.t.split(' #')[0]))], un = (L) => (L.length === 1 ? L[0] : '? ' + L.join()), de = (s) => (s === 'printemps' ? 'au printemps' : 'en ' + s);
    if (/à chaque saison/.test(q)) return un(it.opts.map((o) => o.w).filter((x) => Object.values(S).every((L) => L.includes(x)))); if (/n’a pas été vue en hiver/.test(q)) return un(it.opts.map((o) => o.w).filter((x) => sp.includes(x) && !S.hiver.includes(x))); if (/le (moins|plus) d’espèces/.test(q)) { const b = best(Object.keys(S), (s) => S[s].length, /plus/.test(q) ? 1 : -1); return b ? de(b) : '?'; } return undefined; }
  if (id === 'G2-066' && it.kind === 'fill') { const $ = cheerio.load(p.big), side = $('text').get().map((e) => [Number($(e).attr('x')), $(e).text()]).find((t) => t[1] === 'côté ' + q.replace(' :', '')), N = [...p.big.matchAll(/translate\(([\d.]+) [\d.]+\) rotate\([^)]*\) scale\(1\.25\)/g)].map((m) => +m[1]); return side ? n(N.filter((x) => (side[0] < 310 ? x < 310 : x > 310)).length) : '?'; }
  if (id === 'G2-069' && (it.kind === 'fill' || /la balance montre ___/.test(q))) { const g = p.svgText.match(/\d+ g/g) || []; if (g.length !== 2 || g[0] !== g[1]) return '?'; return it.kind === 'gap' ? g[0].replace(' g', '') : g[/glace/.test(q) ? 1 : 0]; }
  if (id === 'G2-691' && /^Combien pèse l’eau avec/.test(q)) { const g = (textes.match(/(\d+) grammes/g) || []).map((x) => parseInt(x, 10)); return g.length === 3 && g[0] + g[1] === g[2] ? g[2] + ' g' : '?'; }
  if (id === 'G2-900' && lv === 3 && it.kind === 'ask' && /jour l’air|Combien de jours/.test(q)) { const m = textes.match(/lundi mardi mercredi jeudi vendredi ((?:bon|moyen|dégradé|mauvais| )+)/), v = m[1].trim().split(' '), J = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi'].map((j, i) => [j, AIR.indexOf(v[i])]); return /Combien/.test(q) ? n(v.filter((x) => x === 'moyen').length) : (best(J, (x) => x[1], /moins bon/.test(q) ? 1 : -1) || ['?'])[0]; }
  if (id === 'G2-079' && lv === 2 && it.kind === 'ask') { const C = p.items.filter((x) => x.kind === 'cell'), col = (r) => C.filter((x) => r.test(x.col)); if (/^Combien de menus ont un produit laitier/.test(q)) return n(col(/laitiers/).filter((x) => x.key === 'x').length); if (/ni légume ni fruit/.test(q)) { const L = col(/légumes/).filter((x) => x.key === 'vide'); return L.length === 1 ? L[0].t.split(' : ')[0] : '?'; } }
  if (id === 'G2-080' && it.kind === 'fill') return /il y en avait/.test(q) ? n(champs(p)[0]) : '…';
  if (id === 'G2-693' && lv === 2 && it.kind === 'cell') { const i = (Number(it.id.slice(1)) - 1) % 2, noms = q.split(' / '), C = p.items.filter((x) => x.kind === 'cell' && (Number(x.id.slice(1)) - 1) % 2 === i && !/^total/.test(x.t)); if (/^total/.test(q)) return n(C.reduce((a, x) => a + EMBALLAGES[x.t.split(' / ')[i]], 0)); return n(EMBALLAGES[noms[i]]); }
  if (id === 'G2-693' && lv === 2 && it.kind === 'fill') { const [a, b] = [0, 1].map((i) => p.items.filter((x) => x.kind === 'cell' && !/^total/.test(x.t) && (Number(x.id.slice(1)) - 1) % 2 === i).reduce((s, x) => s + EMBALLAGES[x.t.split(' / ')[i]], 0)); return n(/en plus/.test(q) ? a - b : 4 * b); }
  if (id === 'G2-912' && it.kind === 'ask' && lv === 1) { const F = frise(p); let m; const an = (w) => (F.find((x) => x[1] === w) || [NaN])[0]; if (/^En quelle année/.test(q)) return n(F[0][0]); if ((m = q.match(/en (\d{4}) \?$/))) return (F.find((x) => x[0] === +m[1]) || [0, '?'])[1]; if ((m = q.match(/avant : « (.+?) » ou « (.+?) »/))) return an(m[1]) < an(m[2]) ? m[1] : m[2]; if ((m = q.match(/entre « (.+?) » et « (.+?) »/))) return an(m[2]) - an(m[1]) + ' ans'; return '?'; }
  if (id === 'G2-912' && it.kind === 'ask' && lv === 2) { const L = [...textes.matchAll(/ ([A-E]) ((?:(?! [A-E] ).)+?) (\d{4})/g)].map((m) => [m[1], m[2], +m[3]]); if (L.length !== 5 || frise(p).map((x) => x[0]).join() !== L.map((x) => x[2]).sort().join()) return '?'; return (best(L, (x) => x[2], /récent/.test(q) ? 1 : -1) || [0, '?'])[1]; }
  if (id === 'G2-912' && it.kind === 'ask' && lv === 3) return n((textes.match(/\d{4}(?= :)/g) || []).filter((y) => +y < 1950).length);
  if (id === 'G2-912' && it.kind === 'letters') { const Y = p.items.filter((x) => x.kind === 'letters').map((x) => parseInt(x.t, 10)).sort((a, b) => a - b); return n(Y.indexOf(parseInt(q, 10)) + 1); }
  if (id === 'G3-860' && /^Qui a vécu en (premier|dernier)/.test(q)) { const L = p.items.filter((x) => x.kind === 'match').map((x) => [x.t, VIE.indexOf(x.t)]); return L.some((x) => x[1] < 0) ? '?' : best(L, (x) => x[1], /dernier/.test(q) ? 1 : -1)[0]; }
  if (id === 'G2-092' && /^Quelle couche/.test(q)) { const L = Object.entries(p.marks); return best(L, (x) => x[1][0][1], /ancienne/.test(q) ? 1 : -1)[0]; }
  if (id === 'G2-092' && it.kind === 'letters') { const AGE = ['des billes', 'un carreau de poêle', 'un pot du Moyen Âge', 'une pièce romaine', 'un silex taillé'], O = p.items.filter((x) => x.kind === 'letters').map((x) => x.t).sort((a, b) => AGE.indexOf(a) - AGE.indexOf(b)), L = Object.entries(p.marks).sort((a, b) => a[1][0][1] - b[1][0][1]); return O.length === L.length ? L[O.indexOf(q)][0] : '?'; }
  if (id === 'G2-093' && lv === 3 && it.kind === 'ask') { const B = [...p.big.matchAll(/<rect x="([\d.]+)" y="[\d.]+" width="15" height="([\d.]+)"/g)].map((m) => [+m[1], m[2] / 5.6]), G = [B.filter((b) => b[0] < 330), B.filter((b) => b[0] > 330)].map((g) => g.map((x) => x[1])); if (G.some((g) => g.length !== 12)) return '?'; const chaud = G.findIndex((g) => Math.min(...g) > 20), brest = G.findIndex((g) => Math.min(...g) < 12); return 'AB'[/montre Cayenne|chaud toute l’année/.test(q) ? chaud : brest] || '?'; }
  if (id === 'G2-078' && it.kind === 'prog') {
    const t = terrain(p), prog = tuiles(p, it); if (lv === 1) { const at = marche(t, prog), L = Object.entries(t.let).filter((x) => x[1].join() === at); return L.length === 1 ? L[0][0] : '?'; }
    if (it.opts.length) { const good = [...prog].map((k, i) => i).filter((i) => [...'ADG'].some((c) => c !== prog[i] && marche(t, prog.slice(0, i) + c + prog.slice(i + 1)) === t.base.join())); return good.length === 1 && marche(t, prog) !== t.base.join() ? n(good[0] + 1) : '? ' + good.map((x) => x + 1); }
    const goal = lv === 2 ? (t.let[q.slice(-1)] || []).join() : t.base.join(), k = it.key.split(', ').map((x) => MOTS[x] || '?').join(''), boxes = p.$(it.el).find('svg').length; return marche(t, k) === goal && k.length === plusCourt(t, goal) && boxes === k.length ? it.key : `? ${k} ${marche(t, k)} ${goal} ${plusCourt(t, goal)} ${boxes}`; }
  return undefined;
}
/** how often the shape of the heading stands in each field, and the fields' headings */
function champs(p) { const V = p.big.split('<svg ').slice(1); return p.blocks.filter((b) => b.kind === 'art').map((b, i) => { const s = Object.keys(FORME).find((k) => new RegExp('arre (?:toutes |tous )?les ' + k + '\\.').test(b.h)); return s ? V[i].split(FORME[s]).length - 1 : -1; }); }

/* ---------------------------------------------------------------- one page */
/** an answer that stands in another part on purpose: the child reads it there (table, text, time line) or it is one of a few names
 *  that the page works with all the time */
const LU = new Set(['G2-659|2', 'G3-736|2', 'G2-070|2', 'G2-074|2', 'G3-723|1']);
const SAMEKEY = new Set([]);
function faults(html, extra, unit, title = '') {
  const p = read(html, extra), f = new Set(), bad = (m) => f.add(m), id = p.id, $ = p.$, all = p.child + ' ¶ ' + p.teacher, facit = p.parts['Corrigé'] || '', flat = norm(facit), T = FACTS[id + (unit ? ':' + unit : '')] || {};
  if (!REG[id] || !p.lv) { bad('no page'); return { f: [...f], p }; }
  regles(p, title, extra).forEach(bad);
  const trou = /undefined|NaN|\[object|\bnull\b|»»|««|\s,|\.\.(?!\.)|\$\{| \.(?!\.)/; if (trou.test(all)) bad('the text has a hole: ' + (all.match(new RegExp('.{0,20}(' + trou.source + ').{0,20}')) || [''])[0]);
  if (/[\u{1F000}-\u{1FFFF}\u2705\u274C]/u.test(all)) bad('an emoji');
  if (/www\.|https?:|\.fr\b|\.com\b/.test(all)) bad('a web address'); if (/[åäÅÄ]|\b(och|inte|Facit)\b/.test(all)) bad('a Swedish word');
  if (/[a-zéèàê]'[a-zéèàêh]/i.test(all)) bad('a straight apostrophe: ' + all.match(/.{0,12}[a-zéèàê]'[a-zéèàêh].{0,8}/i)[0]);
  if (id !== 'G2-092' && /#4E7F9E/i.test(html)) bad('a religious sign: the figure with the headscarf');
  if (!(p.parts['Comment faire'] || '').trim() || Object.values(p.parts).some((x) => !x.trim())) bad('the page for the teacher is not whole');
  if (p.items.length && !facit) bad('no key'); if (/[.!?][:,;](?!\))|[.] –/.test(facit)) bad('two marks beside each other in the key: ' + facit.match(/.{0,20}([.!?][:,;]|[.] –)/)[0]);
  const esc = (x) => x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), nums = {}, inKey = (w, what) => { if (w && !low(flat).includes(low(w).replace(/[.]$/, ''))) bad(`the key does not name ${what || w}`); }, line = (s, what) => { if (!low(flat).includes(low(s))) bad(`the key has not the line of ${what}: ${s}`); };
  // the key of a part, letter by letter
  p.blocks.forEach((b, i) => { const I = p.items.filter((x) => x.part === i); if (!I.length || I.some((x) => x.multi)) return; if (b.kind === 'tf') line(I.map((x, k) => 'abcdefgh'[k] + ' ' + x.key).join(', '), 'the part ' + b.h); if (b.kind === 'sort') { const L = [...new Set(I.map((x) => x.key))], seg = {}; L.forEach((k) => { const m = facit.split('\n').map(low).map((x) => x.match(new RegExp('(?:^|[·.] )' + esc(low(k)) + ' : (.*?)(?= · |$)'))).find(Boolean); seg[k] = m ? m[1].split(', ') : []; const mine = I.map((x, n) => (x.key === k ? 'abcdefgh'[n] : null)).filter(Boolean); if (seg[k].some((x) => /^[a-h]$/.test(x)) ? seg[k].join() !== mine.join() : seg[k].length < mine.length) bad(`the key of « ${b.h || 'sort'} » names other cards under ${k}: ${seg[k].join(', ')}`); }); }
    if (b.kind === 'ask') { const L1 = I.map((x, k) => 'abcdefgh'[k] + ' ' + x.key).join(' · '), L2 = I.map((x, k) => k + 1 + ' ' + x.key).join(' · '); if (!low(flat).includes(low(L2))) line(L1, 'the part ' + b.h); else if (I.some((x) => /^[a-h]$/.test(x.mark))) bad('the cards have letters, the key has numbers: ' + b.h); } if (b.kind === 'gap' || I[0].kind === 'gap') line(I.map((x) => x.key).join(' · '), 'the part ' + b.h); });
  if (id === 'G2-080') { const c = champs(p), sh = [...flat.matchAll(/(étoile|lune|triangle|croix|losange|rond|carré)s? : (\d+)/g)].map((m) => +m[2]); c.filter((x) => x >= 0).forEach((n) => { if (!sh.includes(n)) bad('the drawing says ' + n + ' shapes, the key ' + sh.join()); }); }
  if (id === 'G2-912' && p.lv === 2) { const L = [...p.blocks.map((b) => b.text).join(' ').matchAll(/ ([A-E]) ((?:(?! [A-E] ).)+?) (\d{4})/g)]; L.forEach((m) => line(`${m[3]} : ${m[1]}`, 'the year ' + m[3])); }
  if (id === 'G2-940' && p.lv === 2) { const N = p.blocks.find((b) => b.kind === 'text').text.match(/\d+/g); [...new Set(N)].forEach((x) => line(`${x} : ${N.filter((y) => y === x).length} élève`, 'the bar ' + x)); }
  const titre = norm(REG[id].title) + ' ' + norm(REG[id].ins[p.lv - 1]), KO = (w) => new RegExp('(^|[^\\p{L}\\p{N}])' + low(w).replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '($|[^\\p{L}\\p{N}])', 'u');
  for (const it of p.items) {
    const R = it.opts.filter((o) => o.right).map((o) => o.w), T1 = T[it.kind + '|' + it.h] || {}, at = `${it.h} ${it.q || ''}`.trim();
    if (new Set(it.opts.map((o) => o.w)).size !== it.opts.length) bad('an answer twice: ' + at);
    if (it.multi) {
      const fam = id === 'G2-079' ? (() => { let t = p.blocks.find((b) => b.kind === 'art').text; const s = new Set(); Object.keys(FAMILLE).forEach((k) => { if (t.includes(k)) { s.add(NOMFAM[FAMILLE[k]]); t = t.replace(k, ''); } }); return s; })() : null;
      it.opts.forEach((o, i) => { if ((it.key[i] === '1') !== o.right) bad('the marks and the boxes differ: ' + o.w); const t = fam ? fam.has(o.w) : T1[o.q] === undefined ? null : T1[o.q] === 'oui'; if (t === null) bad('no fact for: ' + it.h + ' ' + o.q); else if (t !== o.right) bad(`wrong: ${o.w} is ${t ? 'right' : 'not right'}`); if (o.right) inKey(o.w); });
      const n = { une: 1, un: 1, deux: 2, trois: 3, quatre: 4, cinq: 5 }[(it.h.match(/Coche (?:les )?(une|deux|trois|quatre|cinq) (?!des)/) || [])[1]]; if (n && n !== R.length) bad(`${R.length} right, the heading says ${n}`); if (!R.length || R.length === it.opts.length) bad('all or nothing is right: ' + it.h); continue;
    }
    if (it.opts.length) { if (R.length !== 1) bad(`${R.length} right answers: ${at}`); else if (it.key !== R[0]) bad(`the stamp says ${it.key}, the box ${R[0]}: ${at}`); }
    const c = calcul(p, it); if (c !== undefined && c !== it.key) bad(`the page says ${c}: ${at} ${it.key}`);
    if (['order', 'steps'].includes(it.kind) || (it.kind === 'letters' && /^\d$/.test(it.key))) { if (id !== 'G2-912') (nums[it.h] = nums[it.h] || []).push([Number(it.key), it.q, it.t]); continue; }
    const z = /^([A-H])(?: :|\.) (.+)$/.exec(it.t || ''), L = it.kind === 'letters' || it.col === 'lettre' ? it.key : it.kind === 'fill' && /^[A-H]$/.test(it.t) ? it.t : it.kind === 'cell' && z && p.marks[z[1]] ? z[1] : '', nom = L === it.key ? it.t : L === it.t ? it.key : z ? z[2] : '';
    if (/^[A-H]$/.test(L) && Object.keys(p.marks).length) {
      const S = PLACE[id] || {}, k = Object.keys(S).find((x) => x === p.lv + '|' + nom) || Object.keys(S).find((x) => x.slice(2) === nom), P = k && S[k].filter(Array.isArray), n = k && S[k].find((x) => !Array.isArray(x)) || 1, m = p.marks[L] || [];
      if (!P) bad('no place known for: ' + nom); else if (m.length !== n) bad(`the letter ${L} stands ${m.length} times in the picture`); else if (!P.some((x) => Math.hypot(m[0][0] - x[0], m[0][1] - x[1]) < 0.014)) bad(`${nom} is not at ${L}`);
      if (!new RegExp('(^|[ .:])' + L + '\\b').test(flat)) bad('the key does not give the letter of ' + nom); inKey(nom.split(' / ')[0].replace(/ \(.*\)$/, '')); if (it.kind !== 'cell' || it.col === 'lettre') continue;
    }
    if (it.key === '' || it.key === '…') continue;
    if (it.kind === 'cell' && ['x', 'vide'].includes(it.key)) { /* the key names the columns with a cross */ if (it.key === 'x') inKey((it.col || '').split(',')[0].replace(/s$/, '').replace(/^(de l’|de la )/, '')); } else if (!(it.kind === 'cell' && /^[a-z]$/.test(it.key)) && it.kind !== 'match') inKey(it.key);
    const k = (it.q || '').replace(/^[A-H](?: :|\.) /, '').replace(JOUR, ''), fact = T1[k]; if (fact === undefined) { if (c === undefined) bad(`no fact for: ${it.kind} ${it.h} ${k}`); continue; }
    const cut = fact.indexOf('~'), a = cut < 0 ? fact : fact.slice(0, cut), W = cut < 0 ? [] : fact.slice(cut + 1).split('/'); if (a !== it.key) bad(`wrong: ${k} is ${a}, not ${it.key}`);
    if (it.kind === 'ask' && c === undefined) it.opts.forEach((o) => { if (o.w !== a && !W.includes(o.w) && !fact.slice(cut + 1).includes(o.w)) bad(`an answer nobody has read: ${k} ${o.w}`); });
    if (it.kind === 'match') { const right = $(it.el).closest('.w1-body').find('.l2-card').not('[data-c3-item]').get().map((x) => p.tx(x) || '#' + PICS.map((y) => $(x).find(`[${y}]`).first().attr(y)).find(Boolean)), hit = right.filter((x) => low(x).replace(/[.,]$/, '') === low(a).replace(/[.,]$/, '') || low(x).startsWith(low(a) + '.')).length; if (right.some((x) => x[0] !== '#') && hit !== 1) bad(`the partner of ${k} stands ${hit} times on the right: ${a}`); if (!low(flat).includes(low(a).replace(/[.,]$/, '')) && !/image/.test(flat)) bad('the key does not name ' + a); }
    // a tell: a sentence elsewhere on the sheet says what the child must write (the word itself and two more words of the question)
    if (it.kind === 'gap' && !/^\d+$/.test(it.key)) { const w = KO(it.key), mots = (x) => new Set((low(x).match(/[\p{L}]{4,}/gu) || []).map((y) => y.slice(0, 5))), here = low(it.t).split(/(?<=[.!?]) /).find((x) => x.includes('___')) || low(it.t), M = [...mots(here)].filter((x) => !mots(it.key).has(x)); for (const x of [titre].concat(p.blocks.filter((b, i) => i !== it.part).flatMap((b) => (b.h + ' . ' + b.text).split(/(?<=[.!?:]) /)))) if (w.test(low(x)) && M.filter((y) => mots(x).has(y)).length >= (M.length > 2 ? 2 : 1) && !LU.has(id + '|' + p.lv)) bad(`tell: « ${it.key} » stands in « ${x.slice(0, 90)} »`); }
  }
  for (const [h, n] of Object.entries(nums)) { const s = n.slice().sort((x, y) => x[0] - y[0]); if (s.some((x, i) => x[0] !== i + 1)) bad('the numbers are not 1 to ' + s.length);
    if (!(SEQ[id] || []).some((S) => { const at = s.map((x) => S.indexOf(x[1])); return at.every((x, i) => x >= 0 && (!i || x > at[i - 1])); })) bad('the steps are out of order: ' + s.map((x) => x[1]).join(' > '));
    if (n.every((x, i) => x[0] === i + 1)) bad('the steps already stand in the right order: ' + h); s.forEach((x) => { if (!new RegExp('(^|[·. ] ?)' + x[0] + '( \\S|$)|: ' + x[0] + '\\b').test(flat)) bad('the key does not name number ' + x[0]); }); }
  const lets = p.items.filter((x) => x.kind === 'letters' || x.col === 'lettre').map((x) => x.part + x.key); if (new Set(lets).size !== lets.length) bad('a letter twice');
  return { f: [...f], p };
}
/** where the answers sit on a page */
const places = (p) => p.items.map((it) => (it.multi ? it.key : it.opts.length ? it.opts.findIndex((o) => o.right) : ['order', 'steps', 'letters'].includes(it.kind) ? it.key : it.q)).join('|') + p.blocks.map((b) => b.text).join('|').length;

(async () => {
  const t0 = Date.now(), types = {}, fr = require(path.join(WG, 'i18n/strings.fr.json')), titles = {};
  for (const x of Object.values(fr.types || fr)) if (x && x.title) titles[norm(x.title)] = (titles[norm(x.title)] || 0) + 1;
  for (const id of IDS) {
    let t; try { t = loadType(id); } catch (e) { ok(false, `${id} does not load: ${e.message}`); continue; } types[id] = t; if (args.includes('--no-strings')) continue;
    const S = resolveStrings(id, 'fr', t), ins = [1, 2, 3].map((l) => withLevelInstruction(S, id, l, 'fr').instruction), sk = t.skillSentence && t.skillSentence.fr;
    ok(norm(S.title) === norm(K.ty(REG[id].title)) && S.title.length <= 70, `${id} title: ${S.title}`); ok(titles[norm(S.title)] === 1, `${id} title used ${titles[norm(S.title)]} times`);
    ok(new Set(ins).size === 3 && ins.map(norm).join() === REG[id].ins.map((x) => norm(K.ty(x))).join(), `${id} level instructions: ${ins.join(' | ')}`); ok(sk && sk.full.length >= 40 && sk.full.length <= 95, `${id} skill sentence ${sk && sk.full.length}`);
    ok((t.ageRangeByLocale || {}).fr === '7-9', `${id} age range ${(t.ageRangeByLocale || {}).fr}`);
    if (NEW[id]) { let threw = false; try { t.build({ difficulty: 1, locale: 'de' }, { rng: makeRng('1') }); } catch (e) { threw = true; } ok(threw && t.onlyLocales.join() === 'fr', `${id} prints another language`); }
  }
  let pages = 0; const clean = {};
  for (const id of IDS) for (const unit of unitsOf(id)) for (const lv of [1, 2, 3]) {
    if (!types[id]) continue; const seen = {}, pos = {}, sigs = [], at = [], name = `${id}${unit ? ' ' + unit : ''} level ${lv}`; let yes = 0, tfs = 0;
    for (let s = 1; s <= SEEDS; s++) {
      let b; try { b = build(types[id], lv, s, s, unit); } catch (e) { seen['throws: ' + e.message] = s; continue; }
      if (s < 6) { const w = build(types[id], lv, s, s + 5 * lv, unit); if (w.bodyHtml !== b.bodyHtml || w.extraPages[0].bodyHtml !== b.extraPages[0].bodyHtml) seen['the wave numbers its copies through the levels and gets another page'] = s; }
      pages++; const { f, p } = faults(b.bodyHtml, b.extraPages[0].bodyHtml, unit, b.extraPages[0].title); f.forEach((x) => { seen[x] = seen[x] || s; }); if (s === 1) clean[id + '|' + lv] = clean[id + '|' + lv] || b;
      if (s < 6) { sigs.push(b.bodyHtml + b.extraPages[0].bodyHtml); at.push(places(p)); }
      p.items.forEach((it) => { if (it.multi || !it.opts.length || ['sort', 'prog'].includes(it.kind) || id === 'G3-723') return; const k = it.opts.length, i = it.opts.findIndex((o) => o.right); if (it.kind === 'tf') { tfs++; if (i === 0) yes++; } else (pos[k] = pos[k] || Array(k).fill(0))[i]++; });
    }
    ok(!Object.keys(seen).length, `${name}: ` + Object.entries(seen).slice(0, 6).map(([k, s]) => `${k} (seed ${s})`).join('; '));
    ok(new Set(sigs).size === sigs.length, `${name}: copies 1 to 5 repeat a page`);
    if (at[0] && at[0].split('|').filter((x) => /^\d+$/.test(x)).length > 2 && !SAMEKEY.has(id + '|' + lv)) ok(at[0] !== at[1], `${name}: copies 1 and 2 have the same answer places`);
    if (SEEDS >= 200) { for (const [k, a] of Object.entries(pos)) { const n = a.reduce((x, y) => x + y, 0); if (n >= 200) ok(a.every((x) => Math.abs(x / n - 1 / k) < 0.11), `${name}: the right answer sits ${a.map((x) => Math.round(100 * x / n)).join('/')} %`); } if (tfs >= 200) ok(Math.abs(yes / tfs - 0.5) < 0.11, `${name}: ${Math.round(100 * yes / tfs)} % are true`); }
  }
  /* render */
  // the words of a card, a line or a table field lie inside its frame (2 px for the foot of a letter)
  const BOXES = (poison) => { const R = [...document.querySelectorAll('.l2-card, .w1-read, [data-fr2-table] > div > div')].filter((e) => e.getClientRects().length); if (poison && R[0]) R[0].insertAdjacentHTML('beforeend', '<div style="position:relative;top:40px">au-dessous du cadre</div>'); const out = []; for (const c of R) { const q = c.getBoundingClientRect(), W = document.createTreeWalker(c, NodeFilter.SHOW_TEXT); let t; while ((t = W.nextNode())) { if (!t.data.trim() || t.parentElement.closest('svg')) continue; const g = document.createRange(); g.selectNodeContents(t); for (const b of g.getClientRects()) { const cut = b.height * 0.16; if (b.bottom - cut > q.bottom - 2 || b.top + cut < q.top + 1 || b.right > q.right + 1.5 || b.left < q.left - 1.5) { out.push('a text leaves its box: ' + t.data.trim().slice(0, 50)); break; } } } } return [...new Set(out)]; };
  const HEAD = (title, poison) => { const nb = (t) => t.replace(/\u2060/g, '').replace(/[\s\u00A0\u200B\u00AD]+/g, ' ').trim(), els = [...document.querySelectorAll('body *')].filter((e) => nb(e.textContent) === nb(title) && e.getClientRects().length), h = els[els.length - 1]; if (!h) return 'no heading on the page'; if (poison) h.textContent = poison; const W = document.createTreeWalker(h, NodeFilter.SHOW_TEXT); let t; while ((t = W.nextNode())) for (const m of t.data.matchAll(/[^\s\u00A0\u200B]+/g)) { const g = document.createRange(); g.setStart(t, m.index); g.setEnd(t, m.index + m[0].length); if (new Set([...g.getClientRects()].map((q) => Math.round(q.top / 6))).size > 1) return 'the heading breaks inside the word ' + m[0]; } const L = []; const W2 = document.createTreeWalker(h, NodeFilter.SHOW_TEXT); let u; while ((u = W2.nextNode())) for (const m of u.data.matchAll(/[^\s\u00A0\u200B]/g)) { const g = document.createRange(); g.setStart(u, m.index); g.setEnd(u, m.index + 1); L.push([m[0], Math.round(g.getBoundingClientRect().top / 6)]); } for (let i = 1; i < L.length; i++) if (/[?:!;»]/.test(L[i][0]) && L[i][1] !== L[i - 1][1]) return 'the heading breaks before « ' + L[i][0] + ' »'; return ''; };
  let shots = 0; if (!args.includes('--no-render')) {
    const puppeteer = require('puppeteer'), fs = require('fs'), { renderInstance } = require(path.join(WG, 'render', 'render-instance.js')), OUT = fs.mkdtempSync(path.join(require('os').tmpdir(), 'frw2-')), browser = await puppeteer.launch({ headless: 'new' }), page = await browser.newPage(); let tried = false;
    try { for (const id of IDS) for (const unit of unitsOf(id)) for (const lv of [1, 2, 3]) for (let s = 1; s <= SWEEP; s++) { const S = resolveStrings(id, 'fr', types[id]), w = withLevelInstruction(S, id, lv, 'fr'), tk = unit ? types[id].unitAxis.tokens(unit) : {}, fill = (x) => String(x).replace(/\{(\w+)\}/g, (m, k) => tk[k] || m), title = fill(w.title); try { const r = await renderInstance({ type: types[id], theme: null, unit, difficulty: lv, locale: 'fr', strings: { title, instruction: fill(w.instruction), ...(w.printTitle ? { printTitle: fill(w.printTitle) } : {}), source: 'locale' }, variant: s, page, outDir: OUT, baseName: 'x' }); shots++; const bad = [].concat(r.qa.lints || [], r.qa.verify || [], (await page.evaluate(HEAD, title)) || [], await page.evaluate(BOXES, false)); if (!tried && !args.includes('--no-poison')) { tried = true; ok(/breaks inside/.test(await page.evaluate(HEAD, title, 'les\u00A0articulations\u00A0du\u00A0corps\u00A0humain\u00A0et\u00A0ses\u00A0mouvements\u00A0quotidiens')), 'poison heading: a broken word is not found'); const HP = await page.evaluate(HEAD, 'les\u00A0articulations\u00A0du\u00A0corps\u00A0humain\u00A0et\u00A0ses\u00A0mouvements\u00A0quotidiens', 'Retour\u00A0en\u00A0arrière\u00A0possible\u00A0? Le\u00A0beurre,\u00A0l’œuf,\u00A0le\u00A0pain'); ok((await page.evaluate(BOXES, true)).some((x) => /leaves its box/.test(x)), 'poison box: a text under its frame is not found'); ok(/breaks before « \? »/.test(HP), 'poison heading: a line that starts with a sign is not found (' + HP + ')'); } ok(!bad.length, `render ${id} ${unit || ''} level ${lv} copy ${s}: ${bad.slice(0, 3).map((x) => (typeof x === 'string' ? x : JSON.stringify(x))).join('; ')}`); } catch (e) { ok(false, `render ${id} ${unit || ''} level ${lv} copy ${s}: ${e.message}`); } }
    } finally { await browser.close(); fs.rmSync(OUT, { recursive: true, force: true }); }
  }
  /* poison */
  let poisons = 0; if (!args.includes('--no-poison') && !ONLY.length && PN === 1) await require('./_fr-world-2-poison.js')({ clean, faults, ok, count: () => { poisons++; } });
  if (args.includes('--poison-only')) { /* run with --seeds=1 --no-render */ }
  /* no word and no rhythm tells the answer in the rows of statements (qa/_vf-words.js, 23 December 2026): signal words and careful words stand as often in true as in false ones */
  if (PN === 1 || ONLY.length) { const v = require('./_vf-words.js').gate('wave-yqc-fr', { only: ONLY, poison: !args.includes('--no-poison') }); ok(true); v.faults.forEach((x) => ok(false, x)); v.poisons.forEach(([name, found]) => { poisons++; ok(found, 'poison: not found: ' + name); }); }
  console.log(`verify-fr-world-2: ${pass} passed, ${fails.length} failed | ${IDS.length} types, ${pages} pages read, ${shots} rendered, ${poisons} poisons | ${Math.round((Date.now() - t0) / 1000)} s`);
  fails.slice(0, Number(opt('show', 60))).forEach((f) => console.log('  FAIL ' + f.slice(0, 700))); process.exit(fails.length ? 1 : 0);
})();
