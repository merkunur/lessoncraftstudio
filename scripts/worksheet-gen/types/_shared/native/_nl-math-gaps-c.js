/**
 * _nl-math-gaps-c.js: ruimte, bouwen, vouwen, spiegelen, figuren leggen and the plan of the day for groep 1-2 (batch
 * nl-math-gaps, 2026-12-22): K-140 and K-106 to K-110. SLO aanbodsdoelen jonge kind JK.K.REK.15.6, 16.1, 16.4 to 16.6, 17.4,
 * 17.6 and 18.4.
 */
'use strict';
const N = require('./_nl-math-gaps-kit.js');
const { A, T, W } = N;
const { svg, txt, line, rect, circ, C } = A;
const { fitScene, plek, yn } = require('./_nl-math-gaps-b.js');
const DO = (inner, st, attrs = '') => `<div data-dk-box data-nlg-do="1"${attrs ? ' ' + attrs : ''} style="box-sizing:border-box;border:2.5px solid ${T.tealSoft};border-radius:16px;background:#FFFFFF;display:flex;align-items:center;justify-content:center;position:relative;line-height:0;${st}">${inner}</div>`;
const hoek = (s) => `<div style="position:absolute;left:8px;top:8px">${N.svgSign(s, 46)}</div>`;

/* ------------------------------------------------------------------ K-140 de speelgoedkast (15.6) */
const SPEEL = [['toys/ball', 'de bal'], ['forest creatures/bear', 'de beer'], ['toys/car', 'de auto'], ['toys/doll', 'de pop'], ['toys/robot', 'de robot'], ['classroom/book', 'het boek'], ['toys/dinosaur', 'de dinosaurus'], ['toys/boat', 'de boot'], ['toys/rocket', 'de raket'], ['toys/bucket', 'de emmer'], ['toys/dice', 'de dobbelsteen'], ['toys/kite', 'de vlieger'], ['classroom/crayon', 'het krijtje'], ['toys/truck', 'de vrachtwagen'], ['toys/blocks', 'de blokken']];
/** a cupboard: cells row by row (null = empty shelf); row = number of the task, right = the cells that count */
function kast(cells, cols, cw, ch, o = {}) {
  const s = Math.min(cw, ch) - 14;
  return `<div ${o.row === undefined ? 'data-nlg-voorbeeld="1"' : `class="vk-row" data-vk-row="${o.row}" data-vk-need="${o.right.length}"`} data-nlg-kast="${cells.map((c) => (c ? c[1].split(' ')[1] : '-')).join(',')}" style="display:grid;grid-template-columns:repeat(${cols},${cw}px);gap:5px;padding:7px;background:#D8A35C;border:3px solid #8E5F31;border-radius:8px;width:max-content;box-sizing:border-box">${cells.map((c, i) => { const inner = c ? N.box(N.pic(c[0], s), cw, ch) : N.box('', cw, ch), a = o.row === undefined || !c ? '' : ` data-vk-opt="${i}" data-vk-w="${c[1]}"${o.right.includes(i) ? ' data-vk-right="1"' : ''}`; return `<div class="vk-cell" data-dk-box${a} data-svk-again="1" style="width:${cw}px;height:${ch}px;background:#FFF9EE;border:none;border-radius:4px;box-sizing:border-box">${inner.replace(/<img /g, '<img data-svk-again="1" ')}</div>`; }).join('')}</div>`;
}
const pijlKast = svg(44, 44, A.path('M4 22 H34 M22 9 L36 22 L22 35', 'none', T.teal, 6));
const kasten = {
  mode: 'kast', title: 'De speelgoedkast: wat staat er verkeerd?',
  need: 'Een open kast of een paar gestapelde dozen met speelgoed.',
  how: {
    1: 'Zet vijf dingen in een open kast. De kinderen kijken goed en doen hun ogen dicht; jij zet één ding ergens anders neer. Wat staat er op de verkeerde plek? Op het blad laat de linkerkast zien hoe het hoort. Het kind zoekt in de rechterkast het ding dat op de verkeerde plek staat.',
    2: 'Speel het spel met de ogen dicht en wissel twee dingen om. Op het blad laat de linkerkast zien hoe het hoort. In de rechterkast zijn twee dingen omgewisseld. Het kind omcirkelt ze allebei.',
    3: 'Een kind heeft de kast opgeruimd en vertelt waar alles staat. Lees de zinnen rustig voor, één voor één. Bij elke zin kijkt het kind welke kast nog kan kloppen. Aan het eind blijft er één kast over.',
  },
  talk: { 1: 'Waar moet het wel staan? Vertel het met woorden als boven, onder, naast en tussen.', 2: 'Hoe leg je aan iemand uit waar de twee dingen horen, zonder te wijzen?', 3: 'Waarom klopt die andere kast niet? Welke zin past er niet bij?' },
  fn(lv, R, ctx) {
    if (lv < 3) {
      const cols = lv === 1 ? 2 : 3, sg = N.signsOf(2, ctx, 'kast' + lv), k = lv === 1 ? 5 : 9, S = N.walk(SPEEL, lv === 1 ? 10 : 9, ctx, 'kast' + lv), cw = lv === 1 ? 128 : 85, ch = 92;
      let weg = [];   // the pair of the first cupboard: the second one has another pair, so it cannot be copied
      const L = [0, 1].map((i) => { const L0 = lv === 1 ? S.slice(i * k, i * k + k).concat([null]) : S.slice(); const a = R.shuffle(L0), b = a.slice(); let r; if (lv === 1) { const e = a.indexOf(null), m = R.pick([0, 1, 2, 3, 4, 5].filter((x) => x !== e)); b[e] = a[m]; b[m] = null; r = [e]; } else { const [x, y] = R.shuffle([0, 1, 2, 3, 4, 5, 6, 7, 8].filter((q) => !weg.includes(a[q][1]))).slice(0, 2).sort((p, q) => p - q); [b[x], b[y]] = [b[y], b[x]]; r = [x, y]; weg = r.map((q) => b[q][1]); } return { a, b, r }; });
      return {
        html: L.map((x, i) => `<div data-dk-box style="display:flex;gap:9px;align-items:center;justify-content:space-between;width:${W}px;height:330px">${N.svgSign(sg[i], 46)}${kast(x.a, cols, cw, ch)}${pijlKast}${kast(x.b, cols, cw, ch, { row: i, right: x.r })}</div>`).join(''),
        say: ['Links zie je hoe het hoort. Kijk goed naar de rechterkast.', lv === 1 ? 'Eén ding staat op de verkeerde plek. Omcirkel het in de rechterkast.' : 'Twee dingen zijn omgewisseld. Omcirkel ze allebei in de rechterkast.'], key: L.map((x, i) => `Bij ${N.SIGNW[sg[i]]}: ${x.r.map((q) => x.b[q][1]).join(' en ')}`), meta: { rij: L.map((x) => x.r.map((q) => x.b[q][1]).join('+')) },
      };
    }
    const n = 3, sg = N.signsOf(n, ctx, 'kast3'), at = N.spots(n, 3, ctx, 'kast3'), S = N.walk(SPEEL, 12, ctx, 'kast3'), L = [0, 1, 2].map((i) => { const [x, y, z, w] = S.slice(i * 4, i * 4 + 4), m = R.next() < 0.5, up = R.next() < 0.5, G = (p) => { const [a, b, c, d] = p; const top = m ? [b, a] : [a, b], bot = m ? [d, c] : [c, d]; return up ? top.concat(bot) : bot.concat(top); }; return { x, y, z, w, up, good: G([x, w, y, z]), bad: R.shuffle([G([y, w, x, z]), G([z, w, y, x])]) }; });
    return {
      html: N.rows(L.map((q, i) => ({ sign: sg[i], opts: N.seat({ c: q.good, right: true }, q.bad.map((c) => ({ c, right: false })), at[i]).map((o) => ({ w: o.c.map((c) => c[1]).join(', '), right: o.right, html: () => kast(o.c, 2, 78, 84).replace(/ data-vk-opt="\d+"/g, '') })) })), { avail: 690 }),
      say: N.zeg(sg, L.map((q) => `${N.up(q.x[1])} ${q.x[1] === 'de blokken' ? 'staan' : 'staat'} ${q.up ? 'boven' : 'onder'} ${q.y[1]}. ${N.up(q.z[1])} ${q.z[1] === 'de blokken' ? 'staan' : 'staat'} naast ${q.y[1]}. Welke kast klopt?`)), key: N.zeg(sg, L.map((q, i) => `de ${plek(at[i], 3)} kast`)), meta: { rij: L.map((q) => [q.x, q.y, q.z, q.w].map((c) => c[1]).join()) },
    };
  },
};

