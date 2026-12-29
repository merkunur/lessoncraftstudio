/** _it-trial-misure.js: the four Italian pages on measuring, classe prima (batch it-trial): G1-675, G1-910, G1-909, G1-911. Kit: _it-trial-kit.js;
 *  words: data/math/it-trial-misure.js. Every length and weight a page prints stands in the attributes too, so that the gate works the answers out again. */
'use strict';
const K = require('./_it-trial-kit.js');
const B = require('../../../data/math/it-trial-misure.js');
const { T, W, part, lab, card, cols, col, row, text, box, choice, pics, draw, svg, tx, flex, colm, look, pic, spots, deal, ri, pick, mix, seat, until, many, note, page, up, A, D, fact, walk, grid2 } = K;
const E2 = new Proxy({}, { get: (_, k) => require('../e2-math-art.js')[k] });
const INK = T.ink, CO = T.coral, MM = 96 / 25.4, CM = MM * 10;
const PAGES = {};
const src = (p) => A.src(Array.isArray(p) ? p.join('/') : p);
const cp = () => (page().v - 1) % 5;
const w800 = (s, fs = 18, st = '') => { page().printed.push(s); return `<span data-im-box style="font-weight:800;font-size:${fs}px;line-height:${fs + 7}px;${st}">${K.esc(K.tie(s))}</span>`; };
/** a library picture or, as e2:<name>, a drawing with the side to measure */
const any = (p, px) => (/^e2:/.test(p) ? E2.thingArt(p.slice(3), px, Math.round(px * 0.7)) : pic(p, px));
const QC = '<span style="flex:1"></span>';

