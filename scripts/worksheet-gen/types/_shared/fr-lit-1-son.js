/**
 * fr-lit-1-son.js — the two sound pages of the French CP year (Batch fr-lit-1, Daily Teaching System, 2026-12-21), one
 * unit per sound lesson (32 lessons, data/literacy/fr-lit-1-scope.js):
 *
 *   G1-051 « Fiche de son »  j'entends, je vois, j'écris. On every page the header shows the graphème(s) in script, in
 *          cursive and in capitals with a reference word.
 *          brackets with the sign of the alphabet phonétique stand on the teacher's page only.
 *            level 1  circle the sound heard / find the graphème in three scripts / write it in cursive on Seyès
 *            level 2  tick the syllable where the sound is / find the words that hold the graphème / graphème + syllables
 *            level 3  tell the sound from its neighbour / build or complete words / three dictated words
 *   G1-052 « Je lis avec … »  level 1 syllables and words; level 2 syllables, words, sentences and a dictated word;
 *          level 3 a short text, a question whose answer is in the text, a sentence of the text to complete.
 *
 * READABLE BY CONSTRUCTION: every word the child reads or writes alone (data-fr-read, data-fr-write) belongs to lessons
 * 1 to N; the gate parses every printed word again. The listening tasks are computed from the parses
 * (data/literacy/fr-lit-1-sounds.js): a word whose sound a child may hear or not is never printed for it.
 */
'use strict';
const X = require('./fr-lit-1-kit.js');
const SC = require('../../data/literacy/fr-lit-1-scope.js');
const B = require('../../data/literacy/fr-lit-1-son.js');
const H = require('../../data/literacy/fr-lit-1-sounds.js');
const { K, T, W, esc } = X;
const { I } = H;

/* ------------------------------------------------------------------ what a lesson shows */
// gr: the graphèmes [spelling, reference word, words printed instead of a picture or a remark under it]; look: decoys of the spotting rows; w: what is written in cursive;
// enc: the encoding task of level 3 (voyelles | syl | gap [options] | mots)
const D = {
  'a-i-o': { gr: [['a', 'arbre'], ['i', 'igloo'], ['o', 'moto']], look: { a: 'o e d c u', i: 'l j t u r', o: 'a c e d u' }, enc: 'voyelles' },
  'u-e-accent': { gr: [['u', 'jupe'], ['é', 'étoile']], look: { u: 'v a o i e', é: 'a o c i u' }, enc: 'voyelles' },
  'l-r': { gr: [['l', 'lune'], ['r', 'robot']], look: { l: 'i t b f h', r: 'n v s i u' }, enc: 'syl' },
  's-m': { gr: [['s', 'souris'], ['m', 'marteau']], look: { s: 'c z r e x', m: 'u w v r e' }, enc: 'syl' },
  'f-e': { gr: [['f', 'fleur'], ['e', 'cheval']], look: { f: 't l h j k', e: 'a o c u s' }, enc: 'syl' },
  'ch-ou': { gr: [['ch', 'chat'], ['ou', 'ours']], look: { ch: 'cl ck oh cb sh', ou: 'oi au eu uo ov' }, enc: 'syl' },
  'v-j': { gr: [['v', 'vélo'], ['j', 'jupe']], look: { v: 'u w r n y', j: 'i g y l p' }, enc: 'syl' },
  'n-p': { gr: [['n', 'nid'], ['p', 'pomme']], look: { n: 'm u r h v', p: 'r j y f l' }, enc: 'syl' },
  t: { gr: [['t', 'tomate']], ex: ['tapis', 'moto'], look: { t: 'f l i h j k' }, enc: 'syl' },
  d: { gr: [['d', 'dé']], ex: ['domino', 'radis'], look: { d: 'a o c l t e' }, enc: 'syl' },
  'on-om': { gr: [['on', 'mouton'], ['om', 'pompier']], look: { on: 'ou no oi eu uo', om: 'mo ou em oi no' }, enc: ['on', 'ou'] },
  b: { gr: [['b', 'ballon']], ex: ['robe', 'bus'], look: { b: 'l h f k t v' }, enc: 'syl' },
  'an-am': { gr: [['an', 'orange'], ['am', 'lampe']], look: { an: 'na au ar ao eu', am: 'ma au mu im ar' }, enc: 'mots' },
  'c-k-qu': { gr: [['c', 'canard'], ['k', 'koala'], ['qu', 'masque']], look: { c: 'e o s a g', k: 'h l b t f', qu: 'pu gu ou gn du' }, enc: ['c', 't'] },
  'g-gu': { gr: [['g', 'gant'], ['gu', 'guitare']], look: { g: 'q p j y d', gu: 'qu ug pu gn ou' }, enc: ['g', 'b'] },
  'e-ouvert': { gr: [['è', 'zèbre'], ['ê', 'fenêtre'], ['e', 'fourchette']], look: { è: 'é e a ê o', ê: 'é e â è o' }, enc: ['è', 'é'] },
  oi: { gr: [['oi', 'oiseau']], ex: ['poisson', 'étoile'], look: { oi: 'io ou on ai ei ol' }, enc: ['oi', 'ou'] },
  'eu-oeu': { gr: [['eu', 'feu'], ['eu', 'fleur'], ['œu', 'œuf']], look: { eu: 'ue en ou au on', œu: 'ou eu ue au on' }, enc: ['eu', 'ou'] },
  'b-ou-d': { gr: [['b', 'ballon'], ['d', 'dé']], look: { b: 'd p q h', d: 'b p q a g' }, enc: 'syl' },
  'z-s-y': { gr: [['z', 'zèbre'], ['s', 'rose'], ['y', 'stylo']], look: { z: 's x n v e', y: 'v g j p u' }, enc: ['s', 'ss'] },
  'in-im-un': { gr: [['in', 'lapin'], ['im', null, 'le timbre'], ['un', null, 'lundi']], look: { in: 'ni an un on iu', im: 'mi in am um om', un: 'nu in on an ur' }, enc: ['in', 'an'] },
  'ain-ein': { gr: [['ain', 'main'], ['ein', 'ceinture'], ['aim', null, 'la faim']], look: { ain: 'ian oin ein ani an', ein: 'ien ain en oin eni' }, enc: 'mots' },
  'au-eau': { gr: [['au', 'autruche'], ['eau', 'bateau']], look: { au: 'ua an ou eu ai', eau: 'eu aeu aue ea uae' }, enc: ['eau', 'ou'] },
  'en-em': { gr: [['en', 'dent'], ['em', null, 'le temps']], look: { en: 'ne an eu on em', em: 'me am en om un' }, enc: 'mots' },
  'ai-ei-h': { gr: [['ai', 'balai'], ['ei', 'baleine'], ['h', 'hibou']], look: { ai: 'ia au oi an ei', ei: 'ie eu oi ai en', h: 'b n k l d' }, enc: ['ai', 'oi'] },
  'c-cedille': { gr: [['c', 'citron'], ['ç', 'balançoire']], look: { ç: 'c s g e z o' }, enc: 'mots' },
  'g-ge': { gr: [['g', 'girafe'], ['ge', 'pigeon']], look: { ge: 'eg gu ga ce qe je' }, enc: ['g', 'ch'] },
  'er-ez-et': { gr: [['er', 'panier', 'comme « é »'], ['ez', 'nez', 'comme « é »'], ['et', 'robinet', 'comme « è »']], look: { er: 're en et es or', ez: 'ze er es en az', et: 'te el er ef ot' }, enc: 'mots' },
  gn: { gr: [['gn', 'montagne']], ex: ['peigne', 'champignon'], look: { gn: 'ng qn gu pn ny gm' }, enc: 'mots' },
  ill: { gr: [['ill', 'fille']], ex: ['papillon', 'chenille'], look: { ill: 'il lil ell ili all lli' }, enc: 'mots' },
  'ail-eil-euil': { gr: [['ail', 'portail'], ['eil', 'soleil'], ['euil', 'écureuil'], ['ouil', 'grenouille']], look: { ail: 'ial eil oil all ali', eil: 'ail iel ell oil eli', euil: 'eul ouil eil ueil' }, enc: 'mots' },
  'ien-oin-ph': { gr: [['ien', 'chien'], ['oin', null, 'un point'], ['ph', 'phare']], look: { ien: 'ein eni ion ieu ier', oin: 'ion ain on oiu ein', ph: 'pn qh hp bh pl' }, enc: 'mots' },
  'y-x-w-tion': { gr: [['y', 'crayon'], ['x', 'saxophone'], ['w', 'kiwi'], ['tion', null, 'une addition']], look: { y: 'v g j p u', x: 'k z v s r', tion: 'toin tian noit tien lion' }, enc: 'mots' },
};
/** the sounds of the lesson for the teacher, with the signs of the alphabet phonétique */
const SOUNDS = {
  'a-i-o': 'a : [a] · i : [i] · o : [o] ou [ɔ]. Le « o » de bol et celui de moto ne sonnent pas pareil : les deux sont acceptés.',
  'u-e-accent': 'u : [y] · é : [e]', 'l-r': 'l : [l] · r : [ʁ]', 's-m': 's : [s] · m : [m]', 'f-e': 'f : [f] · e : [ə], comme dans cheval', 'ch-ou': 'ch : [ʃ] · ou : [u]', 'v-j': 'v : [v] · j : [ʒ]', 'n-p': 'n : [n] · p : [p]',
  t: 't : [t]', d: 'd : [d]', 'on-om': 'on, om : [ɔ̃]', b: 'b : [b]', 'an-am': 'an, am : [ɑ̃]', 'c-k-qu': 'c, k, qu : [k]', 'g-gu': 'g, gu : [g]', 'e-ouvert': 'è, ê, e (mer) : [ɛ]', oi: 'oi : [wa]',
  'eu-oeu': 'eu, œu : [ø], comme dans feu, ou [œ], comme dans fleur. On entend deux sons proches : feu, fleur.', 'b-ou-d': 'b : [b] · d : [d]', 'z-s-y': 'z : [z] · s entre deux voyelles : [z] · y : [i]',
  'in-im-un': 'in, im : [ɛ̃] · un : [œ̃] ; beaucoup de Français disent aussi [ɛ̃]', 'ain-ein': 'ain, ein, aim : [ɛ̃]', 'au-eau': 'au, eau : [o]', 'en-em': 'en, em : [ɑ̃]', 'ai-ei-h': 'ai, ei : [ɛ] · le « h » ne s’entend pas',
  'c-cedille': 'c devant e, i, y : [s] · ç devant a, o, u : [s]', 'g-ge': 'g devant e, i, y : [ʒ] · ge devant a, o : [ʒ]',
  'er-ez-et': 'er, ez : [e], comme dans panier, nez · et : [ɛ], comme dans robinet. Le petit mot « et » se dit [e] ; à la fin d’un mot, « et » se dit [ɛ].', gn: 'gn : [ɲ]', ill: 'ill : [ij], comme dans fille',
  'ail-eil-euil': 'ail : [aj] · eil : [ɛj] · euil : [œj] · ouill : [uj]. Tous finissent par [j], comme à la fin de « soleil ».', 'ien-oin-ph': 'ien : [jɛ̃] · oin : [wɛ̃] · ph : [f]',
  'y-x-w-tion': 'y : [j], comme dans crayon · x : [ks] · tion : [sjɔ̃] · w se lit [v] dans wagon et [w] dans kiwi, week-end.',
};
const NAME = (id) => SC.byId[id].name;
const U = (s) => s.toLocaleUpperCase('fr');
const L = (id) => SC.byId[id];

