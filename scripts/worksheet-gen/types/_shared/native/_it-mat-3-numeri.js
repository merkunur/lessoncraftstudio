/**
 * _it-mat-3-numeri.js (batch it-mat-3, classe terza): G3-282 the thousand · G3-283 numbers to 1.000 · G2-398 greatest and smallest number · G2-399 which place
 * decides · G3-633 mental sums with centinaia and decine · G3-170 k h da u · G3-172 between, before, after · G3-173 plus 38, minus 29.
 */
'use strict';
const P3 = require('./_it-mat-3-parti.js'), X = require('./_it-mat-3-disegni.js');
const { K, V, th, mid, voce, griglia, conti, fra, opera, prob, siNo, vf, scelta, tavola, dice, letta, confronta, ordine } = P3;
const { T, W, part, cols, col, row, text, read, box, eq, choice, lines, note, ri, pick, mix, until, many, nf, word, dubbio, lab, card } = K;
const PAGES = {};
const r10 = (a, b, s) => ri(a / s, b / s) * s;
const cifre = (n) => String(n).split('').map(Number);
/** the numbers that the cards c make, a number never begins with 0 */
const forma = (c) => { const L = new Set(), go = (u, r) => { if (!r.length) { if (u[0] !== 0) L.add(+u.join('')); return; } r.forEach((x, i) => go([...u, x], r.filter((_, j) => j !== i))); }; go([], c); return [...L].sort((a, b) => a - b); };
const carte = (c, px = 46) => `<div${K.fact({ t: 'carte', c })} style="display:flex;gap:7px;line-height:0">${c.map((d) => { K.page().printed.push(String(d)); return `<span data-im-box style="box-sizing:border-box;width:${px}px;height:${px * 1.2}px;border:2.4px solid ${T.teal};border-radius:9px;background:#FFFFFF;display:flex;align-items:center;justify-content:center;font-family:'Baloo 2',cursive;font-weight:700;font-size:28px;line-height:34px">${d}</span>`; }).join('')}</div>`;

PAGES['G3-282'] = {
  mode: 'mille', title: 'Il mille: centinaia, decine e unità, classe terza',
  how: { 1: 'Il bambino conta le piastre a voce: cento, duecento, trecento … Dieci piastre insieme fanno 1.000.', 2: 'In 730 le decine intere sono tutte quelle del numero, non solo la cifra delle decine: 73. Se serve, il bambino raggruppa: 7 centinaia sono 70 decine, più 3.', 3: 'Per arrivare a 1.000 conviene fermarsi prima alla decina, poi al centinaio. Il perché dell’ultima risposta si dice prima a voce.' },
  need: { 1: 'Se c’è: il materiale multibase con le piastre da 100.' },
  know: '1 migliaio = 10 centinaia = 100 decine = 1.000 unità.',
  talk: { 1: 'Dove, in casa o in un negozio, ci sono circa 1.000 cose?', 2: 'Perché 73 decine e 730 unità sono la stessa quantità?', 3: 'In quali altri modi possiamo comporre 1.000?' },
  fn(lv) {
    if (lv === 1) {
      const pr = th([[100, 200, 300, 400], [100, 200, 700, 600], [100, 800, 300, 600], [100, 800, 700, 400], [800, 700, 600]]), c = mix(th([[800, 700, 600], [900, 800, 300], [900, 200, 700], [900, 200, 600], [200, 300, 400]])), fuori = [2, 4, 6, 7, 3, 8].filter((q) => !pr.includes(1000 - q * 100)), out = fuori[V() % fuori.length];
      const [cosa, cont, dove, esc1] = th([['matite', 'scatole', 'In magazzino', 'escono'], ['tovaglioli', 'pacchi', 'In mensa', 'si usano'], ['graffette', 'scatole', 'In segreteria', 'si usano'], ['bottoni', 'bustine', 'In sartoria', 'si usano'], ['chiodi', 'scatole', 'In falegnameria', 'si usano']]);
      return { html: [
        part('Una piastra vale 100. Quanto valgono le piastre?', () => c.map((x, i) => voce(i, () => (note(nf(x)), row([X.blocchi(x, 4.2, { parts: { m: 0, c: x / 100, d: 0, u: 0 } }), text('='), box(String(x), { w: 76 })], 10)), { h: 76 }))),
        part('Completa.', () => conti(mix(pr).map((x) => `${x} + [${1000 - x}] = 1.000`).concat(pr.length < 4 ? ['1.000 = [10] centinaia'] : []))),
        part('Risolvi il problema.', () => prob(null, `${dove} ci sono 1.000 ${cosa} in ${cont} da 100. Oggi ${esc1} ${out} ${cont}. ${/e$/.test(cosa) ? 'Quante' : 'Quanti'} ${cosa} restano?`, () => [opera(`1.000 − ${out * 100}`, nf(1000 - out * 100), cosa)]))] };
    }
    if (lv === 2) {
      const D3 = many(4, (i) => (i === 1 ? r10(200, 900, 100) : r10(210, 980, 10)), (x) => x), E2 = many(4, (i) => (i % 2 ? ri(21, 98) : r10(20, 90, 10)), (x) => x), A3 = many(3, () => r10(110, 890, 10), (x) => [x, 1000 - x]), S = many(2, (i) => { const h = ri(3, 8), more = i === V() % 2, d = more ? h * 10 + ri(1, 6) : h * 10 - ri(1, 6); return [h, d]; }, (x) => x[0]);
      return { html: [
        part('Quante decine intere ci sono in tutto il numero?', () => conti(D3.map((x) => `${x} = [${Math.floor(x / 10)}] decine`))),
        part('Quale numero è?', () => conti(E2.map((x) => `${x} decine = [${x * 10}]`))),
        part('Completa.', () => conti(A3.map((x) => `${x} + [${1000 - x}] = 1.000`).concat(`1.000 = [100] decine`))),
        part('Quale vale di più? Cerchia.', () => griglia(S, ([h, d], i) => { const o = [`${h} centinaia`, `${d} decine`]; return choice([[1, 1, 0, 0, 1], [1, 1, 0, 0, 0]][i][V() - 1] ? o : o.slice().reverse(), h * 10 > d ? o[0] : o[1], { nw: 1, fact: { t: 'valore', h, d } }); }, 2, { h: 60 }))] };
    }
    const q = [1000 - ri(3, 9), ri(2, 7) * 100 - ri(2, 7), ri(2, 8) * 100 + ri(11, 49), ri(1, 8) * 100 + ri(51, 89)], ap = ri(41, 89), [cosa, verbo, ch] = th([['piatti di carta', 'arrivano', 'chiusi'], ['bicchieri di carta', 'arrivano', 'chiusi'], ['palloncini', 'arrivano', 'chiusi'], ['cucchiaini', 'arrivano', 'chiusi'], ['cartoncini colorati', 'arrivano', 'chiusi']]);
    const [fr, vero, perche] = th([['1.000 sono 99 decine e 10 unità.', 1, '99 decine sono 990, più 10 fa 1.000'], ['1.000 sono 90 decine e 10 unità.', 0, '90 decine sono 900, più 10 fa 910'], ['1.000 sono 9 centinaia e 10 decine.', 1, '9 centinaia sono 900, 10 decine sono 100'], ['1.000 sono 9 centinaia e 10 unità.', 0, '900 più 10 fa 910'], ['1.000 sono 8 centinaia e 20 decine.', 1, '8 centinaia sono 800, 20 decine sono 200']]);
    return { html: [
      part('Quanto manca per arrivare a 1.000?', () => conti(q.map((x) => `${x} + [${1000 - x}] = 1.000`))),
      part('Risolvi il problema.', () => prob(null, `Per la festa ${verbo} 1.000 ${cosa} in pacchi da 10. Ne apriamo ${ap} pacchi.`, () => [text('Quanti pacchi restano chiusi?'), opera(`100 − ${ap}`, 100 - ap, 'pacchi'), text(`Quanti ${cosa.split(' ')[0]} restano nei pacchi chiusi?`), opera(`${100 - ap} × 10`, (100 - ap) * 10, cosa.split(' ')[0], { key: `${100 - ap} × 10 = ${(100 - ap) * 10}` })])),
      part('Vero o falso? Cerchia. Poi scrivi il perché.', () => { note(`${vero ? 'V' : 'F'}, perché ${perche}`); return [card(`${text(`«${fr}»`)}<div style="margin-left:auto">${vf(vero, { nokey: 1, fact: { t: 'frase', s: fr } })}</div>`, { h: 56 }), lines(2, 'Perché ')]; })] };
  },
};

