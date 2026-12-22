/**
 * fr-math-gaps-plus.js — four pages of Batch fr-math-gaps written after the native review (22 Dec 2026): G1-921 making and comparing
 * sums in whole euros (M.CP.44), G1-922 equal groups without the × sign (M.CP.31), G1-923 additions in columns with a carry
 * (M.CP.16, programme example 45 + 37), G2-168 the addition tables both ways (M.CE1.26: 8 + □ = 14 ; « 14, c’est 8 + □ »).
 */
'use strict';
const M = require('./fr-math-gaps-kit.js');
const P = require('../../data/math/fr-math-gaps-problemes.js');
const { purse, greedy, sum } = require('./fr-math-gaps-cp.js');
const { X, D, T, W, esc, box, sec, eq, eqs, pb, work, pick, among, ans, tx, rule, table, cell, note, many, tip, oneKey, row, col, card, num, grid } = M;
const { svg, rect, circ, line, txt, C } = D;
const flex = '<span style="flex:1"></span>', soft = (h) => h.replace('style="', 'data-fm-soft="1" style="'), open = (h) => `<div data-lc-open="1">${h}</div>`;
const cents = (l) => l.map((x) => x * 100), money = (e, o = {}) => D.money(e * 100, { nh: 32, d: 42, ...o });