/* ------------------------------------------------------------------ K-106 bouwkaart (16.1, 16.4, 16.6) */
const BOUW = {
  huis: ['een huis', [['b', 0, 0], ['b', 0, 1], ['d', 0, 2]]], brug: ['een brug', [['p', 0, 0], ['p', 2, 0], ['l', 0, 2]]], poort: ['een poort met een dak', [['o', 0, 0], ['b', 0.5, 1.5], ['d', 0.5, 2.5]]], toren: ['een toren', [['b', 0, 0], ['k', 0.5, 1], ['p', 0.5, 2], ['d', 0, 4]]],
  kasteel: ['een kasteel', [['p', 0, 0], ['b', 1, 0], ['p', 3, 0], ['b', 1, 1], ['d', 1, 2]]], tempel: ['een tempel', [['p', 0, 0], ['p', 1, 0], ['p', 2, 0], ['l', 0, 2], ['d', 0.5, 3]]], tafel: ['een tafel met een kubus erop', [['k', 0, 0], ['k', 2, 0], ['l', 0, 1], ['k', 1, 2]]], dubbel: ['een brug met twee lagen', [['k', 0, 0], ['k', 2, 0], ['l', 0, 1], ['k', 0, 2], ['k', 2, 2], ['l', 0, 3]]],
  garage: ['een garage', [['o', 0, 0], ['l', 0, 1.5], ['b', 0.5, 2.5]]], buren: ['twee huizen naast elkaar', [['b', 0, 0], ['b', 2, 0], ['p', 0.5, 1], ['b', 2, 1], ['d', 0, 3], ['d', 2, 2]]], trap: ['een trap', [['k', 0, 0], ['k', 1, 0], ['k', 2, 0], ['k', 1, 1], ['k', 2, 1], ['k', 2, 2]]], piramide: ['een piramide', [['l', 0, 0], ['b', 0.5, 1], ['k', 1, 2]]], hek: ['een hek met een dak', [['p', 0, 0], ['p', 2, 0], ['l', 0, 2], ['d', 0.5, 3]]], flat: ['een flat', [['l', 0, 0], ['l', 0, 1], ['l', 0, 2], ['k', 1, 3]]],
};
const VAL = [[[['d', 0, 0], ['b', 0, 1]], false, 'een blok blijft niet liggen op de punt van een dak'], [[['k', 0, 0], ['l', 0, 1]], false, 'de plank steekt te ver uit en kiept om'], [[['k', 1, 0], ['l', 0, 1]], true, 'de plank ligt met het midden op de kubus'], [[['p', 0, 0], ['p', 2, 0], ['l', 0, 2]], true, 'de plank ligt op twee pilaren'], [[['l', 0, 0], ['b', 0.5, 1], ['k', 1, 2]], true, 'de brede blokken liggen onderop'], [[['d', 0, 0], ['l', -0.5, 1]].map(([k, x, y]) => [k, x + 0.5, y]), false, 'een plank blijft niet liggen op de punt van een dak'], [[['b', 0, 0], ['b', 0, 1], ['d', 0, 2]], true, 'elk blok ligt helemaal op een ander blok'], [[['p', 0, 0], ['b', 0.75, 2]].map(([k, x, y]) => [k, x, y]), false, 'de balk ligt maar op een klein stukje van de pilaar en kiept om'], [[['o', 0, 0], ['b', 0.5, 1.5]], true, 'de balk ligt midden op de poort'], [[['k', 0, 0], ['d', -0.5, 1], ['k', 0, 2]].map(([k, x, y]) => [k, x + 0.5, y]), false, 'de bovenste kubus blijft niet liggen op de punt van het dak']];
const hoog = (B) => Math.max(...B.map(([k, , y]) => y + A.KL[k][1])), breed = (B) => Math.max(...B.map(([k, x]) => x + A.KL[k][0]));
const fitB = (B, o = {}, max = 40) => (w, h) => A.bouw(B, Math.min(max, (w - 18) / breed(B), (h - 14) / hoog(B)), o);
const gatIn = (B, R) => { const cand = B.map((b, i) => [b[0], i]).filter(([k, i]) => k !== 'o' && (i > 0 || B.length > 3)); return R.pick(cand)[1]; };
const gatRij = (key, R, at, s) => { const B = BOUW[key][1], g = gatIn(B, R), k = B[g][0], w = R.shuffle(['k', 'b', 'l', 'p', 'd'].filter((x) => x !== k)).slice(0, 2); return { row: { sign: s, lead: fitB(B, { gap: g }, 34), opts: N.seat(k, w, at).map((x) => ({ w: A.KLNAAM[x], right: x === k, html: (ww, h) => A.los(x, Math.min(34, (ww - 10) / A.KL[x][0], (h - 10) / A.KL[x][1])) })) }, key: `${k === 'd' ? 'het' : 'de'} ${A.KLNAAM[k]}`, id: key + g }; };
const bouwkaart = {
  mode: 'bouwkaart', title: 'Bouwkaarten: nabouwen met blokken',
  need: 'Een bak houten blokken: kubussen, balken, planken, pilaren en daken. De kleur hoeft niet te kloppen.',
  how: {
    1: 'Leg de bouwkaart in de bouwhoek. Benoem samen de blokken: kubus, balk, plank, pilaar, dak, poort. Het kind bouwt de twee bouwwerken na en zet een kruisje in het vakje als het gelukt is. Bij de onderste twee rijen kijkt het welk blok er op de lege plek past.',
    2: 'Een bouwwerk ontstaat stap voor stap. Het kind bouwt het eerst na of kijkt goed: wat ligt onderop, wat komt daarna? Dan schrijft het 1, 2, 3 en 4 bij de stappen. In de onderste twee rijen zoekt het het blok dat nog ontbreekt.',
    3: 'Het kind legt eerst klaar wat het nodig heeft: hoeveel blokken van elke soort? Het schrijft de getallen op en bouwt daarna. Bij de onderste twee rijen denkt het na: blijft dit staan of valt het om? Laat het na het kiezen uitproberen, laag bij de grond.',
  },
  talk: { 1: 'Welk blok legde je het eerst neer? Wat gebeurt er als je met het dak begint?', 2: 'Kun je ook in een andere volgorde bouwen? Wat moet altijd eerst?', 3: 'Waarom valt het om? Hoe kun je het steviger maken?' },
  fn(lv, R, ctx) {
    const keys = Object.keys(BOUW);
    if (lv === 1) {
      const K = N.walk(keys, 4, ctx, 'bouw1'), sg = N.signsOf(4, ctx, 'bouw1'), at = N.spots(2, 3, ctx, 'bouw1'), G = [0, 1].map((i) => gatRij(K[2 + i], R, at[i], sg[2 + i]));
      return {
        html: `<div style="display:flex;gap:12px;width:${W}px">${[0, 1].map((i) => DO(hoek(sg[i]) + fitB(BOUW[K[i]][1], {}, 62)(320, 292) + `<div style="position:absolute;right:10px;bottom:10px">${N.wbox('', 44, 44)}</div>`, 'flex:1 1 0;height:372px')).join('')}</div>` + N.rows(G.map((g) => g.row), { avail: 306, leadW: 220 }),
        say: ['Bouw na met blokken. Gelukt? Zet een kruisje in het vakje.'].concat(N.zeg(sg.slice(2), G.map(() => 'Welk blok past er op de lege plek?'))), key: [0, 1].map((i) => `Bij ${N.SIGNW[sg[i]]}: ${BOUW[K[i]][0]}`).concat(N.zeg(sg.slice(2), G.map((g) => g.key))), meta: { bouw: K.slice(0, 2), gat: G.map((g) => g.id) },
      };
    }
    if (lv === 2) {
      const four = keys.filter((k) => ['kasteel', 'tempel', 'tafel', 'toren', 'dubbel', 'hek'].includes(k)), K = N.nthOf(four, ctx), B0 = BOUW[K][1], cut = B0.length === 4 ? [1, 2, 3, 4] : B0.length === 5 ? [2, 3, 4, 5] : [2, 3, 5, 6];
      const G0 = N.walk(keys.filter((k) => k !== K && k !== 'trap'), 2, ctx, 'bouw2'), sg = N.signsOf(3, ctx, 'bouw2'), at = N.spots(2, 3, ctx, 'bouw2'), G = [0, 1].map((i) => gatRij(G0[i], R, at[i], sg[1 + i])), O = N.nthOf([[2, 0, 3, 1], [1, 3, 0, 2], [3, 1, 2, 0], [2, 3, 1, 0], [1, 2, 0, 3]], ctx);
      const u = Math.min(36, 116 / breed(B0), 210 / hoog(B0)), wF = breed(B0) * u + 16;
      return {
        html: N.rows([{ sign: sg[0], opts: O.map((q) => ({ w: `stap ${q + 1}`, order: q + 1, html: (w, h) => N.colm([`<div style="height:${h - 66}px;display:flex;align-items:flex-end;line-height:0">${A.bouw(B0.slice(0, cut[q]), u, { w: wF })}</div>`, `<span data-vk-numbox="1">${N.wbox(q + 1, 52, 52)}</span>`], 8) })) }], { avail: 334 }) + N.rows(G.map((g) => g.row), { avail: 344, leadW: 230, first: 1 }),
        say: [`Rij met ${N.SIGNW[sg[0]]}: Wat komt eerst, wat komt daarna? Schrijf 1, 2, 3 en 4. Bouw het dan na.`].concat(N.zeg(sg.slice(1), G.map(() => 'Welk blok ontbreekt er nog?'))), key: [`Rij met ${N.SIGNW[sg[0]]}: van links naar rechts ${O.map((q) => q + 1).join(', ')} (${BOUW[K][0]})`].concat(N.zeg(sg.slice(1), G.map((g) => g.key))), meta: { bouw: K, gat: G.map((g) => g.id) },
      };
    }
    // something to count: at least one kind of block is there two times or more
    const vaak = (k) => { const l = BOUW[k][1].map((b) => b[0]); return Math.max(...l.map((x) => l.filter((y) => y === x).length)); };
    const K = N.walk(keys.filter((k) => new Set(BOUW[k][1].map((b) => b[0])).size > 1 && vaak(k) > 1 && BOUW[k][1].length > 3), 2, ctx, 'bouw3'), sg = N.signsOf(4, ctx, 'bouw3'), ok = N.yesNo(2, ctx, 'bouw3'), V = ok.map((o, i) => N.walk(VAL.filter((v) => v[1] === o), 2, ctx, 'bouw3v' + o)[i]);
    const tel = K.map((k) => { const B = BOUW[k][1], s = [...new Set(B.map((b) => b[0]))]; return s.map((x) => [x, B.filter((b) => b[0] === x).length]); });
    return {
      html: K.map((k, i) => DO(hoek(sg[i]) + N.flex([N.box(fitB(BOUW[k][1], {}, 44)(230, 196), 250, 200), N.colm([0, 1].map((r) => N.flex(tel[i].slice(r * 2, r * 2 + 2).map(([x, q]) => N.flex([N.box(A.los(x, 30), 98, 66), N.wbox(q, 56, 56)], 6)), 14)), 12)], 14, 'padding-left:46px'), `width:${W}px;height:214px`)).join('') + N.rows(V.map((v, i) => ({ sign: sg[2 + i], lead: fitB(v[0], {}, 34), opts: N.thumbs(v[1]) })), { avail: 250, leadW: 250 }),
      say: [`Bij ${N.SIGNW[sg[0]]} en ${N.SIGNW[sg[1]]}: Hoeveel blokken van elke soort heb je nodig? Schrijf het getal in het vakje en bouw het na.`].concat(N.zeg(sg.slice(2), V.map(() => 'Blijft dit staan? Dan de duim omhoog. Valt het om? Dan de duim omlaag.'))), key: K.map((k, i) => `Bij ${N.SIGNW[sg[i]]}: ${tel[i].map(([x, q]) => `${A.KLNAAM[x]} ${q}`).join(', ')}`).concat(N.zeg(sg.slice(2), V.map((v) => `${v[1] ? 'blijft staan, duim omhoog' : 'valt om, duim omlaag'}: ${v[2]}`))), meta: { bouw: K, val: V.map((v) => VAL.indexOf(v)) },
    };
  },
};