/* ------------------------------------------------------------------ G1-675 */
/** the shared foot reaches above its box (it was made for a taller row): here it is fitted inside w x h */
const unitArt = (u, w, h) => { if (u !== 'piede') return E2.unitArt({ spanna: 'span', passo: 'step' }[u], src, w, h); const w2 = Math.min(w * 0.84, h - 4) / 0.84; return `<span style="display:inline-block;width:${w}px;height:${h}px;line-height:0;text-align:center">${E2.unitArt('foot', src, w2, h)}</span>`; };
/** a thing n units long with the hands (thumb at little finger) or the feet (heel at toe) laid along its edge */
const steso = (k, n, wide) => {
  const [, c, legs, u] = B.LUNGO[k], hand = u === 'spanna', P = hand ? { p: 'body parts/hand', a: 0.14, b: 0.86, h: 0.98 } : { p: 'body parts/foot', a: 0.05, b: 0.985, h: 0.98 };
  const st = Math.min(wide / n, hand ? 46 : 52), s = st / (P.b - P.a), w = st * n, X = 22, y = s * P.h + 4;
  let b = Array.from({ length: n }, (_, i) => A.im(P.p, X + i * st - P.a * s, 2, s)).join('');
  b += `<rect x="${X}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${legs ? 12 : 16}" rx="2.5" fill="${c}" stroke="${INK}" stroke-width="2"/>`;
  if (legs) for (const x of [X + 10, X + w - 10]) b += `<rect x="${(x - 3.5).toFixed(1)}" y="${(y + 12).toFixed(1)}" width="7" height="20" fill="${c}" stroke="${INK}" stroke-width="1.8"/>`;
  return svg(w + 2 * X, y + (legs ? 35 : 19), b, { attr: ` data-im-laid="${n}" data-im-unit="${u}"` });
};
const th = (s, w) => `<span style="width:${w}px;font-weight:800;font-size:16px;line-height:19px;text-align:center">${s}</span>`;
/** the table of guesses: rows of [drawing, name, side, how many about] with their unit; pickUnit = the child rings the unit; diff = one column more */
const tabella = (R, o = {}) => {
  const cw = o.diff ? 82 : 100, heads = ['Penso', 'Misuro'].concat(o.diff ? ['Differenza'] : []); page().printed.push(...heads); note(o.pickUnit ? 'i numeri del bambino: dipendono dalla sua mano, dal suo piede e dal suo passo' : `i numeri del bambino. Di solito, circa: ${R.map(([u, , name, side, n]) => `${name}, ${side}: ${n} ${B.UNITA[u][1]}`).join('; ')}`);
  const h = o.h || 78;
  return `<div style="display:flex;align-items:flex-end;padding:0 14px;gap:10px"><span style="flex:1"></span>${heads.map((x) => th(x, cw)).join('')}</div>` + R.map(([u, d, name, side]) => {
    page().printed.push(`${name}: ${side}`);
    const left = d ? `${E2.thingArt(d, 92, 62)}<div style="width:${o.diff ? 132 : 150}px"><div class="im-t" data-im-box>${K.esc(up(name))}</div><div style="font-weight:600;font-size:16px;line-height:20px">${side}</div></div>` : draw(o.diff ? 234 : 252, 62);
    const unit = u && !o.pickUnit ? (page().printed.push(B.UNITA[u][1]), colm([unitArt(u, 74, 50), `<span style="font-weight:700;font-size:16px;line-height:19px">${B.UNITA[u][1]}</span>`], 1, 'width:92px')) : `<div data-im-own="1" style="display:flex;gap:4px;width:138px;justify-content:center;line-height:0">${['spanna', 'piede', 'passo'].map((x) => unitArt(x, 44, 32)).join('')}</div>`;
    return card(left + QC + unit + QC + heads.map(() => `<span style="width:${cw}px;display:flex;justify-content:center">${box(null, { w: 66, h: 46 })}</span>`).join(''), { h, st: 'padding-top:4px;padding-bottom:4px' });
  }).join('');
};
const LEGENDA = () => { const L = Object.entries(B.UNITA); L.forEach(([, x]) => page().printed.push(`${x[0]}: ${x[2]}`)); return look(L.map(([u, x]) => row([unitArt(u, 84, 62), col([`<span style="font-weight:800;font-size:18px;line-height:22px">${x[0]}</span>`, `<span style="font-weight:600;font-size:14px;line-height:17px;width:88px">${x[2]}</span>`], 1)], 8)).join(''), 84, { gap: 22 }); };
/** what this copy measures: level 1 one thing for each unit, levels 2 and 3 other mixtures */
const cose = (us, salt) => { const n = {}; us.forEach((u) => { n[u] = (n[u] || 0) + 1; }); const L = {}; for (const u of Object.keys(n)) L[u] = deal(B.CLASSE[u], n[u], salt + u); return us.map((u) => [u, ...L[u].pop()]); };
PAGES['G1-675'] = {
  mode: 'spanne-piedi-passi', title: 'Misurare con spanne, piedi e passi',
  how: {
    1: 'Mostra alla classe la spanna, il piede e il passo. Nel primo esercizio si contano le mani o i piedi del disegno. Nel secondo ognuno pensa prima un numero e lo scrive sotto «Penso»; poi misura davvero e scrive sotto «Misuro». Le mani e i piedi si mettono uno subito dopo l’altro, senza spazi.',
    2: 'Prima si sceglie: una cosa corta si misura bene con le spanne, una lunga con i passi. Poi si misura: a coppie, uno misura e l’altro conta. Nell’ultimo esercizio gli alunni ragionano: chi ha la mano più grande ha bisogno di meno spanne.',
    3: 'Per ogni cosa l’alunno cerchia l’unità che preferisce, scrive il numero che pensa e quello che misura. Per l’aula e il corridoio consiglia i passi: con le spanne i numeri superano di molto il 20. La differenza è il numero più grande meno il più piccolo: se penso 7 e misuro 9, la differenza è 2. Nell’ultimo esercizio si ragiona senza misurare.',
  },
  need: { 1: 'Una matita e un po’ di spazio per camminare. Se nell’aula manca una delle cose, scegline un’altra.', 2: 'Una matita, un compagno e un po’ di spazio per camminare. Se nell’aula manca una delle cose, scegline un’altra.', 3: 'Una matita e un po’ di spazio per camminare. Se nell’aula manca una delle cose, scegline un’altra.' },
  know: 'Il numero pensato prima di misurare si chiama stima. Una stima non è sbagliata: serve ad avvicinarsi, e la volta dopo ci si avvicina di più.',
  talk: { 1: 'Perché per l’aula usiamo i passi e per il banco le spanne?', 2: 'Il banco è sempre lo stesso: perché i numeri possono essere diversi?', 3: 'Come possiamo fare perché tutti trovino lo stesso numero?' },
  fn(lv) {
    if (lv === 1) {
      const ks = [['banco', 'tappeto'], ['cattedra', 'asse'], ['scaffale', 'tappeto'], ['asse', 'banco'], ['tappeto', 'cattedra']][cp()], N = ks.map((k, i) => { const [, , , , a, b] = B.LUNGO[k], L = K.makeRng(`im|stesi|${k}`).shuffle(Array.from({ length: b - a + 1 }, (_, x) => a + x)); return L[(page().v + i) % L.length]; });
      if (N[0] === N[1]) N[1] += N[1] < B.LUNGO[ks[1]][5] ? 1 : -1;
      const R = cose(mix(['spanna', 'piede', 'passo']), 'uno');
      return { html: [LEGENDA(),
        part('Conta e scrivi il numero.', () => ks.map((k, i) => { const l = lab(i), [, , , u, , , q] = B.LUNGO[k]; note(`${N[i]} ${B.UNITA[u][1]}`); return card(`${l}<div style="width:326px;display:flex;justify-content:center;line-height:0">${steso(k, N[i], 290)}</div>${text(q, { w: 156 })}${QC}${box(String(N[i]), { w: 54, h: 44, fact: { t: 'laid', k } })}`, { h: 96, st: 'padding-top:4px;padding-bottom:4px' }); })),
        part('Quanto pensi che misuri? Scrivi il numero. Poi misura.', () => tabella(R)),
      ] };
    }
    if (lv === 2) {
      const half = deal([[1, 1, 0, 0], [0, 1, 1, 0], [1, 0, 0, 0], [0, 0, 1, 1], [1, 1, 0, 1]], 1, 'conviene', false)[0], c = deal(B.CONVIENE.filter((x) => x[2] === 'spanne'), half.filter((x) => !x).length, 'corte'), l = deal(B.CONVIENE.filter((x) => x[2] === 'passi'), half.filter(Boolean).length, 'lunghe'), Q = half.map((x) => (x ? l : c).pop());
      const R = cose([['spanna', 'piede', 'passo'], ['passo', 'spanna', 'spanna'], ['piede', 'passo', 'spanna'], ['spanna', 'passo', 'piede'], ['spanna', 'piede', 'spanna']][cp()], 'due'), [a, k, n, b, m, q, r] = B.MANI[cp()];
      return { html: [
        part('Con che cosa lo misuri meglio? Pensa alle cose vere e cerchia.', () => cols(Q.map(([p, w, r0], i) => card(`${lab(i)}${any(p, 58)}<div style="flex:1;display:flex;flex-direction:column;gap:6px">${text(up(w))}${choice(['spanne', 'passi'], r0, { fs: 17, gap: 8, fact: { t: 'meglio', w } })}</div>`, { h: 84 })), 2)),
        part('Quanto pensi che misuri? Scrivi il numero. Poi misura.', () => tabella(R, { h: 74 })),
        part('Ragiona e cerchia il nome.', () => card(`${text(`${a} misura ${k} e conta ${n} spanne. Anche ${b} ${/^(la|una) /.test(k) ? 'la' : 'lo'} misura e conta ${m} spanne. Chi ha la mano ${q}?`, { w: 440 })}${QC}${choice([a, b], r, { gap: 8, fact: { t: 'mani', n: { [a]: n, [b]: m }, q } })}`, { h: 74 })),
      ] };
    }
    const R = cose([['spanna', 'passo', 'piede'], ['piede', 'spanna', 'passo'], ['spanna', 'spanna', 'passo'], ['passo', 'piede', 'spanna'], ['spanna', 'passo', 'passo']][cp()], 'tre'), G = B.RAGIONA, v = cp(), S = [G.numero[v], G.conto[(v + 2) % 5], G.adulto[(v + 1) % 5]];
    return { html: [
      part('Cerchia con che cosa misuri. Pensa un numero. Poi misura.', () => tabella(R, { diff: 1, pickUnit: 1, h: 92 })),
      part('Ragiona e rispondi.', () => [[0, 1, 2], [1, 2, 0], [2, 0, 1], [0, 2, 1], [2, 1, 0]][v].map((j, i) => {
        const l = lab(i), [s, o, k, f] = S[j];
        if (!o) { note(`${f.calc} = ${k} ${f.u}`); return card(`${l}${text(s, { w: 440 })}${QC}${box(String(k), { w: 58, h: 44, fact: { t: 'conto', ...f } })}${w800(f.u, 17)}`, { h: 92 }); }
        const w = o.find((x) => x !== k), a = [[0, 1, 1, 0, 1], [], [1, 0, 1, 1, 0]][j][v];
        return card(`${l}${text(s, { w: 390 })}${QC}${choice(seat(k, [w], a), k, { stack: 1, fs: 17, fact: { t: j === 0 ? 'numero' : 'adulto', ...f } })}`, { h: 92 });
      })),
    ] };
  },
};