/* ------------------------------------------------------------------ G1-921 comparer et composer des sommes en euros */
const SWAP = [[Array(10).fill(1), 10], [Array(5).fill(1), 5], [Array(5).fill(2), 10], [[10, 10], 20], [Array(4).fill(5), 20], [[5, 5], 10], [[2, 2, 1], 5], [[10, 5, 5], 20]];
const ECH = ['Un billet de 5 €, c’est [5] pièces de 1 €.', 'Un billet de 10 €, c’est [2] billets de 5 €.', 'Un billet de 20 €, c’est [2] billets de 10 €.', 'Un billet de 10 €, c’est [5] pièces de 2 €.', 'Un billet de 20 €, c’est [4] billets de 5 €.', 'Une pièce de 2 €, c’est [2] pièces de 1 €.', 'Un billet de 20 €, c’est [10] pièces de 2 €.'];
const composer = {
  mode: 'composer', band: 'G1', title: 'La monnaie : comparer et composer des sommes', aim: '10 pièces de 1 € ont la même valeur qu’un billet de 10 €. L’élève compare deux porte-monnaie et compose une somme de plusieurs façons.',
  hint: { 1: 'Faire l’échange pour de vrai avec de la monnaie fictive : dix pièces de 1 € contre un billet de 10 €.', 2: 'Compter d’abord les billets, puis les pièces. Avoir plus de pièces ne veut pas dire avoir plus d’argent.', 3: 'Vérifier chaque façon en recomptant à voix haute, de la plus grande valeur à la plus petite.' },
  fn({ level, v }, rng) {
    if (level === 1) {
      const of = (n, k) => M.deal(SWAP.filter((x) => x[1] === n), k, v, 'sw' + n), L = M.mix(rng, of(10, 2).concat(of(20, 1), of(5, 1)), (x) => x[1]), E = M.deal(ECH, 3, v, 'ech'), Z = many(rng, 2, () => { const l = [rng.pick([10, 20]), ...Array.from({ length: rng.int(2, 3) }, () => rng.pick([5, 2, 2, 1]))]; return l.filter((x) => x === 5).length > 1 ? null : l.sort((a, b) => b - a); }, (l) => sum(l));
      return [rule('**10 pièces de 1 €** ont la même valeur qu’**un billet de 10 €**.'), sec('Quel billet a la même valeur ? Entoure.', () => col(L.map(([l, r], i) => card(`${num(i)}${purse(cents(l), l.length > 5 ? 400 : 300, { h: 54, nh: 29, d: 33 })}${flex}${soft(pick([5, 10, 20].map((e) => ({ html: money(e, { nh: 28 }), text: `${e} €` })), [5, 10, 20].indexOf(r), { h: 40, pad: 4, minW: 62, gap: 7, calc: `billet:${l.join('+')}` }))}`, { pad: '4px 10px', gap: 7 })), 7)),
        sec('Complète.', () => col(E.map((s, i) => card(`${num(i)}${eq(s, { calc: 'echange', fs: 18 })}`, { h: 46, pad: '3px 12px' })), 7)), sec('Combien d’argent y a-t-il ?', () => grid(Z.map((l, i) => card(`${num(i)}${purse(cents(l), 226, { h: 54, nh: 28, d: 34 })}${row([ans(sum(l), `somme:${l.join('+')}`, { w: 46, h: 36 }), tx('€', 18)], 4)}`, { w: 333, h: 70, pad: '4px 9px', gap: 6 })), 2, 8))];
    }
    if (level === 2) {
      const mk = () => Array.from({ length: rng.int(2, 6) }, () => rng.pick([1, 2, 2, 5, 10, 20])).sort((a, b) => b - a);
      const L = M.mix(rng, many(rng, 3, (k) => { const A = mk(), B = mk(), a = sum(A), b = sum(B); return a === b || A.length > 5 || B.length > 5 || A.filter((x) => x > 4).length > 4 || B.filter((x) => x > 4).length > 4 || a > 38 || b > 38 || Math.abs(a - b) > 9 || Math.sign(a - b) !== [1, -1, 1][k] || (k < 2 && Math.sign(A.length - B.length) !== -Math.sign(a - b)) ? null : [A, B]; }, (x) => sum(x[0])), (x) => Math.sign(sum(x[0]) - sum(x[1]))), N = many(rng, 3, () => { const p = rng.int(9, 28), h = p - rng.int(2, 7); return h > 20 ? null : [h, p]; }, (x) => x[1]);
      const val = (l) => row([ans(sum(l), `somme:${l.join('+')}`, { w: 48, h: 32 }), tx('€', 18)], 5);
      return [sec('Écris les deux sommes. Entoure la plus grande.', () => col(L.map(([A, B], i) => card(`${num(i)}${oneKey(() => col([soft(pick([{ html: purse(cents(A), 280, { h: 62, nh: 29, d: 36 }), text: `à gauche (${sum(A)} €)` }, { html: purse(cents(B), 280, { h: 62, nh: 29, d: 36 }), text: `à droite (${sum(B)} €)` }], sum(A) > sum(B) ? 0 : 1, { h: 72, pad: 3, minW: 60, gap: 14, calc: `purses:${cents(A).join('+')}|${cents(B).join('+')}` })), `<div style="display:flex;justify-content:space-around">${val(A)}${val(B)}</div>`], 6), `${sum(A)} € et ${sum(B)} € : celui de ${sum(A) > sum(B) ? 'gauche' : 'droite'}`)}`, { pad: '9px 10px', gap: 7 })), 8)),
        sec('Combien d’euros manque-t-il ?', () => col(N.map(([h, p], i) => card(`${num(i)}${eq(`J’ai ${h} €. Pour avoir ${p} €, il me manque [${p - h}] €.`, { calc: 'manqueuro', fs: 18 })}`, { h: 48, pad: '3px 12px' })), 7))];
    }
    const S = [20, 10, 5, 2, 1], N = M.nth([[12, 25], [16, 30], [14, 22], [18, 27], [15, 32]], v), ways = (t) => [...Array(32).keys()].filter((m) => sum(S.filter((_, i) => m >> i & 1)) === t), g = many(rng, 1, () => { const t = rng.int(8, 37); return ways(t).length === 1 && S.filter((_, i) => ways(t)[0] >> i & 1).length > 2 && !N.includes(t) ? t : null; })[0], right = ways(g)[0];
    const who = M.nth(['Lina', 'Hugo', 'Nina', 'Karim', 'Rose'], v), two = M.nth([6, 5, 8, 7, 9], v), [bk, f2] = M.nth([[17, 4], [19, 4], [21, 5], [16, 3], [18, 5]], v), have = 10 + 2 * f2, F = ['', '', '', 'trois', 'quatre', 'cinq'][f2];
    const other = (n) => { const a = greedy(n), k = a.findIndex((x) => x === 10 || x === 20 || x === 2); a.splice(k, 1, a[k] / 2, a[k] / 2); return a; };
    return [sec('Compose chaque somme de deux façons. Dessine la monnaie.', () => { note(`Exercice 1 : par exemple ${N.map((n) => `${n} € = ${greedy(n).join(' + ')} ou ${other(n).join(' + ')}`).join(' ; ')}.`); return col(N.map((n, i) => col([row([num(i), tx(`${n} €`, 21, { style: `color:${T.teal}` })], 8), row([work(74, 322, ''), tx('ou', 17), work(74, 312, '')], 8)], 4)), 8); }),
      sec(`Paie exactement ${g} €. Entoure les billets et les pièces qu’il faut.`, () => X.multi(S.map((e, i) => ({ html: money(e, { nh: 34, d: 44 }), text: `${e} €`, right: !!(right >> i & 1) })), { h: 54, minW: 58, pad: 4, gap: 12, justify: 'center', calc: `payer:${100 * g}|${cents(S).join(',')}` })),
      sec('Cherche.', () => pb([{ s: `${who} a un billet de 10 € et ${F} pièces de 2 €. A-t-${M.il(who)} assez d’argent pour un livre à ${bk} € ? Écris oui ou non.`, e: `${bk} <= ${have}`, k: bk <= have ? 'oui' : 'non', a: 'Réponse : [].', free: 1, w: 72 }, { s: `On paie ${2 * two} € avec des pièces de 2 € seulement. Combien de pièces faut-il ?`, e: `${2 * two} ÷ 2`, k: two, a: 'Il faut [] pièces.' }], { room: 44 }))];
  },
};