PAGES['G3-283'] = {
  mode: 'fino-a-1000', title: 'Leggere e scrivere i numeri fino a 1.000',
  how: { 1: 'Il bambino conta prima le piastre, poi le barre, poi i cubetti. Quando un gruppo manca, al suo posto scrive 0.', 2: 'Il numero in lettere si legge a voce: le parole dicono quante centinaia, poi quante decine e unità. Il numero in lettere è una parola sola.', 3: 'Per gli indovinelli il bambino scrive prima la cifra che conosce, poi trova le altre.' },
  know: 'h vuol dire centinaia, da vuol dire decine, u vuol dire unità.',
  talk: { 1: 'Che cosa succede se togliamo lo 0 da 406?', 2: 'Quale numero è più facile da leggere che da scrivere?', 3: 'Come avete trovato il numero più grande?' },
  fn(lv) {
    if (lv === 1) {
      const N = many(3, (i) => { const [h, d, u] = [ri(1, 4), i === 1 ? 0 : ri(2, 7), ri(2, 9)]; return new Set([h, d, u]).size === 3 ? h * 100 + d * 10 + u : null; }, (x) => [x, 'h' + cifre(x)[0]]), P = many(3, () => { const [h, d, u] = [ri(3, 9), ri(3, 9), ri(3, 9)], n = h * 100 + d * 10 + u; return new Set([h, d, u]).size === 3 && !dubbio(n) ? [n, h * 100 + u * 10 + d, d * 100 + h * 10 + u, u * 100 + h * 10 + d] : null; }, (x) => x[0]);
      return { html: [
        part('Conta e scrivi il numero.', () => N.map((n, i) => voce(i, () => { const [h, d, u] = cifre(n); note(`${h} h ${d} da ${u} u = ${n}`); return `<div style="width:340px">${X.blocchi(n, 5)}</div>` + row([box(String(h), { w: 38 }), text('h'), box(String(d), { w: 38 }), text('da'), box(String(u), { w: 38 }), text('u'), text('='), box(String(n), { w: 72 })], 5); }, { h: 80 }))),
        part('Quale numero è? Cerchia.', () => P.map(([n, a, b, c], i) => voce(i, () => `<div style="flex:1 1 auto">${text(word(n))}</div>` + scelta(String(n), [a, (V() + i) % 2 ? b : c].map(String), i, { fact: { t: 'parola', w: word(n) } }), { h: 58 })))] };
    }
    if (lv === 2) {
      const Wn = many(6, (i) => { const n = i === 1 ? ri(2, 9) * 100 + ri(2, 9) : i === 2 ? ri(2, 9) * 100 + r10(10, 70, 10) : ri(2, 9) * 100 + ri(21, 79); return dubbio(n) || word(n).length > 22 || (i !== 1 && i !== 2 && n % 10 === 0) ? null : n; }, (x) => [x, 'h' + cifre(x)[0]]), S4 = many(4, (i) => (i === 1 ? ri(2, 9) * 100 + ri(2, 9) : i === 3 ? ri(2, 9) * 100 + r10(10, 90, 10) : ri(1, 9) * 100 + ri(1, 9) * 10 + ri(2, 9)), (x) => x), F = many(4, (i) => [50, 300, 550, 800][i] + 50 * ri(0, i === 3 ? 3 : 4), (x) => x).sort((a, b) => a - b);
      return { html: [
        part('Scrivi il numero in cifre.', () => griglia(Wn, (n) => (note(String(n)), `<div style="flex:1 1 auto">${text(word(n), { fs: 17 })}</div>` + box(String(n), { w: 72 })))),
        part('Scomponi il numero.', () => conti(S4.map((n) => { const [h, d, u] = cifre(n); return `${n} = ${[h * 100, d * 10, u].filter((x) => x).map((x) => `[${x}]`).join(' + ')}`; }), 2, { eq: { w: 54 }, fs: 19 })),
        part('Quale numero indica ogni freccia? Ogni tacca vale 50.', () => { note(F.map((x, i) => `${'ABCD'[i]} ${x}`).join(', ')); return [X.retta(0, 1000, 50, 100, F.map((x, i) => [x, 'ABCD'[i]]), { w: 672, labs: [0, 100, 500, 1000].filter((q) => !F.includes(q)) }), row(F.map((x, i) => row([text('ABCD'[i]), box(String(x), { w: 76, fact: { t: 'freccia', l: 'ABCD'[i] } })], 7)), 44, 'justify-content:center')]; })] };
    }
    const L2 = many(2, () => { const n = ri(2, 9) * 100 + ri(21, 79); return dubbio(n) || n % 10 === 0 ? null : n; }, (x) => [x, 'h' + cifre(x)[0]]), c1 = until(() => { const c = [ri(1, 9), ri(1, 9), ri(1, 9)]; return new Set(c).size === 3 && !(c[0] > c[1] && c[1] > c[2]) && !(c[0] < c[1] && c[1] < c[2]) ? c : null; }), c2 = until(() => { const c = [ri(2, 9), 0, ri(2, 9)]; return c[0] !== c[2] && !c1.includes(c[0]) ? (V() % 2 ? c : [0, c[0], c[2]]) : null; });
    const I = many(2, () => { const h = ri(6, 9), m = ri(2, 5), u = ri(2, 9); return [h, m, u]; }, (x) => ['h' + x[0], 'm' + x[1]]);
    return { html: [
      part('Scrivi il numero in lettere, in una parola sola.', () => L2.map((n, i) => voce(i, () => (note(word(n)), text(String(n), { w: 60, fs: 22 }) + P3.segna(480)), { h: 58 }))),
      part('Usa ogni cartellino una volta. Scrivi il numero più grande e il più piccolo.', () => [c1, c2].map((c, i) => voce(i, () => { const F = forma(c); note(`più grande ${F[F.length - 1]}, più piccolo ${F[0]}`); return carte(c, 42) + row([text('il più grande', { fs: 17 }), box(String(F[F.length - 1]), { w: 70, fact: { t: 'max' } }), text('il più piccolo', { fs: 17 }), box(String(F[0]), { w: 70, fact: { t: 'min' } })], 8, 'margin-left:auto'); }, { h: 70 }))),
      part('Che numero sono?', () => I.map(([h, m, u], i) => voce(i, () => { const n = h * 100 + (h - m) * 10 + u; note(String(n)); return `<div style="flex:1 1 auto">${text(`Ho ${h} centinaia. Se tolgo ${m} al numero delle centinaia, trovo le decine. Le unità sono ${u}.`, { w: 500 })}</div>` + box(String(n), { w: 74, fact: { t: 'indovina', h, m, u } }); }, { h: 72 })))] };
  },
};