/* ------------------------------------------------------------------ G1-910: everything at real size */
const DIS = {
  nastro: (w) => `<rect width="${w}" height="16" rx="2" fill="#8E6CC5" stroke="${INK}" stroke-width="1.6"/>`,
  matita: (w) => `<path d="M0 0 H${w - 16} L${w} 8 L${w - 16} 16 H0 Z" fill="#F4C542" stroke="${INK}" stroke-width="1.6" stroke-linejoin="round"/><path d="M${w - 6} 5 L${w} 8 L${w - 6} 11 Z" fill="${INK}"/>`,
  bastoncino: (w) => `<rect y="3" width="${w}" height="10" rx="5" fill="#9A6A3E" stroke="${INK}" stroke-width="1.6"/>`,
  bruco: (w) => `<rect y="2" width="${w}" height="13" rx="6.5" fill="#7DB36B" stroke="${INK}" stroke-width="1.6"/>` + Array.from({ length: Math.floor(w / 22) - 1 }, (_, i) => `<path d="M${(i + 1) * 22} 3 V14" stroke="${INK}" stroke-width="1"/>`).join('') + `<circle cx="${w - 8}" cy="7" r="1.9" fill="${INK}"/>`,
  spago: (w) => `<rect y="5" width="${w}" height="6" rx="3" fill="#C9A66B" stroke="${INK}" stroke-width="1.4"/>`,
};
/** a ruler of n cm at real size that goes on 4 mm behind its last number */
const righello = (n) => { const w = n * CM + 8 + 4 * MM, l = (x, y) => `<path d="M${x.toFixed(2)} 1 V${y}" stroke="${INK}" stroke-width="${y > 9 ? 1.6 : 0.8}"/>`; let b = `<rect x="1" y="1" width="${w - 2}" height="32" rx="3" fill="#FBF3DD" stroke="#B4752A" stroke-width="1.6"/>`; for (let i = 0; i <= n; i++) { b += l(8 + i * CM, 13) + tx((8 + i * CM).toFixed(2), 28.5, i, 13, { b: 700 }); if (i < n) for (let k = 1; k < 10; k++) b += l(8 + i * CM + k * MM, k === 5 ? 9 : 6); } return b; };
const sulRighello = (t, cm, from = 0) => svg(13 * CM + 26, 60, `<g transform="translate(${9 + from * CM} 3)">${DIS[t](cm * CM)}</g><g transform="translate(1 24)">${righello(13)}</g>`, { attr: ` data-im-cm="${cm}" data-im-from="${from}"` });
const seg = (cm, o = {}) => D.segment(cm * 10, { ang: o.ang || 0, c: o.c }).replace('<svg', `<svg data-im-seg="${cm}"`);
const inizio = (cm, w) => svg(w, 36, `<path d="M10 10 V26" stroke="${INK}" stroke-width="2.6"/><circle cx="10" cy="18" r="3.6" fill="${CO}"/>`, { attr: ` data-im-todraw="${cm}"` });
const cmBox = (n, f) => box(String(n), { w: 50, h: 42, fact: f || { t: 'cm', n } }) + w800('cm');
PAGES['G1-910'] = {
  mode: 'righello', title: 'Misurare con il righello: i centimetri',
  how: {
    1: 'Mostra che lo 0 del righello sta all’inizio dell’oggetto: il numero alla fine dice quanti centimetri è lungo. Nel secondo esercizio l’alunno misura i segmenti A e B con il suo righello, poi cerchia la lettera del più lungo oppure «uguali».',
    2: 'L’alunno mette lo 0 del suo righello all’inizio del segmento e legge il numero alla fine. Per disegnare parte dal punto, tiene fermo il righello con l’altra mano e si ferma al numero giusto.',
    3: 'I sei segmenti sono girati in modi diversi: bisogna girare il foglio o il righello e misurarli tutti. Nel secondo esercizio l’oggetto non comincia dallo 0: si contano i centimetri dall’inizio alla fine. Nell’ultimo prima si calcola, poi si disegna.',
  },
  need: { 1: 'Un righello che comincia da 0 e una matita.', 2: 'Un righello che comincia da 0 e una matita con la punta fine.', 3: 'Un righello che comincia da 0 e una matita con la punta fine.' },
  know: 'Stampa al 100 %, senza adattare alla pagina: solo così un centimetro sul foglio è un centimetro vero. Il segmento è una linea dritta con un inizio e una fine. Un paio di millimetri in più o in meno vanno bene.',
  talk: { 1: 'Perché si comincia da 0 e non da 1?', 2: 'Il tuo dito mignolo è largo circa un centimetro? Prova.', 3: 'Si può misurare con un righello a cui manca il pezzo con lo 0?' },
  fn(lv) {
    if (lv === 1) {
      const L = deal(B.COSE, 3, 'cose'), N = walk(grid2(3, 13, 0, 0), 3, 'lunghi').map((x) => x[0]), kind = [['A', 'uguali', 'B'], ['B', 'A', 'uguali'], ['uguali', 'B', 'B'], ['A', 'B', 'A'], ['B', 'uguali', 'uguali']][cp()];
      const S = many(3, (i) => { const a = ri(4, 10), d = pick([1, 1, 2, 3]); return kind[i] === 'uguali' ? [a, a] : kind[i] === 'A' ? (a - d > 2 ? [a, a - d] : null) : a - d > 2 ? [a - d, a] : null; }, (x) => ['m' + Math.max(...x)]);
      return { html: [
        part('Quanto è lungo? Leggi il numero sul righello.', () => L.map(([t, w], i) => { const l = lab(i); note(`${w}: ${N[i]} cm`); return card(`${l}${sulRighello(t, N[i])}${QC}${cmBox(N[i])}`, { h: 92 }); })),
        part('Misura i due segmenti. Qual è il più lungo? Cerchia.', () => S.map(([a, b], i) => { const l = lab(i), far = 10.5 - Math.max(a, b), off = a > b ? [0, far] : a < b ? [far, 0] : [0, Math.min(far, 2)], pad = off.map((x) => Math.round(Math.min(x, 3) * 30)); return card(`${l}<div style="display:flex;flex-direction:column;gap:4px;flex:1">${[a, b].map((n, j) => `<div style="display:flex;align-items:center;gap:6px;line-height:0"><b style="font-size:18px;line-height:22px;width:16px">${'AB'[j]}</b><div style="padding-left:${pad[j]}px;line-height:0">${seg(n)}</div></div>`).join('')}</div>${choice(['A', 'B', 'uguali'], kind[i], { stack: 0, nw: 1, gap: 5, fs: 16, key: `${kind[i]} (A ${a} cm, B ${b} cm)`, fact: { t: 'lungo', a, b } })}`, { h: 94, st: 'padding-left:8px;padding-right:8px;gap:6px' }); })),
      ] };
    }
    if (lv === 2) {
      const N = walk(grid2(3, 13, 0, 0), 6, 'segmenti').map((x) => x[0]), a = N.slice(0, 4), b = N.slice(4, 6), [m, d, plus] = [[7, 3, 1], [9, 4, 0], [5, 4, 1], [11, 3, 0], [8, 5, 1]][cp()], tot = plus ? m + d : m - d;
      return { html: [
        part('Misura i segmenti e scrivi quanti centimetri sono lunghi.', () => a.map((n, i) => { const l = lab(i); note(`${n} cm`); return card(`${l}<div style="line-height:0;padding-left:${ri(0, Math.floor((13 - n) * 5))}px">${seg(n)}</div>${QC}${cmBox(n)}`, { h: 60 }); })),
        part('Disegna i segmenti con il righello. Parti dal punto.', () => b.map((n, i) => { const l = lab(i); note(`${n} cm`); return card(`${l}${w800(`${n} cm`, 19, 'width:64px')}<div data-im-draw="1" style="line-height:0">${inizio(n, 550)}</div>`, { h: 60 }); })),
        part(`Misura il segmento. Sotto, disegnane uno con ${d} cm in ${plus ? 'più' : 'meno'}.`, () => { note(`il primo è lungo ${m} cm, il tuo ${tot} cm`); return card(`<div style="display:flex;flex-direction:column;gap:10px"${fact({ t: 'altro', m, tot })}><div style="line-height:0">${seg(m)}</div><div data-im-draw="1" style="line-height:0">${inizio(tot, 600)}</div></div>`, { h: 104 }); }),
      ] };
    }
    const [n0, pat] = [[4, [1, 0, 1, 0, 0, 1]], [5, [0, 1, 1, 0, 1, 1]], [4, [0, 1, 0, 0, 1, 0]], [3, [1, 1, 0, 1, 0, 0]], [5, [0, 0, 1, 1, 0, 1]]][cp()], ang = mix([0, 14, -14, 24, -24, 8]);
    const O = pat.map((r, i) => { const n = r ? n0 : i % 2 ? n0 + 1 : n0 - 1; return { w: `${i + 1}: ${n} cm`, right: !!r, html: seg(n, { ang: ang[i] }), n }; });
    const [who, t, f, n] = B.SBAGLIO[cp()], nm = B.COSE.find((x) => x[0] === t)[1], [m2, d2, p2] = [[8, 2, 1], [12, 5, 0], [6, 5, 1], [13, 4, 0], [9, 3, 1]][cp()], tot = p2 ? m2 + d2 : m2 - d2;
    const grid = (list) => `<div data-im-item="q" data-im-need="${list.filter((x) => x.right).length}"${fact({ t: 'tutti', n: n0 })} style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:9px">${list.map((x) => `<div class="im-o" data-im-opt="${x.w}" data-im-right="${x.right ? 1 : 0}" data-im-box style="height:122px">${x.html}</div>`).join('')}</div>`;
    return { html: [
      part(`Misura tutti i segmenti. Cerchia quelli lunghi ${n0} cm.`, () => { note(`${O.filter((x) => x.right).length} segmenti: ` + O.map((x, i) => (x.right ? `${['il primo', 'il secondo', 'il terzo'][i % 3]} ${i < 3 ? 'in alto' : 'in basso'}` : '')).filter(Boolean).join(', ')); return grid(O); }),
      part('Trova l’errore. Quanto è lungo davvero?', () => { note(`da ${f} a ${f + n} sono ${n} cm`); return card(`<div style="display:flex;flex-direction:column;gap:6px;flex:1">${text(`${who} guarda dove finisce ${nm} e dice: «${f + n} cm». Ma sbaglia!`)}${sulRighello(t, n, f)}</div>${cmBox(n, { t: 'cm', n })}`, { h: 118 }); }),
      part(`Un segmento è lungo ${m2} cm. Disegnane uno con ${d2} cm in ${p2 ? 'più' : 'meno'}.`, () => { note(`${m2} ${p2 ? '+' : '−'} ${d2} = ${tot}: il segmento è lungo ${tot} cm`); return card(`${w800('Il mio segmento è lungo', 18)}${cmBox(tot, { t: 'calc', m: m2, d: d2, p: p2 })}`, { h: 62 }) + card(`<div data-im-draw="1" style="line-height:0">${inizio(tot, 620)}</div>`, { h: 72 }); }),
    ] };
  },
};

