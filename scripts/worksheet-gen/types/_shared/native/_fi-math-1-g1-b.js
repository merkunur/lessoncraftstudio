/** _fi-math-1-g1-b.js: 1. luokka, part b (batch fi-math-1): G1-910, G1-909, G1-911, G1-912, G1-671, G1-920, G1-185, G1-539. Kit: _fi-math-1-kit.js. */
'use strict';
const K = require('./_fi-math-1-kit.js');
const { walk, grid2, T, W, NB, A, D, D4, SK, SP, part, lab, card, cols, col, row, text, read, fact, box, eq, choice, pics, lines, draw, svg, tx, flex, colm, look, num, pic, spots, yesNo, near, deal, ri, pick, mix, seat, until, many, note, say, page, up, kid, KIDS, NUMS, euro, tag } = K;
const { purse, makeUp, TOTAL } = require('./_fi-math-1-k-c.js');
const FA = require('./_fi-math-1-art.js');
const INK = T.ink, CO = T.coral, MM = 96 / 25.4, CM = MM * 10;
const PAGES = {};
/** a draw that can run into a dead end is begun again */
const again = (f) => { for (let i = 0; ; i++) try { return f(); } catch (e) { if (i > 30) throw e; } };
const mid = (html, st = '') => `<div style="display:flex;align-items:center;justify-content:center;line-height:0;${st}">${html}</div>`;
const w800 = (s, fs = 18, st = '') => { page().printed.push(s); return `<span data-fy-box style="font-weight:800;font-size:${fs}px;line-height:${fs + 7}px;${st}">${K.esc(K.tie(s))}</span>`; };

/* ------------------------------------------------------------------ G1-910: everything at real size */
const inner = (s) => s.replace(/^<svg[^>]*>|<\/svg>$/g, '');
const THINGS = [['nauha', 'nauha', (w) => `<rect width="${w}" height="16" rx="2" fill="#8E6CC5" stroke="${INK}" stroke-width="1.6"/>`], ['kynä', 'kynä', (w) => `<path d="M0 0 H${w - 16} L${w} 8 L${w - 16} 16 H0 Z" fill="#F4C542" stroke="${INK}" stroke-width="1.6" stroke-linejoin="round"/><path d="M${w - 6} 5 L${w} 8 L${w - 6} 11 Z" fill="${INK}"/>`], ['tikku', 'tikku', (w) => `<rect y="3" width="${w}" height="10" rx="5" fill="#9A6A3E" stroke="${INK}" stroke-width="1.6"/>`], ['mato', 'mato', (w) => `<rect y="3" width="${w}" height="11" rx="5.5" fill="#E79A9A" stroke="${INK}" stroke-width="1.6"/><circle cx="${w - 8}" cy="7" r="1.8" fill="${INK}"/>`], ['naru', 'naru', (w) => `<rect y="5" width="${w}" height="6" rx="3" fill="#5FA35A" stroke="${INK}" stroke-width="1.4"/>`]];
/** a ruler of n cm at real size that goes on 4 mm behind its last number (0 lies at x = 8, as in the shared one) */
const rulerFi = (n) => { const w = n * CM + 8 + 4 * MM, l = (x, y) => `<path d="M${x.toFixed(2)} 1 V${y}" stroke="${INK}" stroke-width="${y > 9 ? 1.6 : 0.8}"/>`; let b = `<rect x="1" y="1" width="${w - 2}" height="32" rx="3" fill="#FBF3DD" stroke="#B4752A" stroke-width="1.6"/>`; for (let i = 0; i <= n; i++) { b += l(8 + i * CM, 13) + tx((8 + i * CM).toFixed(2), 28.5, i, 13, { b: 700 }); if (i < n) for (let k = 1; k < 10; k++) b += l(8 + i * CM + k * MM, k === 5 ? 9 : 6); } return b; };
/** a thing of cm lying on a ruler of n cm, beginning at from */
const onRuler = (t, cm, n, from = 0) => svg(n * CM + 26, 60, `<g transform="translate(${9 + from * CM} 3)">${t[2](cm * CM)}</g><g transform="translate(1 24)">${rulerFi(n)}</g>`, { attr: ` data-fy-cm="${cm}" data-fy-from="${from}"` });
const seg = (cm, o = {}) => D.segment(cm * 10, { ang: o.ang || 0, labs: o.labs, c: o.c }).replace('<svg', `<svg data-fy-seg="${cm}"`);
const startDot = (cm, w) => svg(w, 36, `<path d="M10 10 V26" stroke="${INK}" stroke-width="2.6"/><circle cx="10" cy="18" r="3.6" fill="${CO}"/>`, { attr: ` data-fy-todraw="${cm}"` });
PAGES['G1-910'] = {
  mode: 'senttimetri', title: 'Senttimetri: mittaa ja piirrä viivaimella',
  how: {
    1: 'Viivaimen nolla asetetaan esineen alkuun. Lapsi lukee luvun, johon esine päättyy, ja kirjoittaa sen. Sitten hän piirtää viivaimella janoja oranssista pisteestä alkaen.',
    2: 'Lapsi mittaa janat omalla viivaimellaan ja piirtää sitten uusia. Näytä, miten viivain pidetään paikallaan toisella kädellä.',
    3: 'Esine ei ala nollan kohdalta. Lapsi laskee, montako senttimetriä sen alusta sen loppuun on. Sitten hän mittaa reitin osissa ja piirtää janan, joka on yhtä pitkä kuin koko reitti.',
  },
  need: 'Viivain, jossa on nolla, ja terävä lyijykynä.',
  know: 'Tulostakaa sivu koossa 100 %, ei sovitettuna sivulle: silloin senttimetri on paperilla oikean kokoinen. Jana on viiva, jolla on kaksi päätä. Parin millimetrin ero ei haittaa.',
  talk: { 1: 'Miksi mittaaminen aloitetaan nollasta?', 2: 'Kuinka leveä sinun sormesi on? Onko se noin senttimetri?', 3: 'Voiko mitata katkenneella viivaimella? Miten?' },
  fn(lv) {
    if (lv === 1) {
      const L = deal(THINGS, 4, 'esine'), N = walk(grid2(3, 13, 0, 0), 4, 'pituus').map((x) => x[0]), P2 = walk(grid2(4, 14, 0, 0), 3, 'jana').map((x) => x[0]);
      return { html: [
        part('Montako senttimetriä pitkä esine on? Lue viivaimesta.', () => L.map((t, i) => { const l = lab(i); note(`${t[1]} ${N[i]} cm`); return card(`${l}${onRuler(t, N[i], 13)}<span style="flex:1"></span>${box(String(N[i]), { w: 48, h: 40, fact: { t: 'cm', n: N[i] } })}${w800('cm')}`, { h: 84 }); }), { gap: 8 }),
        part('Piirrä jana viivaimella. Aloita oranssista pisteestä.', () => P2.map((n, i) => { const l = lab(i); note(`${n} cm`); return card(`${l}${w800(`${n} cm`, 19, 'width:64px')}<div data-fy-draw="1" style="line-height:0">${startDot(n, 530)}</div>`, { h: 62 }); })),
      ] };
    }
    if (lv === 2) {
      const N = many(6, () => ri(3, 13)), a = N.slice(0, 4), b = N.slice(4), m = ri(3, 8), d = ri(2, 4), sh = yesNo(1, 'pit')[0], tot = sh ? m + d : m - d > 1 ? m - d : m + d, longer = tot > m;
      const col2 = a.slice().sort((x, y) => x - y), ordr = mix([0, 1, 2, 3]);
      return { html: [
        part('Mittaa janat ja kirjoita pituudet.', () => ordr.map((j, i) => { const l = lab(i), n = col2[j]; note(`${n} cm`); return card(`${l}<div style="line-height:0;padding-left:${ri(0, Math.floor((13 - n) * 8))}px">${seg(n)}</div><span style="flex:1"></span>${box(String(n), { w: 48, h: 40, fact: { t: 'cm', n } })}${w800('cm')}`, { h: 60 }); })),
        part('Piirrä jana viivaimella.', () => b.map((n, i) => { const l = lab(i); note(`${n} cm`); return card(`${l}${w800(`${n} cm`, 19, 'width:64px')}<div data-fy-draw="1" style="line-height:0">${startDot(n, 550)}</div>`, { h: 60 }); })),
        part(`Mittaa jana. Piirrä alle jana, joka on ${Math.abs(tot - m)} cm ${longer ? 'pidempi' : 'lyhyempi'}.`, () => { note(`malli ${m} cm, oma jana ${tot} cm`); return card(`<div style="display:flex;flex-direction:column;gap:10px" data-fy-fact='${JSON.stringify({ t: 'longer', m, tot })}'><div style="line-height:0">${seg(m)}</div><div data-fy-draw="1" style="line-height:0">${startDot(tot, 600)}</div></div>`, { h: 104 }); }),
      ] };
    }
    const L = deal(THINGS, 3, 'esine'), S = many(3, () => { const f = ri(1, 4), n = ri(3, 8); return f + n <= 12 ? [f, n] : null; }, (x) => ['n' + x[1], 'e' + (x[0] + x[1])]), R = until(() => { const r = [ri(2, 6), ri(2, 6), ri(2, 5)], s = r[0] + r[1] + r[2]; return new Set(r).size === 3 && s <= 14 ? [...r, s] : null; }), who = deal(KIDS, 1, 'k')[0];
    const pth = (() => { const a = 34 * Math.PI / 180, dirs = [a * 0.8, -a * 0.75, a * 0.6]; let x = 0, y = 0; const P = [[0, 0]]; R.slice(0, 3).forEach((c, i) => { x += c * CM * Math.cos(dirs[i]); y -= c * CM * Math.sin(dirs[i]); P.push([x, y]); }); const mnY = Math.min(...P.map((p) => p[1])), mxY = Math.max(...P.map((p) => p[1])), w = x + 24, h = mxY - mnY + 24, Q = P.map(([a1, b1]) => [a1 + 12, b1 - mnY + 12]); return svg(w, h, `<polyline points="${Q.map((p) => p.map((z) => z.toFixed(1)).join(',')).join(' ')}" fill="none" stroke="${CO}" stroke-width="2.6"/>` + Q.map(([a1, b1]) => `<circle cx="${a1.toFixed(1)}" cy="${b1.toFixed(1)}" r="3.6" fill="${INK}"/>`).join(''), { attr: ` data-fy-route="${R.slice(0, 3).join()}"` }); })();
    return { html: [
      part('Esine ei ala nollan kohdalta. Kuinka pitkä se on?', () => L.map((t, i) => { const l = lab(i), [f, n] = S[i]; note(`${n} cm`); return card(`${l}${onRuler(t, n, 13, f)}<span style="flex:1"></span>${box(String(n), { w: 48, h: 40, fact: { t: 'cm', n } })}${w800('cm')}`, { h: 76 }); }), { gap: 8 }),
      part('Mittaa etanan reitti osissa. Kuinka pitkä se on yhteensä?', () => { note(`${R[0]} + ${R[1]} + ${R[2]} = ${R[3]} cm`); return card(`${mid(pic('forest creatures/snail', 46))}${mid(pth, 'flex:1')}`, { h: 124 }) + `<div style="display:flex;align-items:center;gap:8px;margin-top:9px">${eq(`[${R[0]}] + [${R[1]}] + [${R[2]}] = [${R[3]}]`, { nokey: 1 })}${w800('cm')}</div>`; }),
      part('Piirrä jana, joka on yhtä pitkä kuin koko reitti.', () => { note(`${R[3]} cm`); return card(`<div data-fy-draw="1" style="line-height:0">${startDot(R[3], 630)}</div>`, { h: 60 }); }),
      part('Kuinka pitkä jana on?', () => { note(`${R[1] + 4} cm`); return card(`${text(`${who[0]} asetti viivaimen niin, että jana alkoi luvun 1 kohdalta. Jana päättyi luvun ${R[1] + 5} kohdalle.`, { w: 470 })}<span style="flex:1"></span>` + [box(String(R[1] + 4), { w: 60, h: 42, fact: { t: 'const', n: R[1] + 4 } }), w800('cm')].join(''), { h: 66 }); }),
    ] };
  },
};