/* ------------------------------------------------------------------ G1-922 des groupes égaux, sans le signe × */
/** a bag of k round things */
const bag = (k, c) => { const p = k <= 3 ? [k] : [Math.ceil(k / 2), Math.floor(k / 2)], w = Math.max(...p) * 17 + 14; return svg(w + 2, 60, `<path d="M4 12 Q${w / 2} 4 ${w - 2} 12 L${w} 50 Q${w / 2} 58 2 50 Z" fill="#FFFFFF" stroke="${T.ink}" stroke-width="2"/>` + p.map((n, r) => Array.from({ length: n }, (_, i) => circ(w / 2 + (i - (n - 1) / 2) * 17 + 1, p.length === 1 ? 32 : 24 + r * 18, 7, { f: c, c: T.ink, w: 1.3 })).join('')).join(''), `data-fm-bag="${k}"`); };
const loose = (n, c) => svg(n * 32 + 6, 38, Array.from({ length: n }, (_, i) => circ(3 + (i + 0.5) * 32, 19, 11, { f: c, c: T.ink, w: 1.5 })).join(''), `data-fm-loose="${n}"`);
const rep = (n, k) => Array(n).fill(k).join(' + ');
const GR = [['sachets', 'biscuits', '#E7C48C'], ['sacs', 'billes', '#8FB4E3'], ['paquets', 'gommes', '#E58B7B'], ['sachets', 'perles', '#8CC084'], ['sacs', 'balles', '#F4D35E']];
const groupes = {
  mode: 'groupes', band: 'G1', title: 'Des groupes égaux : problèmes', aim: '3 paquets de 7 biscuits, c’est 7 + 7 + 7. L’élève cherche combien il y a en tout, ou combien de groupes on peut faire. Il dessine ou il additionne.',
  hint: { 1: '', 2: 'Un dessin simple suffit : des ronds pour les groupes, des points dedans. Puis on compte ou on additionne.', 3: 'Demander : « Est-ce que je cherche combien en tout, ou combien de groupes ? »' },
  fn({ level, v }, rng) {
    if (level === 1) {
      const A = many(rng, 3, () => { const n = rng.int(2, 5), k = rng.int(3, 6); return n * k <= 24 && n !== k ? [n, k] : null; }, (x) => x[0] * x[1]), B = many(rng, 2, () => { const k = rng.int(2, 5), n = rng.int(3, 5); return n !== k && n * k <= 18 && n * k >= 8 ? [n, k] : null; }, (x) => x[0]); tip(`Faire dire la phrase complète : « ${A[0][0]} ${M.nth(GR, v)[0]} de ${A[0][1]}, c’est ${Array(A[0][0]).fill(A[0][1]).join(' et ')}. »`);
      return [sec('Combien y en a-t-il en tout ? Complète.', () => col(A.map(([n, k], i) => { const [b, o, c] = M.nth(GR, v + i); return card(`${num(i)}${col([row(Array.from({ length: n }, () => box(bag(k, c))), 9), row([eq(`[${n}] ${b} de [${k}] ${o}`, { calc: 'sacs', fs: 18 }), eq(`${rep(n, k)} = [${n * k}]`, { fs: 20 })], 34)], 8)}`, { pad: '9px 12px' }); }), 8)),
        sec('Entoure des groupes égaux, puis complète.', () => { note(`Exercice 2 : ${B.map(([n, k]) => `${n} groupes de ${k}`).join(' ; ')}.`); return col(B.map(([n, k], i) => { const [, o, c] = M.nth(GR, v + 3 + i); return card(`${num(i)}${col([open(box(loose(n * k, c))), eq(`${n * k} ${o}. On met ${k} ${o} dans chaque sac. Il faut [${n}] sacs.`, { calc: 'parts', fs: 18 })], 7)}`, { pad: '9px 12px' }); }), 8); })];
    }
    const S = (kind, n, salt) => M.deal(P.CPG.filter((x) => x.t === kind), n, v + salt, 'cpg' + kind).map((x) => many(rng, 1, () => x.f(rng))[0]);
    if (level === 2) { const [a, b] = S('tout', 2, 0), [c] = S('parts', 1, 0); return [rule('Pour chercher, je peux **dessiner** les groupes ou **additionner** : 2 sachets de 10 billes, c’est 10 + 10 = **20**.'), sec('Lis, cherche, puis réponds.', () => pb([[a, c, b], [c, a, b], [a, b, c]][v % 3], { fs: 18, room: 88 }))]; }
    const [a] = S('tout', 1, 2), [c, d] = S('parts', 2, 2);
    return [sec('Entoure l’addition qui va avec l’histoire, puis réponds.', () => pb([{ ...a, mid: () => among(rng, rep(a.n, a.u), [`${a.n} + ${a.u}`, rep(a.n > 2 && rng.next() < 0.5 ? a.n - 1 : a.n + 1, a.u)], (v - 1) % 3, { fs: 17, h: 34, minW: 90, calc: `rep:${a.n}|${a.u}` }) }], { fs: 18, room: 46 })), sec('Combien de groupes ? Cherche.', () => pb([c, d], { fs: 18, room: 48 })),
      sec(`Invente une histoire pour ${rep(3, M.nth([4, 5, 6, 7, 8], v))}. Dessine-la.`, () => { note('Exercice 3 : il faut trois groupes de même taille.'); return work(84, W, ''); })];
  },
};