/** the reading words of a lesson; lessons 1 and 2 have none */
const words = (id) => (B.SONS[id] ? B.SONS[id].W : []);
/** words of the lessons before that do not hold the spelling (the newest first) */
function earlier(id, without) {
  const n = L(id).n, out = [], never = id === 'b' ? /d/ : /$^/;
  for (const l of SC.LESSONS.filter((x) => x.n < n && B.SONS[x.id]).reverse()) for (const w of B.SONS[l.id].W) if (!never.test(w) && w === w.toLowerCase() && !without.some((g) => w.includes(g)) && w.length > (n < 5 ? 1 : 2) && !out.includes(w)) out.push(w);   // no first names: a word may stand in cursive without a capital
  return out.slice(0, 40);
}
const SPOT = (id) => Object.keys(D[id].look);

/* ------------------------------------------------------------------ the header */
function header(id) {
  const g = D[id].gr, n = g.length, cw = Math.floor((W - 24) / n);
  const cell = ([s, w, txt]) => {
    const under = txt && w ? `<span class="fr-t" data-dk-box style="font-size:15px;line-height:18px;color:#3A3530">${esc(txt)}</span>` : '';
    const pic = !w && txt ? `<span class="fr-t" data-dk-box data-fr-repere="${esc(txt)}" style="font-size:19px;line-height:24px">${esc(txt).replace(s, `<span style="color:${T.teal}">${esc(s)}</span>`)}</span>` : w ? `<div style="display:flex;flex-direction:column;align-items:center;gap:0">${X.fig(I[w].p, under ? 40 : 44)}<span class="fr-t" data-dk-box data-fr-repere="${esc(w)}" style="font-size:15px;line-height:18px">${repere(w, s, id)}</span>${under}</div>` : '';
    const big = n > 3 ? 26 : s.length > 2 ? 32 : 38, curs = `<div data-dk-box style="flex:none;height:${n > 3 ? 36 : 62}px;display:flex;align-items:center;color:${T.ink}${/[fgjpqyz]/.test(s) ? `;position:relative;top:-${n > 3 ? 0 : 6}px` : ''}">${X.cur(s, n > 3 ? 20 : 30)}</div>`;   // four graphèmes: the cursive stands under the print
    return `<div style="width:${cw}px;display:flex;align-items:center;justify-content:center;gap:${n > 3 ? 8 : 12}px"><div style="display:flex;flex-direction:column;align-items:center${n > 3 ? ';padding-bottom:15px' : ''}"><span class="fr-t" data-dk-box data-fr-gr="${esc(s)}" style="font-size:${big}px;line-height:${big + 2}px;color:${T.teal}">${esc(s)}</span>${n < 4 ? `<span class="fr-t" data-dk-box style="font-size:17px;line-height:20px">${esc(U(s))}</span>` : curs}</div>${n < 4 ? curs : ''}${pic}</div>`;
  };
  const more = (D[id].ex || []).map((w) => `<div style="display:flex;flex-direction:column;align-items:center;width:104px">${X.fig(I[w].p, 44)}<span class="fr-t" data-dk-box data-fr-repere="${esc(w)}" style="font-size:15px;line-height:18px">${repere(w, g[0][0], id)}</span></div>`).join('');
  return X.cream(more ? `<div style="display:flex;align-items:center;justify-content:center;width:${W - 24}px;gap:26px">${cell(g[0]).replace(/width:\d+px/, 'width:220px')}${more}</div>` : g.map(cell).join(''), W, 82, 'padding:0 10px;');
}
/** the reference word, its graphème in teal (the one with the lesson's sound) */
function repere(w, s, id) {
  const parts = I[w].g.split(' '); const mine = L(id).gpc; let done = false;
  return parts.map((g) => { const sp = g.split(':')[0]; const hit = !done && (sp === s || (s === 'ail' || s === 'eil' || s === 'euil' || s === 'ouil' ? /^(il|ill)$/.test(sp) : false)) && (mine.includes(g) || s.length > 2 || sp === s); if (hit) done = true; if (!done && s === 'y' && sp.length > 1 && sp.includes('y')) { done = true; return esc(sp).replace('y', `<span style="color:${T.teal}">y</span>`); } return hit ? `<span style="color:${T.teal}">${esc(sp)}</span>` : /:_$/.test(g) ? `<span class="fr-m">${esc(sp)}</span>` : esc(sp); }).join('');
}

/* ------------------------------------------------------------------ part 1: j'entends */
const short = (w, n) => I[w].s.split('-').length <= n;
/** a pool in the order copy v takes from it: the odd copies start with one half, the even ones with the other, so two copies
 *  share a word only when the half is too short */
function halves(order, k, v) { const h = order.filter((_, i) => i % 2 === v % 2), t = h.length ? (Math.floor((v - 1) / 2) * k) % h.length : 0; return [...h.slice(t), ...h.slice(0, t), ...order.filter((_, i) => i % 2 !== v % 2)]; }
/** k pictures out of a pool, walking through it copy by copy; max = the most a copy takes, so that two copies share none */
function deal(rng, pool, k, v, used, max = k, salt = '') {
  // one fixed order per pool (the seed of the page only shuffles what the copy prints)
  const walk = halves(pool.slice().sort((a, b) => hash(a + salt) - hash(b + salt)), max, v), out = walk.filter((w) => !used.has(w)).slice(0, k);
  walk.forEach((w) => { if (out.length < k && !out.includes(w)) out.push(w); });
  out.forEach((w) => used.add(w)); return out;
}
const hash = (s) => { let h = 7; for (const c of s) h = (h * 31 + c.codePointAt(0)) % 100003; return h; };
const picCard = (w, inner, cw, ch, ps) => X.card(`${X.fig(I[w].p, ps)}${inner}`, cw, ch, 'flex-direction:column;justify-content:space-between;padding:6px 4px;');

function hearChips(id, rng, v, set, { k = 8, cols = 4, ps = 58, title, maxSyl = 2 }) {
  const hd = X.part(title);
  const ids = set.map((x) => x[0]), used = new Set(), per = Math.floor(k / set.length), items = [];
  let extra = k - per * set.length; const from = v % set.length, j0 = X.page().sec;
  set.forEach(([s], j) => { const e = (j - from + set.length) % set.length < extra ? 1 : 0; const pool = H.only(s, ids); const easy = pool.filter((w) => short(w, maxSyl)), mx = per + (k % set.length ? 1 : 0); for (const w of deal(rng, easy.length >= mx * 2 ? easy : pool, per + e, v, used, mx)) items.push([w, j]); });
  let mix; for (let i = 0; i < 60; i++) { mix = rng.shuffle(items.slice()); if (i < 50 && mix[0][1] !== (v + j0) % set.length) continue; if (!mix.some((x, q) => q > 1 && x[1] === mix[q - 1][1] && x[1] === mix[q - 2][1])) break; }
  const cw = Math.floor((W - (cols - 1) * 8) / cols), wide = set.some((x) => x[1].length > 2);
  X.names(mix.map((x) => x[0]));
  const cards = mix.map(([w, j]) => picCard(w, X.pick(set.map((x) => x[1]), j, { fs: wide ? 15 : 19, h: 32, minW: set.length > 2 ? 30 : 40, pad: wide ? 6 : 8, gap: 5, read: false, calc: `son:${w}`, keyText: `${w} : ${H.api(set[j][0], w)}` }), cw, ps + 46, ps));
  return hd + grid(cards, cols);
}
const grid = (cards, cols, gap = 8) => `<div style="display:grid;grid-template-columns:repeat(${cols},max-content);justify-content:space-between;row-gap:${gap}px;width:${W}px">${cards.join('')}</div>`;

/** pictures without the sound; in the first lesson of a sound never one with its close neighbour (d/t, f/v, k/g, on/an/in …):
 *  those meet later, when both are firm */
const NEIGHBOUR = { 'f-e': ['v'], t: ['d'], d: ['t', 'b'], b: ['d', 'p'], 'on-om': ['an', 'in'], 'an-am': ['on', 'in'], 'c-k-qu': ['g'], 'g-gu': ['k'], 'in-im-un': ['on'], gn: ['n'] };
const strangers = (id, s, max) => { const all = H.none([s]).filter((w) => short(w, max)), far = all.filter((w) => H.none(NEIGHBOUR[id] || []).includes(w)); return far.length >= 12 ? far : all; };
/** k odd ones out: the first half has a sound that is close to s (never the one kept apart in this lesson), the others are any
 *  words; the order is this lesson's own, so the same pictures do not come back in every lesson */