PAGES['G2-398'] = {
  mode: 'grande-piccolo', title: 'Il numero più grande e il più piccolo',
  how: { 1: 'Il bambino prende i cartellini uno alla volta. Per il numero più grande mette la cifra più grande al posto delle centinaia.', 2: 'Lo 0 non può stare al primo posto: 048 è 48, un numero di due cifre.', 3: 'Per trovare tutti i numeri conviene un ordine: prima quelli che cominciano con la cifra più piccola.' },
  need: 'Cartellini con le cifre da 0 a 9, anche fatti con la carta.',
  talk: { 1: 'Quale posto è il più importante?', 2: 'Dove mettete lo 0 nel numero più piccolo?', 3: 'Come fate a sapere che ci sono tutti?' },
  fn(lv) {
    const cc = (zero) => until(() => { const c = [ri(1, 9), zero ? 0 : ri(1, 9), ri(1, 9)], m = mix(c); return new Set(c).size === 3 && !(m[0] > m[1] && m[1] > m[2]) && !(m[0] < m[1] && m[1] < m[2]) ? m : null; }), mm = (c, i, h = 74) => voce(i, () => { const F = forma(c); note(`più grande ${F[F.length - 1]}, più piccolo ${F[0]}`); return carte(c) + row([text('il più grande', { fs: 17 }), box(String(F[F.length - 1]), { w: 70, fact: { t: 'max' } }), text('il più piccolo', { fs: 17 }), box(String(F[0]), { w: 70, fact: { t: 'min' } })], 8, 'margin-left:auto'); }, { h });
    const key = (c) => c.slice().sort().join('');
    if (lv === 1) {
      const C = many(5, () => cc(0), key), S = C.slice(3).map((c) => mix(forma(c)).slice(0, 4));
      return { html: [
        part('Forma il numero più grande e il numero più piccolo.', () => C.slice(0, 3).map((c, i) => mm(c, i, 84))),
        part('Questi numeri hanno le stesse cifre. Cerchia il più grande.', () => S.map((L, i) => { const m = Math.max(...L), o = L.filter((x) => x !== m); return voce(i, () => scelta(String(m), o.map(String), i, { gap: 22, fs: 21, fact: { t: 'massimo' } }), { h: 62 }); })),
        part('Ora scegli tu tre cartellini. Scrivi i due numeri.', () => (note('più numeri possibili: la cifra più grande sta al posto delle centinaia nel numero più grande, la più piccola nel numero più piccolo'), row([text('il più grande'), box(null, { w: 84 }), text('il più piccolo'), box(null, { w: 84 })], 12, 'padding-left:36px')))] };
    }
    if (lv === 2) {
      const C = many(3, (i) => cc(i !== 1), key), N = many(2, () => { const c = cc(0), F = forma(c), d = F.map((x) => Math.abs(x - 500)), m = Math.min(...d); return d.filter((x) => x === m).length === 1 && m < 60 && m > 3 && F[d.indexOf(m)] !== F[0] && F[d.indexOf(m)] !== F[5] ? [c, F[d.indexOf(m)]] : null; }, (x) => key(x[0]));
      return { html: [
        part('Forma il numero più grande e il numero più piccolo. Un numero non comincia con 0.', () => C.map((c, i) => mm(c, i, 84))),
        part('Forma il numero più vicino a 500.', () => cols(N.map(([c, n], i) => voce(i, () => (note(String(n)), carte(c) + `<div style="margin-left:auto">${box(String(n), { w: 76, fact: { t: 'vicino500' } })}</div>`), { h: 78 })), 2)),
        part('Con quei cartellini, quanti numeri diversi di tre cifre puoi formare?', () => { const F = forma(N[0][0]); void F; note('6 (con tre cifre diverse, senza lo 0)'); return row([text('Usa i cartellini dell’esercizio 2, lettera a).'), box('6', { w: 54, fact: { t: 'quanti' } }), text('numeri')], 8, 'padding-left:36px'); })] };
    }
    const SET = []; for (let x = 1; x < 10; x++) for (let y = x + 1; y < 10; y++) for (let w = y + 1; w < 10; w++) if ([x, y, w].some((z) => z % 2) && [x, y, w].some((z) => z % 2 === 0)) SET.push([x, y, w]); const [cs] = K.walk(SET, 1, 'tre'), c = until(() => { const m = mix(cs); return !(m[0] > m[1] && m[1] > m[2]) && !(m[0] < m[1] && m[1] < m[2]) ? m : null; }), F = forma(c), pari = F.filter((x) => x % 2 === 0), dis = F.filter((x) => x % 2), z = until(() => { const q = cc(1); return key(q) !== key(c) ? q : null; }), Z = forma(z);
    // the third question asks a number that is no answer of a) or b): the hundred near which exactly one number stands
    const near = (h) => { const d = F.map((x) => Math.abs(x - h)), m = Math.min(...d), k = F[d.indexOf(m)]; return d.filter((x) => x === m).length === 1 && k !== Math.max(...pari) && k !== Math.min(...dis) ? [h, k, m] : null; };
    const [X100, VIC] = (F[3] <= 500 && near(100)) || [700, 500, 800, 600, 400, 300, 900, 200].map(near).find((x) => x && x[2] < 30) || [700, 500, 800, 600, 400, 300, 900, 200].map(near).filter(Boolean).sort((a, b) => a[2] - b[2])[0];
    return { html: [
      part('Scrivi tutti i numeri di tre cifre, dal più piccolo al più grande.', () => { note(F.join(', ')); return [card(row([carte(c), `<div style="display:grid;grid-template-columns:repeat(3,auto);gap:10px 14px;margin-left:26px">${F.map((n, i) => box(String(n), { w: 88, h: 40, fact: { t: 'tutti', i } })).join('')}</div>`], 14), { h: 122 })]; }),
      part('Guarda i tuoi numeri e rispondi.', () => [['Qual è il più grande numero pari?', Math.max(...pari), 'maxpari'], ['Qual è il più piccolo numero dispari?', Math.min(...dis), 'mindis'], [`Quale numero è il più vicino a ${nf(X100)}?`, VIC, 'vicino']].map(([q, k, t], i) => voce(i, () => (note(String(k)), `<div style="flex:1 1 auto">${text(q)}</div>` + box(String(k), { w: 80, fact: { t } })), { h: 58 }))),
      part('Con questi cartellini i numeri di tre cifre sono solo 4. Scrivili. Perché sono di meno?', () => { note(`${Z.join(', ')}; perché lo 0 non può stare al posto delle centinaia`); return [card(row([carte(z), ...Z.map((n) => box(String(n), { w: 80, h: 40 }))], 14), { h: 78 }), lines(1, 'Perché ')]; })] };
  },
};