/* ------------------------------------------------------------------ K-107 vouwen en knippen (16.5) */
const VOUW = { rechthoek: 'een liggende rechthoek', staand: 'een staande rechthoek', driehoek: 'een driehoek', klein: 'een klein vierkant', kleindriehoek: 'een kleine driehoek' };
const VK = ['#D9483B', '#3F78C8', '#F2C14E', '#5FA35A', '#E58A3A', '#9B6BC0'];
/** a sheet with 16 boxes: P(c, r) = colour or null */
const zestien = (P, px, key) => { const s = (px - 6) / 4; return svg(px, px, Array.from({ length: 16 }, (_, i) => { const c = i % 4, r = Math.floor(i / 4), f = P(c, r); return rect(3 + c * s, 3 + r * s, s, s, { f: f || '#FFFFFF', c: '#8F8778', w: 1.8, dash: '5 4' }); }).join('') + rect(3, 3, 4 * s, 4 * s, { f: 'none', c: T.ink, w: 2.6 }), `data-nlg-sheet="${key}"`); };
const PATROON = [['om en om: elke rij begint met de andere kleur', (c, r, a, b) => ((c + r) % 2 ? b : a)], ['de rijen wisselen af: eerst de ene kleur, dan de andere', (c, r, a, b) => (r % 2 ? b : a)], ['in elke rij twee vakjes van de ene en twee van de andere kleur, en de volgende rij begint andersom', (c, r, a, b) => ((Math.floor(c / 2) + r) % 2 ? b : a)], ['twee aan twee: links de ene kleur, in de volgende rij om en om', (c, r, a, b) => (r % 2 ? (c % 2 ? b : a) : a)], ['de rijen wisselen af: een rij om en om, dan een rij van één kleur', (c, r, a, b) => (r % 2 ? b : c % 2 ? b : a)]];
const vouwen = {
  mode: 'vouwen', title: 'Vouwen en knippen met een vouwblaadje',
  need: 'Vouwblaadjes, kinderscharen en kleurpotloden.',
  how: {
    1: 'Vouw samen: hoekje op hoekje, randje op randje, en strijk de vouw goed plat met je nagel. Het kind kijkt op het blad hoe het blaadje wordt gevouwen: de stippellijn is de vouw, de pijl laat zien waar het papier naartoe gaat. Staan er twee blaadjes, dan vouw je twee keer. Dan voorspelt het welke vorm er ontstaat. Vouw het daarna na en kijk of het klopt.',
    2: 'Vouw een blaadje dubbel, teken een halve vorm tegen de vouw en knip hem uit. Wat zit er in je hand als je hem openvouwt? Kinderen die kunnen knippen doen het zelf, voor de anderen knip jij. Op het blad ligt de vouw rechts, bij de dikke lijn. Het kind voorspelt welke vorm eruit komt.',
    3: 'Laat de kinderen eerst zelf een blaadje dubbelvouwen en knippen, en vouw daarna samen een blaadje in 16 vakjes. In de eerste rij zoekt het kind welke vorm je krijgt als je het blaadje openvouwt, in de tweede rij uit welk blaadje de vorm is geknipt. Onderaan maakt het links het patroon af. Rechts ontwerpt het een eigen patroon met twee of drie kleuren.',
  },
  talk: { 1: 'Welke vormen kun je nog meer vouwen? Wat gebeurt er als je nog een keer vouwt?', 2: 'Waarom zijn de twee kanten precies gelijk? Wat gebeurt er als je langs de open kant knipt?', 3: 'Vertel over je patroon: wat komt er steeds terug?' },
  fn(lv, R, ctx) {
    if (lv === 1) {
      const n = 4, sg = N.signsOf(n, ctx, 'vouw1'), at = N.spots(n, 3, ctx, 'vouw1'), K = N.walk(Object.keys(VOUW), n, ctx, 'vouw1', 1), W2 = { rechthoek: ['driehoek', 'staand', 'klein'], staand: ['driehoek', 'rechthoek', 'klein'], driehoek: ['rechthoek', 'klein', 'staand'], klein: ['rechthoek', 'kleindriehoek', 'staand'], kleindriehoek: ['klein', 'staand', 'rechthoek'] };
      return {
        html: N.rows(K.map((k, i) => ({ sign: sg[i], lead: (w, h) => A.vouwStap(k, w, Math.min(h, 142)), opts: N.seat(k, R.shuffle(W2[k]).slice(0, 2), at[i]).map((x) => ({ w: VOUW[x], right: x === k, html: (w, h) => A.vouw(x, Math.min(w, h, 116)) })) })), { avail: 690, leadW: 206 }),
        say: ['Kijk hoe je het blaadje vouwt. Welke vorm krijg je?'], key: N.zeg(sg, K.map((k) => VOUW[k])), meta: { rij: K },
      };
    }
    // half a butterfly is almost a round: a butterfly and a circle never stand in one row
    const kn = Object.keys(A.KNIP), nm = (k) => A.KNIP[k][0], naast = (k, not = [k]) => kn.filter((x) => !not.includes(x) && !(k === 'vlinder' && x === 'cirkel') && !(k === 'cirkel' && x === 'vlinder')), keus = (k, not) => N.until(() => { const s = R.shuffle(naast(k, not)).slice(0, 2); return s.includes('cirkel') && s.includes('vlinder') ? null : s; }, 'knippen');
    if (lv === 2) {
      const n = 4, sg = N.signsOf(n, ctx, 'vouw2'), at = N.spots(n, 3, ctx, 'vouw2'), K = N.walk(kn, n, ctx, 'vouw2');
      return {
        html: N.rows(K.map((k, i) => ({ sign: sg[i], lead: (w, h) => A.knip(k, 'dicht', Math.min(w, h, 142)), opts: N.seat(k, keus(k), at[i]).map((x) => ({ w: nm(x), right: x === k, html: (w, h) => A.knip(x, 'open', Math.min(w, h, 126)) })) })), { avail: 690, leadW: 160 }),
        say: ['Het blaadje is dubbelgevouwen. Je knipt langs de stippellijn en vouwt de vorm open. Wat zie je?'], key: N.zeg(sg, K.map(nm)), meta: { rij: K },
      };
    }
    const sg = N.signsOf(4, ctx, 'vouw3'), at = N.spots(2, 3, ctx, 'vouw3'), K = N.walk(kn, 2, ctx, 'vouw3'), p = N.nthOf(PATROON, ctx), [a, b] = N.walk(VK, 2, ctx, 'vouw3k'), st = { open: 'de hele vorm', half: 'de halve vorm', twee: 'twee losse helften' };
    return {
      html: N.rows([{ sign: sg[0], lead: (w, h) => A.knip(K[0], 'dicht', Math.min(w, h, 142)), opts: N.seat('open', R.shuffle(['half', 'twee']), at[0]).map((x) => ({ w: st[x], right: x === 'open', html: (w, h) => A.knip(K[0], x, Math.min(w, h, 118)) })) }, { sign: sg[1], lead: (w, h) => A.knip(K[1], 'open', Math.min(w, h, 142)), opts: N.seat(K[1], keus(K[1], K), at[1]).map((x) => ({ w: `blaadje met ${nm(x)}`, right: x === K[1], html: (w, h) => A.knip(x, 'dicht', Math.min(w, h, 118)) })) }], { avail: 318, leadW: 160 })
        + `<div style="display:flex;gap:12px;width:${W}px">${[zestien((c, r) => (r < 2 ? p[1](c, r, a, b) : null), 280, 'af'), zestien(() => null, 280, 'eigen')].map((s, i) => DO(hoek(sg[2 + i]) + s, 'flex:1 1 0;height:352px;align-items:flex-end;padding-bottom:6px')).join('')}</div>`,
      say: [`Rij met ${N.SIGNW[sg[0]]}: Je knipt langs de stippellijn en vouwt open. Wat krijg je?`, `Rij met ${N.SIGNW[sg[1]]}: Uit welk blaadje is deze vorm geknipt?`, `Bij ${N.SIGNW[sg[2]]}: Maak het patroon af. Bij ${N.SIGNW[sg[3]]}: Bedenk zelf een patroon.`],
      key: [`Rij met ${N.SIGNW[sg[0]]}: ${st.open}, want de vouw wordt niet doorgeknipt`, `Rij met ${N.SIGNW[sg[1]]}: het ${plek(at[1], 3)} blaadje`, `Bij ${N.SIGNW[sg[2]]}: ${p[0]}; rij 3 is gelijk aan rij 1, rij 4 aan rij 2`, `Bij ${N.SIGNW[sg[3]]}: eigen ontwerp; er moet iets steeds terugkomen`], meta: { rij: K, patroon: String(PATROON.indexOf(p)), kleur: a + b },
    };
  },
};