/* ------------------------------------------------------------------ G1-923 l’addition posée avec une retenue */
/** numbers of one or two digits in columns; ret: a small box for the carry over the tens */
function posee(ls, o = {}) {
  const t = sum(ls), cw = 27, line1 = (s, sign) => `<div style="display:flex;align-items:center;height:29px"><span class="fr-t" data-fr-read="1" style="font-size:22px;line-height:28px;width:24px">${sign}</span>${s.padStart(2, ' ').split('').map((ch) => `<span class="fr-t" data-fr-glued="1" style="display:inline-block;width:${cw}px;text-align:center;font-size:23px;line-height:28px">${ch === ' ' ? '' : esc(ch)}</span>`).join('')}</div>`;
  X.page().printed.push(ls.join(' + '));
  return `<div data-dk-box data-fm-posee="${ls.join(' + ')}" style="display:inline-block">${o.ret ? `<div data-lc-open="1" style="margin:0 0 3px 25px;width:24px;height:24px;border:1.6px dashed ${C.redD};border-radius:6px"></div>` : ''}${ls.map((n, i) => line1(String(n), i ? '+' : '')).join('')}<div style="height:2.4px;background:${T.ink};margin:2px 0 5px"></div><div style="display:flex;justify-content:flex-end">${ans(t, `colonne:${ls.join('+')}`, { w: 2 * cw + 8, h: 34 })}</div></div>`;
}
/** 45 + 37 = 82, worked: the carry stands in red over the tens */
const worked = () => { const d = (x, y, s, c) => txt(x, y, s, 23, { fill: c || T.ink }); return box(svg(104, 124, txt(48, 12, '1', 16, { fill: C.redD }) + d(48, 38, '4') + d(74, 38, '5') + d(16, 66, '+') + d(48, 66, '3') + d(74, 66, '7') + line(8, 82, 96, 82, { w: 2.4 }) + d(48, 102, '8', C.redD) + d(74, 102, '2', C.redD))); };
const colonnes = {
  mode: 'colonnes', band: 'G1', title: 'Poser une addition avec une retenue', aim: 'On aligne les unités et les dizaines. On commence par les unités. Quand on trouve 10 unités ou plus, on fait une dizaine : c’est la retenue.',
  hint: { 1: 'Refaire le calcul avec des barres et des cubes : dix cubes s’échangent contre une barre, qui passe avec les dizaines.', 2: 'Avant de poser, l’élève dit s’il y aura une retenue : il regarde seulement les unités.', 3: 'Avec trois nombres, chercher d’abord deux chiffres des unités qui vont bien ensemble.' },
  fn({ level, v }, rng) {
    const R = (n, carry = true, not = []) => many(rng, n, () => { const a = rng.int(14, 69), b = rng.int(12, 59), c = a % 10 + b % 10; return a + b <= 98 && a % 10 && b % 10 && (carry ? c >= 10 : c < 10) && a !== 45 && !not.includes(a + b) ? [a, b] : null; }, (x) => x[0] + x[1]);
    const cards = (L, o = {}) => grid(L.map((l, i) => card(`${num(i)}${flex}${posee(l, o)}${flex}`, { w: 219, h: o.h || 150, pad: '6px 9px' })), 3, 9);
    if (level === 1) {
      const U = many(rng, 2, () => { const a = rng.int(4, 9), b = rng.int(5, 9); return a + b > 10 && a + b !== 12 ? [a, b] : null; }, (x) => x[0] + x[1]);
      return [card(`${worked()}${col([tx('5 unités + 7 unités, cela fait 12 unités.', 17), tx('12, c’est 1 dizaine et 2 unités.', 17), tx('J’écris 2 et je retiens 1 dizaine.', 17), tx('1 dizaine + 4 dizaines + 3 dizaines, cela fait 8 dizaines.', 17)], 6)}`, { pad: '7px 18px', gap: 30, style: `background:${T.tealSoft};border-color:${T.teal};` }), sec('Fais une dizaine. Complète.', () => eqs(U.map(([a, b]) => `${a} + ${b}, c’est [1] dizaine et [${a + b - 10}] unité${a + b > 11 ? 's' : ''}`), { cols: 1, calc: 'dizu', fs: 18, rh: 48, w: 40 })), sec('Calcule. Écris la retenue dans la petite case.', () => { note('Exercice 2 : la retenue est toujours 1 dizaine.'); return cards(R(6), { ret: 1, h: 166 }); })];
    }
    if (level === 2) {
      const small = many(rng, 2, () => { const a = rng.int(26, 78), b = rng.int(4, 9); return a % 10 + b >= 10 && a % 10 ? [a, b] : null; }, (x) => x[0]), L = M.mix(rng, [...R(3).map((x) => [x, 1]), ...R(1, false).map((x) => [x, 0]), ...small.map((x) => [x, 2])], (x) => x[1]).map((x) => x[0]), Z = R(2, true, L.map(sum)), no = L.findIndex((l) => l[0] % 10 + l[1] % 10 < 10);
      return [sec('Calcule. Attention : il n’y a pas toujours une retenue !', () => { note(`Exercice 1 : l’addition ${'abcdef'[no]}) n’a pas de retenue.`); return cards(L); }), sec('Pose l’addition, puis calcule.', () => row(Z.map(([a, b], i) => card(col([row([num(i), eq(`${a} + ${b} = [${a + b}]`, { fs: 20 })], 8), work(178, 308, '')], 7), { w: 333, pad: '9px 11px' })), 9))];
    }
    const okU = (l) => { const u = sum(l.map((x) => x % 10)); return l.every((x) => x % 10) && u >= 10 && u < 20; }, T3 = many(rng, 3, () => { const l = rng.shuffle([rng.int(14, 39), rng.int(3, 9), rng.int(21, 48)]); return sum(l) <= 98 && okU(l) ? l : null; }, sum), VF = M.mix(rng, R(4).map(([a, b], k) => [`${a} + ${b} = ${a + b - (k % 2 ? 10 : 0)}`, k % 2 ? 0 : 1]), (x) => x[1]), [a, b, c] = many(rng, 1, () => { const l = [rng.int(15, 29), rng.int(16, 28), rng.int(17, 27)]; return new Set(l).size === 3 && okU(l) ? l : null; }, sum)[0];
    return [sec('Calcule la somme de trois nombres.', () => cards(T3, { h: 158 })), sec('Juste ou faux ? Pose l’addition au brouillon pour vérifier.', () => { note('Exercice 2 : quand c’est faux, la retenue a été oubliée.'); return grid(VF.map(([s, k], i) => card(`${num(i)}${tx(s, 19)}${flex}${pick(['juste', 'faux'], k ? 0 : 1, { fs: 16, h: 32, pad: 9, calc: `vrai:${s}` })}`, { w: 333, h: 50, pad: '4px 10px' })), 2, 8); }),
      sec('Cherche. Pose ton addition.', () => pb([{ s: `À la bibliothèque, la classe de CP a emprunté ${a} livres, celle de CE1 ${b} livres et celle de CE2 ${c} livres. Combien de livres ont-elles empruntés en tout ?`, e: `${a} + ${b} + ${c}`, k: a + b + c, a: 'Elles ont emprunté [] livres.', free: 1 }], { room: 160 }))];
  },
};