/* ------------------------------------------------------------------ G1-909: [picture, name, how long about, unit, two lengths that cannot be, what is measured] */
const LEN = [
  ['classroom/pencil', 'kynä', '15 cm', ['15 m', '1 m'], 'pituus', 'cm'], ['around the house/door', 'ovi', '2 m', ['2 cm', '20 cm'], 'korkeus', 'm'], ['vehicles/bus', 'bussi', '12 m', ['12 cm', '1 m'], 'pituus', 'm'], ['kitchen tools/spoon', 'lusikka', '18 cm', ['18 m', '1 m'], 'pituus', 'cm'], ['around the house/toothbrush', 'hammasharja', '17 cm', ['17 m', '2 m'], 'pituus', 'cm'],
  ['sachunterricht/bjork', 'koivu', '15 m', ['15 cm', '1 m'], 'korkeus', 'm'], ['around the house/bed', 'sänky', '2 m', ['2 cm', '20 m'], 'pituus', 'm'], ['toys/dice', 'noppa', '2 cm', ['2 m', '20 cm'], 'leveys', 'cm'], ['vehicles/car', 'auto', '4 m', ['4 cm', '40 cm'], 'pituus', 'm'], ['forest creatures/ant', 'muurahainen', '1 cm', ['1 m', '30 cm'], 'pituus', 'cm'],
  ['classroom/book', 'kirja', '25 cm', ['25 m', '2 cm'], 'korkeus', 'cm'], ['tools/ladder', 'tikkaat', '3 m', ['3 cm', '30 cm'], 'korkeus', 'm'],
  ['classroom/scissors', 'sakset', '14 cm', ['14 m', '2 m'], 'pituus', 'cm'], ['fruits/banana', 'banaani', '20 cm', ['20 m', '2 m'], 'pituus', 'cm'], ['vegetables/carrot', 'porkkana', '16 cm', ['16 m', '1 m'], 'pituus', 'cm'], ['classroom/crayon', 'väriliitu', '9 cm', ['9 m', '1 m'], 'pituus', 'cm'],
  ['vegetables/cucumber', 'kurkku', '30 cm', ['30 m', '2 cm'], 'pituus', 'cm'], ['kitchen tools/fork', 'haarukka', '19 cm', ['19 m', '2 m'], 'pituus', 'cm'], ['fruits/apple', 'omena', '8 cm', ['8 m', '1 m'], 'leveys', 'cm'], ['accessories/sock', 'sukka', '20 cm', ['20 m', '2 m'], 'pituus', 'cm'],
  ['vehicles/bicycle', 'polkupyörä', '2 m', ['2 cm', '20 cm'], 'pituus', 'm'], ['vehicles/airplane', 'lentokone', '40 m', ['40 cm', '1 m'], 'pituus', 'm'], ['farm animals/cow', 'lehmä', '2 m', ['2 cm', '20 cm'], 'pituus', 'm'], ['around the house/sofa', 'sohva', '2 m', ['2 cm', '20 m'], 'pituus', 'm'],
  ['zoo animals/giraffe', 'kirahvi', '5 m', ['5 cm', '50 cm'], 'korkeus', 'm'], ['zoo animals/elephant', 'norsu', '3 m', ['3 cm', '30 cm'], 'korkeus', 'm'], ['vehicles/tractor', 'traktori', '4 m', ['4 cm', '40 cm'], 'pituus', 'm'], ['vehicles/boat', 'vene', '5 m', ['5 cm', '50 cm'], 'pituus', 'm'], ['toys/train', 'juna', '100 m', ['100 cm', '10 cm'], 'pituus', 'm'], ['miscellaneous/house', 'talo', '8 m', ['8 cm', '80 cm'], 'korkeus', 'm'],
];
/** cm or m: only things so long that nobody gives them in centimetres */
const LONG = ['bussi', 'koivu', 'lentokone', 'kirahvi', 'traktori', 'vene', 'juna', 'talo'];
PAGES['G1-909'] = {
  mode: 'metri', title: 'Metri ja senttimetri',
  how: {
    1: 'Näytä ensin metrin mitta: se on noin aikuisen pitkä askel. Senttimetri on suunnilleen lapsen sormen levyinen. Lapsi valitsee, kumpi yksikkö sopii, ja etsii sitten luokasta metrin pituisia asioita.',
    2: 'Lapsi miettii, mikä mitta voi olla totta. Sitten hän arvioi ja mittaa itse: ensin arvio, vasta sitten mitta.',
    3: 'Lapsi vertaa pituuksia ja täydentää metrin. Kaikki luvut ovat täysiä kymmeniä. Muistuttakaa: 1 m on 100 cm.',
  },
  need: 'Metrin mitta tai mittanauha ja viivain.',
  know: '1 m = 100 cm. Lyhenteiden perään ei tule pistettä.',
  talk: { 1: 'Mitä et mittaisi viivaimella? Miksi?', 2: 'Kuinka pitkä sinä olet?', 3: 'Montako kymmenen senttimetrin palaa mahtuu metriin?' },
  fn(lv) {
    if (lv === 1) {
      const c = deal(LEN.filter((x) => x[5] === 'cm'), 3, 'cm'), m = deal(LEN.filter((x) => LONG.includes(x[1])), 3, 'm'), O = mix([...c, ...m]);
      return { html: [
        part('Senttimetri vai metri? Ympyröi sopiva yksikkö.', () => cols(O.map((x, i) => card(`${lab(i)}${pic(x[0], 82)}<div style="display:flex;flex-direction:column;gap:9px;flex:1">${text(`${up(x[1])}, ${x[4]}`, {})}${choice(['cm', 'm'], x[5], { minW: 52, fs: 20, fact: { t: 'unit', w: x[1] } })}</div>`, { h: 104 })), 2)),
        part('Etsi luokasta asioita. Kirjoita tai piirrä.', () => { K.page().printed.push('lyhyempi kuin 1 m', 'noin 1 m', 'pidempi kuin 1 m'); note('lapsen omat löydöt'); return cols(['lyhyempi kuin 1 m', 'noin 1 m', 'pidempi kuin 1 m'].map((s) => col([w800(s, 17), draw(216, 158)], 5)), 3); }),
        part('Täydennä.', () => row([eq('1 m = [100] cm', { fs: 24, h: 42, w: 74 })])),
      ] };
    }
    if (lv === 2) {
      const Q = deal(LEN, 4, 'mitta'), at = spots(4, 3), own = deal([['pöydän korkeus', 'cm'], ['tuolin korkeus', 'cm'], ['oven leveys', 'cm'], ['kirjan leveys', 'cm'], ['pöydän leveys', 'cm'], ['sylin leveys', 'cm']], 3, 'oma');
      return { html: [
        part('Mikä mitta voi olla totta? Ympyröi.', () => Q.map((x, i) => card(`${lab(i)}${pic(x[0], 66)}${text(`${up(x[1])}, ${x[4]} noin`, { w: x[1].length > 9 ? 245 : 205 })}<span style="flex:1"></span>${choice(seat(x[2], mix(x[3]), at[i]), x[2], { minW: 72, fs: 19, gap: 8, fact: { t: 'long', w: x[1] } })}`, { h: 82 }))),
        part('Arvioi ensin. Mittaa sitten mittanauhalla.', () => { note('lapsen omat mitat'); K.page().printed.push('Arvio', 'Mitta'); return `<div data-fy-own="1" style="display:flex;flex-direction:column;gap:7px"><div style="display:flex;font-weight:800;font-size:16px;line-height:20px"><span style="width:330px"></span><span style="width:160px">Arvio</span><span>Mitta</span></div>${own.map(([s, u]) => `<div style="display:flex;align-items:center;gap:8px"><span style="width:322px;font-weight:700;font-size:18px;line-height:24px">${up(s)}</span>${box(null, { w: 84, h: 42 })}<span style="width:60px;font-weight:700;font-size:18px">${u}</span>${box(null, { w: 84, h: 42 })}<span style="font-weight:700;font-size:18px">${u}</span></div>`).join('')}</div>`; }),
        part('Täydennä.', () => row([eq('1 m = [100] cm', { w: 70 }), eq('100 cm = [1] m')], 60)),
      ] };
    }
    const cmp = many(4, (i) => { const a = ri(1, 12) * 10, k = [['1 m', 100], ['1 m', 100], ['2 m', 200], ['1 m', 100]][i]; return i === 1 ? ['100 cm', 100, k[0], k[1]] : a === 100 ? null : i % 2 ? [k[0], k[1], `${a} cm`, a] : [`${a} cm`, a, k[0], k[1]]; }, (x) => ['v' + x[1] + x[3]]), F = many(4, () => ri(1, 9) * 10), nm = deal(KIDS, 3, 'k'), J = until(() => { const j = [ri(7, 9) * 10, 100, 100 + ri(1, 3) * 10]; return j; }), jt = [`${J[0]} cm`, '1 m', `1 m ${J[2] - 100} cm`], O = mix([0, 1, 2]), dif = until(() => { const a = ri(3, 8) * 10; return a; }), C = mix(cmp);
    return { html: [
      part('Kirjoita väliin <, > tai =.', () => cols(C.map((c, i) => { const s = c[1] < c[3] ? '<' : c[1] > c[3] ? '>' : '=', l = lab(i); note(s); return card(`${l}${w800(c[0], 20, 'width:96px;text-align:right')}${box(s, { w: 44, h: 42, fact: { t: 'cmp', a: c[1], b: c[3] } })}${w800(c[2], 20)}`, { h: 72 }); }), 2)),
      part('Täydennä metriksi.', () => cols(F.map((a, i) => card(lab(i) + eq(`${a} cm + [${100 - a}] cm = 1 m`, { fs: 20, fact: { t: 'metre' } }), { h: 72 })), 2)),
      part('Kolme lasta hyppäsi pituutta. Kirjoita järjestys: 1 on pisin.', () => cols(O.map((j, i) => { const l = lab(i); note(`${nm[i][0]} ${3 - j}`); K.page().printed.push(nm[i][0]); return card(`${l}<div style="display:flex;flex-direction:column;flex:1;gap:2px">${w800(nm[i][0], 18)}${w800(jt[j], 19)}</div>${box(String(3 - j), { w: 46, h: 46, round: 1, fact: { t: 'rank', v: J[j], all: J } })}`, { h: 88 }); }), 3)),
      part(`Naru on 1 m pitkä. Siitä leikataan ${dif} cm pois. Kuinka pitkä pala jää?`, () => { note(`100 cm − ${dif} cm = ${100 - dif} cm`); return row([svg(420, 46, `<rect x="6" y="14" width="408" height="13" rx="6" fill="#E0A458" stroke="${INK}" stroke-width="2"/><path d="M${6 + 408 * dif / 100} 4 V40" stroke="${CO}" stroke-width="3.4" stroke-dasharray="6 5"/>`), box(String(100 - dif), { w: 62, h: 46, fact: { t: 'const', n: 100 - dif } }), w800('cm')], 12); }),
    ] };
  },
};