const col3 = (n) => { const [h, d, u] = cifre(n); return [h, d, u]; }, NP = ['centinaia', 'decine', 'unità'];
const primo = (a, b) => { const x = col3(a), y = col3(b); return x.findIndex((q, i) => q !== y[i]); };
PAGES['G2-399'] = {
  mode: 'quale-cifra', title: 'Confrontare i numeri di tre cifre: quale posizione decide?',
  how: { 1: 'Il bambino copre con un foglio le decine e le unità e guarda le centinaia. Se sono uguali, scopre le decine. Si ferma alla prima cifra diversa.', 2: 'Il segno ha la bocca aperta verso il numero più grande.', 3: 'La macchia copre una cifra. Il bambino prova le cifre da 0 a 9 in ordine e scrive tutte quelle che vanno bene.' },
  talk: { 1: 'Perché si comincia da sinistra?', 2: 'Quando bisogna guardare le unità?', 3: 'Un numero con più cifre è sempre più grande?' },
  fn(lv) {
    const cp = (p) => until(() => { const a = [ri(1, 9), ri(1, 9), ri(1, 9)], b = a.slice(); for (let i = p; i < 3; i++) b[i] = ri(i ? 0 : 1, 9); if (b[p] === a[p]) return null; const x = +a.join(''), y = +b.join(''); if (p < 2 && (a[p] > b[p]) === (a[2] > b[2])) return null; return [x, y]; }), kc = (L) => many(L.length, (i) => cp(L[i]), (x) => x);
    if (lv === 1) {
      const sg = K.spots(4, 2, 'segno'), C = kc(mix([0, 1, 2, V() % 3])).map(([a, b], i) => (a < b === (sg[i] === 0) ? [a, b] : [b, a]));
      return { html: [part('Parti da sinistra. Cerchia la posizione che decide. Poi scrivi < oppure >.', () => cols(C.map(([a, b], i) => voce(i, () => { const p = primo(a, b); note(`${NP[p]}, ${a} ${a < b ? '<' : '>'} ${b}`); return `<div style="display:flex;flex-direction:column;gap:12px;align-items:center;flex:1 1 auto">${tavola([['h', 'da', 'u'], col3(a).map(String), col3(b).map(String)], { nohead: 1, w: [54, 54, 54], h: 38, fs: 21, fact: { t: 'colonne', a, b } })}${choice(NP, NP[p], { nokey: 1, nw: 1, gap: 5, fs: 16, fact: { t: 'decide', a, b } })}${row([text(String(a), { fs: 22 }), box(a < b ? '<' : '>', { w: 44, fact: { t: 'segno', a, b } }), text(String(b), { fs: 22 })], 9)}</div>`; }, { h: 246, st: 'padding:8px 8px' })), 2)), part('Scrivi due numeri di tre cifre: decidono le decine.', () => (note('per esempio 325 e 341: le centinaia sono uguali, le decine diverse'), row([box(null, { w: 88 }), text('<', { fs: 20 }), box(null, { w: 88 })], 12, 'padding-left:36px')))] };
    }
    if (lv === 2) {
      const C0 = kc([...mix([0, 1, 2]), ...mix([1, 2, 0])]), mn = C0.filter(([a, b]) => a < b).length, C = C0.map(([a, b], i) => ((mn < 2 || mn > 4) && [0, 2, 5].includes(i) ? [b, a] : [a, b])), S = until(() => { const h = ri(2, 8), d = ri(1, 7), L = [h * 100 + d * 10 + ri(1, 9), h * 100 + (d + ri(1, 2)) * 10 + ri(0, 9), (h + 1) * 100 + ri(0, 3) * 10 + ri(1, 9), h * 100 + d * 10 + ri(1, 9)]; return new Set(L).size === 4 && L[0] !== L[3] ? L : null; });
      return { html: [
        part('Confronta. Sottolinea la prima cifra diversa. Poi scrivi < oppure >.', () => griglia(C, ([a, b]) => { const p = primo(a, b); const s = a < b ? '<' : '>'; const h = confronta(String(a), String(b), s); note(`decidono le ${NP[p]}`); return h; }, 2, { h: 62 })),
        part('Metti in ordine i numeri dal più piccolo al più grande.', () => card(ordine(mix(S).map(String), S.slice().sort((a, b) => a - b).map(String)), { h: 116 })),
        part('Quale posizione hai guardato di più? Racconta.', () => (note('risposta libera: per esempio le decine, perché le centinaia erano spesso uguali'), lines(2)))] };
    }
    const M = many(3, (i) => { const h = ri(2, 8), d = ri(3, 6), u = ri(1, 8), v = ri(1, 9), s = i === 1 ? '>' : '<'; const ok = Array.from({ length: 10 }, (_, x) => x).filter((x) => (s === '<' ? h * 100 + x * 10 + u < h * 100 + d * 10 + v : h * 100 + x * 10 + u > h * 100 + d * 10 + v)); return u !== v && ok.length < 7 && ok.length > 2 ? [h, u, s, h * 100 + d * 10 + v, ok] : null; }, (x) => ['h' + x[0], x[3]]);
    const [chi, fr, giusto] = th([['Tommaso', '«98 è maggiore di 214, perché 9 è maggiore di 2.»', '214 ha 2 centinaia, 98 non ha centinaia: 214 è maggiore'], ['Sofia', '«Il numero 87 è maggiore di 312, perché 8 è maggiore di 3.»', '312 ha 3 centinaia, 87 non ha centinaia: 312 è maggiore'], ['Amir', '«Il numero 459 è maggiore di 473, perché 9 è maggiore di 3.»', 'le centinaia sono uguali, decidono le decine: 7 è maggiore di 5, 473 è maggiore'], ['Giulia', '«Il numero 628 è maggiore di 651, perché 8 è maggiore di 1.»', 'le centinaia sono uguali, decidono le decine: 5 è maggiore di 2, 651 è maggiore'], ['Leonardo', '«Il numero 76 è maggiore di 105, perché 7 è maggiore di 1.»', '105 ha 1 centinaio, 76 non ha centinaia: 105 è maggiore']]);
    return { html: [
      part('Una macchia copre le decine. Quali cifre possono stare lì sotto? Scrivile tutte.', () => M.map(([h, u, s, n, ok], i) => voce(i, () => { note(ok.join(', ')); const mc = K.svg(30, 34, `<path d="M15 3 q9 1 10 9 q5 8 -2 14 q-8 7 -16 1 q-7 -7 -3 -14 q2 -10 11 -10 Z" fill="#6E7F9E" stroke="${T.ink}" stroke-width="1.6"/>`); return `<div${K.fact({ t: 'macchia', h, u, s, n })} style="display:flex;align-items:center;gap:3px;width:210px;font-weight:700;font-size:25px;line-height:32px"><span>${h}</span>${mc}<span>${u}</span><span style="padding:0 9px">${s === '<' ? '&lt;' : '&gt;'}</span><span>${n}</span></div>` + `<span class="im-b" data-im-box data-im-key="${ok.join(', ')}" data-im-dato="1" style="width:330px;height:40px;margin-left:auto"></span>`; }, { h: 68 }))),
      part(`${chi} si sbaglia. Perché? Scrivilo a parole tue.`, () => { note(giusto); return [dice(K.KIDS.indexOf(chi), text(fr)), lines(2)]; }),
      part('Scrivi due numeri di tre cifre: decidono le unità.', () => (note('per esempio 536 < 539: centinaia e decine sono uguali'), row([box(null, { w: 90 }), text('<'), box(null, { w: 90 })], 12, 'padding-left:36px')))] };
  },
};