/* ------------------------------------------------------------------ G1-909 */
/** a bar of one metre in ten pieces of 10 cm, k of them painted */
const barra = (k) => { const s = 46, w = 10 * s; return svg(w + 40, 56, Array.from({ length: 10 }, (_, i) => `<rect x="${20 + i * s}" y="4" width="${s}" height="26" fill="${i < k ? '#8FC7E8' : '#FFFFFF'}" stroke="${INK}" stroke-width="1.8"/>`).join('') + (k ? Array.from({ length: k }, (_, i) => tx(20 + i * s + s / 2, 22, '10 cm', 13)).join('') : '') + tx(20, 49, '0', 15) + tx(20 + w, 49, '1 m', 15, { a: 'middle' }), { attr: ` data-im-bar="${k}"` }); };
const REGOLA = () => look(text('1 metro = 100 centimetri', { fs: 20 }) + text('1 m = 100 cm', { fs: 20 }), 50, { gap: 60 });
const misti = (n, k) => { const A1 = deal(B.LUNGHEZZE.filter((x) => (n === 2 ? x[2] === 'cm' : x[4] && / cm$/.test(x[4]))), 4, 'cm' + n).slice(0, k[0]), A2 = deal(B.LUNGHEZZE.filter((x) => (n === 2 ? x[2] === 'm' : x[4] && / m$/.test(x[4]))), 4, 'm' + n).slice(0, k[1]); return mix([...A1, ...A2]); };
PAGES['G1-909'] = {
  mode: 'metro-centimetro', title: 'Metro o centimetro? Scelgo la misura giusta',
  how: {
    1: 'Mostra un metro vero e un centimetro sul righello. L’alunno pensa alla cosa vera, non al disegno: quello che sta in mano si misura in centimetri, quello che è più lungo di un bambino in metri. Poi cerca nell’aula.',
    2: 'In ogni riga una sola misura è possibile. Se un alunno è incerto, fagli mostrare la lunghezza con le mani. Sotto, la striscia rappresenta un metro ed è divisa in 10 pezzi da 10 centimetri: si contano i pezzi bianchi.',
    3: 'Leggete insieme le frasi. L’alunno cerchia V se la frase è vera, F se è falsa. Per mettere in ordine conviene cercare prima le misure più corte di un metro. Nell’ultimo problema il nastro è come la striscia di 10 pezzi.',
  },
  need: { 1: 'Un metro (a nastro, da sarta o di legno), un righello e una matita.', 2: 'Un metro, un righello e una matita.', 3: 'Un metro da guardare insieme e una matita.' },
  know: { 1: 'Dopo m e cm non si mette il punto. Il metro è l’unità di misura e anche il nome dello strumento.', 2: 'Dopo m e cm non si mette il punto. Le lunghezze sono quelle comuni: una matita usata o un’automobile piccola possono essere un po’ diverse.', 3: 'Se la classe non legge ancora i numeri oltre il 20, leggi tu le misure e mostrale sul metro: 10, 20, 30 … fino a 100.' },
  talk: { 1: 'Che cosa non misureresti mai con il righello?', 2: 'Tu sei più alto o più basso di 1 metro?', 3: 'Quale frase falsa ti fa ridere? Come diventa vera?' },
  fn(lv) {
    if (lv === 1) {
      const n = [3, 2, 4, 3, 2][cp()], O = misti(2, [n, 6 - n]);
      return { html: [REGOLA(),
        part('Misuri in centimetri o in metri? Cerchia cm oppure m.', () => cols(O.map((x, i) => card(`${lab(i)}${any(x[0], 74)}<div style="display:flex;flex-direction:column;gap:9px;flex:1">${text(up(x[1]))}${choice(['cm', 'm'], x[2], { fs: 19, gap: 12, minW: 62, fact: { t: 'unita', w: x[0] } })}</div>`, { h: 106 })), 2)),
        part('Cerca nell’aula. Disegna due cose in ogni riquadro.', () => { note('le cose trovate dal bambino'); return cols(['Le misuro in cm', 'Le misuro in m'].map((s) => col([w800(s, 17), draw(332, 134)], 5)), 2); }),
      ] };
    }
    if (lv === 2) {
      const n = [2, 1, 3, 2, 2][cp()], Q = misti(4, [n, 4 - n]), at = spots(4, 3), P2 = [[7, 4], [2, 6], [9, 5], [3, 8], [6, 1]][cp()];
      return { html: [REGOLA(),
        part('Pensa alle cose vere. Quale misura è possibile? Cerchiala.', () => Q.map((x, i) => card(`${lab(i)}${any(x[0], 62)}${text(x[3], { w: 256 })}${QC}${choice(seat(x[4], mix(x[5]), at[i]), x[4], { minW: 72, fs: 19, gap: 8, nw: 1, fact: { t: 'possibile', w: x[0] } })}`, { h: 78 }))),
        part('La striscia vale 1 m. Quanti pezzi da 10 cm devi ancora colorare?', () => P2.map((k, i) => { const l = lab(i); note(`${10 - k} ${k === 9 ? 'pezzo' : 'pezzi'}`); return card(`${l}${barra(k)}${QC}${box(String(10 - k), { w: 54, h: 44, fact: { t: 'barra' } })}`, { h: 74 }); })),
      ] };
    }
    const pat = [[1, 0, 0, 1, 0], [0, 1, 1, 0, 1], [0, 1, 0, 0, 1], [1, 1, 0, 1, 0], [0, 0, 1, 1, 0]][cp()], nv = pat.filter(Boolean).length, subj = (x) => x[0].split(/ (è|sono) /)[0], [T1, F1] = until((k) => { const t = deal(B.VF.filter((x) => x[1]), nv, 'vere' + (k || '')), f = deal(B.VF.filter((x) => !x[1]), 5 - nv, 'false' + (k || '')), u = [...t, ...f].map(subj).filter((x) => !/^\d/.test(x)); return new Set(u).size === u.length ? [t, f] : null; }, 'frasi'), S = pat.map((x) => (x ? T1 : F1).pop());
    const O = B.ORDINE[cp()], cmOf = (s) => (/ cm$/.test(s) ? parseInt(s, 10) : 100 * parseInt(s, 10)), srt = O.slice().sort((a, b) => cmOf(a) - cmOf(b)), [who, a, b] = B.NASTRO[cp()];
    return { html: [REGOLA(),
      part('Vero o falso? Cerchia V o F.', () => S.map(([s, v, g], i) => card(`${lab(i)}${text(s, { w: 440 })}${QC}${choice(['V', 'F'], v ? 'V' : 'F', { fs: 19, gap: 12, minW: 56, fact: { t: 'vf', g } })}`, { h: 56 }))),
      part('Metti in ordine: scrivi 1 sotto la misura più corta, poi 2, 3 e 4.', () => { note(srt.join(', ')); return cols(O.map((x) => card(`<div style="display:flex;flex-direction:column;align-items:center;gap:8px;width:100%">${w800(x, 21)}${box(String(srt.indexOf(x) + 1), { w: 46, h: 46, round: 1, fact: { t: 'ordine', x, all: O } })}</div>`, { h: 98 })), 4); }),
      part('Leggi e calcola.', () => { note(`10 − ${a} − ${b} = ${10 - a - b}`); return card(`${text(`Un nastro di 1 m è diviso in 10 pezzi da 10 cm. ${who} ne usa ${a} e poi ${b === 1 ? 'ancora 1' : `altri ${b}`}. Quanti pezzi restano?`, { w: 520 })}${QC}${box(String(10 - a - b), { w: 58, h: 46, fact: { t: 'nastro', a, b } })}`, { h: 84 }); }),
    ] };
  },
};