/* ------------------------------------------------------------------ G2-168 les tables d’addition dans les deux sens */
const facts = (rng, n, not = []) => many(rng, n, () => { const a = rng.int(3, 9), b = rng.int(3, 9), s = [a, b].sort().join(); return a + b >= 11 && !not.includes(s) ? [a, b] : null; }, (x) => x.slice().sort().join());
/** the whole over its two parts, one of them hidden */
const parts2 = (t, a, w = 290) => { const x = (w - 4) * a / t; return svg(w, 74, rect(2, 2, w - 4, 34, { f: '#DDE9F7', w: 1.8 }) + rect(2, 36, x, 34, { f: '#F9E3B8', w: 1.8 }) + rect(2 + x, 36, w - 4 - x, 34, { w: 1.8 }) + txt(w / 2, 20, String(t), 18) + txt(2 + x / 2, 54, String(a), 18) + txt(2 + x + (w - 4 - x) / 2, 54, '?', 18, { fill: C.redD })); };
const tables = {
  mode: 'tables', band: 'G2', title: 'Les tables d’addition dans les deux sens', aim: 'Savoir que 8 + 6 = 14, c’est savoir aussi que 14, c’est 8 + 6, et trouver vite le nombre qui manque dans 8 + … = 14.',
  hint: { 1: '', 2: '', 3: 'Dans la table à trous, commencer par une ligne ou une colonne où l’on connaît déjà deux nombres.' },
  fn({ level, v }, rng) {
    if (level === 1) {
      const F = facts(rng, 13, ['6,8']), L = F.slice(0, 4), [a, b] = L[0]; tip(`Interroger dans les deux sens : « ${a} et ${b} ? », puis « ${a + b}, c’est ${a} et combien ? »`);
      return [rule('8 + 6 = 14. Je sais donc aussi que **14, c’est 8 + 6** et que **14 − 8 = 6**.'), sec('Trouve la partie cachée. Complète.', () => grid(L.map(([x, y], i) => card(`${num(i)}${oneKey(() => col([box(parts2(x + y, x)), row([eq(`${x} + [${y}] = ${x + y}`, { fs: 18 }), eq(`${x + y} − ${x} = [${y}]`, { fs: 18 })], 20)], 7), String(y))}`, { w: 333, pad: '9px 9px', gap: 5 })), 2, 9)), sec('Calcule de tête.', () => eqs(F.slice(4).map(([x, y]) => `${x} + ${y} = [${x + y}]`), { cols: 3, bare: 1, fs: 20, rh: 52 }))];
    }
    if (level === 2) {
      const F = facts(rng, 13), A = F.slice(0, 9), B = F.slice(9), [a, b] = A[0], t = rng.int(12, 17), h = t - rng.int(4, 8), who = M.nth(['Inès', 'Hugo', 'Alice', 'Karim', 'Rose'], v); tip(`Pour aller de ${a} à ${a + b}, on peut passer par 10 : ${10 - a} pour aller à 10, puis encore ${a + b - 10}. Cela fait ${b}.`);
      return [sec('Complète les additions.', () => eqs(A.map(([x, y], k) => [`${x} + [${y}] = ${x + y}`, `[${x}] + ${y} = ${x + y}`, `${x + y} = ${x} + [${y}]`][k % 3]), { cols: 3, bare: 1, fs: 20, rh: 54 })), sec('Complète les phrases.', () => eqs(B.map(([x, y], k) => (k % 2 ? `${x + y}, c’est [${x}] + ${y}.` : `${x + y}, c’est ${x} + [${y}].`)), { cols: 2, fs: 19, rh: 54, calc: 'cest' })),
        sec('Cherche.', () => pb([{ s: `${who} veut mettre ${t} couverts sur la table. ${M.fem(who) ? 'Elle' : 'Il'} en a déjà mis ${h}. Combien de couverts manque-t-il ?`, e: `${t} − ${h}`, k: t - h, a: 'Il manque [] couverts.' }, { s: `Un album contient ${t + 3} photos. ${h + 1} photos sont en noir et blanc, les autres sont en couleur. Combien de photos sont en couleur ?`, e: `${t + 3} − ${h + 1}`, k: t + 2 - h, a: 'Il y a [] photos en couleur.' }], { room: 46 }))];
    }
    const t = M.nth([14, 13, 15, 12, 16], v), first = [10, 9, 8, 7, 6, 5, 4, 3, 2].filter((x) => t - x <= 10), O = rng.shuffle(first).filter((x, i, l) => l.indexOf(t - x) === -1 || l.indexOf(t - x) >= i).slice(0, 5);
    const rh = many(rng, 3, () => rng.int(4, 9)), ch = many(rng, 4, () => rng.int(5, 9)), r0 = v % 3, c0 = (v + 1) % 4, gr = (r0 + 1) % 3, gc = (c0 + 2) % 4, C2 = (n, e) => cell(n, `eq:${e} = [${n}]`, 72, 36);
    const given = (i, j) => (i === r0 && j === gc) || (j === c0 && i === gr);
    const rows = () => [['+', ...ch.map((c, j) => (j === c0 ? C2(c, `${rh[gr] + c} − ${rh[gr]}`) : String(c)))], ...rh.map((r, i) => [i === r0 ? C2(r, `${r + ch[gc]} − ${ch[gc]}`) : String(r), ...ch.map((c, j) => (given(i, j) ? String(r + c) : C2(r + c, `${r} + ${c}`)))])];
    const own = [`${rh[gr] + ch[c0]} − ${rh[gr]} =`, `${rh[r0] + ch[gc]} − ${ch[gc]} =`], free = (l) => l.filter(([x]) => !own.some((q) => x.startsWith(q)));
    const VF = M.mix(rng, M.deal(free([['8 + 7 = 9 + 6', 1], ['6 + 6 = 7 + 5', 1], ['9 + 3 = 7 + 5', 1], ['8 + 8 = 9 + 7', 1], ['15 − 7 = 8', 1], ['17 − 9 = 8', 1]]), 2, v, 'vf1').concat(M.deal([['9 + 4 = 8 + 6', 0], ['13 − 6 = 8', 0], ['9 + 8 = 10 + 8', 0], ['16 − 8 = 7', 0]], 2, v, 'vf0')), (x) => x[1]);
    return [sec(`Trouve plusieurs façons d’écrire ${t}. Complète.`, () => eqs(O.map((x, i) => (i % 2 ? `${t} = [${t - x}] + ${x}` : `${t} = ${x} + [${t - x}]`)).concat([20, 19, 18].slice(0, 6 - O.length).map((x) => `${t} = ${x} − [${x - t}]`)), { cols: 3, bare: 1, fs: 20, rh: 54 })), sec('La table d’addition a des trous. Trouve tous les nombres.', () => row([oneKey(() => table(rows(), [96, 96, 96, 96, 96], { h: 48, fs: 20, side: 1 }), `première ligne : ${ch.join(', ')} ; ${rh.map((r) => `ligne de ${r} : ${ch.map((c) => r + c).join(', ')}`).join(' ; ')}`)], 0, 'justify-content:center;')), sec('Vrai ou faux ? Entoure.', () => grid(VF.map(([s, k], i) => card(`${num(i)}${tx(s, 19)}${flex}${pick(['vrai', 'faux'], k ? 0 : 1, { fs: 16, h: 32, pad: 9, calc: `vrai:${s}` })}`, { w: 333, h: 50, pad: '4px 10px' })), 2, 8))];
  },
};
module.exports = { PAGES: { 'G1-921': composer, 'G1-922': groupes, 'G1-923': colonnes, 'G2-168': tables } };