function intruders(id, rng, s, max, k, v, used, step) {
  const all = strangers(id, s, max), close = (H.NEAR[s] || []).filter((q) => !(NEIGHBOUR[id] || []).includes(q)), near = all.filter((w) => close.some((q) => H.only(q, []).includes(w)));
  const a = near.length >= 4 ? deal(rng, near, Math.ceil(k / 2), v, used, Math.ceil(step / 2), id) : [];
  return a.concat(deal(rng, all, k - a.length, v, used, step - Math.ceil(step / 2) || 1, id + 'x'));
}
/** one sound: circle every picture whose word has it */
function hearCircle(id, rng, v, [s, lab], { k = 8, cols = 4, ps = 74 }) {
  const hd = X.part(`Entoure l’image quand tu entends le son « ${lab} »${s === 'yy' ? ' de « crayon »' : ''}.`);
  const used = new Set(), yes = k < 6 ? 2 : 4 + (v % 2), pool = H.only(s, []), easy = pool.filter((w) => short(w, 2));
  const a = deal(rng, easy.length >= 10 ? easy : pool, Math.min(yes, pool.length), v, used, k < 6 ? 2 : 5);
  const b = intruders(id, rng, s, 2, k - a.length, v, used, 4);
  const list = X.unpat(rng, [...a.map((w) => [w, 1]), ...b.map((w) => [w, 0])], (x) => x[1] === 1);
  const cw = Math.floor((W - (cols - 1) * 8) / cols);
  const cells = list.map(([w, r]) => ({ text: w, right: r === 1, html: X.fig(I[w].p, ps), style: `width:${cw}px;height:${ps + 12}px` }));
  X.names(list.map(([w]) => w));
  return hd + X.multi(cells, { h: ps + 12, wrap: true, gap: 8, pad: 0, calc: `entend:${s}`, style: `width:${W}px;` });
}

/** the syllable that holds the sound; falls back to « the word without the sound » when the sound has too few such words */
/** the syllable as it is heard: pou-ssin says « sin » */
const sylHeard = (s) => s.replace(/^([bcdfglmnprst])\1/, '$1');
function hearSyllable(id, rng, v, set, odd = false, k = 6) {   // odd: three frames with an odd one out (a yod always sits in the last syllable)
  const pools = set.map(([s]) => H.WORDS.filter((w) => H.syllableOf(w, s) >= 0 && short(w, 3)));
  if (!odd && pools.every((q) => q.length >= (set.length > 1 ? 5 : 8))) {
    const hd = X.part(set.length === 1 ? `Où entends-tu le son « ${set[0][1]} » ? Coche la case de la syllabe.` : 'Où entends-tu ce son ? Coche la case de la syllabe.'), used = new Set(), items = [];
    set.forEach(([s, lab], j) => { const n = Math.floor(k / set.length) + (j < k % set.length ? 1 : 0); for (const w of balance(rng, pools[j], s, n, v, used, set.length > 2 ? j : 0)) items.push({ w, s, lab, at: H.syllableOf(w, s) }); });
    let mix = rng.shuffle(items); for (let q = 0; q < 40 && (mix[0].at > 0 ? 1 : 0) !== v % 2; q++) mix = rng.shuffle(items); const one = set.length === 1, cw = Math.floor((W - 16) / 3);
    X.names(mix.map((x) => x.w));
    const cards = mix.map(({ w, s, lab, at }) => {
      const syl = I[w].s.split('-');
      const boxes = X.pick(syl.map((x, i) => ({ text: `syllabe ${i + 1}`, html: '' })), at, { h: 32, minW: 34, pad: 0, gap: 3, read: false, calc: `syllabe:${w}:${s}`, keyText: `${w} : « ${sylHeard(syl[at])} », ${at + 1}${at ? 'e' : 're'} syllabe` }).replace(/class="fr-chip"/g, 'class="fr-chip fr-syl"');
      return X.card(`${X.fig(I[w].p, k < 6 ? 60 : 66)}<div style="display:flex;flex-direction:column;gap:6px;align-items:center;flex:1">${one ? '' : X.snd(lab, 18)}${boxes}</div>`, cw, k < 6 ? 76 : 88, 'gap:8px;padding:0 8px;');
    });
    return hd + grid(cards, 3);
  }
  const [s, lab] = set[0], hd = X.part(s === 'yy' ? 'Dans chaque cadre, barre l’image où tu n’entends pas le dernier son de « soleil ».' : `Dans chaque cadre, barre l’image où tu n’entends pas le son « ${lab} ».`), used = new Set();
  const all = H.only(s, []), own = s !== 'yy' ? all : id === 'y-x-w-tion' ? all.filter((w) => /y/.test(w)) : all.filter((w) => !/y/.test(w)), yes = deal(rng, own, Math.min(6, own.length), v, used), no = intruders(id, rng, s, 3, 3, v, used, 3);
  if (yes.length < 6) yes.push(...deal(rng, all, 6 - yes.length, v, used)); yes.push(...rng.shuffle(yes.splice(0)));
  const at = X.positions(rng, 3, 3), cw = Math.floor((W - 16) / 3), named = [];
  const cards = at.map((q, i) => { const tr = [yes[2 * i], yes[2 * i + 1]]; tr.splice(q, 0, no[i]); named.push(tr.join(', ')); return X.card(X.pick(tr.map((w) => ({ text: w, html: X.fig(I[w].p, k < 6 ? 54 : 60) })), q, { h: k < 6 ? 74 : 82, minW: 64, pad: 0, gap: 4, read: false, calc: `intrus:${s}` }).replace(/class="fr-chip"/g, 'class="fr-chip fr-syl"'), cw, k < 6 ? 92 : 102, 'justify-content:center;padding:0;'); });
  X.names(named.map((x, i) => `cadre ${i + 1} : ${x}`).join(' · '));
  return hd + grid(cards, 3);
}
/** n words whose syllable places are mixed (never the same place for all) */
function balance(rng, pool, s, n, v, used, shift = 0) {   // shift: the next sound of the page starts at another place
  const by = {}; pool.filter((w) => !used.has(w)).sort((a, b) => hash(a) - hash(b)).forEach((w) => { const syl = I[w].s.split('-').length, at = H.syllableOf(w, s); const k = at === 0 ? 'a' : at === syl - 1 ? 'c' : 'b'; (by[k] = by[k] || []).push(w); });
  // the middle syllable comes less often: only a long word has one
  const three = ['a', 'c', 'b'].filter((k) => by[k]), keys = three.length === 3 ? ['a', 'c', 'b', 'a', 'c'] : three, out = []; let i = v + shift; const at = Object.fromEntries(keys.map((k) => [k, 0])); const own = Object.fromEntries(three.map((k) => { const q = halves(by[k], 3, v); return [k, q.slice(0, by[k].filter((_, i) => i % 2 === v % 2).length)]; })), enough = three.length > 1 && three.filter((k) => own[k].length).length > 1 && three.reduce((x, k) => x + own[k].length, 0) >= n; three.forEach((k) => { by[k] = enough ? own[k] : halves(by[k], 3, v); });
  for (let guard = 0; out.length < n && guard < 200; guard++) { const k = keys[i++ % keys.length], list = by[k]; if (!list.length) continue; const w = list[at[k]++ % list.length]; if (!used.has(w)) { used.add(w); out.push(w); } }
  pool.forEach((w) => { if (out.length < n && !used.has(w)) { used.add(w); out.push(w); } });
  return out;
}

/* ------------------------------------------------------------------ part 2: je vois */
const FORM = ['s', 'c', 'm'];   // script, cursive, capitals
/** the cursive's strokes reach 2.3 times its size: 18 px in a box of 46, lifted so that the long strokes keep the same distance to both edges */
const FULL = ['a-i-o', 'ail-eil-euil', 'ien-oin-ph'];   // three rows on a full page: 16 px in a box of 41
const curBox = (t, id) => `<span style="position:relative;top:-${FULL.includes(id) ? 4 : 5}px">${X.cur(t, FULL.includes(id) ? 16 : 18)}</span>`;
const show = (g, f, id) => (f === 'c' ? { text: g + ' (cursive)', html: curBox(g, id) } : f === 'm' ? { text: U(g), html: esc(U(g)) } : { text: g, html: esc(g) });
function spotRow(g, decoys, rng, v, k = 10, id = '') {
  const hits = 4 + ((v + hash(g)) % 2), forms = rng.shuffle(['s', 'c', 'm', 's', 'c']).slice(0, hits);
  const dec = rng.shuffle(decoys.concat(decoys)).slice(0, k - hits).map((d, i) => ({ ...show(d, FORM[(i + v) % 3], id), right: false }));
  const cells = X.unpat(rng, forms.map((f) => ({ ...show(g, f, id), right: true })).concat(dec), (c) => c.right);
  return cells;
}
function spotRows(id, rng, v) {
  const t = SPOT(id), rows = t.length === 1 ? [t[0], t[0]] : t.slice(0, 3); const long = t.some((x) => x.length > 3);
  const hd = X.part(rows[0] === rows[1] ? `Entoure « ${t[0]} » partout où tu le vois.` : 'Dans chaque ligne, entoure ce que montre l’étiquette.');
  const html = rows.map((g, i) => {
    const cells = spotRow(g, D[id].look[g].split(' '), rng, v + i, long ? 8 : g.length > 1 ? 9 : 11, id);
    const n = cells.filter((c) => c.right).length;
    return X.row(`<span class="fr-chip" data-dk-box style="height:38px;width:54px;font-size:20px;background:${T.tealSoft};color:${T.ink}">${esc(g)}</span>${X.multi(cells, { h: FULL.includes(id) ? 41 : 46, minW: 36, pad: 4, fs: 20, justify: 'space-between', style: `width:${W - 66}px;`, keyText: `${g} : ${n} fois`, calc: `lettres:${g}` })}`, 12);
  }).join('');
  return hd + X.col(html, 5);
}
/** words that hold the graphème(s), in the three scripts */
function spotWords(id, rng, v) {
  const G = [...new Set(D[id].gr.map((g) => g[0]))].filter((g) => !(id === 'e-ouvert' && g === 'e') && g !== 'aim'); const mine = L(id).gpc;
  const holds = (w) => { const pr = X.parseOf(w); return pr && pr.split(' ').some((g) => mine.includes(g) && G.includes(g.split(':')[0].replace(/^(il|ill)$/, (m) => m)) || (id === 'ail-eil-euil' && /(ail|eil|euil|ouil)/.test(w)) || (id === 'ill' && /:iy/.test(pr))); };
  const vis = id === 'ail-eil-euil' ? ['ail', 'eil', 'euil', 'ouil'] : id === 'c-cedille' ? ['ç'] : id === 'g-ge' ? ['g'] : id === 'z-s-y' ? ['z', 'y'] : id === 'c-k-qu' ? ['k', 'qu'] : id === 'b-ou-d' ? [v % 2 ? 'b' : 'd'] : G;   // b and d: one of the two letters is asked, words with the other stand beside it
  const one = (list) => list.filter((w, i) => w === w.toLowerCase() && !list.some((x, j) => j < i && (x + 's' === w || w + 's' === x || x + 'e' === w)));   // grain, grains: one of them
  const yes = one(words(id)).filter((w) => holds(w) && vis.some((g) => w.toLowerCase().includes(g)) && w.length < 11 && w.length > 2), no = one(id === 'b-ou-d' ? words(id).filter((w) => !w.includes(vis[0])) : earlier(id, vis)).filter((w) => w.length < 9);
  const kY = 5 + (v % 2), a = everyKind(vis, yes.slice().sort((x, y) => hash(x) - hash(y)), kY, v), b = X.window(no.slice().sort((x, y) => hash(x + 'n') - hash(y + 'n')), 12 - a.length, v, 0, 7);
  const forms = rng.shuffle(Array.from({ length: 12 }, (_, i) => FORM[i % 3]));
  const cells = X.unpat(rng, a.map((w) => [w, true]).concat(b.map((w) => [w, false])), (c) => c[1]).map(([w, r], i) => {
    const f = forms[i], cap = f === 'm'; return { text: w, right: r, html: f === 'c' ? `<span data-fr-read="1">${curBox(w.toLowerCase(), id)}</span>` : `<span data-fr-read="1">${esc(cap ? U(w) : w)}</span>`, style: `width:${Math.floor((W - 30) / 4)}px` };
  });
  return X.part(`Entoure les mots où tu vois ${orList(vis.map(guil))}.`) + X.multi(cells, { h: FULL.includes(id) ? 41 : 46, wrap: true, gap: FULL.includes(id) ? 5 : 7, pad: 4, fs: 18, style: `width:${W}px;`, calc: `vois:${vis.join(',')}` });
}
/** k words, every graphème asked for in one of them at least (« un » has only a few words) */
function everyKind(vis, list, k, v) {
  const out = []; for (const g of vis) { const l = list.filter((w) => w.includes(g) && !out.includes(w)); if (l.length) out.push(l[(v - 1) % l.length]); }
  for (const w of X.window(list, list.length, 1 + ((v - 1) * 6) % list.length, 0, 1)) if (out.length < k && !out.includes(w)) out.push(w);
  return out.slice(0, k);
}
const guil = (g) => `« ${g} »`;
const orList = (a) => (a.length < 2 ? a[0] : a.slice(0, -1).join(', ') + ' ou ' + a[a.length - 1]);