/* ------------------------------------------------------------------ G1-911: weights in grams (about) */
const WT = { lehti: ['spring/leaf', 'lehti', 'lehti', 1], noppa: ['toys/dice', 'noppa', 'noppa', 5], kyna: ['classroom/pencil', 'kynä', 'kynä', 6], sukka: ['accessories/sock', 'sukka', 'sukka', 30], porkkana: ['vegetables/carrot', 'porkkana', 'porkkana', 80], omena: ['fruits/apple', 'omena', 'omena', 160], kirja: ['classroom/book', 'kirja', 'kirja', 500], vasara: ['tools/hammer', 'vasara', 'vasara', 700], kurpitsa: ['vegetables/pumpkin', 'kurpitsa', 'kurpitsa', 3500], reppu: ['camping/backpack', 'reppu', 'reppu', 4000], jalkapallo: ['toys/ball', 'pallo', 'pallo', 450], appelsiini: ['fruits/orange', 'appelsiini', 'appelsiini', 170], liitu: ['classroom/crayon', 'väriliitu', 'väriliitu', 6] };
/** different things that weigh the same: the scale has to be read, the pictures do not give it away */
const EQUAL = [['kirja', 'jalkapallo'], ['omena', 'appelsiini'], ['noppa', 'kyna'], ['kyna', 'liitu'], ['noppa', 'liitu']];
const bal = (l, r, t, w = 250, h = 118) => { const g = (x) => (x === null ? null : typeof x === 'string' ? WT[x][0] : x); return A.weeg(g(l), g(r), t, { w, h }).replace('<svg', `<svg data-fy-bal="${[l, r].map((x) => (x && x.cubes ? 'k' + x.cubes : x)).join('|')}|${t}"`); };
/** the pairs of different things of one weight that stand on this page */
const twinOnly = (twin, kind, same) => (twin < 0 ? same : [same[1]]);
const REL3 = ['painavampi', 'kevyempi', 'yhtä painava'];
PAGES['G1-911'] = {
  mode: 'painavampi', title: 'Painavampi, kevyempi vai yhtä painava?',
  how: {
    1: 'Vaaka painuu alas sillä puolella, jolla on painavampi esine. Suorassa oleva vaaka kertoo, että esineet ovat yhtä painavia. Lapsi ympyröi sanat, jotka tekevät lauseesta toden.',
    2: 'Kaksi vaakaa kertoo kolmesta esineestä. Lapsi päättelee järjestyksen ja kirjoittaa 1 painavimmalle, 2 keskimmäiselle ja 3 kevyimmälle.',
    3: 'Lapsi laskee kuutioilla: vaaka on suorassa, kun molemmilla puolilla on yhtä paljon. Hän miettii, montako kuutiota pitää lisätä.',
  },
  need: 'Tasapainovaaka tai vaatehenkari, jossa on kaksi pussia, ja samankokoisia kuutioita.',
  talk: { 1: 'Voiko pieni esine olla painavampi kuin iso? Etsikää sellaisia.', 2: 'Tarvitsetko kolmannen punnituksen? Miksi et?', 3: 'Miten vaaka muuttuu, jos otat molemmilta puolilta yhden kuution?' },
  fn(lv) {
    const ks = Object.keys(WT), heavier = (a, b) => WT[a][3] >= WT[b][3] * 5;
    if (lv === 1) {
      const kind = mix([0, 1, 2, 0, 1, 2]), twin = page().v % 2 ? -1 : kind.indexOf(2), same = until(() => { const s = deal(EQUAL, 2, 'sama').map((x) => (pick([0, 1]) ? x : x.slice().reverse())); return s[0][0] !== s[1][0] && s[0][1] !== s[1][1] ? s : null; }), used = twinOnly(twin, kind, same), Q = many(6, (i) => { const a = pick(ks), b = pick(ks); if (kind[i] === 2) return i === twin ? (a === b && !used.flat().includes(a) ? [a, a, 2] : null) : [...same[kind.indexOf(2) === i ? 0 : 1], 2]; if (a === b || used.some((s) => s[0] === a || s[1] === b)) return null; return (kind[i] ? heavier(b, a) : heavier(a, b)) ? [a, b, kind[i]] : null; }, (x) => [x[0] + 'l', x[1] + 'r']), at = spots(6, 2);
      return { html: [part('Katso vaakaa. Ympyröi sanat, joilla lauseesta tulee tosi.', () => cols(Q.map(([a, b, k], i) => { const l = lab(i), r = REL3[k], w = pick(REL3.filter((x) => x !== r)); return card(`<div style="display:flex;flex-direction:column;gap:5px;width:100%;align-items:center"><div style="display:flex;width:100%">${l}${mid(bal(a, b, [-1, 1, 0][k], 222, 96), 'flex:1')}</div><div style="display:flex;align-items:center;gap:8px;width:100%;justify-content:center">${pic(WT[a][0], 40)}${w800(a === b ? `Vasemmanpuoleinen ${WT[a][1]} on` : `${up(WT[a][1])} on`, a === b ? 16 : 17)}</div>${choice(seat(r, [w], at[i]), r, { fs: 16, gap: 8, fact: { t: 'rel', a, b } })}<div style="display:flex;align-items:center;gap:8px">${w800(a === b ? `kuin oikeanpuoleinen ${WT[b][1]}.` : `kuin ${WT[b][1]}.`, 17)}</div></div>`, { h: 208 }); }), 2))] };
    }
    if (lv === 2) {
      const TR = many(3, () => { const t = mix(ks).slice(0, 3).sort((a, b) => WT[b][3] - WT[a][3]); return heavier(t[0], t[1]) && heavier(t[1], t[2]) ? t : null; }, (t) => t.join());
      return { html: [part('Kirjoita 1 painavimmalle, 2 keskimmäiselle ja 3 kevyimmälle.', () => TR.map((t, i) => { const l = lab(i), f = yesNo(2, 'p' + i), pr = mix([[t[0], t[1]], [t[1], t[2]]]), O = mix(t); note(`1 ${WT[t[0]][1]}, 2 ${WT[t[1]][1]}, 3 ${WT[t[2]][1]}`); return card(`${l}<div style="display:flex;flex-direction:column;gap:6px;align-items:center;flex:1"><div style="display:flex;gap:16px;line-height:0">${pr.map(([h, q], j) => (f[j] ? bal(h, q, -1, 232, 104) : bal(q, h, 1, 232, 104))).join('')}</div><div data-fy-fact='${JSON.stringify({ t: 'order', o: O })}' style="display:flex;gap:26px">${O.map((x) => `<span style="display:flex;align-items:center;gap:8px">${pic(WT[x][0], 50)}${w800(WT[x][1], 17)}${box(String(t.indexOf(x) + 1), { w: 44, h: 44, round: 1 })}</span>`).join('')}</div></div>`, { h: 188 }); }))] };
    }
    const CUB = [['omena', 'porkkana', 'kyna'], ['kirja', 'omena', 'sukka'], ['vasara', 'kirja', 'omena'], ['kirja', 'porkkana', 'omena'], ['reppu', 'vasara', 'kirja'], ['omena', 'sukka', 'porkkana']], t3 = deal(CUB, 1, 'k')[0].slice().sort((a, b) => WT[a][3] - WT[b][3]), n3 = many(3, () => ri(2, 9)).sort((a, b) => a - b), O = mix([0, 1, 2]);
    const Ad = many(2, () => { const l = ri(5, 9), r = ri(2, 7); return l - r >= 2 && l - r <= 5 ? [l, r] : null; }, (x) => ['d' + (x[0] - x[1]), 'l' + x[0]]);
    const big = page().v % 2;
    return { html: [
      part('Montako kuutiota esine painaa? Kirjoita.', () => cols(O.map((j, i) => { const l = lab(i); note(`${WT[t3[j]][1]} ${n3[j]}`); return card(`<div style="display:flex;flex-direction:column;gap:10px;align-items:center;width:100%"><div style="width:100%">${l}</div>${bal(t3[j], { cubes: n3[j] }, 0, 200, 96)}<div style="display:flex;align-items:center;gap:8px">${w800(WT[t3[j]][1], 17)}${box(String(n3[j]), { w: 50, h: 42, fact: { t: 'cub' } })}</div></div>`, { h: 206 }); }), 3)),
      part('Vertaa edellisiä esineitä. Kirjoita erotus.', () => { const [p, q] = big ? [2, 0] : pick([[2, 1], [1, 0]]); note(`${n3[p]} − ${n3[q]} = ${n3[p] - n3[q]}`); return card(`${text(`Montako kuutiota painavampi ${WT[t3[p]][1]} on kuin ${WT[t3[q]][1]}?`, { w: 520 })}<span style="flex:1"></span>${box(String(n3[p] - n3[q]), { w: 56, h: 44, fact: { t: 'const', n: n3[p] - n3[q] } })}`, { h: 66 }); }),
      part('Montako kuutiota pitää lisätä oikealle, jotta vaaka on suorassa?', () => cols(Ad.map(([l0, r0], i) => { const l = lab(i); note(String(l0 - r0)); return card(`${l}${mid(bal({ cubes: l0 }, { cubes: r0 }, -1, 196, 100), 'flex:1')}${box(String(l0 - r0), { w: 52, h: 48, fact: { t: 'add', l: l0, r: r0 } })}`, { h: 138 }); }), 2)),
      part('Piirrä kaksi esinettä: painava ja kevyt.', () => { note('lapsen oma piirros'); K.page().printed.push('painava', 'kevyt'); return row([w800('painava', 17), draw(226, 92), w800('kevyt', 17), draw(226, 92)], 12); }),
    ] };
  },
};