/* ------------------------------------------------------------------ G1-911 */
const PS = B.PESI;
/** the balance with two pans; a side = { cubes: n } | { k: name, n: 1 | 2 }; tilt −1 left goes down, 0 level, 1 right goes down */
const bilancia = (l, r, tilt, w = 216, h = 92) => {
  const { path, line, circ, rect, im, f1, svg: svgA, C } = A, cx = w / 2, py = h * 0.62, arm = w * 0.29, dy = tilt * h * 0.1; let b = path(`M${f1(cx - 40)} ${f1(h - 3)} H${f1(cx + 40)} L${f1(cx + 11)} ${f1(py + 22)} H${f1(cx - 11)} Z`, '#D8A35C', '#8E5F31', 2.2);
  const pan = (x, y, s) => { let q = path(`M${f1(x - w * 0.19)} ${f1(y)} H${f1(x + w * 0.19)} Q${f1(x + w * 0.13)} ${f1(y + 14)} ${f1(x)} ${f1(y + 14)} Q${f1(x - w * 0.13)} ${f1(y + 14)} ${f1(x - w * 0.19)} ${f1(y)} Z`, '#CFE0EC', '#4F6F87', 2.2) + line(x, y + 14, x, y + 21, { c: '#4F6F87', w: 4 });
    if (s.k) { const p = PS[s.k][0], S = s.n === 2 ? Math.min(h * 0.4, w * 0.19) : h * 0.46, sk = { 'fruits/apple': 0.02, 'classroom/book': 0.24, 'vegetables/potato': 0.18, 'vegetables/pumpkin': 0.07, 'classroom/pencil': 0.05, 'vegetables/carrot': 0.05, 'kitchen tools/pot': 0.14 }[p] || 0.03; for (let i = 0; i < s.n; i++) q = im(p, x - (s.n * S) / 2 + i * S, y - S * (1 - sk) + 1, S) + q; }
    else { const c = Math.min(15, w * 0.075), per = 4; for (let i = 0; i < s.cubes; i++) { const k = i % per, rr = Math.floor(i / per), m = Math.min(per, s.cubes - rr * per); q = rect(x - (m * c) / 2 + k * c, y - (rr + 1) * c, c, c, { f: [C.yel, C.red, C.blue, C.grn][(i + rr) % 4], w: 1.4, r: 2 }) + q; } }
    return q; };
  b += line(cx - arm, py + 21 - dy, cx + arm, py + 21 + dy, { c: '#4F6F87', w: 6 }) + circ(cx, py + 21, 6.5, { f: '#F2C14E', c: '#8E5F31', w: 2 }) + pan(cx - arm, py - dy, l) + pan(cx + arm, py + dy, r);
  const id = (s) => (s.k ? `${s.n}:${s.k}` : `k:${s.cubes}`); return svgA(w, h, b, `data-im-bal="${id(l)}|${id(r)}|${tilt}"`);
};
const uno = (k) => ({ k, n: 1 });
const piu = (k, s) => (s ? 'più pesante' : PS[k][4] === 'f' ? 'più leggera' : 'più leggero');
const forte = (a, b) => PS[a][5] >= 4 * PS[b][5];
PAGES['G1-911'] = {
  mode: 'bilancia', title: 'La bilancia: più pesante, più leggero, uguale',
  how: {
    1: 'Prima fai tenere due cose vere, una per mano: quale pesa di più? Poi guardate la bilancia: il piatto con la cosa più pesante va giù. Se i piatti sono alla stessa altezza, le due cose pesano uguale. L’alunno cerchia le parole che completano la frase.',
    2: 'Due pesate parlano di tre oggetti. L’oggetto che sta su tutte e due le bilance aiuta a trovare l’ordine. L’alunno scrive 1 accanto al più leggero, 2 a quello in mezzo e 3 al più pesante.',
    3: 'Guardate insieme le due bilance e dite a voce che cosa raccontano. Poi l’alunno decide per ogni frase: V se è vera, F se è falsa. Sotto conta i cubetti e scrive quanti ne mancano a destra perché i piatti stiano alla stessa altezza. I cubetti pesano tutti uguale.',
  },
  need: { 1: 'Una bilancia a due piatti, oppure una gruccia con due sacchetti uguali, e alcune cose da pesare.', 2: 'Una bilancia a due piatti, oppure una gruccia con due sacchetti uguali, e tre cose da pesare.', 3: 'Una bilancia a due piatti, oppure una gruccia con due sacchetti uguali, e dei cubetti tutti uguali.' },
  know: { 1: 'Una cosa piccola può pesare più di una grande: conta la bilancia, non la grandezza del disegno.', 2: 'Le bilance di questa scheda sono disegnate. In classe due cose della stessa specie possono avere un peso diverso.', 3: 'Sulla scheda due cose piccole pesano come una grande: è così su queste bilance. In classe provate e vedete.' },
  talk: { 1: 'Trovi una cosa piccola che pesa più di una cosa grande?', 2: 'Devi pesare insieme anche il più leggero e il più pesante? Perché no?', 3: 'Che cosa succede se togli un cubetto da tutti e due i piatti?' },
  fn(lv) {
    const ks = Object.keys(PS);
    if (lv === 1) {
      const kind = [[1, 0, 2, 0, 1, 1], [0, 2, 1, 0, 2, 1], [2, 1, 0, 1, 0, 0], [0, 1, 1, 2, 0, 2], [1, 2, 0, 0, 1, 2]][cp()], eq = deal(B.PARI, kind.filter((x) => x === 2).length, 'pari');   // 0 the left one is heavier, 1 lighter, 2 the same
      let e = 0; const pa = kind.map((k) => (k === 2 ? eq[e++] : null)), used = {}; eq.flat().forEach((x) => { used[x] = (used[x] || 0) + 1; });
      const Q = until(() => { const n = { ...used }, out = []; for (let i = 0; i < 6; i++) { if (pa[i]) { out.push([...pa[i], 2]); continue; } const L = ks.filter((x) => (n[x] || 0) < 2), a = pick(L), b = pick(L); if (a === b || !(kind[i] ? forte(b, a) : forte(a, b))) return null; n[a] = (n[a] || 0) + 1; n[b] = (n[b] || 0) + 1; if (n[a] > 2 || n[b] > 2) return null; out.push([a, b, kind[i]]); } return new Set(out.map((x) => x[0])).size === 6 && new Set(out.map((x) => x.slice(0, 2).sort().join())).size === 6 ? out : null; }, 'bilance'), at = spots(6, 2);
      return { html: [part('Guarda la bilancia. Cerchia le parole giuste.', () => cols(Q.map(([a, b, k], i) => { const l = lab(i), all = [`è più pesante ${PS[b][3]}`, `è ${piu(a, 0)} ${PS[b][3]}`, `pesa come ${PS[b][2]}`], r = all[k], w = k === 2 ? all[(page().v + i) % 2] : (page().v + i) % 3 === 0 ? all[2] : all[1 - k]; page().printed.push(up(PS[a][2])); return card(`<div style="display:flex;flex-direction:column;gap:6px;width:100%;align-items:center"><div style="display:flex;width:100%">${l}<div style="flex:1;display:flex;justify-content:center;line-height:0">${bilancia(uno(a), uno(b), [-1, 1, 0][k])}</div></div><div style="font-weight:800;font-size:18px;line-height:22px">${up(PS[a][2])} …</div>${choice(seat(r, [w], at[i]), r, { stack: 1, fs: 17, key: `${PS[a][2]} ${r}`, fact: { t: 'peso', a, b } })}</div>`, { h: 212 }); }), 2))] };
    }
    if (lv === 2) {
      const TR = until(() => { const L = many(3, () => { const t = mix(ks).slice(0, 3).sort((a, b) => PS[a][5] - PS[b][5]); return forte(t[1], t[0]) && PS[t[2]][5] >= 2.4 * PS[t[1]][5] ? t : null; }, (t) => [t[2], 'm' + t[1], 'l' + t[0]]), n = {}; L.flat().forEach((x) => { n[x] = (n[x] || 0) + 1; }); return Math.max(...Object.values(n)) < 2 ? L : null; }, 'terne'), ord = [[1, 0, 2], [2, 0, 1], [0, 2, 1], [1, 2, 0], [2, 1, 0]];
      return { html: [part('Scrivi 1 accanto all’oggetto più leggero, poi 2 e 3.', () => TR.map((t, i) => { const l = lab(i), f = [(page().v + i) % 2, (page().v + i * 2 + 1) % 3 > 0 ? 1 : 0], pr = (page().v + i) % 2 ? [[t[2], t[1]], [t[1], t[0]]] : [[t[1], t[0]], [t[2], t[1]]], O = ord[(cp() + i * 2) % 5].map((j) => t[j]); note(`1 ${PS[t[0]][1]}, 2 ${PS[t[1]][1]}, 3 ${PS[t[2]][1]}`); return card(`${l}<div style="display:flex;flex-direction:column;gap:8px;align-items:center;flex:1"><div style="display:flex;gap:26px;line-height:0">${pr.map(([h, q], j) => (f[j] ? bilancia(uno(h), uno(q), -1, 250, 112) : bilancia(uno(q), uno(h), 1, 250, 112))).join('')}</div><div${fact({ t: 'terna', o: O })} style="display:flex;gap:22px">${O.map((x) => `<span style="display:flex;align-items:center;gap:7px">${pic(PS[x][0], 46)}${w800(PS[x][1], 16)}${box(String(t.indexOf(x) + 1), { w: 44, h: 44, round: 1 })}</span>`).join('')}</div></div>`, { h: 206 }); }))] };
    }
    const [s, g, h] = B.DOPPIO[cp()], S = PS[s], G = PS[g], H = PS[h], pesante = (x) => (x[4] === 'f' ? 'pesante' : 'pesante');
    const V = [[`${up(H[7])} è più ${pesante(H)} di ${S[7]}.`, [h, 1, '>', s, 1]], [`${up(S[7])} è ${piu(s, 0)} di ${G[7]}.`, [s, 1, '<', g, 1]], [`Due ${G[6]} pesano come quattro ${S[6]}.`, [g, 2, '=', s, 4]], [`Tre ${S[6]} pesano più di ${G[7]}.`, [s, 3, '>', g, 1]], [`${up(G[7])} pesa più di ${S[7]}.`, [g, 1, '>', s, 1]]];
    const Fa = [[`Due ${S[6]} pesano più di ${G[7]}.`, [s, 2, '>', g, 1]], [`${up(S[7])} pesa come ${G[7]}.`, [s, 1, '=', g, 1]], [`${up(G[7])} è più pesante di ${H[7]}.`, [g, 1, '>', h, 1]], [`${up(S[7])} pesa più di ${H[7]}.`, [s, 1, '>', h, 1]], [`Due ${G[6]} pesano come due ${S[6]}.`, [g, 2, '=', s, 2]]];
    const pat = [[1, 0, 0, 1], [0, 1, 1, 0], [0, 1, 0, 0], [1, 0, 1, 1], [0, 0, 1, 1]][cp()], nv = pat.filter(Boolean).length, a = deal(V, nv, 'v'), b = deal(Fa, 4 - nv, 'f'), Q = pat.map((x) => (x ? a : b).pop()), CB = [[[7, 4], [9, 7]], [[8, 3], [6, 5]], [[5, 1], [10, 7]], [[9, 3], [8, 6]], [[7, 6], [10, 5]]][cp()];
    return { html: [
      part('Guarda bene le due bilance.', () => { page().printed.push(`due ${S[6]}, ${G[7]}`, `${G[7]}, ${H[7]}`); return card(`<div style="display:flex;justify-content:space-around;width:100%;line-height:0">${bilancia({ k: s, n: 2 }, uno(g), 0, 286, 122)}${cp() % 2 ? bilancia(uno(g), uno(h), 1, 286, 122) : bilancia(uno(h), uno(g), -1, 286, 122)}</div>`, { h: 144 }); }),
      part('Che cosa dicono? Cerchia V se è vero, F se è falso.', () => Q.map(([x, f], i) => card(`${lab(i)}${text(x, { w: 450 })}${QC}${choice(['V', 'F'], pat[i] ? 'V' : 'F', { fs: 19, gap: 12, minW: 56, fact: { t: 'dice', f } })}`, { h: 58 }))),
      part('Quanti cubetti mancano a destra per avere l’equilibrio?', () => cols(CB.map(([l0, r0], i) => { const l = lab(i); note(`${l0} − ${r0} = ${l0 - r0}`); return card(`${l}<div style="flex:1;display:flex;justify-content:center;line-height:0">${bilancia({ cubes: l0 }, { cubes: r0 }, -1, 200, 104)}</div>${box(String(l0 - r0), { w: 52, h: 48, fact: { t: 'cubetti', l: l0, r: r0 } })}`, { h: 126 }); }), 2)),
    ] };
  },
};
module.exports = { PAGES };