/* ------------------------------------------------------------------ K-108 spiegelen (17.4) */
const STIP = [[[30, 30]], [[25, 25], [35, 65]], [[20, 50], [38, 28]], [[18, 22], [34, 48], [20, 76]], [[36, 24], [18, 50], [36, 76]], [[18, 30], [18, 66], [38, 48]], [[16, 24], [36, 24], [16, 72], [36, 72]], [[20, 20], [36, 40], [20, 60], [36, 80]], [[14, 28], [32, 28], [14, 68]], [[34, 34], [16, 60]], [[16, 18], [36, 32], [16, 48], [36, 64], [16, 80]], [[36, 18], [18, 34], [36, 50], [18, 66], [36, 82]]];
const spiegelen = {
  mode: 'spiegelen', title: 'Spiegelen: kijk met een spiegeltje',
  need: 'Kleine spiegeltjes van kunststof, die rechtop op tafel kunnen staan.',
  how: {
    1: 'Laat de kinderen eerst vrij ontdekken: zet het spiegeltje naast een blokje, een knoop, je hand. Zet het daarna rechtop op de rode lijn van het blad, met de spiegelkant naar het plaatje. Nu zie je het hele plaatje. Het kind zoekt in de rij wat het in de spiegel ziet.',
    2: 'Op dit blad heeft iemand de andere helft al getekend. Is het wel echt een spiegelbeeld? Het kind zet het spiegeltje op de rode lijn, kijkt, haalt het weg en vergelijkt. Ziet het er hetzelfde uit, dan de duim omhoog; anders de duim omlaag.',
    3: 'Zet het spiegeltje op de rode lijn: hoeveel stippen zie je nu in totaal, op papier en in de spiegel? Laat het kind eerst voorspellen en dan kijken. Onderaan tekent het zelf de andere helft; het spiegeltje helpt bij het controleren.',
  },
  talk: { 1: 'Wat gebeurt er als je het spiegeltje verschuift? Kun je een heel dun plaatje maken?', 2: 'Wat klopt er niet aan dit plaatje? Wat is echt gespiegeld in de klas of buiten?', 3: 'Hoeveel stippen zie je er altijd bij? Kun je zorgen dat je maar één stip ziet?' },
  fn(lv, R, ctx) {
    const kn = Object.keys(A.HALF), nm = (k) => A.HALF[k][0];
    if (lv === 1) {
      const n = 4, sg = N.signsOf(n, ctx, 'spie1'), at = N.spots(n, 3, ctx, 'spie1'), K = N.walk(kn, n, ctx, 'spie1');
      return {
        html: N.rows(K.map((k, i) => ({ sign: sg[i], lead: (w, h) => A.spiegel(k, Math.min(w, h, 142), { half: true, line: true }), opts: N.seat('goed', R.shuffle(['schuif', 'kop']), at[i]).map((x) => ({ w: x, right: x === 'goed', html: (w, h) => A.spiegel(k, Math.min(w, h, 130), x === 'goed' ? {} : { wrong: x }) })) })), { avail: 690, leadW: 160 }),
        say: ['Zet het spiegeltje op de rode lijn. Wat zie je?'], key: N.zeg(sg, K.map((k, i) => `het ${plek(at[i], 3)} plaatje: ${nm(k)}`)), meta: { rij: K },
      };
    }
    if (lv === 2) {
      const n = 4, sg = N.signsOf(n, ctx, 'spie2'), K = N.walk(kn, n, ctx, 'spie2'), ok = N.yesNo(n, ctx, 'spie2'), f = R.shuffle(['schuif', 'kop', 'schuif', 'kop']);
      return {
        html: N.rows(K.map((k, i) => ({ sign: sg[i], lead: (w, h) => A.spiegel(k, Math.min(w, h, 146), ok[i] ? { line: true } : { line: true, wrong: f[i] }), opts: N.thumbs(ok[i]) })), { avail: 690, leadW: 260 }),
        say: ['Is het plaatje goed gespiegeld? Kijk met je spiegeltje op de rode lijn.'], key: N.zeg(sg, K.map((k, i) => (ok[i] ? `goed gespiegeld, duim omhoog (${nm(k)})` : `niet goed, duim omlaag: de rechterhelft is ${f[i] === 'schuif' ? 'verschoven en niet omgedraaid' : 'ondersteboven getekend'} (${nm(k)})`))), meta: { rij: K.map((k, i) => k + (ok[i] ? '' : f[i])) },
      };
    }
    const n = 3, sg = N.signsOf(4, ctx, 'spie3'), at = N.spots(n, 3, ctx, 'spie3'), S = N.until(() => { const s = R.shuffle(STIP).slice(0, n); return new Set(s.map((x) => x.length)).size === n ? s : null; }, 'stippen'), k = N.nthOf(kn, ctx);
    return {
      html: N.rows(S.map((s, i) => { const q = s.length, w0 = R.pick([[2 * q + 1, 2 * q + 2], [q, 2 * q + 1], [R.pick([q, 2 * q - 1]), 2 * q + 2], q > 1 ? [q, 2 * q - 1] : [q, 3], q > 1 ? [q, 2 * q - 1] : [3, 4]]); return { sign: sg[i], lead: (w, h) => A.stippen(s, Math.min(w, h, 116), { line: true }), opts: N.seat(N.nOpt(2 * q, true), [...new Set(w0)].map((x) => N.nOpt(x, false)), at[i]) }; }), { avail: 400, leadW: 160 }) + DO(hoek(sg[3]) + A.spiegel(k, 268, { half: true, line: true }), `width:${W}px;height:280px`, 'data-nlg-spiegel="1"'),
      say: N.zeg(sg, S.map(() => 'Zet het spiegeltje op de rode lijn. Hoeveel stippen zie je in totaal?')).concat([`Bij ${N.SIGNW[sg[3]]}: Teken de andere helft.`]), key: N.zeg(sg, S.map((s) => `${2 * s.length} (${s.length} op papier en ${s.length} in de spiegel)`)).concat([`Bij ${N.SIGNW[sg[3]]}: ${nm(k)}; de rechterhelft is het spiegelbeeld van de linkerhelft`]), meta: { rij: S.map((s) => STIP.indexOf(s)), teken: k },
    };
  },
};