/* ------------------------------------------------------------------ level 3: encode */
const VOWEL_WORDS = {
  'a-i-o': 'lama tapis radis robot moto domino brocoli koala avocat chocolat canard'.split(' '),
  'u-e-accent': 'canapé bus vélo nuage lune dé jupe domino clé pull plume cube tortue fusée tulipe écharpe'.split(' '),
};
/** the vowel letter of every syllable, or null when a syllable has another vowel */
function vowelsOf(w, id) { const ok = id === 'a-i-o' ? ['a', 'i', 'o'] : ['a', 'i', 'o', 'u', 'é']; const v = I[w].g.split(' ').map((g) => g.split(':')).filter(([, s]) => SC.VOWELS.includes(s)); return v.length === I[w].s.split('-').length && v.every(([sp, s]) => ok.includes(s) && sp === s) ? v.map((x) => x[0]) : null; }
function vowelBoxes(id, rng, v, k, title = 'Écris la voyelle que tu entends dans chaque syllabe.') {
  const hd = X.part(title);
  const pool = VOWEL_WORDS[id].filter((w) => I[w] && vowelsOf(w, id)), list = rng.shuffle(X.window(pool, k, v)), cw = Math.floor((W - 16) / 3);
  X.names(list);
  const cards = list.map((w) => { const vs = vowelsOf(w, id); const lab = X.nextLab(); X.pushKey(lab, `${w} : ${vs.join(' - ')}`);
    return X.card(`${X.fig(I[w].p, 60)}<div data-c3-item="${lab}" data-c3-key="${vs.join(' ')}" data-fr-calc="voyelles:${w}" style="display:flex;gap:4px;flex:1;justify-content:center">${vs.map(() => `<div class="fr-ans" data-dk-box data-fr-box="1" style="width:36px;height:38px"></div>`).join('')}</div>`, cw, 74, 'gap:6px;padding:0 8px;'); });
  return hd + grid(cards, 3);
}
/** the first syllable of a word, spelled with what lessons 1 to N taught, when it is an open syllable that starts with a consonant of the lesson */
function firstSyl(w, n, only) {
  const P = I[w].g.split(' '), a = P[0], b = P[1], c = P[2] && P[2].split(':'); if (!b) return null;
  const [cs, cv] = a.split(':'), [vs, vv] = b.split(':');
  if (SC.VOWELS.includes(cv) || !SC.VOWELS.includes(vv) || !only.includes(a) || SC.lessonOfCode.get(b) > n) return null;
  if (c && c[1] !== '_' && SC.VOWELS.includes(c[1])) return null;
  const nx = P[3] && P[3].split(':'); if (c && c[1] !== '_' && nx && nx[1] !== '_' && !SC.VOWELS.includes(nx[1]) && !(/^[rl]$/.test(nx[1]) && !/^[rl]$/.test(c[1]))) return null;   // closed: tor-tue
  if (c && c[1] !== '_' && !nx) return null;                                                                                                                                     // closed: bol
  return cs + vs;
}
function sylItems(id) { const n = L(id).n; return H.WORDS.map((w) => [w, firstSyl(w, n, L(id).gpc)]).filter((x) => x[1]); }
function sylPick(id, rng, v, k = 6) {
  const hd = X.part('Quelle syllabe entends-tu au début du mot ? Entoure.');
  const n = L(id).n, own = sylItems(id), all = own.length < 14 ? own.concat(H.WORDS.map((w) => [w, firstSyl(w, n, SC.LESSONS[SC.LESSONS.indexOf(L(id)) - 1].gpc)]).filter((x) => x[1])) : own, cons = SC.LESSONS.filter((x) => x.n <= n).flatMap((x) => x.gpc).filter((g) => { const [s, p] = g.split(':'); return !SC.VOWELS.includes(p) && p !== '_' && 'lrsmfvnptdb'.includes(s) || g === 'ch:ch'; }).map((g) => g.split(':')[0]);
  const NEAR = { b: 'pd', d: 'bt', p: 'bt', t: 'dp', m: 'n', n: 'm', f: 'v', v: 'f', ch: 's', s: 'ch', c: 's', g: 'j', j: 'ch', k: '', q: '' }, both = id === 'b-ou-d';   // a wrong first letter never stands beside the letter it is mistaken for
  const vow = ['a', 'i', 'o', 'u', 'é'].concat(n >= 6 ? ['ou'] : []);
  const order = all.slice().sort((a, b) => hash(a[0]) - hash(b[0])), used = new Set(), list = [];
  // the odd copies take from one half of the words, the even ones from the other: two copies share a word only when the half is short
  const nh = order.filter((_, i) => i % 2 === v % 2).length, walk = halves(order, k, v).slice(0, nh), rest = order.filter((x) => !walk.includes(x)), all3 = [...walk, ...walk, ...rest, ...rest];
  for (let i = 0; list.length < Math.min(k, order.length) && i < all3.length; i++) { const x = all3[i], again = i >= walk.length && (i < 2 * walk.length || i >= 2 * walk.length + rest.length); if (list.some((y) => y[0] === x[0]) || (!again && used.has(x[1]))) continue; used.add(x[1]); list.push(x); }
  const at = X.positions(rng, list.length, 3), cw = Math.floor((W - 16) / 3), mix = rng.shuffle(list);
  X.names(mix.map((x) => x[0]));
  const cards = mix.map(([w, s], i) => {
    const c = (/^(ch|qu|gu)(?=[a-zéèêûœ])/.exec(s) || [s[0]])[0], vv = s.slice(c.length); const oc = both && 'bd'.includes(c) ? (c === 'b' ? 'd' : 'b') : rng.shuffle(cons.filter((x) => x !== c && !(NEAR[c] || '').includes(x)))[0], ov = rng.shuffle(vow.filter((x) => x !== vv && !w.startsWith(c + x) && !(/^[cg]$/.test(c) && /[ié]/.test(x)) && !(/^(qu|gu)$/.test(c) && /[uo]/.test(x))))[0];
    const q = X.place(rng, s, [oc + vv, c + ov], at[i]);
    return X.card(`${X.fig(I[w].p, 58)}${X.pick(q.opts, q.right, { fs: 18, h: 34, minW: 38, pad: 4, gap: 4, calc: `debut:${w}`, keyText: `${w} : ${s}` })}`, cw, 74, 'gap:6px;padding:0 6px;justify-content:space-between;');
  });
  return hd + grid(cards, 3);
}
/** the words of a lesson with one gap: options = two spellings with different sounds */
function gapPool(id, opts) {
  const n = L(id).n, code = (g) => { const [s, p] = g.split(':'); return p === '_' ? null : s; };
  const SND = { b: 'b', on: 'on', ou: 'ou', an: 'an', c: 'k', t: 't', g: id === 'g-ge' ? 'j' : 'g', ch: 'ch', è: 'è', é: 'é', oi: 'oi', eu: 'eu', in: 'in', eau: 'o', ai: 'è', s: 'z', ss: 's' };
  return Object.fromEntries(opts.map((o) => [o, H.WORDS.filter((w) => I[w].n <= n && w.length < 10 && !opts.some((q) => q !== o && I[w.replace(o, q)]) && (() => { const P = I[w].g.split(' '); const hit = P.filter((g) => code(g) === o && g.split(':')[1] === SND[o]); const other = P.filter((g) => opts.some((q) => q !== o && (code(g) === q || g.split(':')[1] === SND[q]))); return hit.length === 1 && P.filter((g) => code(g) === o).length === 1 && !other.length && P.filter((g) => g.split(':')[1] === SND[o]).length === 1; })())]));
}
function gapWords(id, rng, v, opts, k = 6) {
  const hd = X.part(id === 'z-s-y' ? 'Complète avec « s » ou « ss ». Entre deux voyelles, « s » se lit comme « z ».' : `Complète les mots avec ${guil(opts[0])} ou ${guil(opts[1])}.`);
  const pools = gapPool(id, opts), used = new Set(), items = []; const a = 3 + (v % 2 && pools[opts[0]].length > 5 ? 1 : 0);
  deal(rng, pools[opts[0]], a, v, used, 4).forEach((w) => items.push([w, opts[0]])); deal(rng, pools[opts[1]], k - a, v, used, 3).forEach((w) => items.push([w, opts[1]]));
  const mix = X.unpat(rng, items, (x) => x[1] === opts[0]), cw = Math.floor((W - 16) / 3);
  X.names(mix.map((x) => x[0]));
  const cards = mix.map(([w, o]) => {
    const P = I[w].g.split(' '), at = P.findIndex((g) => g.split(':')[0] === o && !/:_$/.test(g)); const seg = (from, to) => P.slice(from, to).map((g) => { const [s, q] = g.split(':'); return q === '_' ? `<span class="fr-m">${esc(s)}</span>` : esc(s); }).join('');
    const A = X.ans(o, { w: o.length > 2 ? 46 : 38, h: 36, calc: `trou:${w}:${opts.join('/')}`, keyText: w });
    const fs = w.length > 8 ? 18 : 20;
    return X.card(`${X.fig(I[w].p, 54)}<div data-fr-write="${esc(w)}" style="display:flex;align-items:center;gap:1px"><span class="fr-t" style="font-size:${fs}px;line-height:26px">${seg(0, at)}</span>${A}<span class="fr-t" style="font-size:${fs}px;line-height:26px">${seg(at + 1)}</span></div>`, cw, 68, 'gap:6px;padding:0 6px;');
  });
  return hd + grid(cards, 3);
}
/** « the word I hear »: the teacher says one of three words that look alike */
const dist = (a, b) => { const m = a.length, n = b.length, d = Array.from({ length: m + 1 }, (_, i) => [i, ...Array(n).fill(0)]); for (let j = 0; j <= n; j++) d[0][j] = j; for (let i = 1; i <= m; i++) for (let j = 1; j <= n; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); return d[m][n]; };
const soundOf = (w) => (X.parseOf(w) || '').split(' ').map((g) => g.split(':')[1]).filter((s) => s !== '_').join(' ');
function heardWord(id, rng, v, k = 4, o = {}) {
  const hd = X.part('Écoute. Entoure le mot que tu entends.');
  const big = words(id).filter((w) => w.length > 2 && w.length < 12 && w.toLowerCase() === w), mine = big.length > 7 ? big : words(id).filter((w) => w !== 'là' && w !== 'où'), order = mine.slice().sort((a, b) => hash(a + 'e') - hash(b + 'e'));
  const say = X.window(order, k, v, o.salt || 0), at = X.positions(rng, k, 3), pool = mine.concat(earlier(id, []).filter((w) => w.toLowerCase() === w));
  const rows = say.map((w, i) => {
    const near = pool.filter((x) => x !== w && soundOf(x) !== soundOf(w) && !x.startsWith(w) && !w.startsWith(x) || (x !== w && soundOf(x) !== soundOf(w) && dist(x, w) > 1)).filter((x) => x !== w && !say.includes(x)).sort((a, b) => dist(a, w) - dist(b, w) || hash(a) - hash(b)).slice(0, 4);
    const q = X.place(rng, w, rng.shuffle(near).slice(0, 2), at[i]);
    return [X.num(i), X.pick(q.opts, q.right, { fs: 19, h: 36, minW: 100, pad: 8, gap: 10, calc: 'dit' })];
  });
  X.readAloud(o.label || `Mots à dire (exercice ${X.page().sec})`, X.rows(say));
  return hd + (o.two === false ? X.col(rows.map(([m, r]) => X.row(m + r.replace(/min-width:100px/g, 'min-width:200px'), 12)).join(''), 8) : `<div style="display:grid;grid-template-columns:repeat(2,max-content);justify-content:space-between;row-gap:8px;width:${W}px">${rows.map(([m, r]) => X.row(m + r.replace('gap:10px', 'gap:6px').replace(/min-width:100px/g, 'min-width:84px'), 6)).join('')}</div>`);
}
const num = X.num;