/* ------------------------------------------------------------------ G1-912 */
const M5 = [1, 2, 5, 10, 20];
const mny = (l, s = 1) => `<div data-fy-purse="${l.join()}" style="display:flex;flex-wrap:wrap;gap:6px;align-items:center;justify-content:center;line-height:0">${l.map((v) => euro(v, s)).join('')}</div>`;
/** every purse of two to four pieces with at least two kinds, 20 euros at most */
const PURSE = (() => { const L = [], go = (l, i) => { if (l.length > 1 && new Set(l).size > 1 && l.reduce((a, b) => a + b, 0) <= 20) L.push(l); if (l.length < 4) for (let k = i; k < 5; k++) go([...l, [20, 10, 5, 2, 1][k]], k); }; go([], 0); return L; })();
const sumOf = (lo, hi, k0, k1) => until(() => { const k = ri(k0, k1), l = Array.from({ length: k }, () => pick(M5)).sort((a, b) => b - a), s = TOTAL(l); return s >= lo && s <= hi && new Set(l).size > 1 ? l : null; });
const least = (v) => { const out = []; for (const m of [20, 10, 5, 2, 1]) while (v >= m) { out.push(m); v -= m; } return out; };
PAGES['G1-912'] = {
  mode: 'eurot', title: 'Eurot: kolikot ja setelit',
  how: {
    1: 'Lapsi tutkii ensin oikeita tai leikkirahoja. Kahden euron kolikko on kaksi euroa, vaikka se on yksi kolikko. Hän numeroi rahat niiden arvon mukaan ja laskee sitten kukkaroiden rahat yhteen: suurin ensin.',
    2: 'Lapsi tekee saman summan kahdella eri tavalla. Hän piirtää kolikot ympyröinä ja setelit suorakulmioina ja kirjoittaa niihin luvun. Sitten hän vertaa kahta kukkaroa.',
    3: 'Lapsi vaihtaa setelin pienemmiksi rahoiksi ja maksaa niin, että hän käyttää mahdollisimman vähän kolikoita ja seteleitä. Ruutuun tulee kunkin rahan määrä, myös 0.',
  },
  need: 'Leikkirahaa: 1 ja 2 euron kolikoita sekä 5, 10 ja 20 euron seteleitä.',
  know: 'Euroja on kolikkoina 1 € ja 2 € ja seteleinä muun muassa 5 €, 10 € ja 20 €. Luvun ja euromerkin väliin jätetään väli: 5 €.',
  talk: { 1: 'Kummalla saat enemmän: kolmella kahden euron kolikolla vai yhdellä viiden euron setelillä?', 2: 'Kuka keksi eri tavan kuin sinä?', 3: 'Milloin on hyvä, että on pientä rahaa?' },
  fn(lv) {
    if (lv === 1) {
      const S = [...walk(PURSE.filter((l) => TOTAL(l) >= 4 && TOTAL(l) <= 10), 2, 'pieni', (l) => 's' + TOTAL(l)), ...walk(PURSE.filter((l) => l.length > 2 && TOTAL(l) >= 11 && TOTAL(l) <= 20), 2, 'iso', (l) => 's' + TOTAL(l))], n2 = deal([2, 3, 4, 5], 1, 'kol')[0], cn = mix(M5);
      return { html: [
        part('Minkä arvoinen raha on? Numeroi pienimmästä (1) suurimpaan (5).', () => cols(cn.map((v, i) => { const l = lab(i); note(`${v} €: ${M5.indexOf(v) + 1}`); return card(`<div style="display:flex;flex-direction:column;align-items:center;gap:9px;width:100%"><div style="width:100%">${l}</div>${mid(blank(v), 'height:58px')}${box(String(M5.indexOf(v) + 1), { w: 44, h: 44, round: 1, fact: { t: 'worth', v } })}</div>`, { h: 158 }); }), 5)),
        part('Paljonko rahaa on yhteensä?', () => cols(S.map((l0, i) => { const l = lab(i), s = TOTAL(l0); note(`${l0.join(' + ')} = ${s} €`); return card(`${l}<div style="flex:1">${mny(l0, 0.95)}</div>${box(String(s), { w: 48, h: 44, fact: { t: 'purse', l: l0 } })}${w800('€')}`, { h: 124 }); }), 2)),
        part('Montako kahden euron kolikkoa tarvitset?', () => { note(`${n2} kolikkoa`); return card(`${text(`Tarvitset ${n2 * 2} €. Sinulla on vain näitä:`, {})}${euro(2, 1)}<span style="flex:1"></span>${box(String(n2), { w: 50, h: 44, fact: { t: 'const', n: n2 } })}${text('kolikkoa', {})}`, { h: 78 }); }),
      ] };
    }
    if (lv === 2) {
      const V = many(2, () => ri(7, 19)), at = spots(3, 2), C = many(3, () => { const a = sumOf(5, 20, 2, 4), b = sumOf(5, 20, 2, 4), d = TOTAL(a) - TOTAL(b); return d && Math.abs(d) <= 4 && a.length !== b.length ? [a, b] : null; }, (x) => x.map((y) => y.join()).join('|')), few = page().v % 2;
      let k = 0; for (const c of C) { const d = TOTAL(c[0]) > TOTAL(c[1]) ? 0 : 1; if (d !== at[k]) c.reverse(); k++; }
      return { html: [
        part('Näytä summa kahdella eri tavalla. Piirrä rahat.', () => V.map((v, i) => { const l = lab(i), L = least(v), o = L.flatMap((x, j) => (j === L.findIndex((y) => y >= 5) ? { 5: [2, 2, 1], 10: [5, 5], 20: [10, 10] }[x] || [x] : [x])); note(`esimerkiksi ${L.map((x) => `${x} €`).join(' + ')} tai ${o.map((x) => `${x} €`).join(' + ')}`); return row([`<div style="width:86px;display:flex;flex-direction:column;gap:6px">${l}${tag(v, 82)}</div>`, draw(280, 128), draw(280, 128)], 10); })),
        part(few ? 'Kummassa kukkarossa on vähemmän rahaa? Ympyröi.' : 'Kummassa kukkarossa on enemmän rahaa? Ympyröi.', () => C.map((c, i) => { const s = c.map(TOTAL), r = few ? (s[0] < s[1] ? 0 : 1) : (s[0] > s[1] ? 0 : 1); return card(lab(i) + pics(c.map((l0, j) => ({ w: `${s[j]} € (${l0.join('+')})`, right: j === r, html: mny(l0, 0.82) })), { h: 82, gap: 12, st: 'flex:1', key: `${s[r]} €`, fact: { t: 'more', q: few ? 'min' : 'max' } }), { h: 98 }); })),
      ] };
    }
    const V = walk(grid2(3, 19, 0, 0, (v) => least(v).length >= 2 && least(v).length <= 4), 3, 'tasan').map((x) => x[0]), ow = until(() => { const v = ri(11, 19); return !V.includes(v) ? v : null; });
    return { html: [
      part('Vaihda seteli pienemmiksi. Montako tarvitset?', () => cols(mix([[20, 10, 2], [10, 2, 5], [20, 5, 4], [5, 1, 5], [10, 5, 2], [20, 2, 10], [10, 1, 10]].filter((_, i) => ![0, 1, 3].some((d) => (page().v + d) % 7 === i))).map(([a, b, n], i) => { const l = lab(i); note(`${n}`); return card(`${l}${euro(a, 0.95)}${w800('=', 24)}${box(String(n), { w: 50, h: 46, fact: { t: 'change', a, b } })}${euro(b, 0.95)}`, { h: 86 }); }), 2)),
      part('Maksa tasan niin, että käytät mahdollisimman vähän kolikoita ja seteleitä. Jos jotakin ei tarvita, kirjoita 0.', () => { K.page().printed.push(...M5.map((x) => `${x} €`)); return `<div style="display:flex;flex-direction:column;gap:7px"><div style="display:flex;align-items:center;padding-left:140px;line-height:0">${[10, 5, 2, 1].map((x) => `<span style="width:130px;display:flex;justify-content:center">${euro(x, 0.8)}</span>`).join('')}</div>${V.map((v, i) => { const l = lab(i), L = least(v); note(`${v} € = ${L.map((x) => `${x} €`).join(' + ')}`); return `<div data-fy-fact='${JSON.stringify({ t: 'least', v })}' style="display:flex;align-items:center"><span style="width:140px;display:flex;align-items:center;gap:8px">${l}${tag(v, 88)}</span>${[10, 5, 2, 1].map((x) => `<span style="width:130px;text-align:center">${box(String(L.filter((y) => y === x).length), { w: 58, h: 48 })}</span>`).join('')}</div>`; }).join('')}</div>`; }),
      part(`Montako tapaa keksit maksaa ${ow} €? Kirjoita laskuina.`, () => lines(3, '', `esimerkiksi ${least(ow).map((x) => `${x} €`).join(' + ')}`, W, 38)),
    ] };
  },
};
/** the coin or note as it is; the child puts them in order */
const blank = (v) => euro(v, 0.95);

/* ------------------------------------------------------------------ G1-671: whole euros a Finnish child sees in a shop */
const GOODS = [['toys/ball', 'pallo', 6], ['classroom/notebook', 'vihko', 2], ['classroom/pencil', 'kynä', 1], ['classroom/scissors', 'sakset', 4], ['toys/car', 'leikkiauto', 7], ['classroom/book', 'kirja', 12], ['toys/teddy_bear', 'nalle', 15], ['winter/hat', 'pipo', 10], ['toys/kite', 'leija', 9], ['toys/boat', 'vene', 8], ['accessories/sock', 'sukka', 0], ['toys/puzzle', 'x', 0], ['kitchen tools/mug', 'muki', 5], ['toys/dice', 'noppa', 1], ['toys/robot', 'robotti', 14], ['classroom/glue', 'liima', 3], ['toys/bucket', 'ämpäri', 4], ['toys/dinosaur', 'dinosaurus', 11]].filter((x) => x[2]);
const good = (g, px = 66) => colm([pic(g[0], px), tag(g[2], px + 6)], 4);
PAGES['G1-671'] = {
  mode: 'vaihtoraha', title: 'Kaupassa: maksa ja laske vaihtoraha 20 euroon asti',
  how: {
    1: 'Leikkikää ensin kauppaa: asiakas antaa setelin, kauppias antaa vaihtorahan. Lapsi laskee vaihtorahan hinnasta eteenpäin setelin arvoon asti.',
    2: 'Lapsi ostaa kaksi tavaraa. Hän laskee hinnat yhteen ja sitten vaihtorahan 20 eurosta.',
    3: 'Lapsi tarkistaa, saiko asiakas oikean vaihtorahan, ja miettii, mitkä kaksi tavaraa hän voi ostaa 20 eurolla.',
  },
  need: 'Leikkirahaa ja hintalappuja omaan kauppaan.',
  know: 'Vaihtoraha on raha, jonka saa takaisin, kun maksaa enemmän kuin tavara maksaa.',
  talk: { 1: 'Miten tarkistat, että sait oikean vaihtorahan?', 2: 'Kumpi oli helpompi: laskea eteenpäin vai vähentää?', 3: 'Mitä sanot kauppiaalle, jos vaihtoraha on väärin?' },
  fn(lv) {
    const G = GOODS, ch = (n) => `${n}`;
    if (lv === 1) {
      const all = (p, lo, hi) => G.filter((g) => g[2] >= lo && g[2] <= hi).map((g) => [g, p, p - g[2]]), KY = (x) => [x[0][1], 'c' + x[2]], sn = new Set(), S = [...walk(all(5, 1, 4), 2, 'viisi', KY, sn), ...walk(all(10, 3, 9), 2, 'kymppi', KY, sn), ...walk(all(20, 7, 15), 2, 'kaksi', KY, sn)], O = mix(S);
      return { html: [part('Maksat setelillä. Paljonko saat vaihtorahaa?', () => cols(O.map(([g, p, c], i) => { const l = lab(i); note(`${p} − ${g[2]} = ${c} €`); return card(`<div style="display:flex;flex-direction:column;gap:12px;width:100%"><div style="display:flex;align-items:center;gap:10px">${l}${mid(good(g, 84), 'flex:1')}${mid(euro(p, 1.1), 'flex:1')}</div><div style="display:flex;align-items:center;gap:6px;justify-content:center">${eq(`${p} € − ${g[2]} € = [${c}] €`, { nokey: 1, fact: { t: 'change1', p, g: g[2] } })}</div></div>`, { h: 204 }); }), 2))] };
    }
    if (lv === 2) {
      const S = many(4, () => { const a = pick(G), b = pick(G), s = a[2] + b[2]; return a !== b && s >= 8 && s <= 19 ? [a, b, s] : null; }, (x) => [x[0][1], x[1][1], 's' + x[2]]);
      return { html: [part('Ostat kaksi tavaraa ja maksat 20 €. Laske hinta ja vaihtoraha.', () => S.map(([a, b, s], i) => { const l = lab(i); note(`${a[2]} + ${b[2]} = ${s}, 20 − ${s} = ${20 - s} €`); return card(`${l}<div style="display:flex;gap:14px">${good(a, 80)}${good(b, 80)}</div><span style="width:3px;height:112px;background:${T.creamDeep}"></span><div style="display:grid;grid-template-columns:auto auto;gap:14px 16px;flex:1;align-items:center;justify-content:center">${w800('yhteensä', 17)}${eq(`${a[2]} € + ${b[2]} € = [${s}] €`, { nokey: 1 })}${w800('vaihtoraha', 17)}${eq(`20 € − [${s}] € = [${20 - s}] €`, { nokey: 1, fact: { t: 'change2', a: a[2], b: b[2] } })}</div>`, { h: 148 }); }))] };
    }
    const okk = yesNo(4, 'oik'), S = again(() => many(4, (i) => { const g = pick(G), p = g[2] >= 10 ? 20 : pick([10, 20]), c = p - g[2]; if (c < 2) return null; const gv = okk[i] ? c : c + pick([-1, 1]); const m = makeUp(gv > 12 ? 0 : gv, gv >= 5); return gv >= 1 && gv <= 12 && m && m.length ? [g, p, c, gv, m] : null; }, (x) => [x[0][1], 'c' + x[2]])), nm = deal(KIDS, 4, 'k');
    const shop = until(() => { const s = mix(G).slice(0, 5), pr = []; if (new Set(s.map((x) => x[2])).size < 5) return null; for (let i = 0; i < 5; i++) for (let j = i + 1; j < 5; j++) if (s[i][2] + s[j][2] === 20) pr.push([i, j]); const rest = pr.length === 1 ? s.filter((_, i) => !pr[0].includes(i)) : []; return rest.some((x) => rest.some((y) => x !== y && x[2] + y[2] < 20)) ? [s, pr[0]] : null; }), [ss, [pi, pj]] = shop, other = ss.filter((_, i) => i !== pi && i !== pj), ex = until(() => { const a = pick(other), b = pick(other); return a !== b && a[2] + b[2] < 20 ? [a, b] : null; });
    return { html: [
      part('Onko vaihtoraha oikein? Kirjoita O (oikein) tai V (väärin).', () => cols(S.map(([g, p, c, gv, m], i) => { const l = lab(i); note(c === gv ? 'O' : `V, oikea on ${c} €`); return card(`<div style="display:flex;flex-direction:column;gap:7px;width:100%"><div style="display:flex;align-items:center;gap:8px">${l}${good(g, 54)}${euro(p, 0.85)}<span style="flex:1"></span>${box(c === gv ? 'O' : 'V', { w: 48, h: 44, fact: { t: 'okchange', p, g: g[2], m } })}</div><div style="display:flex;align-items:center;gap:8px"><span style="white-space:nowrap">${w800(`${nm[i][0]} saa:`, 16)}</span>${mny(m, m.length > 4 ? 0.58 : 0.72)}</div></div>`, { h: 160 }); }), 2)),
      part('Mitkä kaksi tavaraa maksavat yhdessä tasan 20 €? Ympyröi molemmat.', () => pics(ss.map((g, i) => ({ w: `${g[1]} ${g[2]} €`, right: i === pi || i === pj, html: good(g, 62) })), { h: 116, gap: 9, fact: { t: 'twenty' } })),
      part('Valitse kaksi muuta tavaraa, joihin 20 € riittää. Paljonko saat takaisin?', () => { note(`esimerkiksi ${ex[0][1]} ja ${ex[1][1]}: 20 − ${ex[0][2] + ex[1][2]} = ${20 - ex[0][2] - ex[1][2]} €`); return `<div data-fy-own="1">${row([eq('20 € − [?] € − [?] € = [?] €', { plain: 1, nokey: 1, w: 58, h: 44, fs: 23 })])}</div>`; }),
    ] };
  },
};