/* ------------------------------------------------------------------ K-109 welk stuk past niet (17.6) */
const FIG = {
  huis: ['een huis', [['D', 0, 0], ['V', 0, 2], ['V', 2, 2]]], boom: ['een boom', [['D', 0, 0], ['D', 0, 2], ['L', 1.5, 4]]], toren: ['een toren', [['d', 0, 0], ['V', 0, 1], ['V', 0, 3]]], boot: ['een boot', [['d', 1, 0], ['L', 1.5, 1], ['B', 0, 3]]], paddenstoel: ['een paddenstoel', [['C', 0, 0], ['L', 0.5, 1]]], kerk: ['een kerk', [['d', 0, 0], ['V', 0, 1], ['V', 0, 3], ['R', 2, 4]]], poort: ['een poort', [['R', 0, 0], ['L', 0, 1], ['L', 2, 1]]], robot: ['een robot', [['v', 1, 0], ['R', 0, 1], ['L', 0, 2], ['L', 2, 2]]], ijs: ['een ijsje op een stokje', [['C', 0, 0], ['V', 0, 1], ['L', 0.5, 3]]], bank: ['een bank', [['v', 0, 0], ['R', 0, 1], ['v', 0, 2], ['v', 2, 2]]], raket: ['een raket', [['d', 0, 0], ['V', 0, 1], ['L', 0, 3], ['L', 1, 3]]], lamp: ['een lamp', [['C', 0, 0], ['L', 0.5, 1], ['R', -0.5, 3]]],
};
const fitF = (L, o = {}, max = 34) => (w, h) => { const [a, b, c, d] = A.span(L); return A.figuur(L, Math.min(max, (w - 8) / (c - a), (h - 8) / (d - b)), o); };
const stukU = (k, w, h, max) => { const [a, b, c, d] = A.span([[k, 0, 0]]); return A.stukLos(k, Math.min(max, (w - 8) / (c - a), (h - 8) / (d - b))); };
const SOORT = Object.keys(A.STUK), snaam = (k) => A.STUK[k].w;
const passen = {
  mode: 'passen', title: 'Vormen leggen: welk stuk past?',
  need: 'Mozaïekblokjes, tangrams of vormen van karton.',
  how: {
    1: 'Laat de kinderen eerst vrij figuren leggen met mozaïekblokjes. Op het blad ontbreekt in elk figuur één stuk. Het kind kijkt naar de lege plek met de stippellijn en zoekt het stuk dat precies past: niet te groot, niet te klein, de goede vorm.',
    2: 'In elke rij zie je een schaduw en een paar stukken. Met die stukken leg je de schaduw, maar er is één stuk te veel. Het kind bedenkt hoe de stukken liggen en omcirkelt het stuk dat overblijft. Leg het na met vormen van karton als het moeilijk is.',
    3: 'Met welke stukken kun je de schaduw precies leggen? In de andere vakken zit een stuk dat niet past of mist er een stuk. Vraag steeds: waarom kan het hiermee niet?',
  },
  talk: { 1: 'Waarom past dat andere stuk niet? Wat moet je eraan veranderen?', 2: 'Hoe weet je dat dit stuk over is? Kun je er een ander figuur mee leggen?', 3: 'Wat zie je bij de verkeerde stukken: te groot, te klein, een andere vorm, of te weinig stukken?' },
  fn(lv, R, ctx) {
    const kn = Object.keys(FIG), K = N.walk(lv === 1 ? kn : kn.filter((k) => FIG[k][1].length > 2), lv === 3 ? 3 : 4, ctx, 'pas' + lv), n = K.length, sg = N.signsOf(n, ctx, 'pas' + lv);
    if (lv === 1) {
      const at = N.spots(n, 3, ctx, 'pas1'), L = K.map((k) => { const F = FIG[k][1], g = R.int(0, F.length - 1), s = F[g][0]; return { k, g, s, w: R.shuffle(SOORT.filter((x) => x !== s)).slice(0, 2) }; });
      return {
        html: N.rows(L.map((x, i) => { const F = FIG[x.k][1], [a, b, c, d] = A.span(F); return { sign: sg[i], lead: fitF(F, { gap: x.g }, 32), opts: N.seat(x.s, x.w, at[i]).map((s) => ({ w: snaam(s), right: s === x.s, html: (w, h) => stukU(s, w, h, Math.min(32, 212 / (c - a), 134 / (d - b))) })) }; }), { avail: 690, leadW: 220 }),
        say: ['Welk stuk past precies op de lege plek?'], key: N.zeg(sg, L.map((x) => `${snaam(x.s)} (${FIG[x.k][0]})`)), meta: { rij: L.map((x) => x.k + x.g) },
      };
    }
    if (lv === 2) {
      const L = K.map((k, i) => { const F = FIG[k][1], over = R.pick(SOORT.filter((x) => !F.some((q) => q[0] === x) && x !== 'C' && (F.length < 4 || !['D', 'B'].includes(x)))), pcs = R.shuffle(F.map((q) => [q[0], false]).concat([[over, true]])); return { k, over, pcs }; });
      const p = N.spots(n, 4, ctx, 'pas2'); L.forEach((x, i) => { const r = x.pcs.filter((q) => !q[1]); r.splice(r.length > 3 && R.next() < 0.5 ? p[i] + 1 : p[i], 0, [x.over, true]); x.pcs = r; });
      return {
        html: N.rows(L.map((x, i) => ({ sign: sg[i], lead: fitF(FIG[x.k][1], { flat: true }, 22), opts: x.pcs.map(([s, r]) => ({ w: snaam(s), right: r, html: (w, h) => stukU(s, w, h, 22) })) })), { avail: 690, leadW: 128 }),
        say: ['Leg de schaduw met de stukken. Eén stuk is over. Welk stuk?'], key: N.zeg(sg, L.map((x) => `${snaam(x.over)} is over (${FIG[x.k][0]})`)), meta: { rij: L.map((x) => x.k + x.over) },
      };
    }
    const at = N.spots(n, 3, ctx, 'pas3'), L = K.map((k) => { const F = FIG[k][1].map((q) => q[0]), i = R.int(0, F.length - 1), alt = R.pick(SOORT.filter((x) => x !== F[i] && Math.abs(A.STUK[x].a - A.STUK[F[i]].a) >= 1)), b1 = F.slice(), b2 = F.slice(); b1[i] = alt; b2.splice(R.int(0, F.length - 1), 1); return { k, F, bad: R.shuffle([b1, b2]) }; });
    return {
      html: N.rows(L.map((x, i) => ({ sign: sg[i], lead: fitF(FIG[x.k][1], { flat: true }, 20), opts: N.seat({ l: x.F, right: true }, x.bad.map((l) => ({ l, right: false })), at[i]).map((o) => ({ w: o.l.map(snaam).join(', '), right: o.right, html: (w, h) => { const l = R.shuffle(o.l.slice()), half = Math.ceil(l.length / 2); return N.colm([l.slice(0, half), l.slice(half)].filter((q) => q.length).map((q) => N.flex(q.map((s) => stukU(s, (w - 10) / 2, h / 2 - 8, 20)), 4)), 10); } })) })), { avail: 690, leadW: 128 }),
      say: ['Met welke stukken kun je de schaduw precies leggen?'], key: N.zeg(sg, L.map((x, i) => `het ${plek(at[i], 3)} vak: ${x.F.map(snaam).join(', ')} (${FIG[x.k][0]})`)), meta: { rij: L.map((x) => x.k + x.bad.map((b) => b.join('')).join('/')) },
    };
  },
};