PAGES['G3-633'] = {
  mode: 'mente-h-da', title: 'Calcolo a mente con centinaia e decine, classe terza',
  how: { 1: 'L’operazione piccola aiuta le altre: 7 unità più 2 unità, 7 decine più 2 decine, 7 centinaia più 2 centinaia.', 2: 'Il bambino dice prima che cosa cambia: le centinaia o le decine? Quando si supera il centinaio, conviene fermarsi lì un momento.', 3: 'Ogni strategia che porta al risultato va bene. Attenzione: nella sottrazione il trucco è diverso. Se aggiungo 10 a tutti e due i numeri, il risultato non cambia: 820 − 390 = 830 − 400.' },
  talk: { 1: 'Quale operazione piccola ti aiuta con 800 − 300?', 2: 'Quando si passa al centinaio dopo?', 3: 'Quale strategia è stata più veloce per te?' },
  fn(lv) {
    const NM = (e) => [[0, 5], [1, 7], [2, 4], [6, 3], [7, 2]][V() - 1][e];
    if (lv === 1) {
      const [G, B] = until(() => { const G = [0, 1, 2].map((i) => { const m = i === 1, a = ri(4, 9), b = ri(1, 4), r = m ? a - b : a + b; return r > 1 && r < 10 && a !== b && r !== b ? [a, m ? '−' : '+', b, r] : null; }); if (G.includes(null) || new Set(G.map((x) => x[3])).size < 3 || new Set(G.map((x) => x[0])).size < 3 || G.some((x) => G.some((y) => y[0] === x[3] || y[2] === x[3]))) return null; for (let k = 0; k < 600; k++) { const a = r10(200, 800, 100), d = r10(10, 90, 10), h = r10(300, 900, 100), e = r10(20, 90, 10), q = ri(2, 8) * 100, f = r10(20, 90, 10), p = ri(1, 7) * 100, g = r10(20, 80, 10), z = r10(10, 90, 10), y = ri(4, 9) * 100, x = ri(1, 3) * 100; if (new Set([d, e, f, g]).size < 4 || new Set([a, h, q, p]).size < 4) continue; const B = [[a, '+', d, a + d], [h + e, '−', e, h], [q + f, '−', q, f], [p, '+', g, p + g], [y + z, '−', x, y + z - x], [z, '+', x, z + x]], T0 = [...G.flatMap((u) => [10, 100].map((m) => [u[0] * m, 0, u[2] * m, u[3] * m])), ...B], stampati = new Set(T0.flatMap((u) => [u[0], u[2]])); if (!T0.some((u) => stampati.has(u[3])) && new Set(B.map((u) => u[3])).size === 6) return [G, B]; } return null; });
      return { html: [
        part('L’operazione piccola aiuta quella grande. Calcola.', () => cols(G.map(([a, s, b, r], i) => voce(i, () => col([1, 10, 100].map((m) => eq(`${a * m} ${s} ${b * m} = [${r * m}]`, { fs: 19, w: 56 })), 16), { h: 176, top: 1, st: 'padding:12px 6px;gap:5px' })), 3)),
        part('Aggiungi o togli. Guarda bene: centinaia o decine?', () => conti(B.map(([a, s, b, r]) => `${a} ${s} ${b} = [${r}]`), 2, { h: 62 })),
        part('Scrivi tu un’operazione piccola e una grande che si aiutano.', () => (note('per esempio 6 + 3 = 9 e 600 + 300 = 900'), row([P3.segna(280), P3.segna(280)], 40, 'padding-left:36px')))] };
    }
    if (lv === 2) {
      const a = until(() => { const n = ri(2, 5) * 100 + ri(2, 5) * 10, k = ri(2, 4); return n % 100 / 10 + k < 10 ? [n, k] : null; }), b = until(() => { const n = ri(5, 9) * 100 + ri(5, 9) * 10, k = ri(2, 4); return n % 100 / 10 > k ? [n, k] : null; }), P = many(2, (i) => { const h = i ? ri(1, 4) * 100 : 0, d = ri(5, 9) * 10, m = ri(4, 9) * 10, r = 100 - d; return m > r && m - r !== r && d !== m ? [h + d, m, r, m - r, h + d + m] : null; }, (x) => x[1]);
      const [t, k1, k2, w] = th([['La classe ha letto 660 pagine. Poi ne ha lette altre 90. Quante pagine ha letto in tutto?', 660, 90, 'pagine'], ['Nella biblioteca ci sono 470 libri. Ne arrivano altri 80. Quanti libri ci sono adesso?', 470, 80, 'libri'], ['Il treno ha fatto 580 chilometri. Poi ne ha fatti altri 60. Quanti chilometri ha fatto in tutto?', 580, 60, 'chilometri'], ['Un contadino ha raccolto 350 mele. Poi ne ha raccolte altre 70. Quante mele ha raccolto in tutto?', 350, 70, 'mele'], ['Al cinema sono entrate 240 persone. Ne entrano ancora 90. Quante persone ci sono adesso?', 240, 90, 'persone']]);
      return { html: [
        part('Cambiano le centinaia o le decine? Calcola.', () => conti([`${a[0]} + ${a[1] * 100} = [${a[0] + a[1] * 100}]`, `${a[0]} + ${a[1] * 10} = [${a[0] + a[1] * 10}]`, `${b[0]} − ${b[1] * 10} = [${b[0] - b[1] * 10}]`, `${b[0]} − ${b[1] * 100} = [${b[0] - b[1] * 100}]`], 2, { h: 60 })),
        part('Fermati al centinaio, poi vai avanti.', () => P.map(([x, m, r, q, s], i) => voce(i, () => eq(`${x} + ${m} = ${x} + [${r}] + [${q}] = [${s}]`), { h: 62 }))),
        part('Risolvi il problema.', () => prob(null, t, () => [opera(`${k1} + ${k2}`, k1 + k2, w)], { gap: 12 })),
        part('Come hai fatto? Racconta con le tue parole.', () => (note(`per esempio: ${k1} + ${100 - k1 % 100} = ${k1 + 100 - k1 % 100}, poi + ${k2 - 100 + k1 % 100}`), lines(1)))] };
    }
    const Q = until(() => { const a = r10(210, 480, 10), b = r10(130, 480, 10), c = r10(510, 890, 10), d = r10(210, 470, 10), e = r10(510, 890, 10), f = r10(120, 390, 10), g = r10(110, 390, 10), h = r10(210, 390, 10); return g + h < 700 && new Set([a, b, d, f, c, e, g, h]).size === 8 && a % 100 && b % 100 && a + b < 900 && c !== a + b && c - d > 100 ? [`${a} + [${b}] = ${a + b}`, `[${c}] − ${d} = ${c - d}`, `${e} − [${f}] = ${e - f}`, `[${g}] + ${h} = ${g + h}`] : null; });
    const [p, q] = th([[[390, 260], [580, 210]], [[290, 350], [480, 340]], [[490, 230], [380, 420]], [[190, 540], [680, 230]], [[590, 180], [280, 450]]]), [m, n] = th([[820, 390], [730, 290], [940, 490], [610, 190], [850, 380]]), nm = K.KIDS[NM(0)];
    return { html: [
      part('Quale numero manca?', () => conti(Q, 2, { h: 62 })),
      part(`Usa la strategia di ${nm}.`, () => { const up1 = Math.ceil(p[0] / 100) * 100, u2 = 100 - q[0] % 100; void u2; const s2 = Math.ceil(q[0] / 100) * 100; return [dice(NM(0), text(`${p[0]} + ${p[1]} è come ${up1} + ${p[1] - (up1 - p[0])}. Tolgo ${up1 - p[0]} da una parte e lo aggiungo all’altra.`)), eq(`${q[0]} + ${q[1]} = [${s2}] + [${q[1] - (s2 - q[0])}] = [${q[0] + q[1]}]`)]; }, { gap: 14 }),
      part(`Calcola ${m} − ${n} a modo tuo. Scrivi i passaggi.`, () => { note(`per esempio ${m} − ${Math.ceil(n / 100) * 100} = ${m - Math.ceil(n / 100) * 100}, poi + ${Math.ceil(n / 100) * 100 - n}: ${m - n}`); return [lines(3), row([text('Risultato'), box(String(m - n), { w: 84, fact: { t: 'meno', m, n } })], 10)]; }, { gap: 14 })] };
  },
};