/* ------------------------------------------------------------------ G1-920 */
const CMD = { A: 'eteen', D: 'käänny oikealle', G: 'käänny vasemmalle' };
const cmdW = (p) => (p === 'D' || p === 'G' ? CMD[p] : `eteen ${p}`);
const cmdArt = (p, px = 30) => svg(40, 40, p === 'D' || p === 'G' ? `<g transform="${p === 'G' ? 'translate(40 0) scale(-1 1)' : ''}"><path d="M9 36 V20 Q9 11 18 11 H27" fill="none" stroke="${INK}" stroke-width="5"/><path d="M25 3 L38 11 L25 19 Z" fill="${CO}" stroke="${INK}" stroke-width="1.6"/></g>` : `<path d="M20 38 V16" stroke="${INK}" stroke-width="5"/><path d="M11 18 L20 3 L29 18 Z" fill="#5FA35A" stroke="${INK}" stroke-width="1.6"/>`, { px });
const cmdBox = (p, o = {}) => { K.page().printed.push(cmdW(p)); return `<span data-fy-cmd="${p}" style="display:inline-flex;align-items:center;gap:7px;border:2px solid ${T.grid};border-radius:10px;background:#FFFFFF;padding:3px 10px 3px 6px;height:${o.h || 38}px;box-sizing:border-box;line-height:0">${cmdArt(p, 28)}<span style="font-weight:700;font-size:16px;line-height:20px;white-space:nowrap">${cmdW(p)}</span></span>`; };
const progBox = (l, d) => `<div style="display:flex;flex-wrap:wrap;gap:6px;flex:1;align-content:center" data-fy-prog="${d}">${l.join('')}</div>`;
const GOAL = [['toys/ball', 'pallo', 'pallon'], ['fruits/apple', 'omena', 'omenan'], ['toys/blocks', 'palikat', 'palikoiden'], ['classroom/book', 'kirja', 'kirjan'], ['toys/car', 'auto', 'auton'], ['fruits/banana', 'banaani', 'banaanin']];
const grid = (c, r, s, o) => { const sv = D.robotGrid(c, r, s, o, K.src); return sv.replace('<svg', '<svg data-fy-box'); };
const inG = (c, r, path, walls = []) => path.every(([x, y]) => x >= 0 && y >= 0 && x < c && y < r && !walls.some((w) => w[0] === x && w[1] === y));
const DW = { N: 'ylös', E: 'oikealle', S: 'alas', O: 'vasemmalle' };
/** a program of k moves with turns between them that stays on the grid */
const prog = (c, r, k, walls = [], turnsMin = 1) => until(() => { const st = [ri(0, c - 1), ri(0, r - 1), pick(['N', 'E', 'S', 'O'])], p = []; for (let i = 0; i < k; i++) { p.push(String(ri(1, 3))); if (i < k - 1) p.push(pick(['D', 'G'])); } const e = D.run(st, p); return inG(c, r, e.path, walls) && new Set(e.path.map(String)).size === e.path.length && p.filter((x) => /\D/.test(x)).length >= turnsMin ? { st, p, e } : null; }, 'program');
PAGES['G1-920'] = {
  mode: 'ohjaa-robotti', title: 'Ohjaa robotti: eteen, käänny oikealle, käänny vasemmalle',
  how: {
    1: 'Leikkikää ensin: yksi lapsi on robotti ja tottelee komentoja. Robotti kääntyy paikallaan ja siirtyy vasta seuraavasta eteen-komennosta. Punainen kärki näyttää, mihin päin robotti katsoo. Lapsi seuraa ohjelmaa ja ympyröi kirjaimen, johon robotti päätyy.',
    2: 'Ohjelmasta puuttuu yksi komento. Lapsi seuraa ohjelmaa sormella ja miettii, mitä puuttuu, jotta robotti pääsee tavaran ruutuun.',
    3: 'Lapsi kirjoittaa itse ohjelman ja testaa sen kaverin kanssa. Harmaaseen ruutuun robotti ei voi mennä. Alhaalla olevassa ohjelmassa on yksi virhe.',
  },
  need: 'Kynä ja pieni esine, joka leikkii robottia ruudukossa.',
  know: 'Komento on yksi ohje robotille. Ohjelma on komentojen jono, joka tehdään järjestyksessä. Oikea ja vasen katsotaan robotin suunnasta.',
  talk: { 1: 'Mihin suuntaan robotti katsoo lopuksi?', 2: 'Mistä huomasit, mikä komento puuttui?', 3: 'Toimiko ohjelma heti? Mitä korjasit?' },
  fn(lv) {
    if (lv === 1) {
      const Q = many(4, (i) => { const x = prog(5, 4, i < 2 ? 2 : 3); return x; }, (x) => [x.p.join(), 'e' + [x.e.c, x.e.r]]), at = spots(4, 3), LT = ['A', 'B', 'C'];
      return { html: [part('Mihin ruutuun robotti päätyy? Seuraa ohjelmaa ja ympyröi kirjain.', () => Q.map((q, i) => {
        const turned = (fl) => { const e = D.run(q.st, q.p.map((x) => (x === 'D' ? 'G' : x === 'G' ? 'D' : x))); void fl; return [e.c, e.r]; }, used = [String([q.e.c, q.e.r]), String(q.st.slice(0, 2))], w = [];
        const t = turned(); if (t[0] >= 0 && t[1] >= 0 && t[0] < 5 && t[1] < 4 && !used.includes(String(t))) { w.push(t); used.push(String(t)); }
        while (w.length < 2) { const n = until(() => { const z = [q.e.c + ri(-2, 2), q.e.r + ri(-2, 2)]; return z[0] >= 0 && z[1] >= 0 && z[0] < 5 && z[1] < 4 && !used.includes(String(z)) ? z : null; }); w.push(n); used.push(String(n)); }
        const cells = seat([q.e.c, q.e.r], w, at[i]), l = lab(i);
        return card(`${l}${grid(5, 4, 34, { robot: q.st, letters: cells.map((z, j) => [...z, LT[j]]) })}${progBox(q.p.map((x) => cmdBox(x)), q.p.join())}${choice(LT, LT[at[i]], { minW: 50, stack: 1, fact: { t: 'robot', st: q.st, p: q.p, cells } })}`, { h: 156 });
      }))] };
    }
    if (lv === 2) {
      const at = spots(4, 3), Q = many(4, (i) => { const x = prog(5, 4, i < 2 ? 2 : 3), j = i % 2 ? pick(x.p.map((_, k) => k).filter((k) => /\d/.test(x.p[k]))) : pick(x.p.map((_, k) => k).filter((k) => /\D/.test(x.p[k]))); return { ...x, j }; }, (x) => [x.p.join() + x.j, 'e' + [x.e.c, x.e.r]]), GG = deal(GOAL, 4, 'tavara');
      return { html: [part('Mikä komento puuttuu, jotta robotti pääsee tavaran ruutuun? Ympyröi.', () => Q.map((q, i) => {
        const r = q.p[q.j], opts = /\D/.test(r) ? [r, r === 'D' ? 'G' : 'D', '1'] : [r, ...near(Number(r), 2, 1, 4).map(String)], l = lab(i), hits = opts.filter((x) => { const p = q.p.slice(); p[q.j] = x; const e = D.run(q.st, p); return e.c === q.e.c && e.r === q.e.r && inG(5, 4, e.path); });
        if (hits.length !== 1) opts.bad = 1; const three = seat(r, mix(opts.filter((x) => x !== r)), at[i]);
        return card(`${l}${grid(5, 4, 34, { robot: q.st, pics: [[q.e.c, q.e.r, GG[i][0]]] })}${progBox(q.p.map((x, k) => (k === q.j ? `<span style="display:inline-block;width:64px;height:38px;box-sizing:border-box;border:2.4px dashed ${CO};border-radius:10px;font-weight:800;font-size:20px;line-height:33px;text-align:center">?</span>` : cmdBox(x))), q.p.map((x, k) => (k === q.j ? '_' : x)).join())}${choice(three.map(cmdW), cmdW(r), { fs: 15, stack: 1, fact: { t: 'missing', st: q.st, p: q.p, j: q.j, end: [q.e.c, q.e.r], o: three } })}`, { h: 156 });
      }))] };
    }
    const GG = deal(GOAL, 2, 'tavara'), wl = until(() => { const w = []; while (w.length < 3) { const z = [ri(0, 5), ri(0, 3)]; if (!w.some((q) => String(q) === String(z))) w.push(z); } const x = prog(6, 4, 3, w, 2), dx = Math.abs(x.e.c - x.st[0]), dy = Math.abs(x.e.r - x.st[1]); return dx + dy >= 4 && !w.some((z) => String(z) === String(x.st.slice(0, 2))) ? { w, x } : null; });
    const bug = until(() => { const x = prog(6, 4, 3, [], 2), ds = x.p.map((_, k) => k).filter((k) => k > 0), j = pick(ds), b = /\D/.test(x.p[j]) ? (x.p[j] === 'D' ? 'G' : 'D') : pick(['1', '2', '3'].filter((y) => y !== x.p[j])), p = x.p.slice(); p[j] = b; const e = D.run(x.st, p); if (!inG(6, 4, e.path) || (e.c === x.e.c && e.r === x.e.r)) return null;
      let n = 0; for (let k = 0; k < p.length; k++) for (const y of ['1', '2', '3', '4', '5', 'D', 'G']) { if (y === p[k]) continue; const q = p.slice(); q[k] = y; const z = D.run(x.st, q); if (inG(6, 4, z.path) && z.c === x.e.c && z.r === x.e.r) n++; } return n === 1 ? { ...x, j, bad: p } : null; }, 'bug');
    return { html: [
      part('Kirjoita ohjelma, jolla robotti pääsee tavaran ruutuun. Kierrä harmaat ruudut. Rivejä voi jäädä tyhjäksi.', () => { note('esimerkiksi ' + wl.x.p.map(cmdW).join(', ')); return card(`${mid(grid(6, 4, 46, { robot: wl.x.st, walls: wl.w, pics: [[wl.x.e.c, wl.x.e.r, GG[0][0]]] }), '')}<div data-fy-own="1" data-fy-fact='${JSON.stringify({ t: 'write', st: wl.x.st, walls: wl.w, end: [wl.x.e.c, wl.x.e.r], p: wl.x.p })}' style="display:flex;flex-direction:column;gap:3px;flex:1">${[1, 2, 3, 4, 5, 6, 7].map((n) => `<div style="display:flex;align-items:flex-end;gap:8px"><span style="font-weight:800;font-size:16px;line-height:24px;width:18px">${n}.</span><span style="flex:1;height:26px;border-bottom:2px solid ${T.inkSoft}"></span></div>`).join('')}</div>`, { h: 212 }); }),
      part('Robotti ei päässyt tavaran ruutuun. Yksi komento on väärä. Ympyröi se.', () => { const r = bug.j; note(`${r + 1}. komento: pitää olla ${cmdW(bug.p[r])}`); return card(`${mid(grid(6, 4, 40, { robot: bug.st, pics: [[bug.e.c, bug.e.r, GG[1][0]]] }), '')}<div data-fy-item="q" data-fy-need="1" data-fy-fact='${JSON.stringify({ t: 'bug', st: bug.st, p: bug.bad, end: [bug.e.c, bug.e.r] })}' style="display:flex;flex-direction:column;gap:5px">${bug.bad.map((x, k) => `<span data-fy-opt="${k + 1}. ${cmdW(x)}" data-fy-right="${k === r ? 1 : 0}" style="display:flex;align-items:center;gap:7px"><span style="font-weight:800;font-size:16px;line-height:20px;width:18px">${k + 1}.</span>${cmdBox(x, { h: 34 })}</span>`).join('')}</div>`, { h: 206, st: 'justify-content:space-around' }); }),
      part('Kirjoita komento oikein.', () => { note(cmdW(bug.p[bug.j])); return `<div data-fy-write="1" style="height:36px;border-bottom:2px solid ${T.inkSoft};width:420px"></div>`; }),
    ] };
  },
};