/* ------------------------------------------------------------------ K-110 dagplanning en weekplanning (18.4) */
const DOEN = { kring: ['samling', 'de kring'], fruit: ['mellanmal', 'fruit eten'], buiten: ['sandlada', 'buiten spelen'], gym: ['balans', 'de gym'], eten: ['lunch', 'het middageten'], bouwen: ['bygger', 'de bouwhoek'], tekenen: ['malarbord', 'tekenen'], schilderen: ['malar', 'schilderen'], muziek: ['sjunger', 'muziek'], bieb: ['bibliotek', 'de bibliotheek'], ophalen: ['hamtning', 'naar huis gaan'], voorlezen: ['saga', 'voorlezen'] };
const PLAN = [['kring', 'gym', 'fruit', 'bouwen', 'eten'], ['kring', 'tekenen', 'fruit', 'buiten', 'eten'], ['kring', 'fruit', 'muziek', 'buiten', 'eten'], ['kring', 'buiten', 'fruit', 'schilderen', 'eten'], ['kring', 'bieb', 'fruit', 'gym', 'eten'], ['kring', 'bouwen', 'fruit', 'muziek', 'eten']];
/** the number of things before lunch goes 4, 3, 5 from copy to copy */
const LANG = [['kring', 'gym', 'fruit', 'tekenen', 'eten', 'buiten', 'ophalen'], ['kring', 'bouwen', 'fruit', 'eten', 'buiten', 'muziek', 'ophalen'], ['kring', 'schilderen', 'fruit', 'buiten', 'gym', 'eten', 'ophalen'], ['kring', 'bieb', 'fruit', 'buiten', 'eten', 'tekenen', 'ophalen'], ['kring', 'fruit', 'gym', 'eten', 'bouwen', 'buiten', 'ophalen'], ['kring', 'muziek', 'fruit', 'buiten', 'bouwen', 'eten', 'ophalen']];
const DG = ['ma', 'di', 'wo', 'do', 'vr'], DAGN = ['maandag', 'dinsdag', 'woensdag', 'donderdag', 'vrijdag'];
const huisje = (w, h) => svg(w, h, rect(w * 0.3, h * 0.45, w * 0.4, h * 0.42, { f: '#F6E2A8' }) + A.poly([[w * 0.24, h * 0.47], [w * 0.5, h * 0.14], [w * 0.76, h * 0.47]], { f: '#D9483B' }) + rect(w * 0.45, h * 0.6, w * 0.11, h * 0.27, { f: '#3F78C8' }), 'data-nlg-thuis="1"');
const dagplan = {
  mode: 'dagplan', title: 'De dagplanning: wat doen we vandaag?',
  need: 'De dagritmekaarten van de klas; bij niveau 3 ook de weekplanning van de groep.',
  how: {
    1: 'Hang elke ochtend de dagritmekaarten op en loop samen de dag door. Draai een kaart om als dat onderdeel klaar is. Op het blad staat bovenaan een dag in de klas, van links naar rechts. Het kind zoekt het plaatje van de rij in de planning, volgt de pijl en kijkt wat ernaast staat.',
    2: 'Op dit blad is de dag langer. Kijk goed naar de pijl: naar rechts betekent erna, naar links betekent ervoor. In de laatste rij telt het kind hoeveel dingen de klas doet voor het middageten.',
    3: 'Dit is een weekplanning. Bovenaan staan de dagen, de rij met de zon is de ochtend, de rij met het bord is de middag. Zoek samen eerst een dag, ga met je vinger omlaag en noem wat je ziet. Op dit blad zijn de kinderen op woensdagmiddag vrij; is dat bij jullie anders, vertel dat dan.',
  },
  talk: { 1: 'Wat doen wij vandaag het eerst? En wat het laatst? Wat vind jij het leukst?', 2: 'Wat zou er gebeuren als we de planning omdraaien? Wat kan wel van plek wisselen en wat niet?', 3: 'Op welke dag hebben wij gym? Hoe onthoud je dat? Welke dag van deze week vind je het fijnst?' },
  fn(lv, R, ctx) {
    const v0 = R.int(0, 40), S = (k, v = v0) => (w, h) => fitScene(DOEN[k][0], v, 190)(w, h), nm = (k) => DOEN[k][1];
    const pl = (back) => svg(54, 40, `<g${back ? ' transform="translate(54 0) scale(-1 1)"' : ''}>${A.path('M4 20 H42 M30 8 L46 20 L30 32', 'none', T.teal, 6)}</g>`, `data-nlg-next="${back ? -1 : 1}"`);
    if (lv < 3) {
      const D = N.nthOf(lv === 1 ? PLAN : LANG, ctx), m = D.length, cw = Math.floor((W - 20 - (m - 1) * 6) / m), ch = Math.floor(cw * 0.75), sg = N.signsOf(4, ctx, 'dag' + lv), at = N.spots(lv === 1 ? 3 : 4, 3, ctx, 'dag' + lv);
      const strip = `<div data-nlg-plan="${D.join(',')}" data-dk-box style="display:flex;gap:6px;align-items:center;justify-content:center;width:${W}px;height:${ch + 22}px;box-sizing:border-box;background:${T.cream};border:2px solid #F0E4CB;border-radius:14px">${D.map((k) => fitScene(DOEN[k][0], v0, cw)(cw, ch + 8)).join('')}</div>`;
      const Q = R.shuffle(Array.from({ length: m }, (_, i) => i)), q = []; for (const i of Q) { const back = lv === 2 && q.length % 2 === 1, j = back ? i - 1 : i + 1; if (j < 0 || j >= m || q.some((x) => x.j === j || x.i === i)) continue; q.push({ i, j, back }); if (q.length === 3) break; }
      if (q.length < 3) return dagplan.fn(lv, N.rngOf('dagplan', lv, ctx, 'x' + R.int(0, 9999)), ctx);
      const list = q.map((x, r) => ({ sign: sg[r], lead: (w, h) => { const a = [S(D[x.i])(w - 66, h), pl(x.back)]; return N.flex(x.back ? a.reverse() : a, 8); }, opts: N.seat(x.j, R.shuffle(D.map((_, y) => y).filter((y) => y !== x.j && y !== x.i)).slice(0, 2), at[r]).map((y) => ({ w: nm(D[y]), right: y === x.j, html: (w, h) => S(D[y])(w, h) })) }));
      const voor = D.indexOf('eten');
      if (lv === 2) list.push({ sign: sg[3], lead: (w, h) => S('eten')(w - 40, h), opts: N.numOpts(R, voor, 3, at[3], 1, 8) });
      return {
        html: strip + N.rows(list, { avail: 690 - ch - 34, leadW: 212 }),
        say: ['Dit doet de klas vandaag. Lees de planning van links naar rechts.'].concat(N.zeg(sg, q.map((x) => `Wat doen we ${x.back ? 'net voor' : 'direct na'} ${/^(de|het|muziek)\b/.test(nm(D[x.i])) ? '' : 'het '}${nm(D[x.i])}?`).concat(lv === 2 ? ['Hoeveel dingen doen we vóór het middageten?'] : []))), key: [`Planning: ${D.map(nm).join(', ')}`].concat(N.zeg(sg, q.map((x) => nm(D[x.j])).concat(lv === 2 ? [`${voor}`] : []))), meta: { plan: D, vraag: q.map((x) => x.i + '>' + x.j) },
      };
    }
    const sg = N.signsOf(4, ctx, 'dag3'), at = N.spots(4, 3, ctx, 'dag3'), g = R.shuffle(['gym', 'muziek', 'bieb', 'schilderen', 'bouwen', 'tekenen']), nb = [3, 2, 4][N.no(ctx) % 3], week = N.until(() => { const o = R.shuffle([g[0], g[1], g[2], g[3], 'buiten']), mm = R.shuffle([g[4], ...{ 2: ['buiten', g[5], 'voorlezen'], 3: ['buiten', 'buiten', g[5]], 4: ['buiten', 'buiten', 'buiten'] }[nb]]); const t = o.map((k, i) => [k, i === 2 ? null : mm[i > 2 ? i - 1 : i]]); return t.every(([a, b]) => a !== b) ? t : null; }, 'week');
    const cw = 114, ch = 78, cel = (k) => N.box(k ? fitScene(DOEN[k][0], v0, 98)(102, 76) : huisje(100, 72), cw, ch, 'background:#FFFFFF;border:1.6px solid #C9D9D6;border-radius:8px'), zon = svg(56, 60, circ(28, 30, 14, { f: '#F2C14E', c: '#C98A1E' }) + Array.from({ length: 8 }, (_, i) => { const a = (i * Math.PI) / 4; return line(28 + 18 * Math.cos(a), 30 + 18 * Math.sin(a), 28 + 25 * Math.cos(a), 30 + 25 * Math.sin(a), { c: '#C98A1E', w: 3 }); }).join('')), eet = svg(60, 60, circ(30, 30, 19, { f: '#FFFFFF', c: '#6E8FA6', w: 2.6 }) + circ(30, 30, 12, { f: '#F6FAFC', c: '#B9CBD6', w: 1.6 }) + A.path('M5 14 V46 M2 14 V24 Q5 28 8 24 V14 M55 14 V46', 'none', '#6E8FA6', 2.6));
    const tabel = `<div data-nlg-week="${week.map((d) => d.map((k) => k || 'thuis').join('+')).join(',')}" data-dk-box style="display:grid;grid-template-columns:62px repeat(5,${cw}px);gap:5px;width:${W}px;justify-content:center;align-items:center;background:${T.cream};border:2px solid #F0E4CB;border-radius:14px;padding:6px 0;box-sizing:border-box;line-height:0"><span></span>${DG.map((d) => N.box(svg(80, 30, txt(40, 16, d, 24, { fill: T.teal })), cw, 32)).join('')}${zon}${week.map((d) => cel(d[0])).join('')}${eet}${week.map((d) => cel(d[1])).join('')}</div>`;
    const dagOf = (k) => week.findIndex((d) => d[0] === k || d[1] === k), a = R.pick([g[0], g[1], g[2], g[3]]), b = nb === 4 ? g[4] : R.pick([g[4], g[5]]), da = dagOf(a), db = dagOf(b), dopt = (d, r) => N.seat(d, R.shuffle([0, 1, 2, 3, 4].filter((x) => x !== d)).slice(0, 2), at[r]).map((x) => ({ w: DAGN[x], right: x === d, html: () => svg(90, 62, txt(45, 32, DG[x], 38)) })), dc = R.pick([0, 1, 2, 3, 4].filter((x) => x !== da && x !== db)), c = week[dc][0], cw2 = R.shuffle(Object.keys(DOEN).filter((k) => week.some((d) => d.includes(k)) && !week[dc].includes(k))).slice(0, 2);
    return {
      html: tabel + N.rows([{ sign: sg[0], lead: S(a), opts: dopt(da, 0) }, { sign: sg[1], lead: S(b), opts: dopt(db, 1) }, { sign: sg[2], lead: (w, h) => N.flex([svg(62, 60, txt(31, 31, DG[dc], 36)), zon], 6), opts: N.seat(c, cw2, at[2]).map((k) => ({ w: nm(k), right: k === c, html: (w, h) => S(k)(w, h) })) }, { sign: sg[3], lead: S('buiten'), opts: N.numOpts(R, nb, 3, at[3], 1, 5) }], { avail: 460, leadW: 150 }),
      say: ['Dit is de planning van een week. Boven de dagen, daaronder de ochtend en de middag.'].concat(N.zeg(sg, [`Op welke dag staat ${nm(a)} in de planning?`, `Op welke dag staat ${nm(b)} in de planning?`, `Wat doet de klas op ${DAGN[dc]} in de ochtend?`, 'Hoeveel keer in deze week gaat de klas buiten spelen?'])), key: N.zeg(sg, [DAGN[da], DAGN[db], nm(c), `${nb} keer`]), meta: { week: week.map((d) => d.join('+')), vraag: [a, b, dc] },
    };
  },
};

module.exports = { PAGES: { 'K-140': kasten, 'K-106': bouwkaart, 'K-107': vouwen, 'K-108': spiegelen, 'K-109': passen, 'K-110': dagplan }, FIG, DOEN, DO, hoek };