/* ------------------------------------------------------------------ part 3: j'écris */
const WR = (id) => (id === 'c-cedille' ? ['ç', 'ce'] : id === 'g-ge' ? ['g', 'ge'] : id === 'z-s-y' ? ['z', 'y'] : id === 'ien-oin-ph' ? ['ien', 'oin', 'ph'] : id === 'e-ouvert' ? ['è', 'ê'] : id === 'ain-ein' ? ['ain', 'ein'] : [...new Set(D[id].gr.map((g) => g[0]))]);
const LEFT = 56;
/** a line of the exercise book: the model in ink, up to `tr` grey ones to trace, then room; null when a text has no room for a
 *  grey model (« Repasse » without anything to trace) */
const ROOM = W - LEFT - 8;
function lineItems(line, texts, i, tr, starts) {
  const at = (k) => (starts ? (k < texts.length ? starts[k] : ROOM) : k * Math.floor(ROOM / texts.length));
  const out = []; let ok = true;
  texts.forEach((s, k) => { const slot = at(k + 1) - at(k), step = Math.max(X.curW(s, i) + 14, 44); let n = tr; while (n > 0 && step * (n + 1) + step > slot) n--; if (n < 1) ok = false; for (let q = 0; q <= n; q++) out.push({ line, text: s, role: q ? 'trace' : 'model', x: LEFT + at(k) + q * step, r: LEFT + at(k) + q * step + step - 14 }); });
  return ok ? out : null;
}
/** a letter that goes down (g, j, ç) above a letter that goes up (b, f, l): the two models would touch */
const touch = (up, low) => up.some((a) => /[fgjpqyzç]/.test(a.text) && low.some((b) => /[bdfhklt]/.test(b.text) && a.x < b.r && b.x < a.r));
/** three lines: the graphèmes of the lesson, then its syllables; every text with its model and at least one grey one */
function writeGr(id, level, rng, v) {
  const g = WR(id), i = id === 'ien-oin-ph' ? 13 : id === 'u-e-accent' && level === 2 ? 17 : 14, n = 3, tr = level === 1 ? 3 : 1, lines = [], put = (texts, k) => lineItems(k, texts, i, tr);
  const full = (texts) => { const l = put(texts, lines.length); if (!l || (lines.length && touch(lines[lines.length - 1], l))) return false; lines.push(l); return true; };
  if (id === 'ill') {   // the loop of « fille » would touch the line below: every second line stays free
    const w = X.window(['bille', 'brille', 'quille', 'fille'], 2, v); lines.push(lineItems(0, ['ill', w[0]], i, Math.min(tr, 2), [0, 250]), level === 1 ? put(['ill'], 2) : put([w[1]], 2));
  } else if (level === 1) { if (g.length === 1) [0, 1, 2].forEach(() => { const l = put(g, lines.length); lines.push(l); }); else if (g.length === 2) { full([g[0]]); full([g[1]]); if (!full(g)) full([g[1]]) || full([g[0]]); } else { const q = g.slice(); while (q.length) { if (q.length > n - lines.length && full(q.slice(0, 2))) q.splice(0, 2); else lines.push(put([q.shift()], lines.length)); } } }
  else {
    const q = g.slice(); while (q.length) { let k = q.length; while (k > 1 && !put(q.slice(0, k), 0)) k--; lines.push(put(q.splice(0, k), lines.length)); }
    const pool = B.SONS[id] ? (id === 'b-ou-d' ? [['ba', 'do'], ['bo', 'di'], ['bu', 'da'], ['bé', 'du'], ['bi', 'dé']] : null) : null;
    if (pool) { full(pool[(v - 1) % 5]); full(pool[v % 5].slice().reverse()); }
    const all = B.SONS[id] ? syls(id).slice().sort((x, y) => hash(x + 'y') - hash(y + 'y')) : id === 'a-i-o' ? ['ai', 'io', 'oa', 'ia'] : ['ué', 'uo', 'éo', 'ua', 'au'], walk = X.window(all, all.length, v, 0, 4), used = new Set();
    for (const k of [2, 1]) for (let a = 0; a < walk.length && lines.length < n; a++) { const t = [walk[a], ...walk.slice(a + 1).filter((x) => !used.has(x))].slice(0, k); if (used.has(walk[a]) || t.length < k) continue; for (let b = a + 1; b <= walk.length; b++) { if (full(t)) { t.forEach((x) => used.add(x)); break; } if (k === 1 || b >= walk.length) break; if (used.has(walk[b])) continue; t[1] = walk[b]; } }
  }
  X.note('Écriture : le geste, le sens du tracé et la hauteur des lettres sur les lignes ; on corrige tout de suite, à côté de l’enfant.');
  if (lines.some((l) => !l || !l.length)) throw new Error(`fr-lit-1 ${id} level ${level} copy ${v}: a line without its model`);
  const items = lines.flat().map(({ r, ...x }) => x);
  return X.part(level === 1 ? 'Repasse sur le gris, puis écris tout seul.' : B.SONS[id] ? 'Repasse, puis écris les lettres et les syllabes.' : 'Repasse, puis écris les lettres.') + X.seyes(n, { i, items });
}
const syls = (id) => id === 'ill' ? ['fille', 'bille', 'quille', 'brille'] : B.SONS[id].Y.filter((y) => /^[\p{Ll}]+$/u.test(y) && !/e$/.test(y) || y.length < 4);
/** what a teacher adds when he dictates a word whose spelling cannot be heard: « ei, comme dans baleine » */
const KEY = { 'ai:è': ['balai', 'lait'], 'ei:è': ['baleine', 'neige'], 'au:o': ['autruche', 'jaune'], 'eau:o': ['bateau', 'eau'], 'er:é': ['panier', 'cahier'], 'ez:é': ['nez', 'chez'], 'et:è': ['robinet', 'jouet'], 'c:k': ['canard', 'sac'], 'k:k': ['koala', 'kiwi'], 'qu:k': ['masque', 'quatre'], 'en:an': ['dent', 'vent'], 'em:an': ['temps', 'temps'], 'an:an': ['pantalon', 'maman'], 'am:an': ['lampe', 'jambe'], 'in:in': ['lapin', 'matin'], 'ain:in': ['main', 'pain'], 'ein:in': ['ceinture', 'plein'], 'aim:in': ['daim', 'faim'], 'im:in': ['timbre', 'simple'], 'c:s': ['citron', 'cerise'], 'ç:s': ['balançoire', 'leçon'], 'g:j': ['girafe', 'rouge'], 'ge:j': ['pigeon', 'Georges'], 's:z': ['rose', 'valise'], 'z:z': ['zèbre', 'zéro'], 'ph:f': ['phare', 'photo'], 'h:_': ['hibou', 'homme'], 'œu:eu': ['œuf', 'cœur'], 'y:i': ['stylo', 'pyjama'], 'un:un': ['lundi', 'brun'], 'tion:sion': ['addition', 'natation'], 'x:ks': ['taxi', 'boxe'] };
const spell = (w, id) => { if (L(id).n < 14 || L(id).rev) return w; const g = [...new Set((X.parseOf(w) || '').split(' '))].filter((x) => KEY[x] && (x !== 'c:k' || id === 'c-k-qu') && (x !== 'an:an' || L(id).n >= 23) && (x !== 's:z' || L(id).n < 24)); return g.length ? `${w} (${g.map((x) => { const [a, b] = KEY[x], s = x.split(':')[0]; return `${s}${s === 'h' ? ' au début' : ''}, comme dans ${a === w ? b : a}`; }).join(' ; ')})` : w; };
const SAYSPELL = (id) => { if (L(id).n >= 14 && !L(id).rev) X.note(`L’écriture du son ne s’entend pas : après le mot, dire la graphie, par exemple ${SAY[id] || '« ei, comme dans baleine »'}.`); };
const SAY = { 'c-k-qu': '« k, comme dans koala »', 'g-gu': '« gu, comme dans guitare »', 'e-ouvert': '« ê, comme dans fête »', 'au-eau': '« eau, comme dans bateau »', 'en-em': '« en, comme dans dent »', 'er-ez-et': '« er, comme dans panier »', oi: '« oi, comme dans poire »', 'eu-oeu': '« œu, comme dans sœur »', 'z-s-y': '« s, comme dans rose »', 'in-im-un': '« in, comme dans lapin »', 'ain-ein': '« ain, comme dans main »', 'c-cedille': '« ç, comme dans garçon »', 'g-ge': '« ge, comme dans pigeon »', gn: '« gn, comme dans montagne »', ill: '« ille, comme dans fille »', 'ail-eil-euil': '« eil, comme dans soleil »', 'ien-oin-ph': '« ph, comme dans phare »', 'y-x-w-tion': '« tion, comme dans addition »' };
function dictWords(id, rng, v) {
  if (!B.SONS[id]) {
    const letters = id === 'a-i-o' ? ['a', 'i', 'o'] : ['u', 'é', 'a', 'i', 'o'], sets = perms(letters, 3).filter((x) => (id === 'a-i-o' ? true : x.includes('u') || x.includes('é')));
    const say = X.window(rng ? sets.slice().sort((a, b) => hash(a.join('')) - hash(b.join(''))) : sets, 3, v);
    X.readAloud('Lettres à dicter (exercice 3)', X.rows(say.map((s) => s.join(' – ')), '\n'));
    X.note('Dictée de lettres : la bonne lettre pour chaque son, écrite en cursive.');
    return X.part('Écris les lettres que tu entends.') + X.seyes(3, { i: 16, labels: say.map((_, i) => ({ line: i, html: X.mark(i) })) });
  }
  const say = rng.shuffle(dictated(id, 3, v));
  X.readAloud('À dicter (exercice 3)', X.rows(say.map((w) => spell(w, id)))); SAYSPELL(id);
  X.note('Dictée : dire le mot, le faire répéter et découper en syllabes, puis laisser écrire. On compte juste un mot où chaque son a une écriture possible ; on montre ensuite l’orthographe exacte.');
  return X.part(id === 'l-r' ? 'Écris ce que tu entends.' : 'Écris les trois mots que tu entends.') + `<div data-fr-write="${esc(say.join(' '))}" style="display:flex">${X.seyes(3, { i: 14, labels: say.map((_, i) => ({ line: i, html: X.mark(i) })) })}</div>`;
}
/** k words to dictate: the lesson's own list first, then short words of the lesson whose letters are all heard; never a word the
 *  child can copy from this page */