PAGES['G3-170'] = {
  mode: 'k-h-da-u', title: 'Migliaia, centinaia, decine e unità: k h da u',
  how: { 1: 'Il cubo grande vale 1.000, la piastra 100, la barra 10, il cubetto 1. Il bambino conta un gruppo alla volta.', 2: 'Le parti stanno in disordine: il bambino guarda la lettera, non il posto. Con più di 9 unità si cambia: 10 unità fanno 1 decina.', 3: 'Il bambino chiede: quante centinaia intere ci sono in tutto il numero? Quello che resta sono i fogli sciolti.' },
  know: 'k vuol dire mille: 1 k = 1.000. Il punto separa le migliaia dalle centinaia: 2.341.',
  talk: { 1: 'Quale numero viene se togliamo un cubo grande?', 2: 'La cifra 7 vale sempre 7?', 3: 'Che cosa cambia quando aggiungiamo 1.000?' },
  fn(lv) {
    if (lv === 1) {
      const N = many(3, (i) => { const [k, h, d, u] = [ri(1, 3), i === 2 ? 0 : ri(1, 4), i === 1 ? 0 : ri(1, 6), i === 2 ? 0 : ri(1, 7)]; return k * 1000 + h * 100 + d * 10 + u; }, (x) => [x, 'k' + String(x)[0]]), Wn = many(4, (i) => { const n = i === 0 ? ri(1, 4) * 1000 + ri(2, 9) : i === 1 ? ri(2, 7) * 1000 + ri(12, 19) : i === 2 ? ri(2, 8) * 1000 + ri(1, 9) * 100 : ri(2, 6) * 1000 + ri(2, 7) * 100 + ri(21, 69); return dubbio(n) || n % 1000 === 11 || word(n).length > 22 ? null : n; }, (x) => [x]);
      return { html: [
        part('Conta i cubi, le piastre, le barre e i cubetti.', () => N.map((n, i) => voce(i, () => { const c = cifre(n); note(`${c[0]} k ${c[1]} h ${c[2]} da ${c[3]} u = ${nf(n)}`); return `<div style="width:300px">${[3.2, 2.9, 2.7, 2.5, 2.3].map((u) => X.blocchi(n, u)).find((b, k) => k === 4 || +b.match(/width="([\d.]+)/)[1] <= 280)}</div>` + tavola([['k', 'h', 'da', 'u'], c.map((x) => `[${x}]`)], { nohead: 1, w: [42, 42, 42, 42], h: 36, h0: 24, fs: 16 }) + text('=') + box(nf(n), { w: 88 }); }, { h: 82 }))),
        part('Scrivi il numero in cifre.', () => griglia(Wn, (n) => (note(nf(n)), `<div style="flex:1 1 auto">${text(word(n), { fs: 16, w: 186 })}</div>` + box(nf(n), { w: 80 })), 2, { h: 62 })),
        part('Completa i cambi.', () => conti(th([['1 k = [10] h', '1 h = [10] da', '1 da = [10] u', '3 k = [30] h'], ['1 k = [100] da', '2 k = [20] h', '1 h = [100] u', '4 da = [40] u'], ['10 h = [1] k', '10 da = [1] h', '10 u = [1] da', '5 h = [50] da'], ['1 k = [1.000] u', '1 h = [100] u', '6 k = [60] h', '7 da = [70] u'], ['1 da = [10] u', '1 k = [100] da', '8 h = [80] da', '9 k = [90] h']]), 4, { fs: 17, st: 'padding:8px 7px;gap:4px', eq: { w: th([40, 40, 36, 48, 40]) } }))] };
    }
    if (lv === 2) {
      const P = [0, 1, 2].map((i) => until(() => { const [k, h, d, u] = [ri(2, 8), ri(2, 9), ri(2, 9), i === 2 ? ri(11, 18) : ri(1, 9)]; return new Set([k, h, d, u]).size === 4 && (i < 2 || d < 9) ? { k, h, da: d, u } : null; })), ord = mix([['u', 'da', 'h', 'k'], ['da', 'u', 'k', 'h'], ['h', 'k', 'u', 'da'], ['u', 'h', 'da', 'k']]), val = (p) => p.k * 1000 + p.h * 100 + p.da * 10 + p.u, C = (V() + 2) % 9 + 1, Y = mix([1000, 100, 10, 1].map((m) => until(() => { const n = ri(1000, 9999), s = String(n); const t = s.split('').map(Number); t[3 - Math.log10(m)] = C; return t.filter((x) => x === C).length === 1 && t[0] ? +t.join('') : null; })));
      return { html: [
        part('Attenzione all’ordine! Quale numero è?', () => P.map((p, i) => voce(i, () => { const s = ord[i].map((k) => `${p[k]} ${k}`).join(' + '); note(nf(val(p))); return `<div style="flex:1 1 auto">${text(s, { fs: 20 })}</div>${text('=')}` + box(nf(val(p)), { w: 96, fact: { t: 'parti', s } }); }, { h: 60 }))),
        part(`Quanto vale la cifra ${C}?`, () => griglia(Y, (n) => { const v = C * 10 ** (3 - String(n).indexOf(String(C))); note(nf(v)); return `<div style="flex:1 1 auto">${text(nf(n), { fs: 22 })}</div>${text(`il ${C} vale`)}` + box(nf(v), { w: 88, fact: { t: 'cifra', n, C } }); }, 2, { h: 62 })),
        part('Scomponi il numero.', () => { const n = until(() => { const x = ri(2, 8) * 1000 + ri(1, 9) * 100 + ri(1, 9) * 10 + ri(1, 9); return new Set(cifre(x)).size === 4 ? x : null; }), c = cifre(n); return card(eq(`${nf(n)} = [${nf(c[0] * 1000)}] + [${c[1] * 100}] + [${c[2] * 10}] + [${c[3]}]`), { h: 62 }); })] };
    }
    const R = many(2, () => { const h = ri(31, 78), f = ri(21, 97); return h % 10 && f !== h ? h * 100 + f : null; }, (x) => x), O = until(() => { const a = ri(2, 7) * 1000 + ri(1, 9) * 10 + ri(4, 8) * 100, b = ri(2, 7) * 1000 + 900 + ri(1, 9) * 10, c = ri(3, 8) * 1000 + ri(1, 8), d = ri(3, 8) * 1000 + ri(1, 8) * 10; return [`${nf(a)} + 1.000 = [${nf(a + 1000)}]`, `${nf(b)} + 100 = [${nf(b + 100)}]`, `${nf(c)} − 10 = [${nf(c - 10)}]`, `${nf(d)} − 100 = [${nf(d - 100)}]`]; }), S = until(() => { const a = [ri(1, 8), ri(2, 8), ri(1, 8), ri(2, 8)]; return new Set(a).size === 4 ? a : null; });
    return { html: [
      part('In una scatola stanno 100 fogli. Quante scatole piene? Quanti fogli restano fuori?', () => R.map((n, i) => voce(i, () => { const h = Math.floor(n / 100), f = n % 100; note(`${h} scatole e ${f} fogli`); return `<div style="flex:1 1 auto">${text(`${nf(n)} fogli`, { fs: 21 })}</div>` + box(String(h), { w: 60, fact: { t: 'scatole', n } }) + text('scatole piene e') + box(String(f), { w: 60, fact: { t: 'fogli', n } }) + text('fogli'); }, { h: 66 }))),
      part('Aggiungi o togli. Guarda quali cifre cambiano.', () => conti(O, 2, { h: 62 })),
      part('Che numero sono?', () => { const [a, b, c, d] = S; const n = +S.join(''); note(nf(n)); return card(`<div style="flex:1 1 auto">${text(`Ho ${b} centinaia e ${d} unità. Le migliaia: ${a > b ? `aggiungi ${a - b}` : `togli ${b - a}`} al numero delle centinaia. Le decine: ${c > d ? `aggiungi ${c - d}` : `togli ${d - c}`} al numero delle unità.`, { w: 500 })}</div>` + box(nf(n), { w: 94, fact: { t: 'enigma', a, b, c, d } }), { h: 96 }); }),
      part('Scrivi un indovinello tuo per un compagno o una compagna.', () => (note('indovinello libero'), lines(2)))] };
  },
};