/* ------------------------------------------------------------------ G1-185 NEW: exact instructions */
const hand2 = (x = 26) => `<g transform="translate(${x} 38) scale(.5)">${inner(D4.hand(100))}</g>`;
const drop = (x, y, k = 1) => `<path d="M${x} ${y} q${7 * k} ${10 * k} 0 ${14 * k} q${-7 * k} ${-4 * k} 0 ${-14 * k} Z" fill="#7FB2DE" stroke="#2F67A8" stroke-width="1.4"/>`;
const tap = `<path d="M8 12 H52 Q64 12 64 24 V32 H50 V26 H8 Z" fill="#C3CCD4" stroke="${INK}" stroke-width="2.4"/><path d="M26 12 V4 H40 V12" fill="#C3CCD4" stroke="${INK}" stroke-width="2.4"/>`;
const slice = (x = 14, y = 20, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})"><path d="M8 20 Q0 4 20 3 H52 Q72 4 64 20 V56 Q64 62 58 62 H14 Q8 62 8 56 Z" fill="#EBC58D" stroke="${INK}" stroke-width="2.6"/></g>`;
const pot = `<path d="M24 52 H76 L70 92 H30 Z" fill="#D9824F" stroke="${INK}" stroke-width="2.6"/>`, soil = `<path d="M26 54 Q50 46 74 54 V60 H26 Z" fill="#6B4A34" stroke="${INK}" stroke-width="2"/>`;
const snow = (n) => [[50, 74, 21], [50, 44, 15], [50, 21, 11]].slice(0, n).map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#FFFFFF" stroke="${INK}" stroke-width="2.4"/>`).join('');
const brush = (paste) => `<rect x="10" y="56" width="66" height="9" rx="4" fill="#D9483B" stroke="${INK}" stroke-width="2"/><rect x="10" y="43" width="26" height="13" fill="#FFFFFF" stroke="${INK}" stroke-width="2"/>${paste ? `<path d="M10 43 q4 -13 13 -7 q8 -8 13 7 Z" fill="#7FD0C0" stroke="${INK}" stroke-width="1.8"/>` : ''}`;
const mouth = (inside) => `<path d="M14 40 Q50 18 86 40 Q50 96 14 40 Z" fill="#B5474B" stroke="${INK}" stroke-width="2.6"/><path d="M22 41 Q50 30 78 41 V50 Q50 42 22 50 Z" fill="#FFFFFF" stroke="${INK}" stroke-width="1.8"/>${inside}`;
const TASKS = {
  kadet: ['Pese kädet', ['Kastele kädet.', 'Ota saippuaa.', 'Hiero ja huuhtele.', 'Kuivaa kädet.'], [tap + hand2(38) + drop(57, 34), `<rect x="14" y="36" width="28" height="48" rx="6" fill="#8CBF7A" stroke="${INK}" stroke-width="2.4"/><path d="M28 36 V24 H44 V31" fill="none" stroke="${INK}" stroke-width="5"/>${hand2(46)}<ellipse cx="68" cy="52" rx="9" ry="5" fill="#CDEBC2" stroke="${INK}" stroke-width="1.6"/>`, `${hand2(14)}${hand2(42)}${[[24, 26, 8], [40, 18, 6], [54, 28, 9], [70, 20, 6], [80, 34, 7]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#EAF6FC" stroke="#5F9DC7" stroke-width="1.8"/>`).join('')}`, `<path d="M20 8 H80 V62 H20 Z" fill="#F2C14E" stroke="${INK}" stroke-width="2.4"/><path d="M20 20 H80 M20 50 H80" stroke="#FFFFFF" stroke-width="4"/>${hand2(24)}`]],
  leipa: ['Tee voileipä', ['Ota leipä.', 'Levitä voi.', 'Laita juusto päälle.', 'Syö leipä.'], [slice(14, 18), slice(14, 22) + `<path d="M28 40 Q40 30 54 38 Q70 36 68 52 Q70 70 52 70 Q32 74 30 60 Q22 50 28 40 Z" fill="#FFF0A8" stroke="#D9B84A" stroke-width="2"/><path d="M58 40 L88 12" stroke="${INK}" stroke-width="7" stroke-linecap="round"/><path d="M58 40 L88 12" stroke="#C3CCD4" stroke-width="4" stroke-linecap="round"/>`, slice(14, 18) + `<rect x="26" y="30" width="48" height="40" fill="#F2B632" stroke="${INK}" stroke-width="2.4"/><circle cx="38" cy="42" r="5" fill="#D9932A"/><circle cx="60" cy="56" r="6" fill="#D9932A"/>`, `<path d="M18 62 Q10 40 32 38 Q30 44 38 46 Q36 54 46 56 Q44 64 54 66 V76 Q54 80 48 80 H26 Q18 80 18 74 Z" fill="#EBC58D" stroke="${INK}" stroke-width="2.6"/><path d="M22 60 Q22 46 32 46 Q32 52 38 54 Q38 62 46 64 V72 H24 Z" fill="#F2B632" stroke="${INK}" stroke-width="1.6"/>${[[66, 78], [74, 70], [62, 88], [80, 84]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.8" fill="#C98F55"/>`).join('')}`]],
  siemen: ['Kylvä siemen', ['Laita multaa ruukkuun.', 'Tee sormella kolo.', 'Pudota siemen koloon.', 'Peitä siemen ja kastele.'], [pot + `<path d="M30 24 L62 8 L72 26 L44 40 Z" fill="#8FA9BD" stroke="${INK}" stroke-width="2.4"/><path d="M38 38 L52 54 L60 34 Z" fill="#6B4A34"/>`, pot + soil + `<ellipse cx="50" cy="55" rx="7" ry="3.6" fill="#2E1E14"/><path d="M44 8 H56 V44 Q50 54 44 44 Z" fill="#F3CBA5" stroke="${INK}" stroke-width="2.2"/>`, pot + soil + `<ellipse cx="50" cy="55" rx="7" ry="3.6" fill="#2E1E14"/><ellipse cx="50" cy="34" rx="4.6" ry="7" fill="#F2D38A" stroke="${INK}" stroke-width="2"/><path d="M50 10 V22" stroke="${INK}" stroke-width="2" stroke-dasharray="3 4"/>`, pot + soil + drop(38, 26) + drop(50, 20) + drop(62, 26) + drop(44, 38, 0.8) + drop(57, 38, 0.8)]],
  ukko: ['Rakenna lumiukko', ['Pyöritä iso pallo.', 'Nosta päälle pienempi pallo.', 'Laita päällimmäiseksi pää.', 'Lisää silmät ja nenä.'], [snow(1), snow(2), snow(3), snow(3) + `<circle cx="46" cy="18" r="1.8" fill="${INK}"/><circle cx="54" cy="18" r="1.8" fill="${INK}"/><path d="M50 21 L64 24 L50 26 Z" fill="#E58A3A" stroke="${INK}" stroke-width="1.2"/>`]],
  hampaat: ['Pese hampaat', ['Ota hammasharja.', 'Laita tahnaa harjaan.', 'Harjaa hampaat.', 'Huuhtele harja.'], [brush(0), brush(1) + `<path d="M44 8 L74 16 L70 32 L40 24 Z" fill="#7FA8C9" stroke="${INK}" stroke-width="2.2"/><path d="M42 16 L32 26" stroke="${INK}" stroke-width="6"/>`, mouth(`<g transform="translate(10 6) scale(.86)">${brush(1)}</g>`), tap + `<g transform="translate(20 18) scale(.86)">${brush(0)}</g>` + drop(56, 34) + drop(48, 40, 0.8)]],
};
const step = (id, i, px = 100) => svg(100, 100, TASKS[id][2][i], { px, attr: ` data-fy-step="${id}${i + 1}"` });
const SH = { 'neliö': ['neliö', 'neliön'], 'ympyrä': ['ympyrä', 'ympyrän'], kolmio: ['kolmio', 'kolmion'] }, SHK = Object.keys(SH);
const RELS = { sis: ['sisään', 'sisällä'], yla: ['yläpuolelle'], ala: ['alapuolelle'], oik: ['oikealle puolelle'], vas: ['vasemmalle puolelle'] };
const shp = (k, x, y, r) => ({ 'neliö': `<rect x="${x - r}" y="${y - r}" width="${2 * r}" height="${2 * r}"`, 'ympyrä': `<circle cx="${x}" cy="${y}" r="${r}"`, kolmio: `<path d="M${x} ${y - r} L${x + r * 1.08} ${y + r * 0.86} H${x - r * 1.08} Z"` }[k] + ` fill="#FFFFFF" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>`);
const OFF = { yla: [0, -1], ala: [0, 1], oik: [1, 0], vas: [-1, 0] };
/** the finished picture of [first, [second, relation], [third, relation]]; both relations are to the first shape */
const picOf = ([a, [b, r1], [c, r2]], px) => { const at = (r, k) => (r === 'sis' ? shp(k, 90, 90 + (a === 'kolmio' ? 7 : 0), a === 'kolmio' ? 9 : 13) : shp(k, 90 + OFF[r][0] * 58, 90 + OFF[r][1] * 58, 21)); return svg(180, 180, shp(a, 90, 90, 30) + at(r1, b) + at(r2, c), { px, attr: ` data-fy-shapes="${a}|${b},${r1}|${c},${r2}"` }); };
const sayOf = ([a, [b, r1], [c, r2]]) => [`Piirrä ${a}.`, `Piirrä ${SH[a][1]} ${RELS[r1][0]} ${b}.`, `Piirrä ${SH[a][1]} ${RELS[r2][0]} ${c}.`];
const instr = (first) => { const [a, b, c] = first || mix(SHK), r = mix(['yla', 'ala', 'oik', 'vas']); return [a, [b, 'sis'], [c, r[0]]]; };
const COLOURS = [['punaiseksi', 'punainen'], ['siniseksi', 'sininen'], ['vihreäksi', 'vihreä'], ['keltaiseksi', 'keltainen']];
PAGES['G1-185'] = {
  mode: 'tarkka-ohje', title: 'Anna tarkka ohje, testaa ja korjaa',
  how: {
    1: 'Lue ohjeen vaiheet ääneen siinä järjestyksessä, jossa ne ovat paperilla. Lapsi miettii, mikä tehdään ensin, ja numeroi kuvat 1–4. Sitten hän noudattaa piirustusohjetta täsmälleen.',
    2: 'Lapsi piirtää ohjeen mukaan yhden vaiheen kerrallaan. Sitten hän vertaa valmista kuvaa ohjeeseen: yksi rivi on väärin. Hän vetää viivan sen yli ja valitsee oikean rivin.',
    3: 'Lapsi kulkee reitin sormella ja kirjoittaa puuttuvat ohjeet: suunta ja ruutujen määrä. Sitten hän kirjoittaa oman ohjeen, ja kaveri testaa sen. Jos ohje ei toimi, se korjataan yhdessä.',
  },
  need: { 1: 'Kynä ja värikynät.', 2: 'Kynä.', 3: 'Kynä ja nappi, joka kulkee ruudukossa.' },
  know: 'Ohje on hyvä, kun toinen pystyy tekemään saman lukematta ajatuksia. Kun ohje ei toimi, vika on ohjeessa, ei tekijässä.',
  talk: { 1: 'Mitä tapahtuu, jos kaksi vaihetta vaihtaa paikkaa?', 2: 'Mikä sana ohjeessa oli tärkein?', 3: 'Toimiko ohje? Mitä korjasit?' },
  fn(lv) {
    if (lv === 1) {
      const L = mix(deal([[0, 1], [1, 2], [2, 3], [3, 4], [4, 0], [0, 2], [2, 4], [4, 1], [1, 3], [3, 0]], 1, 'tehtava')[0].map((i) => Object.keys(TASKS)[i])), s = deal(SHK, 1, 'kuvio')[0], c = deal(COLOURS, 1, 'vari')[0], n = ri(2, 4), O = many(2, () => { const o = mix([0, 1, 2, 3]); return o.join() !== '0,1,2,3' ? o : null; }, (x) => x.join());
      const P3 = { 'neliö': ['neliö', 'se', 'neliötä'], 'ympyrä': ['ympyrä', 'se', 'ympyrää'], kolmio: ['kolmio', 'se', 'kolmiota'] };
      return { html: [
        ...L.map((id, j) => part(`${TASKS[id][0]}. Missä järjestyksessä? Kirjoita 1, 2, 3 ja 4.`, () => { note(O[j].map((i) => `${TASKS[id][1][i].replace(/\.$/, '')} ${i + 1}`).join('; ')); return `<div data-fy-fact='${JSON.stringify({ t: 'steps', id, o: O[j] })}' style="display:grid;grid-template-columns:repeat(4,1fr);gap:9px;width:${W}px">${O[j].map((i) => card(`<div style="display:flex;flex-direction:column;align-items:center;gap:5px;width:100%">${step(id, i, 88)}${text(TASKS[id][1][i], { fs: 16, st: 'text-align:center;min-height:42px;display:flex;align-items:center' })}${box(String(i + 1), { w: 46, h: 42 })}</div>`, { h: 206 })).join('')}</div>`; })),
        part('Tee täsmälleen ohjeen mukaan.', () => { note(`${n} ${P3[s][2]}, joista yksi on ${c[1]}`); return row([`<div style="width:300px;display:flex;flex-direction:column;gap:6px">${text(`1. Piirrä ${NUMS[n]} ${P3[s][2]}.`, {})}${text(`2. Väritä yksi niistä ${c[0]}.`, {})}</div>`, draw(362, 138)], 12); }),
      ] };
    }
    if (lv === 2) {
      const A1 = instr(deal([['neliö', 'ympyrä', 'kolmio'], ['ympyrä', 'kolmio', 'neliö'], ['kolmio', 'neliö', 'ympyrä'], ['neliö', 'kolmio', 'ympyrä'], ['ympyrä', 'neliö', 'kolmio']], 1, 'eka')[0]), B = many(2, () => { const p = instr(); return p.join() !== A1.join() && p[0] !== 'kolmio' ? p : null; }, (x) => ['p' + x.join(), 'k' + x[0]]), at = spots(2, 2), bad = [1 + (page().v % 2), 2 - (page().v % 2)];
      const wrongOf = (p, j) => { const s = sayOf(p), [a, [b, r1], [c, r2]] = p; if (j === 1) return [`Piirrä ${SH[a][1]} ${RELS[r1][0]} ${c === a ? b : c}.`, s[1]]; void b; const o = pick({ yla: ['ala'], ala: ['yla'], oik: ['vas'], vas: ['oik'] }[r2]); return [`Piirrä ${SH[a][1]} ${RELS[o][0]} ${c}.`, s[2]]; };
      return { html: [
        part('Piirrä ohjeen mukaan, yksi vaihe kerrallaan.', () => { note(sayOf(A1).map((x) => x.replace(/^Piirrä |\.$/g, '')).join('; ')); return row([`<div style="width:330px;display:flex;flex-direction:column;gap:9px">${sayOf(A1).map((x, i) => text(`${i + 1}. ${x}`, {})).join('')}</div>`, draw(332, 176)], 12); }),
        part('Yksi ohje ei sovi kuvaan. Vedä sen yli viiva. Ympyröi oikea ohje.', () => B.map((p, i) => { const l = lab(i), s = sayOf(p), j = bad[i], [wr, ok] = wrongOf(p, j), shown = s.map((x, k) => (k === j ? wr : x)), other = { 1: `Piirrä ${SH[p[0]][1]} ${RELS[p[2][1]][0]} ${p[1][0]}.`, 2: `Piirrä ${SH[p[0]][1]} ${RELS[pick(Object.keys(OFF).filter((q) => q !== p[2][1] && RELS[q][0] !== wr.split(' ').slice(2, -1).join(' ')))][0]} ${p[2][0]}.` }[j];
          note(`väärä ohje on ${j + 1}, oikea: ${ok}`);
          return card(`${l}${picOf(p, 158)}<div style="display:flex;flex-direction:column;gap:7px;flex:1"><div data-fy-item="q" data-fy-need="1" data-fy-fact='${JSON.stringify({ t: 'wrongline', p })}' style="display:flex;flex-direction:column;gap:5px">${shown.map((x, k) => { K.page().printed.push(x); return `<span data-fy-opt="${k + 1}. ${x}" data-fy-right="${k === j ? 1 : 0}" data-fy-box style="font-weight:700;font-size:17px;line-height:24px">${k + 1}. ${x}</span>`; }).join('')}</div><div style="height:2px;background:${T.creamDeep}"></div>${choice(seat(ok, [other], at[i]), ok, { stack: 1, fs: 16, nokey: 1, fact: { t: 'rightline', p } })}</div>`, { h: 184 }); })),
      ] };
    }
    const nm = deal(GOAL, 2, 'tavara'), DIR = { oikealle: [1, 0], vasemmalle: [-1, 0], 'ylös': [0, -1], alas: [0, 1] }, NG = 5;
    const route = (k) => until(() => { let x = ri(0, 4), y = ri(0, 4); const st = [x, y], out = [], seen = [`${x},${y}`], P = [[x, y]]; let last = ''; for (let i = 0; i < k; i++) { const d = pick(Object.keys(DIR).filter((z) => (last === '' ? true : DIR[z][0] === 0 ? DIR[last][0] !== 0 : DIR[last][0] === 0))), n = ri(1, 4); for (let q = 0; q < n; q++) { x += DIR[d][0]; y += DIR[d][1]; if (x < 0 || y < 0 || x > 4 || y > 4 || seen.includes(`${x},${y}`)) return null; seen.push(`${x},${y}`); P.push([x, y]); } out.push([d, n]); last = d; } return { st, end: [x, y], out, P }; }, 'reitti');
    const R1 = route(4), R2 = until(() => { const r = route(3); return r.out.length === 3 && String(r.end) !== String(R1.end) && r.st[0] !== r.end[0] && r.st[1] !== r.end[1] ? r : null; });
    const g5 = (r, s, line, p) => D.robotGrid(NG, NG, s, { path: line ? r.P : undefined, pics: [[...r.end, p]] }, K.src).replace('</svg>', `<circle cx="${2 + (r.st[0] + 0.5) * s}" cy="${2 + (r.st[1] + 0.5) * s}" r="${s * 0.24}" fill="${CO}" stroke="${INK}" stroke-width="2"/></svg>`).replace('<svg', '<svg data-fy-box');
    return { html: [
      part('Lue reitti oranssista pisteestä tavaran luo. Kirjoita puuttuvat ohjeet.', () => { note(R1.out.map(([d, n]) => `${d} ${n}`).join(', ')); return card(`${g5(R1, 42, true, nm[0][0])}<div data-fy-fact='${JSON.stringify({ t: 'route', st: R1.st, end: R1.end, out: R1.out })}' style="display:flex;flex-direction:column;gap:10px;flex:1">${R1.out.map(([d, n], i) => (i === 0 ? text(`1. ${d} ${n}`, { fs: 19 }) : `<div style="display:flex;align-items:center;gap:8px">${w800(`${i + 1}.`, 19)}${box(d, { w: 190, h: 40 })}${box(String(n), { w: 54, h: 40 })}</div>`)).join('')}${text('Sanat: oikealle, vasemmalle, ylös, alas', { fs: 16 })}</div>`, { h: 236, st: 'gap:24px' }); }),
      part('Kirjoita oma ohje samalla tavalla. Kaveri testaa sen. Rivejä voi jäädä tyhjäksi.', () => { note('esimerkiksi ' + R2.out.map(([d, n]) => `${d} ${n}`).join(', ')); return card(`${g5(R2, 42, false, nm[1][0])}<div data-fy-own="1" style="display:flex;flex-direction:column;gap:3px;flex:1">${[1, 2, 3, 4, 5].map((i) => `<div style="display:flex;align-items:flex-end;gap:8px">${w800(`${i}.`, 18, 'width:22px')}<span style="flex:1;height:36px;border-bottom:2px solid ${T.inkSoft}"></span></div>`).join('')}</div>`, { h: 236, st: 'gap:24px' }); }),
      part('Toimiko ohje? Mitä korjasit?', () => { note('kaverin testin tulos'); K.page().printed.push('Kyllä', 'Ei vielä'); return row([`<div data-fy-own="1" style="display:flex;gap:10px">${['Kyllä', 'Ei vielä'].map((x) => `<span class="fy-p" style="font-size:18px;line-height:24px">${x}</span>`).join('')}</div>`, lines(1, '', '', 460, 38)], 18); }),
    ] };
  },
};

/* ------------------------------------------------------------------ G1-539: pictures become letters */
const PL = { A: ['toys/car', 'auto'], E: ['forest creatures/snail', 'etana'], I: ['toys/balloon', 'ilmapallo'], O: ['fruits/apple', 'omena'], U: ['around the house/oven', 'uuni'], H: ['animals/horse', 'hevonen'], K: ['animals/cat', 'kissa'], L: ['farm animals/cow', 'lehmä'], M: ['fruits/strawberry', 'mansikka'], N: ['toys/teddy_bear', 'nalle'], P: ['toys/ball', 'pallo'], R: ['toys/rocket', 'raketti'], S: ['classroom/scissors', 'sakset'], T: ['classroom/chair', 'tuoli'], V: ['toys/boat', 'vene'], J: ['toys/train', 'juna'], 'Ä': ['toys/bucket', 'ämpäri'] };
const WORDS = { kala: 'pets/fish', aita: 'around the house/fence', 'silmä': null, sieni: 'sachunterricht/karljohan', muna: 'At the Supermarket/egg', talo: 'miscellaneous/house', kuu: 'space/moon', matto: 'around the house/rug', lamppu: 'around the house/lamp', leipa: null, pilvi: 'weather/cloud', kukka: 'spring/flower', noppa: 'toys/dice', kello: 'around the house/clock', avain: 'around the house/key', kirja: 'classroom/book', sateenvarjo: null, sukka: 'accessories/sock', hattu: 'accessories/hat', ovi: 'around the house/door', kana: 'farm animals/hen', karhu: 'forest creatures/bear', susi: 'forest creatures/wolf', kettu: 'forest creatures/fox', lumiukko: null, rumpu: 'music/drum', leija: 'toys/kite', robotti: 'toys/robot', muki: 'kitchen tools/mug', pipo: 'winter/hat', norsu: 'animals/elephant', sipuli: 'At the Supermarket/onion', peruna: 'At the Supermarket/potato', porkkana: 'vegetables/carrot', kurpitsa: 'vegetables/pumpkin', nukke: 'toys/doll', rekka: 'nfy:rekka', hame: 'clothing/skirt', takki: 'clothing/coat', housut: 'clothing/pants', peili: 'around the house/mirror', sohva: 'around the house/sofa', koira: 'pets/dog', hiiri: 'pets/mouse', lehti: 'spring/leaf', lusikka: 'kitchen tools/spoon', haarukka: 'kitchen tools/fork', tomaatti: 'vegetables/tomato', sitruuna: 'fruits/lemon' };
const wpic = (w, px) => (w === 'rekka' ? mid(FA.lorry(px), `width:${px}px;height:${px}px`) : pic(WORDS[w], px));
const okW = (max) => Object.keys(WORDS).filter((w) => WORDS[w] && w.length <= max && [...w.toUpperCase()].every((c) => PL[c]) && !(PL[w[0].toUpperCase()][1] === w));
/** the messages and the long words of a level: every one stands in one copy only */
const MSG2 = ['TULE ULOS', 'OTA OMENA', 'ISTU ALAS', 'TUO PALLO', 'LUE KIRJA', 'ILTA TULI', 'OTA PIPO', 'SAA LAULAA', 'ETSI AVAIN', 'MENE KOTIIN'], MSG3 = ['KATSO TAAKSE', 'NOSTA KÄSI', 'NUKU HETKI', 'SATAA LUNTA', 'HAE MAITO', 'OLET ILOINEN', 'KISSA NUKKUU', 'KARHU HERÄÄ', 'KUU LOISTAA', 'PIIRRÄ TALO'], MSG = [...MSG2, ...MSG3];
const LONGW = ['muurahainen', 'sipuli', 'peruna', 'lamppu', 'kurpitsa', 'porkkana', 'lusikka', 'haarukka', 'tomaatti', 'sitruuna'];
for (const m of [...MSG, ...LONGW.map((w) => w.toUpperCase())]) if ([...m.replace(' ', '')].some((c) => !PL[c])) throw new Error('G1-539: ' + m);
const _sets = new Map();
/** the short words in five groups of four, one group for each copy: no word stands in two copies */
const wordSets = (block) => {
  if (!_sets.has(block)) {
    const g = K.makeRng('fy|salakirjoitus|ryhmat|' + block), pool = okW(5), fits = (t) => new Set(t.join('').toUpperCase()).size <= 11 && new Set(t.map((x) => x[0])).size >= 3 && t.filter((x) => x.length >= 4).length >= 3;
    let found = null; for (let go = 0; go < 4000 && !found; go++) { const L = g.shuffle(pool.slice()), out = []; while (out.length < 5) { let t = null; for (let k = 0; k < 160 && !t; k++) { const q = g.shuffle(L.slice()).slice(0, 4); if (fits(q)) t = q; } if (!t) break; out.push(t); t.forEach((x) => L.splice(L.indexOf(x), 1)); } if (out.length === 5) found = out; }
    if (!found) throw new Error('G1-539: no groups of words'); _sets.set(block, found);
  }
  return _sets.get(block);
};
const code = (w, s, o = {}) => `<div data-fy-code="${w}" style="display:flex;gap:${o.gap || 5}px">${[...w].map((c, i) => `<span style="display:flex;flex-direction:column;align-items:center;gap:4px;line-height:0">${o.num ? `<span style="font-weight:800;font-size:22px;line-height:28px">${o.num[c]}</span>` : pic(PL[c][0], s)}${o.shown && o.shown.includes(i) ? `<span style="box-sizing:border-box;width:${s}px;height:${o.h || 40}px;font-weight:800;font-size:22px;line-height:${o.h || 40}px;text-align:center">${c}</span>` : box(c, { w: s, h: o.h || 40 })}</span>`).join('')}</div>`;
const NAMES = 'Kuvien nimet: ' + Object.keys(PL).map((c) => `${c} ${PL[c][1]}`).join(', ') + '.';
PAGES['G1-539'] = {
  mode: 'salakirjoitus', title: 'Salakirjoitus: kuvista kirjaimiksi',
  how: {
    1: 'Jokainen kuva on yksi kirjain: sanan ensimmäinen kirjain. Nimetkää ensin avaimen kuvat yhdessä. Lapsi kirjoittaa kirjaimet, lukee sanan ja ympyröi kuvan, joka sopii sanaan.',
    2: 'Avain on poissa. Nimetkää kuvat ensin yhdessä: nimet ovat tällä sivulla alhaalla. Lapsi sanoo kuvan nimen hitaasti, kuulee ensimmäisen äänteen ja kirjoittaa sen kirjaimen. Lopuksi hän lukee viestin.',
    3: 'Nyt jokaisella kirjaimella on oma luku. Lapsi purkaa viestin avaimen avulla ja kirjoittaa sitten oman salaisen viestin luvuilla. Kaveri lukee sen.',
  },
  need: 'Kynä.',
  know: { 1: NAMES, 2: NAMES, 3: 'Viestin voi lukea vain se, jolla on sama avain.' },
  talk: { 1: 'Mikä kuva sopisi kirjaimelle Y?', 2: 'Miten autat kaveria, joka ei keksi kuvan nimeä?', 3: 'Miksi molemmat tarvitsevat saman avaimen?' },
  fn(lv) {
    if (lv === 1) {
      const Wd = wordSets(Math.floor((page().v - 1) / 5))[(page().v - 1) % 5], Lt = [...new Set(Wd.join('').toUpperCase())].sort((a, b) => a.localeCompare(b, 'fi')), at = spots(4, 3);
      const keyT = look(Lt.map((c) => { K.page().printed.push(c); return colm([pic(PL[c][0], 44), `<span style="font-weight:800;font-size:22px;line-height:26px">${c}</span>`], 3); }).join(''), 92, { gap: Math.min(16, Math.floor((640 - Lt.length * 44) / Lt.length)) });
      const others = okW(9);
      return { html: [part('Tämä on avain.', () => keyT), part('Kirjoita kirjaimet ja lue sana. Ympyröi oikea kuva.', () => Wd.map((w, i) => { const l = lab(i), wr = mix(others.filter((x) => x !== w && !Wd.includes(x) && WORDS[x] !== WORDS[w] && !Object.values(PL).some((p) => p[0] === WORDS[x]))).sort((a, b) => (b[0] === w[0]) - (a[0] === w[0])).slice(0, 2); note(w.toUpperCase()); return card(`${l}<div style="flex:1">${code(w.toUpperCase(), 52, { h: 42 })}</div>${pics(seat(w, wr, at[i]).map((x) => ({ w: x, right: x === w, html: wpic(x, 76) })), { w: 88, h: 92, gap: 7, nokey: 1, fact: { t: 'word', w } })}`, { h: 116 }); }))] };
    }
    if (lv === 2) {
      const M = deal(MSG2, 2, 'viesti'), Wd = deal(LONGW, 2, 'sana');
      return { html: [
        part('Kuuntele kuvan ensimmäinen äänne. Kirjoita kirjain ja lue sana.', () => Wd.map((w, i) => { const l = lab(i); note(w.toUpperCase()); return card(`${l}${code(w.toUpperCase(), Math.min(62, Math.floor(612 / w.length) - 9), { h: 46, gap: 9 })}`, { h: 132 }); })),
        part('Lue salaiset viestit.', () => M.map((m, i) => { const l = lab(i), s = Math.min(58, Math.floor(560 / (m.length)) - 6); note(m); return card(`${l}<div style="display:flex;gap:26px">${m.split(' ').map((w) => code(w, s, { h: 46, gap: 6 })).join('')}</div>`, { h: 130 }); })),
        part('Keksi sana. Piirrä sen kirjaimet kuvina, ja kaveri lukee.', () => { note('lapsen oma sana'); return `<div data-fy-own="1" style="display:flex;gap:9px">${[0, 1, 2, 3, 4, 5].map(() => colm([draw(104, 74)], 0)).join('')}</div>`; }),
      ] };
    }
    const M = deal(MSG3, 2, 'viesti3'), base = [...new Set(M.join('').replace(/ /g, ''))], Lt = [...new Set([...base, ...'AIEOSTKLNMU'])].slice(0, 14).sort((a, b) => a.localeCompare(b, 'fi')); if (base.some((c) => !Lt.includes(c))) throw new Error('G1-539: avain');
    const off = ri(1, 6), nr = {}, dir = page().v % 2; Lt.forEach((c, i) => { nr[c] = dir ? off + i : off + Lt.length - 1 - i; });
    return { html: [
      part('Tämä on avain: jokaisella kirjaimella on oma luku.', () => { K.page().printed.push(...Lt); return look(`<div data-fy-fact='${JSON.stringify({ t: 'key', nr })}' style="display:flex;gap:4px">${Lt.map((c) => `<span style="width:41px;border:2px solid ${T.creamDeep};border-radius:8px;background:#FFFFFF;text-align:center"><span style="display:block;font-weight:800;font-size:23px;line-height:32px">${c}</span><span style="display:block;font-weight:700;font-size:18px;line-height:26px;color:${T.teal}">${nr[c]}</span></span>`).join('')}</div>`, 88); }),
      part('Pura viestit avaimen avulla.', () => M.map((m, i) => { const l = lab(i), s = Math.min(50, Math.floor(560 / m.length) - 6); note(m); return card(`${l}<div style="display:flex;gap:26px">${m.split(' ').map((w) => code(w, s, { num: nr, h: 48, gap: 6 })).join('')}</div>`, { h: 112 }); })),
      part('Kirjoita oma viesti luvuilla. Käytä vain avaimen kirjaimia.', () => { note('lapsen oma viesti'); return `<div data-fy-own="1" style="display:flex;flex-direction:column;gap:10px">${[0, 1].map(() => `<div style="display:flex;gap:6px">${Array.from({ length: 12 }, () => box(null, { w: 50, h: 56 })).join('')}</div>`).join('')}</div>`; }),
      part('Kaveri lukee viestin. Mitä siinä lukee?', () => lines(1, '', 'kaverin vastaus', W, 44)),
    ] };
  },
};
module.exports = { PAGES, WT, LEN, TASKS, PL, WORDS, MSG, okW, GOODS, sayOf };