function dictated(id, k, v) {
  const b = B.SONS[id], seen = new Set(X.page().printed.join(' ').toLowerCase().match(/[\p{L}]+/gu) || []);
  const plain = b.W.filter((w) => !['lime', 'mare', 'affamé', 'natte', 'patte', 'barbe', 'salon', 'poinet'].includes(w) && !b.D.includes(w) && w === w.toLowerCase() && w.length > 2 && w.length < 7 && !SC.lessonOfHeart.has(w) && (X.parseOf(w) || 'x:_ x:_').split(' ').every((g, i, P) => !/:_$/.test(g) || (g === 'e:_' && i === P.length - 1)));
  const walk = halves(b.D.concat(plain), k, v);
  const fresh = (w) => !(/ /.test(w) ? false : seen.has(w)); return walk.filter(fresh).concat(walk.filter((w) => !fresh(w))).slice(0, k);
}
function perms(a, k) { const out = []; const rec = (p) => { if (p.length === k) { out.push(p); return; } a.forEach((x) => { if (!p.includes(x)) rec(p.concat([x])); }); }; rec([]); return out; }

/** ien / in and oin / on, said by the teacher: four words, one row each */
const SAID = [['ien', 'in', 'chien magicien musicien gardien bien'.split(' '), 'main sapin lapin moulin train'.split(' ')], ['oin', 'on', 'point foin coin loin moins'.split(' '), 'pont mouton savon melon ballon'.split(' ')]];
function hearSaid(rng, v) {
  const hd = X.part('Écoute le mot. Entoure ce que tu entends.'), said = [], items = [0, 1].flatMap((j) => [0, 1].map((q) => { const r = SAID[j]; return { w: r[2 + q][(v - 1 + q) % 5], opts: r.slice(0, 2), at: q }; }));
  const mix = X.unpat(rng, items, (x) => x.at === 0);
  const cells = mix.map((x, i) => { said.push(x.w); return X.row(num(i) + X.pick(x.opts, x.at, { fs: 20, h: 36, minW: 74, gap: 10, read: false, calc: `dit:${x.w}`, keyText: `${x.w} : ${H.api(x.opts[x.at])}` }), 12); });
  X.readAloud(`Mots à dire (exercice ${X.page().sec})`, X.rows(said));
  return hd + `<div style="display:grid;grid-template-columns:repeat(2,max-content);justify-content:space-between;row-gap:8px;padding-right:60px;width:${W - 60}px">${cells.join('')}</div>`;
}

/* ------------------------------------------------------------------ G1-051 */
function fiche({ level, id, v }, rng) {
  X.start(level, rng, { variant: v, sign: true });
  const h = H.HEAR[id], ail = id === 'ail-eil-euil', ien = id === 'ien-oin-ph'; X.sounds(SOUNDS[id]);
  let html = header(id);
  if (level === 1) {
    const set = ail ? h.t.slice(0, 2) : h.t;
    html += set.length > 1 ? hearChips(id, rng, v, set, { ps: set.length > 2 || ail ? 50 : 58, title: 'Dis le mot. Entoure ce que tu entends.' }) : hearCircle(id, rng, v, set[0], ien ? { k: 4 } : {}) + (ien ? hearSaid(rng, v) : '');
    html += spotRows(id, rng, v) + writeGr(id, 1, rng, v);
  } else if (level === 2) {
    html += ail ? hearChips(id, rng, v, h.t, { k: 6, cols: 3, ps: 50, title: 'Dis le mot. Entoure ce que tu entends.', maxSyl: 4 }) : hearSyllable(id, rng, v, h.t, id === 'y-x-w-tion' || id === 'au-eau', ien ? 3 : 6) + (ien ? hearSaid(rng, v + 2) : '');   // a yod, and the [o] of « bateau », always sit in the last syllable
    html += (B.SONS[id] && L(id).n > 3 ? spotWords(id, rng, v) : spotRows(id, rng, v)) + writeGr(id, 2, rng, v);
  } else {
    html += ail ? hearSyllable(id, rng, v, [['yy', 'y']], true) : hearChips(id, rng, v, h.near, { k: 6, cols: 6, ps: 62, maxSyl: 3, title: 'Dis le mot. Quel son entends-tu ? Entoure-le.' });
    const e = D[id].enc;
    html += (e === 'voyelles' ? vowelBoxes(id, rng, v, 6) : e === 'syl' ? sylPick(id, rng, v) : e === 'mots' ? heardWord(id, rng, v, 4, { two: false }) : gapWords(id, rng, v, e)) + dictWords(id, rng, v);
  }
  return html;
}