PAGES['G3-172'] = {
  mode: 'compreso-tra', title: 'Precedente, successivo, compreso tra: i numeri fino a 9.999',
  how: { 1: 'Prima si contano le cifre. Se i due numeri hanno lo stesso numero di cifre, si confronta da sinistra, un posto alla volta.', 2: '«Compreso tra 3.000 e 4.000» vuol dire: più grande di 3.000 e più piccolo di 4.000.', 3: 'Il bambino scrive prima quello che l’indizio dice, poi prova.' },
  know: { 2: 'Il precedente viene subito prima, il successivo viene subito dopo.' },
  talk: { 1: 'Quale cifra avete guardato per prima?', 2: 'Quanti numeri interi ci sono tra 3.998 e 4.000?', 3: 'Quale indizio vi ha aiutato di più?' },
  fn(lv) {
    if (lv === 1) {
      const c = [ri(1, 8), ri(1, 9), ri(1, 9), ri(0, 9)], C = until(() => { const a = ri(1100, 8900), b = ri(200, 999), h = ri(2, 8), x = ri(1, 4), e = ri(1000, 8999); return [[a, b], [ri(110, 190), +`1${ri(2, 6)}${ri(10, 99)}`], [h * 1000 + 100 + ri(21, 60), h * 1000 + 200 + ri(11, 19)], [x * 1000 + 321, x * 1000 + 302], [e, e + (e % 10 < 9 ? 1 : -1)], [ri(5, 8) * 1000 + ri(1, 9), ri(2, 4) * 1000 + ri(900, 999)]]; }), S = until(() => { const k = ri(2, 8), [p, q] = [ri(3, 6), ri(3, 6)]; if (p === q) return null; return [`${k}0${p}${q}`, `${k}0${q}${p}`, `${k}${p}0${q}`, `${k}${p}${q}0`].map(Number); }); void c;
      const G = mix(C).map(([a, b]) => (ri(0, 1) ? [a, b] : [b, a]));
      return { html: [
        part('Confronta. Scrivi < oppure >.', () => griglia(G, ([a, b]) => confronta(nf(a), nf(b), a < b ? '<' : '>'), 2, { h: 66 })),
        part('Metti in ordine i numeri dal più piccolo al più grande.', () => card(ordine(mix(S).map(nf), S.slice().sort((a, b) => a - b).map(nf), { bw: 92 }), { h: 124 })),
        part('Ora dal più grande al più piccolo.', () => { const k = ri(5, 9), L = [k * 1000 + ri(1, 9), k * 1000 + ri(10, 99), (k - 1) * 1000 + ri(900, 999), k * 1000 + ri(100, 800)]; return card(ordine(mix(L).map(nf), L.slice().sort((a, b) => b - a).map(nf), { bw: 92, giu: 1, sep: ' > ' }), { h: 124 }); }),
        part('Scrivi un numero più grande di tutti i numeri dell’esercizio 3, ma più piccolo di 9.999.', () => (note(`per esempio ${nf(9900)}: va bene ogni numero tra il più grande dell’esercizio 3 e 9.999`), row([box(null, { w: 110 })], 10, 'padding-left:36px')))] };
    }
    if (lv === 2) {
      const k = ri(2, 8), h = ri(1, 8), k2 = k > 5 ? k - 3 : k + 3, I = [[k * 1000, (k + 1) * 1000, [k * 1000 - ri(1, 9), k * 1000 + ri(1, 9), k * 1000 + ri(300, 900), (k + 1) * 1000 + ri(5, 60)]], [k2 * 1000 + h * 100, k2 * 1000 + h * 100 + 100, [k2 * 1000 + h * 100 - ri(1, 9), k2 * 1000 + h * 100 + ri(1, 9), k2 * 1000 + h * 100 + ri(60, 95), k2 * 1000 + h * 100 + 100 + ri(5, 60)]]], N = until(() => [ri(2, 8) * 1000 - 1, ri(2, 8) * 1000 + ri(1, 9) * 100, ri(2, 8) * 1000 + ri(1, 8) * 100 + ri(1, 8) * 10 + 9]);
      return { html: [
        part('Cerchia tutti i numeri compresi tra i due numeri dati.', () => I.map(([a, b, L], i) => voce(i, () => { const o = until(() => { const m = mix(L); return m.findIndex((x) => x > a && x < b) === (V() + i) % 3 ? m : null; }), R = o.filter((x) => x > a && x < b).map(nf); return `<div style="width:210px">${text(`tra ${nf(a)} e ${nf(b)}`)}</div>` + choice(o.map(nf), R, { nw: 1, gap: 9, fact: { t: 'tra', a, b } }); }, { h: 68 }))),
        part('Scrivi il precedente e il successivo.', () => { const M = mix(N); note(M.map((n) => `${nf(n - 1)}, ${nf(n)}, ${nf(n + 1)}`).join('; ')); return mid(tavola([['precedente', 'numero', 'successivo'], ...M.map((n) => [`[${nf(n - 1)}]`, nf(n), `[${nf(n + 1)}]`])], { nohead: 1, w: [180, 180, 180], h: 46, fs: 21, hfs: 17, fact: { t: 'vicini' } })); }),
        part('Conta in avanti e all’indietro.', () => { const a = ri(2, 7) * 1000 + 997, b = ri(3, 8) * 1000 + 2; const seq = (s, d) => Array.from({ length: 6 }, (_, i) => s + d * i); return [seq(a, 1), seq(b, -1)].map((L, i) => voce(i, () => { note(L.map(nf).join(', ')); return `<div${K.fact({ t: 'conta', L })} style="display:flex;gap:9px;align-items:center;flex:1 1 auto;justify-content:center">${L.map((x, j) => (j < 2 ? text(nf(x), { fs: 20 }) : box(nf(x), { w: 84 }))).join('')}</div>`; }, { h: 62 })); })] };
    }
    const a = [ri(5, 9), ri(2, 8), ri(2, 9), ri(2, 9)], q = ri(2, 8), z = ri(4, 8), four = until(() => { const c = [0, ri(1, 9), ri(1, 9), ri(1, 9)]; return new Set(c).size === 4 ? mix(c) : null; }), F = forma(four), M0 = th([6000, 4000, 7000, 3000, 9000]);
    const I = [[`Sono tra ${nf(a[0] * 1000 + a[1] * 100)} e ${nf(a[0] * 1000 + a[1] * 100 + 100)}. Ho ${a[2]} decine e ${a[3]} unità.`, +a.join('')], [`Sono più grande di ${nf(q * 1000 - 2)} e più piccolo di ${nf(q * 1000)}.`, q * 1000 - 1], [`Ho quattro cifre uguali e sono tra ${nf(z * 1000)} e ${nf(z * 1000 + 1000)}.`, z * 1111]];
    return { html: [
      part('Che numero sono?', () => I.map(([t, n], i) => voce(i, () => (note(nf(n)), `<div style="flex:1 1 auto">${text(t, { w: 480 })}</div>` + box(nf(n), { w: 96, fact: { t: 'chi', s: t } })), { h: 68 }))),
      part('Usa ogni cartellino una volta. Un numero non comincia con 0.', () => card(row([carte(four), col([['il più grande', F[F.length - 1], 'max'], ['il più piccolo', F[0], 'min']].map(([w, n, t]) => (note(`${w.slice(3)} ${nf(n)}`), row([text(w, { w: 122 }), box(nf(n), { w: 100, fact: { t } })], 8))), 8)], 40), { h: 112 })),
      part(`Scrivi tre numeri compresi tra ${nf(M0 - 10)} e ${nf(M0 + 10)}.`, () => (note(`per esempio ${nf(M0 - 9)}, ${nf(M0)}, ${nf(M0 + 9)}: vanno bene tutti i numeri da ${nf(M0 - 9)} a ${nf(M0 + 9)}`), row([0, 1, 2].map(() => box(null, { w: 110 })), 16, 'padding-left:36px'))),
      part('Scrivi un indovinello per un numero di quattro cifre.', () => (note('indovinello libero'), lines(2)))] };
  },
};