/* ------------------------------------------------------------------ G1-052 */
/** the mots-outils a page uses, and those of its lesson, on top of the page */
function tools(id, texts) {
  const n = L(id).n, own = L(id).heart || [], seen = [];
  const G = texts.join(' ').toLowerCase().match(/[\p{L}]+’?/gu) || [];
  for (const w of G) { const h = SC.lessonOfHeart.get(w); if (h && !seen.includes(w)) { const pr = X.parseOf(w); if (own.includes(w) || !pr || SC.lessonOfParse(pr) > n) seen.push(w); } }
  for (const w of own.concat(id === 'ai-ei-h' ? ['mais'] : [])) if (!seen.includes(w) && w !== 'c’' && w !== 'pied') seen.push(w);   // « pied » is a noun, read in a text, no little word
  if (!seen.length) return '';
  return X.cream(`<span class="fr-t" data-dk-box style="font-size:16px;line-height:20px;color:${T.teal}">Mots à savoir lire :</span>${seen.slice(0, 7).map((w) => `<span class="fr-t" data-dk-box data-fr-outil="${esc(w)}" style="font-size:21px;line-height:26px">${esc(w === 'c’' ? 'c’est' : w)}</span>`).join('')}`, W, 42, 'gap:18px;padding:0 14px;');
}
const sylCells = (list, h, fs, perRow) => { const cw = Math.floor((W - (perRow - 1) * 6) / perRow); return `<div style="display:grid;grid-template-columns:repeat(${perRow},${cw}px);gap:6px;width:${W}px">${list.map((s, i) => `<span class="fr-cell" data-dk-box data-fr-read="1" data-fr-syllable="1" style="height:${h}px;font-size:${fs}px;${i % 5 === 3 ? 'padding-bottom:2px' : ''}">${X.muted(s)}</span>`).join('')}</div>`; };
const wordCells = (list, h, fs, perRow) => { const cw = Math.floor((W - (perRow - 1) * 8) / perRow); return `<div style="display:grid;grid-template-columns:repeat(${perRow},${cw}px);gap:8px;width:${W}px">${list.map((s) => `<span class="fr-cell" data-dk-box data-fr-read="1" style="height:${h}px;font-size:${s.length > 10 ? fs - 4 : fs}px">${X.muted(s)}</span>`).join('')}</div>`; };
const pickSome = (list, k, v, salt = '') => { const out = windowOf(list, k, v, salt); X.page().printed.push(...out); return out; };
const windowOf = (list, k, v, salt) => X.window([...new Set(list)].sort((a, b) => hash(a + salt) - hash(b + salt)), k, v);
const drawBox = (label, minH = 90) => `<div data-lc-open="1" style="display:flex;flex:1 1 auto;min-height:${minH}px">${K.drawBox(W, minH, label, '', 'flex:1 1 auto')}</div>`;

/** what the child underlines in the sentences, computed from every word (little words too): letters, or a sound */
const BYSOUND = { 'e-ouvert': ['è', 'è'], 'z-s-y': ['z', 'z'] }, UNDER = { 'f-e': ['f'], 'c-cedille': ['c', 'ç'], 'g-ge': ['g'], 'g-gu': ['g'] };
const toksOf = (s) => s.match(/[\p{L}]+/gu) || [];
const underRule = (id) => (BYSOUND[id] ? { snd: BYSOUND[id][0], lab: BYSOUND[id][1] } : { let: UNDER[id] || [...new Set(spellings(id))] });
const underlined = (s, r) => toksOf(s).filter((w) => (r.snd ? (X.parseOf(w) || '').split(' ').some((g) => g.split(':')[1] === r.snd) : r.let.some((g) => w.toLowerCase().includes(g))));
/** the lessons without enough pictures of words the child can read: the words of the page that can be drawn */
const DRAW = { 'an-am': 'jambe lampe pantalon tambour plante branche ruban panda', 'b-ou-d': 'salade robe domino bol balle radis bébé', 's-m': 'mur salami ami mari', 'f-e': 'fil fée mamie salle sofa rue rame fumée', 'ch-ou': 'chou mouche ruche roue four moule louche roche', 'v-j': 'vélo vache cheval olive', t: 'tomate tasse tulipe moto pirate patate route', 'in-im-un': 'lapin sapin poussin moulin requin matin jardin', 'ain-ein': 'pain main train bain poulain copain', 'en-em': 'dent serpent tente enfant vent', ill: 'fille bille papillon chenille quille famille gorille', 'ien-oin-ph': 'chien éléphant phare dauphin photo téléphone', 'y-x-w-tion': 'crayon tuyau kiwi wagon taxi saxophone' };
/** the words a child can choose for his drawing */
const holdsNew = (w, id) => { const pr = X.parseOf(w.toLowerCase()); return !!pr && pr.split(' ').some((g) => L(id).gpc.includes(g) && !/:_$/.test(g)) && !SC.lessonOfHeart.has(w.toLowerCase()); };
const spellings = (id) => D[id].gr.map((g) => g[0]);

function lireVowels({ level, id, v }, rng) {
  const letters = id === 'a-i-o' ? ['a', 'i', 'o'] : ['a', 'i', 'o', 'u', 'é'], news = id === 'a-i-o' ? letters : ['u', 'é'];
  const F = { s: (g) => esc(g), m: (g) => esc(U(g)), c: (g) => X.cur(g, 28) };
  const cells = (n) => { let q = []; for (let i = 0; q.length < n && i < 9; i++) q = q.concat(rng.shuffle(letters.concat(news))); q = q.slice(0, n); for (let i = 1; i < q.length; i++) if (q[i] === q[i - 1]) { const j = q.findIndex((x, y) => y > i && x !== q[i]); if (j > 0) [q[i], q[j]] = [q[j], q[i]]; } return q.map((g, i) => F['smc'[(i + v) % 3]](g)); };
  const grille = (n, per, h = 50) => `<div style="display:grid;grid-template-columns:repeat(${per},${Math.floor((W - (per - 1) * 6) / per)}px);gap:6px;width:${W}px">${cells(n).map((x) => `<span class="fr-cell" data-dk-box data-fr-read="1" style="height:${h}px;font-size:28px">${x}</span>`).join('')}</div>`;
  const suites = (len, k) => {
    const all = len <= letters.length ? perms(letters, len).filter((q) => id === 'a-i-o' || q.some((x) => news.includes(x))) : perms(letters, 3).flatMap((q) => [0, 1, 2].map((r) => q.concat([q[r], q[(r + 1) % 3]]))).map((q) => q.slice(0, len)).filter((q) => q.every((x, i) => !i || x !== q[i - 1]));
    const hd = X.part('Écoute. Entoure la suite de lettres que tu entends.'), uniq = [...new Set(all.map((q) => q.join(' ')))].sort((a, b) => hash(a) - hash(b)), say = X.window(uniq, k, v), at = X.positions(rng, k, 3);
    X.readAloud(`Suites à dire (exercice ${X.page().sec})`, X.rows(say.map((s) => s.split(' ').join(' – ')), '\n'));
    const rows = say.map((s, i) => { const near = uniq.filter((x) => x !== s).sort((a, b) => diff(a, s) - diff(b, s) || hash(a + s) - hash(b + s)).slice(0, 4); const q = X.place(rng, s, rng.shuffle(near).slice(0, 2), at[i]); return X.row(num(i) + X.pick(q.opts, q.right, { fs: 22, h: 40, minW: 205, gap: 12, calc: 'dit' }), 12); });
    return hd + X.col(rows.join(''), 8);
  };
  const diff = (a, b) => a.split(' ').filter((x, i) => x !== b.split(' ')[i]).length;
  if (level === 1) return X.part('Lis les lettres, ligne par ligne.') + grille(18, 6) + suites(3, 4) + X.part(`Dessine une chose. Dans son nom, on entend ${orList(news.map(guil))}.`) + drawBox('mon dessin') + noteDraw(news);
  if (level === 2) return X.part('Lis les lettres, ligne par ligne.') + grille(16, 8, 46) + suites(4, 4) + vowelBoxes(id, rng, v + 2, 3) + dictLetters(2, letters, news, v, rng);
  return suites(5, 5) + vowelBoxes(id, rng, v + 1, 6) + dictLetters(2, letters, news, v, rng);
}
const noteDraw = (n) => { X.note(`Dessin : l’enfant dit le nom de ce qu’il a dessiné ; on y entend ${n.map((x) => H.api(x)).join(' ou ')}.`); return ''; };
function dictLetters(lines, letters, news, v, rng) {
  const sets = perms(letters, 3).filter((q) => q.some((x) => news.includes(x))).map((q) => q.join(' – ')).sort((a, b) => hash(a + 'd') - hash(b + 'd')), say = X.window(sets, lines, v);
  X.readAloud(`Lettres à dicter (exercice ${X.page().sec + 1})`, X.rows(say, '\n'));
  X.note('Dictée de lettres : la bonne lettre pour chaque son, écrite en cursive.');
  return X.part('Écris les lettres que tu entends.') + X.seyes(lines, { i: 16, labels: say.map((_, i) => ({ line: i, html: X.mark(i) })) });
}