PAGES['G3-173'] = {
  mode: 'piu38-meno29', title: 'Aggiungo 38, tolgo 29: calcolo a mente veloce',
  how: { 1: '38 è quasi 40. Il bambino aggiunge 40, poi toglie 2, perché ha aggiunto 2 di troppo.', 2: '29 è quasi 30. Il bambino toglie 30, poi aggiunge 1, perché ha tolto 1 di troppo.', 3: 'Il bambino legge il passaggio e chiede: ho aggiunto o tolto troppo? Come rimedio?' },
  talk: { 1: 'Perché alla fine si toglie?', 2: 'Quando si aggiunge e quando si toglie alla fine?', 3: 'Con quali altri numeri funziona questo trucco?' },
  fn(lv) {
    const r9 = () => ri(1, 4) * 10 + pick([8, 9]), rnd = (n) => Math.ceil(n / 10) * 10;
    const A3 = (n, f, m) => { const L = many(n, () => { const a = ri(120, 780), b = r9(); return a % 10 && a % 10 !== 9 && (m ? a % 10 < b % 10 : a % 10 + b % 10 > 10) ? [a, b] : null; }, (x) => [x[0], 'b' + x[1]]); void f; return L; };
    if (lv === 1) {
      const P = A3(3, 0, 0), S = A3(4, 0, 0).filter((x) => x).slice(0, 4);
      return { html: [
        part('Aggiungi la decina intera. Poi togli quello che è di troppo.', () => P.map(([a, b], i) => voce(i, () => { const t = rnd(b), r = a + t; note(`${a} + ${b}: ${a} + ${t} = ${r}, ${r} − ${t - b} = ${r - t + b}`); return `<div style="width:120px">${text(`${a} + ${b}`, { fs: 22 })}</div>` + row([eq(`${a} + ${t} = [${r}]`, { nokey: 1, fs: 20 }), text('poi', { fs: 16 }), eq(`[${r}] − ${t - b} = [${r - t + b}]`, { nokey: 1, fs: 20 })], 12); }, { h: 74 }))),
        part('Ora fai da solo o da sola.', () => conti(S.map(([a, b]) => `${a} + ${b} = [${a + b}]`), 2, { h: 66 })),
        part('Perché alla fine si toglie? Scrivi.', () => (note('perché abbiamo aggiunto troppo: per esempio 40 invece di 38, cioè 2 di troppo'), lines(2)))] };
    }
    if (lv === 2) {
      const P = A3(3, 0, 1), S = A3(4, 0, 1), e = [19, 28, 39, 29, 18][V() - 1];
      const t = rnd(e), d = t - e, e2 = th([21, 32, 41, 31, 22]);
      return { html: [
        part('Togli la decina intera. Poi aggiungi quello che hai tolto di troppo.', () => P.map(([a, b], i) => voce(i, () => { const q = rnd(b), r = a - q; note(`${a} − ${b}: ${a} − ${q} = ${r}, ${r} + ${q - b} = ${a - b}`); return `<div style="width:120px">${text(`${a} − ${b}`, { fs: 22 })}</div>` + row([eq(`${a} − ${q} = [${r}]`, { nokey: 1, fs: 20 }), text('poi', { fs: 16 }), eq(`[${r}] + ${q - b} = [${a - b}]`, { nokey: 1, fs: 20 })], 12); }, { h: 66 }))),
        part('Ora fai da solo o da sola.', () => conti(S.map(([a, b]) => `${a} − ${b} = [${a - b}]`), 2, { h: 58 })),
        part('Come continua? Cerchia.', () => [['aggiungere', `Per aggiungere ${e}, aggiungo ${t} e poi …`, `tolgo ${d}`], ['togliere', `Per togliere ${e2}, tolgo ${e2 - d} e poi …`, `tolgo ${d}`]].map(([k, s, r], i) => voce(i, () => `<div style="flex:1 1 auto">${text(s)}</div>` + choice((V() + i) % 2 ? [`aggiungo ${d}`, `tolgo ${d}`] : [`tolgo ${d}`, `aggiungo ${d}`], r, { nw: 1, fact: { t: k, e: i ? e2 : e, q: i ? e2 - d : t } }), { h: 58 })))] };
    }
    const Q = until(() => { const a = ri(210, 560), b = r9(), c = ri(310, 780), d = r9(), e = ri(120, 480), f = r9(), g = ri(420, 880), h = r9(); return new Set([b, d, f, h]).size === 4 ? [`${a} + [${b}] = ${a + b}`, `[${c}] − ${d} = ${c - d}`, `[${e}] + ${f} = ${e + f}`, `${g} − [${h}] = ${g - h}`] : null; });
    const [ch, s, w, g, m] = th([['Leonardo', '480 − 39 = 480 − 40 − 1', 439, 441, 'doveva aggiungere 1: togliendo 40 ha tolto 1 di troppo'], ['Aurora', '260 − 28 = 260 − 30 − 2', 228, 232, 'doveva aggiungere 2: togliendo 30 ha tolto 2 di troppo'], ['Mattia', '340 + 29 = 340 + 30 + 1', 371, 369, 'doveva togliere 1: aggiungendo 30 ha aggiunto 1 di troppo'], ['Aisha', '570 + 38 = 570 + 40 + 2', 612, 608, 'doveva togliere 2: aggiungendo 40 ha aggiunto 2 di troppo'], ['Tommaso', '650 − 49 = 650 − 50 − 1', 599, 601, 'doveva aggiungere 1: togliendo 50 ha tolto 1 di troppo']]);
    return { html: [
      part('Quale numero manca?', () => conti(Q, 2, { h: 66 })),
      part(`${ch} ha sbagliato un passaggio. Che cosa doveva fare?`, () => { note(`${m}; risultato giusto ${g}`); return [dice(K.KIDS.indexOf(ch), letta(`${s} = ${w}`, 20)), lines(2), row([text('Il risultato giusto è'), box(String(g), { w: 80, fact: { t: 'giusto', s: s.split(' = ')[0] } })], 10)]; }, { gap: 13 }),
      part('Inventa un calcolo dove il trucco ti aiuta. Scrivi i passaggi.', () => (note('per esempio 235 + 49 = 235 + 50 − 1 = 284'), lines(2)))] };
  },
};
module.exports = { PAGES };
void read; void siNo; void fra; void tavola;