function lire({ level, id, v }, rng) {
  X.start(level, rng, { variant: v, mute: true, sign: true }); X.sounds(SOUNDS[id]);
  if (!B.SONS[id]) return lireVowels({ level, id, v }, rng);
  const b = B.SONS[id], n = L(id).n;
  if (level === 1) {
    const ys = pickSome(b.Y, 10, v, 'l'), pics = H.READ.filter((w) => I[w].n <= n && b.W.includes(w));
    let toDraw = null, html = X.part('Lis les syllabes, puis relis-les plus vite.') + sylCells(rng.shuffle(ys), 48, 25, 5);
    if (pics.length >= 6) {
      const np = pics.length > 7 ? 4 : 3, ws = X.window(pics.sort((a, c) => hash(a) - hash(c)), np, v), o = X.S.mix(rng, np), rows = ws.map((w) => w), right = o.map((i) => ws[i]);
      html += X.part('Lis le mot. Relie-le à son image.') + X.col(rows.map((w, i) => { const lab = X.nextLab(); X.pushKey(lab, w); return `<div data-c3-item="${lab}" data-c3-key="${esc(w)}" data-fr-calc="image" style="display:flex;justify-content:space-between;align-items:center;width:${W}px">${X.card(`${X.t(w, 25)}<span class="s1-dot" data-dk-box></span>`, 270, 66, 'justify-content:space-between;padding:0 12px 0 18px;')}${X.card(`<span class="s1-dot" data-dk-box></span><span data-fr-pic="${esc(right[i])}" style="display:flex;flex:1;justify-content:center">${X.fig(I[right[i]].p, 56)}</span>`, 180, 66, 'padding:0 12px;')}</div>`; }).join(''), 7);
    } else {
      const dr = (DRAW[id] || '').split(' ').filter((w) => b.W.includes(w)), two = X.window(dr.sort((x, y) => hash(x + 'd') - hash(y + 'd')), Math.min(3, dr.length), v), ws = rng.shuffle(two.concat(windowOf(b.W.filter((w) => !two.includes(w)), 6 - two.length, v, 'm'))); X.page().printed.push(...ws); toDraw = two.length ? two : null; html += X.part('Lis les mots.') + wordCells(ws, 52, 25, 3) + heardWord(id, rng, v, 3, { two: false, salt: 6 });
    }
    if (id === 'l-r') { html += X.part('Dessine une chose. Dans son nom, on entend « l ».') + drawBox('mon dessin') + noteDraw(['l']); }
    else { html += X.part(toDraw ? `Choisis un mot : ${orList(toDraw.map(guil))}. Dessine-le.` : 'Choisis un mot que tu as lu. Dessine-le.') + drawBox('mon dessin'); X.note('Dessin : il montre le mot choisi ; l’enfant relit le mot et le dit dans une phrase.'); }
    return tools(id, []) + html;
  }
  if (level === 2) {
    const ss = pickSome(b.S, 3, v, 's'), ys = pickSome(b.Y, 8, v + 1, 'l'), ws = pickSome(b.W.filter((w) => w.length > 1), 6, v + 1, 'm');
    let html = X.part('Lis les syllabes.') + sylCells(rng.shuffle(ys), 42, 23, 8) + X.part('Lis les mots.') + wordCells(ws, 46, 23, 3);
    const rule = underRule(id), under = ss.map((s) => underlined(s, rule)), nm = rule.snd ? [] : rule.let.filter((g) => ss.some((s) => underlined(s, { let: [g] }).length));
    const rev = !!L(id).rev, byLetter = (u) => ['b', 'd'].map((g) => `${g} : ${[...new Set(u.filter((w) => w.toLowerCase().includes(g)))].join(', ') || '–'}`).join(' ; ');
    html += X.part(rev ? 'Lis les phrases. Souligne « b » en bleu, « d » en rouge.' : rule.snd ? `Lis les phrases. Souligne les mots où tu entends « ${rule.lab} ».` : `Lis les phrases. Souligne ${orList(nm.map(guil))}.`) + X.col(ss.map((s, i) => { const sign = num(i), lab = X.nextLab(); if (under[i].length) X.pushKey(lab, rev ? byLetter(under[i]) : [...new Set(under[i])].join(', ')); return X.card(`${sign}${under[i].length ? `<div data-c3-item="${lab}" data-c3-key="${esc(under[i].join(', '))}" data-fr-calc="souligne:${rule.snd ? '=' + rule.snd : rule.let.join('/')}">${X.t(s, s.length > 40 ? 20 : 23)}</div>` : X.t(s, s.length > 40 ? 20 : 23)}`, W, tools(id, ss) || n >= 13 ? 46 : 52, 'gap:8px;padding:0 14px;'); }).join(''), 6);
    const d = dictated(id, n < 13 ? 2 : 3, v); X.readAloud('À dicter (exercice 4)', X.rows(d.map((w) => spell(w, id)))); SAYSPELL(id); X.note('Dictée : l’enfant dit les syllabes du mot, l’écrit, puis le relit en suivant du doigt.');
    html += X.part(id === 'l-r' ? 'Écris ce que tu entends. Relis-toi.' : `Écris les ${d.length === 3 ? 'trois' : 'deux'} mots que tu entends. Relis-les.`) + `<div data-fr-write="${esc(d.join(' '))}" style="display:flex">${X.seyes(d.length, { i: n < 13 ? 16 : 14, labels: d.map((_, i) => ({ line: i, html: X.mark(i) })) })}</div>`;
    return tools(id, ss) + html;
  }
  const tx = b.T[(v - 1) % b.T.length], fs = tx.t.join(' ').length > 210 ? 19 : 21;
  let html = X.part('Lis le texte deux fois : d’abord tout bas, puis à voix haute.') + K.card(tx.t.map((s) => X.p(s, W - 40, fs, { lh: Math.round(fs * 1.45) })).join(''), W, 'auto', 'data-fr-texte="1"', 'padding:10px 18px;display:flex;flex-direction:column;gap:3px;box-sizing:border-box;');
  const at = Math.floor(v / 2 + hash(id)) % 3, q = X.place(rng, tx.r, tx.w, at);
  html += X.part(tx.q) + X.pick(q.opts, q.right, { fs: 19, h: 38, minW: 120, gap: 14, calc: 'texte' });
  const c = cloze(tx, id, v);
  const lab0 = X.snap(); html += X.part('Écris le mot qui manque. Cherche-le dans le texte.'); const lab = X.nextLab(); X.pushKey(lab, c.w);
  html += `<div data-c3-item="${lab}" data-c3-key="${esc(c.w)}" data-fr-calc="phrase" style="display:flex;flex-direction:column;gap:6px">${X.p('', W, 21, { html: `${X.mutedText(c.a)}<span style="display:inline-block;width:110px;border-bottom:2px solid ${T.ink};margin:0 3px">&nbsp;</span>${X.mutedText(c.b)}`, attrs: `data-fr-trou="${esc(c.w)}"` })}<div data-fr-write="${esc(c.w)}" style="display:flex">${X.seyes(1, { i: n < 13 ? 16 : 14 })}</div></div>`;
  html += X.part('Dessine l’histoire.') + drawBox('mon dessin', 80); X.note('Dessin : on y reconnaît les personnages et le lieu du texte. L’enfant raconte l’histoire en montrant son dessin.');
  X.readAloud('Question à lire avec la classe', tx.q);
  return tools(id, tx.t) + html;
}
/** one sentence of the text with a word taken out: a word that stands once in the text and carries sense */
function cloze(tx, id, v) {
  const all = tx.t.join(' ').toLowerCase().match(/[\p{L}]+/gu) || [], c = [];
  tx.t.forEach((s) => { if (/[«»…:]/.test(s) || s.length < 12) return; const m = [...s.matchAll(/[\p{L}]+/gu)]; m.forEach((x, k) => { const w = x[0]; if (k && w.length > 3 && w === w.toLowerCase() && !SC.lessonOfHeart.has(w) && !['dans', 'pour', 'elle', 'sous', 'deux', 'trois', 'avec', 'plus', 'tout', 'cinq', 'tous', 'alors', 'très', 'trop', 'cette', 'sont'].includes(w)) c.push({ w, a: s.slice(0, x.index), b: s.slice(x.index + w.length), one: all.filter((q) => q === w).length === 1, mine: holdsNew(w, id) }); }); });
  if (c.length < 3) tx.t.forEach((s) => { const m = [...s.matchAll(/[\p{L}]+/gu)].slice(1).filter((x) => x[0].length > 1 && !SC.lessonOfHeart.has(x[0].toLowerCase())); m.forEach((x) => c.some((y) => y.w === x[0] && y.a === s.slice(0, x.index)) || /[«»…:]/.test(s) || c.push({ w: x[0], a: s.slice(0, x.index), b: s.slice(x.index + x[0].length), one: all.filter((z) => z === x[0].toLowerCase()).length === 1, mine: holdsNew(x[0], id) })); });
  const best = c.filter((x) => x.one && x.mine), some = c.filter((x) => x.mine || x.one), list = best.length > 2 ? best : some.length > 2 ? some : c;
  return list[Math.floor((v - 1) / 2) % list.length];
}

/* ------------------------------------------------------------------ the types */
const AIM = {
  fiche: (id) => `Leçon « ${NAME(id)} » : l’enfant entend le son dans des mots, reconnaît ses écritures en script, en cursive et en capitales, et les écrit.`,
  lire: (id) => `Leçon « ${NAME(id)} » : l’enfant lit des syllabes, des mots et des phrases faits seulement des correspondances déjà apprises. Les lettres qu’on n’entend pas sont grises.`,
};
const HINT = {
  fiche: { 1: 'L’exercice porte sur le son, pas sur le mot : dire d’abord ensemble le nom de chaque image. Les signes entre crochets sont pour l’adulte ; sur la page de l’élève, le son porte le nom de ses lettres.', 2: 'Frapper les syllabes dans les mains en disant le mot, puis poser le doigt sur la case où le son arrive.', 3: 'Pour deux sons proches, faire sentir la différence : la main sur la gorge, le regard sur les lèvres dans un miroir.' },
  lire: { 1: 'Faire lire les syllabes dans l’ordre, puis montrées au hasard. Une erreur se corrige en revenant au son : « Que chante cette lettre ? »', 2: 'Une première lecture pour déchiffrer, une deuxième pour comprendre, une troisième avec le ton.', 3: 'La question se lit avec la classe. L’enfant montre dans le texte, avec le doigt, l’endroit où il a trouvé la réponse.' },
};
function makeSonType(def) {
  const mode = def.mode, fn = mode === 'fiche' ? fiche : lire, ids = SC.LESSONS.map((l) => l.id);
  return {
    id: def.id, slug: def.slug, gradeBand: 'G1', assetClass: 'worksheet', exerciseType: def.exerciseType, themeAxis: { applicable: false }, onlyLocales: ['fr'], difficulty: { 1: {}, 2: {}, 3: {} }, i18n: def.i18n, skillSentence: def.skillSentence,
    unitAxis: { applicable: true, units: () => ids.slice(), exemplar: () => 'ch-ou', tokens: (u) => ({ U: NAME(u), L: NAME(u), UNIT: NAME(u) }), word: (u) => NAME(u) },
    build({ difficulty, unit }, ctx) {
      const id = unit || 'ch-ou'; if (!SC.byId[id]) throw new Error(`${def.id}: no lesson ${id}`);
      const v = Number(ctx.seedVariant || ctx.variant || 1), inner = fn({ level: difficulty, id, v }, ctx.rng);
      const keys = X.page().keys.map((k) => k.slice()), printed = X.page().printed.slice(), extraPages = X.teacher(`leçon « ${NAME(id)} »`, AIM[mode](id), /data-fr-calc="intrus:/.test(inner) ? 'Dire à voix haute les trois mots du cadre, puis chercher ensemble celui où l’on n’entend pas le son.' : HINT[mode][difficulty]);
      return { bodyHtml: X.root(mode, inner, 9, mode === 'lire' ? 722 : 0), extraPages, meta: { mode, unit: id, level: difficulty, variant: v, keys, printed } };
    },
    verify: X.verifyAll,
    levelSetWords: (meta) => meta.keys.map((k) => k[1]).concat(meta.printed),
  };
}
module.exports = { makeSonType, D, WR, gapPool, sylItems, vowelsOf, VOWEL_WORDS, header, NAME, fiche, lire };
