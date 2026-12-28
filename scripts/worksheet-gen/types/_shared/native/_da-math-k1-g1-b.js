/** _da-math-k1-g1-b.js: pages of 1. klasse, part b (batch da-math-k1): G1-910, G1-909, G1-911, G1-912, G1-671, G1-920. Kit: _da-math-k1-kit.js. */
'use strict';
const K = require('./_da-math-k1-kit.js');
const { walk, grid2, T, W, NB, A, D, D4, SK, SP, part, lab, card, cols, col, row, text, read, fact, box, eq, choice, pics, lines, draw, svg, tx, flex, colm, look, num, pic, spots, yesNo, near, deal, ri, pick, mix, seat, until, many, note, say, page, up, kid, KIDS, NUMS, krone, tag } = K;
const { purse, makeUp, TOTAL } = require('./_da-math-k1-k-c.js');
const FA = require('./_da-math-k1-art.js');
const INK = T.ink, CO = T.coral, MM = 96 / 25.4, CM = MM * 10;
const PAGES = {};
/** a draw that can run into a dead end is begun again */
const again = (f) => { for (let i = 0; ; i++) try { return f(); } catch (e) { if (i > 30) throw e; } };
const mid = (html, st = '') => `<div style="display:flex;align-items:center;justify-content:center;line-height:0;${st}">${html}</div>`;
const w800 = (s, fs = 18, st = '') => { page().printed.push(s); return `<span data-dm-box style="font-weight:800;font-size:${fs}px;line-height:${fs + 7}px;${st}">${K.esc(K.tie(s))}</span>`; };

/* ------------------------------------------------------------------ G1-910: everything at real size */
const inner = (s) => s.replace(/^<svg[^>]*>|<\/svg>$/g, '');
const THINGS = [['bånd', 'båndet', (w) => `<rect width="${w}" height="16" rx="2" fill="#8E6CC5" stroke="${INK}" stroke-width="1.6"/>`], ['blyant', 'blyanten', (w) => `<path d="M0 0 H${w - 16} L${w} 8 L${w - 16} 16 H0 Z" fill="#F4C542" stroke="${INK}" stroke-width="1.6" stroke-linejoin="round"/><path d="M${w - 6} 5 L${w} 8 L${w - 6} 11 Z" fill="${INK}"/>`], ['pind', 'pinden', (w) => `<rect y="3" width="${w}" height="10" rx="5" fill="#9A6A3E" stroke="${INK}" stroke-width="1.6"/>`], ['orm', 'ormen', (w) => `<rect y="3" width="${w}" height="11" rx="5.5" fill="#E79A9A" stroke="${INK}" stroke-width="1.6"/><circle cx="${w - 8}" cy="7" r="1.8" fill="${INK}"/>`], ['snor', 'snoren', (w) => `<rect y="5" width="${w}" height="6" rx="3" fill="#5FA35A" stroke="${INK}" stroke-width="1.4"/>`]];
/** a ruler of n cm at real size that goes on 4 mm behind its last number (0 lies at x = 8, as in the shared one) */
const rulerFi = (n) => { const w = n * CM + 8 + 4 * MM, l = (x, y) => `<path d="M${x.toFixed(2)} 1 V${y}" stroke="${INK}" stroke-width="${y > 9 ? 1.6 : 0.8}"/>`; let b = `<rect x="1" y="1" width="${w - 2}" height="32" rx="3" fill="#FBF3DD" stroke="#B4752A" stroke-width="1.6"/>`; for (let i = 0; i <= n; i++) { b += l(8 + i * CM, 13) + tx((8 + i * CM).toFixed(2), 28.5, i, 13, { b: 700 }); if (i < n) for (let k = 1; k < 10; k++) b += l(8 + i * CM + k * MM, k === 5 ? 9 : 6); } return b; };
/** a thing of cm lying on a ruler of n cm, beginning at from */
const onRuler = (t, cm, n, from = 0) => svg(n * CM + 26, 60, `<g transform="translate(${9 + from * CM} 3)">${t[2](cm * CM)}</g><g transform="translate(1 24)">${rulerFi(n)}</g>`, { attr: ` data-dm-cm="${cm}" data-dm-from="${from}"` });
const seg = (cm, o = {}) => D.segment(cm * 10, { ang: o.ang || 0, labs: o.labs, c: o.c }).replace('<svg', `<svg data-dm-seg="${cm}"`);
const startDot = (cm, w) => svg(w, 36, `<path d="M10 10 V26" stroke="${INK}" stroke-width="2.6"/><circle cx="10" cy="18" r="3.6" fill="${CO}"/>`, { attr: ` data-dm-todraw="${cm}"` });
PAGES['G1-910'] = {
  mode: 'centimeter', title: 'Centimeter: mål og tegn med lineal',
  how: {
    1: 'Nullet på linealen skal ligge ved den ene ende af tingen. Barnet læser det tal, hvor tingen slutter, og skriver det. Så tegner barnet linjestykker med lineal og begynder ved den orange prik.',
    2: 'Barnet måler linjestykkerne med sin egen lineal og tegner så nye. Vis, hvordan man holder linealen fast med den anden hånd.',
    3: 'Her begynder tingen ikke ved nul. Barnet tæller, hvor mange centimeter der er fra begyndelsen til slutningen. Så måler barnet sneglens vej i tre stykker og tegner et linjestykke, der er lige så langt som hele vejen.',
  },
  need: 'En lineal med nul og en spids blyant.',
  know: 'Print siden i 100 %, ikke »tilpas til siden«. Så er en centimeter på papiret en rigtig centimeter. Et linjestykke er en lige streg med to ender. Et par millimeter fra eller til gør ikke noget.',
  talk: { 1: 'Hvorfor begynder man at måle ved nul?', 2: 'Hvor bred er din finger? Er den cirka én centimeter?', 3: 'Kan man måle med en lineal, der er knækket? Hvordan?' },
  fn(lv) {
    if (lv === 1) {
      const L = deal(THINGS, 4, 'ting'), N = walk(grid2(3, 13, 0, 0), 4, 'laengde').map((x) => x[0]), P2 = walk(grid2(4, 14, 0, 0), 3, 'streg').map((x) => x[0]);
      return { html: [
        part('Hvor mange centimeter lang er tingen? Læs af på linealen.', () => L.map((t, i) => { const l = lab(i); note(`${t[1]} ${N[i]} cm`); return card(`${l}${onRuler(t, N[i], 13)}<span style="flex:1"></span>${box(String(N[i]), { w: 48, h: 40, fact: { t: 'cm', n: N[i] } })}${w800('cm')}`, { h: 84 }); }), { gap: 8 }),
        part('Tegn linjestykket med lineal. Begynd ved den orange prik.', () => P2.map((n, i) => { const l = lab(i); note(`${n} cm`); return card(`${l}${w800(`${n} cm`, 19, 'width:64px')}<div data-dm-draw="1" style="line-height:0">${startDot(n, 530)}</div>`, { h: 62 }); })),
      ] };
    }
    if (lv === 2) {
      const N = many(6, () => ri(3, 13)), a = N.slice(0, 4), b = N.slice(4), m = ri(3, 8), d = ri(2, 4), sh = yesNo(1, 'pit')[0], tot = sh ? m + d : m - d > 1 ? m - d : m + d, longer = tot > m;
      const col2 = a.slice().sort((x, y) => x - y), ordr = mix([0, 1, 2, 3]);
      return { html: [
        part('Mål linjestykkerne, og skriv, hvor lange de er.', () => ordr.map((j, i) => { const l = lab(i), n = col2[j]; note(`${n} cm`); return card(`${l}<div style="line-height:0;padding-left:${ri(0, Math.floor((13 - n) * 8))}px">${seg(n)}</div><span style="flex:1"></span>${box(String(n), { w: 48, h: 40, fact: { t: 'cm', n } })}${w800('cm')}`, { h: 60 }); })),
        part('Tegn linjestykket med lineal.', () => b.map((n, i) => { const l = lab(i); note(`${n} cm`); return card(`${l}${w800(`${n} cm`, 19, 'width:64px')}<div data-dm-draw="1" style="line-height:0">${startDot(n, 550)}</div>`, { h: 60 }); })),
        part(`Mål linjestykket. Tegn et linjestykke under det, der er ${Math.abs(tot - m)} cm ${longer ? 'længere' : 'kortere'}.`, () => { note(`linjestykket er ${m} cm, det nye er ${tot} cm`); return card(`<div style="display:flex;flex-direction:column;gap:10px" data-dm-fact='${JSON.stringify({ t: 'longer', m, tot })}'><div style="line-height:0">${seg(m)}</div><div data-dm-draw="1" style="line-height:0">${startDot(tot, 600)}</div></div>`, { h: 104 }); }),
      ] };
    }
    const L = deal(THINGS, 3, 'ting'), S = many(3, () => { const f = ri(1, 4), n = ri(3, 8); return f + n <= 12 ? [f, n] : null; }, (x) => ['n' + x[1], 'e' + (x[0] + x[1])]), R = until(() => { const r = [ri(2, 6), ri(2, 6), ri(2, 5)], s = r[0] + r[1] + r[2]; return new Set(r).size === 3 && s <= 14 ? [...r, s] : null; }), who = deal(KIDS, 1, 'k')[0];
    const pth = (() => { const a = 34 * Math.PI / 180, dirs = [a * 0.8, -a * 0.75, a * 0.6]; let x = 0, y = 0; const P = [[0, 0]]; R.slice(0, 3).forEach((c, i) => { x += c * CM * Math.cos(dirs[i]); y -= c * CM * Math.sin(dirs[i]); P.push([x, y]); }); const mnY = Math.min(...P.map((p) => p[1])), mxY = Math.max(...P.map((p) => p[1])), w = x + 24, h = mxY - mnY + 24, Q = P.map(([a1, b1]) => [a1 + 12, b1 - mnY + 12]); return svg(w, h, `<polyline points="${Q.map((p) => p.map((z) => z.toFixed(1)).join(',')).join(' ')}" fill="none" stroke="${CO}" stroke-width="2.6"/>` + Q.map(([a1, b1]) => `<circle cx="${a1.toFixed(1)}" cy="${b1.toFixed(1)}" r="3.6" fill="${INK}"/>`).join(''), { attr: ` data-dm-route="${R.slice(0, 3).join()}"` }); })();
    return { html: [
      part('Tingen begynder ikke ved nul. Hvor lang er den?', () => L.map((t, i) => { const l = lab(i), [f, n] = S[i]; note(`${n} cm`); return card(`${l}${onRuler(t, n, 13, f)}<span style="flex:1"></span>${box(String(n), { w: 48, h: 40, fact: { t: 'cm', n } })}${w800('cm')}`, { h: 68, st: 'padding-top:4px;padding-bottom:4px' }); }), { gap: 7 }),
      part('Mål de tre stykker af sneglens vej. Hvor lang er vejen i alt?', () => { note(`${R[0]} + ${R[1]} + ${R[2]} = ${R[3]} cm`); return card(`${mid(pic('forest creatures/snail', 46))}${mid(pth, 'flex:1')}`, { h: 124 }) + `<div style="display:flex;align-items:center;gap:8px;margin-top:9px">${eq(`[${R[0]}] + [${R[1]}] + [${R[2]}] = [${R[3]}]`, { nokey: 1 })}${w800('cm')}</div>`; }),
      part('Tegn et linjestykke, der er lige så langt som hele vejen.', () => { note(`${R[3]} cm`); return card(`<div data-dm-draw="1" style="line-height:0">${startDot(R[3], 630)}</div>`, { h: 52 }); }),
      part('Hvor langt er linjestykket?', () => { const [f, e] = { 2: [2, 9], 3: [3, 9], 4: [2, 8], 5: [3, 13] }[page().v] || [1, R[1] + 5], n = e - f; note(`${n} cm`); return card(`${text(`${who} lagde linealen, så linjestykket begyndte ved ${f}. Det sluttede ved ${e}.`, { w: 470 })}<span style="flex:1"></span>` + [box(String(n), { w: 60, h: 42, fact: { t: 'const', n } }), w800('cm')].join(''), { h: 66 }); }),
    ] };
  },
};

/* ------------------------------------------------------------------ G1-909: [picture, name, how long about, two lengths that cannot be, the question, is it longer than 1 m] */
const LEN = [
  ['classroom/pencil', 'blyant', '15 cm', ['15 m', '1 m'], 'Hvor lang er en blyant?', 0], ['around the house/door', 'dør', '2 m', ['2 cm', '20 cm'], 'Hvor høj er en dør?', 1], ['vehicles/bus', 'bus', '12 m', ['12 cm', '1 m'], 'Hvor lang er en bus?', 1], ['kitchen tools/spoon', 'ske', '18 cm', ['18 m', '1 m'], 'Hvor lang er en ske?', 0], ['around the house/toothbrush', 'tandbørste', '17 cm', ['17 m', '2 m'], 'Hvor lang er en tandbørste?', 0],
  ['sachunterricht/bjork', 'birketræ', '15 m', ['15 cm', '1 m'], 'Hvor højt er et stort birketræ?', 1], ['around the house/bed', 'seng', '2 m', ['2 cm', '20 m'], 'Hvor lang er en seng?', 1], ['vehicles/car', 'bil', '4 m', ['4 cm', '40 cm'], 'Hvor lang er en bil?', 1], ['forest creatures/ant', 'myre', '1 cm', ['1 m', '30 cm'], 'Hvor lang er en myre?', 0],
  ['classroom/book', 'bog', '25 cm', ['25 m', '2 m'], 'Hvor lang er en bog?', 0], ['classroom/scissors', 'saks', '14 cm', ['14 m', '2 m'], 'Hvor lang er en saks?', 0], ['fruits/banana', 'banan', '20 cm', ['20 m', '2 m'], 'Hvor lang er en banan?', 0], ['vegetables/carrot', 'gulerod', '16 cm', ['16 m', '1 m'], 'Hvor lang er en gulerod?', 0], ['classroom/crayon', 'farvekridt', '9 cm', ['9 m', '1 m'], 'Hvor langt er et farvekridt?', 0],
  ['vegetables/cucumber', 'agurk', '30 cm', ['30 m', '2 cm'], 'Hvor lang er en agurk?', 0], ['kitchen tools/fork', 'gaffel', '19 cm', ['19 m', '2 m'], 'Hvor lang er en gaffel?', 0], ['fruits/apple', 'æble', '8 cm', ['8 m', '1 m'], 'Hvor bredt er et æble?', 0], ['accessories/sock', 'sok', '20 cm', ['20 m', '2 m'], 'Hvor lang er en sok?', 0],
  ['vehicles/airplane', 'fly', '40 m', ['40 cm', '1 m'], 'Hvor langt er et stort fly?', 1], ['farm animals/cow', 'ko', '2 m', ['2 cm', '20 cm'], 'Hvor lang er en ko?', 1], ['around the house/sofa', 'sofa', '2 m', ['2 cm', '20 m'], 'Hvor lang er en sofa?', 1],
  ['zoo animals/giraffe', 'giraf', '5 m', ['5 cm', '50 cm'], 'Hvor høj er en giraf?', 1], ['zoo animals/elephant', 'elefant', '3 m', ['3 cm', '30 cm'], 'Hvor høj er en elefant?', 1], ['vehicles/tractor', 'traktor', '4 m', ['4 cm', '40 cm'], 'Hvor lang er en traktor?', 1], ['miscellaneous/house', 'hus', '8 m', ['8 cm', '80 cm'], 'Hvor højt er et hus?', 1],
];
/** a metre stick with 0, 50 and 100 only, and a thing of about cm lying under it */
const STUFF = { stok: ['stokken', '#9A6A3E', 13], baand: ['båndet', '#8E6CC5', 16], plade: ['brættet', '#D8B98A', 22], snor: ['snoren', '#5FA35A', 7] };
const metre = (k, cm) => { const L = 300, X = (n) => 8 + n * L / 100, [, c, h] = STUFF[k]; return svg(L + 20, 68, `<rect x="8" y="2" width="${L}" height="32" rx="3" fill="#FBF3DD" stroke="#B4752A" stroke-width="1.8"/>` + [0, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100].map((n) => `<path d="M${X(n)} 2 V${n % 50 ? 9 : 14}" stroke="${INK}" stroke-width="${n % 50 ? 1.2 : 2}"/>`).join('') + [[0, 18], [50, X(50)], [100, L - 10]].map(([n, x]) => tx(x, 30, n, 14)).join('') + `<rect x="8" y="${54 - h / 2}" width="${cm * L / 100}" height="${h}" rx="3" fill="${c}" stroke="${INK}" stroke-width="2"/>`, { attr: ` data-dm-metre="${cm}"` }); };
/** task 3 of level 3: [the jumps in cm, short to long, how they are written, their order on the page, the children]: the centimetres are not always the shortest */
const SPRING = { 2: [[100, 110, 120], ['1 m', '110 cm', '1 m og 20 cm'], [1, 2, 0], [0, 2, 4]], 4: [[90, 105, 120], ['90 cm', '1 m og 5 cm', '120 cm'], [0, 1, 2], [5, 3, 0]], 5: [[100, 110, 130], ['1 m', '1 m og 10 cm', '130 cm'], [0, 2, 1]] };
PAGES['G1-909'] = {
  mode: 'en-meter', title: 'En meter: hvad er kortere, hvad er længere?',
  how: {
    1: 'Vis først en meterstok: Så langt er der cirka fra gulvet til dørhåndtaget. Barnet gætter, om tingen er kortere eller længere end en meter i virkeligheden, og sætter ring om svaret. Gå så på jagt i klassen med meterstokken.',
    2: 'Barnet tænker over, hvor lang tingen er i virkeligheden, og sætter ring om det mål, der kan passe. Til sidst måler barnet selv tre ting: først gættet, så målebåndet.',
    3: 'Stokken på billedet er en meter. Barnet ser, hvor langt den anden ting når, og gætter. Så sammenligner barnet mål i meter og centimeter. Hjælp ved at sige: En meter er 100 centimeter.',
  },
  need: 'En meterstok eller et målebånd og en lineal.',
  know: '1 m = 100 cm. Der er ikke punktum efter m og cm. En dør er cirka 2 m høj, og en blyant er cirka 15 cm lang.',
  talk: { 1: 'Hvad vil du ikke måle med en lineal? Hvorfor?', 2: 'Hvor høj er du? Er du højere end en meter?', 3: 'Hvor mange stykker på 10 cm er der plads til på en meter?' },
  fn(lv) {
    const know = look(text('1 meter = 100 centimeter', { fs: 19 }) + text('1 m = 100 cm', { fs: 19 }), 48, { gap: 60 });
    if (lv === 1) {
      const n = pick([2, 3, 4]), O = mix([...deal(LEN.filter((x) => !x[5]), n, 'kort'), ...deal(LEN.filter((x) => x[5]), 6 - n, 'lang')]);
      return { html: [know,
        part('Gæt: Er tingen kortere eller længere end 1 meter i virkeligheden?', () => cols(O.map((x, i) => card(`${lab(i)}${pic(x[0], 82)}<div style="display:flex;flex-direction:column;gap:9px;flex:1">${text(x[4].replace(/^Hvor .*? er /, '').replace('?', ''), {})}${choice(['kortere', 'længere'], x[5] ? 'længere' : 'kortere', { fs: 17, gap: 8, fact: { t: 'metre1', w: x[1] } })}</div>`, { h: 104 })), 2)),
        part('Find ting i klassen. Gæt først, og mål så. Tegn eller skriv dem.', () => { const H = ['kortere end 1 m', 'cirka 1 m', 'længere end 1 m']; note('barnets egne fund'); return cols(H.map((s) => col([w800(s, 17), draw(216, 140)], 5)), 3); }),
      ] };
    }
    if (lv === 2) {
      const Q = deal(LEN, 4, 'maal'), at = spots(4, 3), own = deal(['bordets højde', 'stolens højde', 'dørens bredde', 'bogens højde', 'bordets længde', 'taskens højde'], 3, 'egen');
      return { html: [know,
        part('Hvilket mål kan passe? Sæt ring om det.', () => Q.map((x, i) => card(`${lab(i)}${pic(x[0], 66)}${text(x[4], { w: 246 })}<span style="flex:1"></span>${choice(seat(x[2], mix(x[3]), at[i]), x[2], { minW: 72, fs: 19, gap: 8, fact: { t: 'long', w: x[1] } })}`, { h: 84 }))),
        part('Gæt først. Mål så med et målebånd.', () => { note('barnets egne mål'); K.page().printed.push('Mit gæt', 'Jeg målte'); return `<div data-dm-own="1" style="display:flex;flex-direction:column;gap:8px"><div style="display:flex;font-weight:800;font-size:16px;line-height:20px"><span style="width:290px"></span><span style="width:160px">Mit gæt</span><span>Jeg målte</span></div>${own.map((s) => `<div style="display:flex;align-items:center;gap:8px"><span style="width:282px;font-weight:700;font-size:18px;line-height:24px">${up(s)}</span>${box(null, { w: 84, h: 42 })}<span style="width:60px;font-weight:700;font-size:18px">cm</span>${box(null, { w: 84, h: 42 })}<span style="font-weight:700;font-size:18px">cm</span></div>`).join('')}</div>`; }),
      ] };
    }
    const S = many(3, () => { const c = ri(1, 9) * 10; return c === 50 ? null : [c]; }, (x) => ['c' + x[0]]), ks = deal(Object.keys(STUFF), 3, 'stof'), at = spots(3, 3), wr = (c) => { const o = [20, 40, 60, 80, 10, 90, 30, 70].filter((x) => Math.abs(x - c) >= 30); return until(() => { const m = mix(o).slice(0, 2); return Math.abs(m[0] - m[1]) >= 20 ? m : null; }); };
    const cmp = many(4, (i) => { const m = i === 0 ? 2 : 1; return [m, i === 0 ? ri(11, 18) * 10 : i === 1 ? ri(2, 9) * 10 : ri(11, 15) * 10]; }, (x) => ['c' + x[1]]), C = mix(cmp), ca = spots(4, 2);
    const nm = deal([0, 1, 2, 3, 4, 5, 6, 7], 3, 'barn'), J0 = [ri(6, 9) * 10, 100, 100 + ri(1, 3) * 10], O0 = mix([0, 1, 2]), sp = SPRING[page().v], J = sp ? sp[0] : J0, jt = sp ? sp[1] : [`${J[0]} cm`, '1 m', `1 m og ${J[2] - 100} cm`], O = sp ? sp[2] : O0; if (sp && sp[3]) nm.splice(0, 3, ...sp[3]);
    return { html: [know,
      part('Stokken øverst er 1 meter. Hvor lang er tingen under den? Gæt.', () => S.map(([c], i) => card(`${lab(i)}${metre(ks[i], c)}<span style="flex:1"></span>${choice(seat(c, wr(c), at[i]).map((x) => `${x} cm`), `${c} cm`, { nw: 1, gap: 6, fs: 16, minW: 74, fact: { t: 'stick', c } })}`, { h: 92 }))),
      part('Hvad er længst? Sæt ring om det.', () => cols(C.map(([m, c], i) => { const a = `${m} m`, b = `${c} cm`, r = m * 100 > c ? a : b; return card(lab(i) + `<span style="flex:1"></span>` + choice(seat(r, [r === a ? b : a], ca[i]), r, { fs: 21, gap: 22, minW: 92, fact: { t: 'longest' } }) + `<span style="flex:1"></span>`, { h: 60 }); }), 2)),
      part('Længdespring: Skriv 1 ved det længste spring, så 2 og 3.', () => cols(O.map((j, i) => { const l = lab(i), n = KIDS[nm[i]]; note(`${n} ${3 - j}`); return card(`${l}<div style="display:flex;flex-direction:column;flex:1;gap:2px;white-space:nowrap">${w800(n, 17)}${w800(jt[j], 17)}</div>${box(String(3 - j), { w: 44, h: 44, round: 1, fact: { t: 'rank', v: J[j], all: J } })}`, { h: 68 }); }), 3)),
    ] };
  },
};

/* ------------------------------------------------------------------ G1-911: weights in grams (about) */
const WT = { blad: ['spring/leaf', 'blad', 'bladet', 1, 1], terning: ['toys/dice', 'terning', 'terningen', 5, 0], blyant: ['classroom/pencil', 'blyant', 'blyanten', 6, 0], sok: ['accessories/sock', 'sok', 'sokken', 30, 0], gulerod: ['vegetables/carrot', 'gulerod', 'guleroden', 80, 0], aeble: ['fruits/apple', 'æble', 'æblet', 160, 1], bog: ['classroom/book', 'bog', 'bogen', 500, 0], hammer: ['tools/hammer', 'hammer', 'hammeren', 700, 0], graeskar: ['vegetables/pumpkin', 'græskar', 'græskarret', 3500, 1], rygsaek: ['camping/backpack', 'rygsæk', 'rygsækken', 4000, 0], bold: ['toys/ball', 'bold', 'bolden', 450, 0], appelsin: ['fruits/orange', 'appelsin', 'appelsinen', 170, 0], farvekridt: ['classroom/crayon', 'farvekridt', 'farvekridtet', 6, 1] };
/** different things that weigh the same: the scale has to be read, the pictures do not give it away */
const EQUAL = [['bog', 'bold'], ['aeble', 'appelsin'], ['terning', 'blyant'], ['blyant', 'farvekridt'], ['terning', 'farvekridt']];
const bal = (l, r, t, w = 250, h = 118) => { const g = (x) => (x === null ? null : typeof x === 'string' ? WT[x][0] : x); return A.weeg(g(l), g(r), t, { w, h }).replace('<svg', `<svg data-dm-bal="${[l, r].map((x) => (x && x.cubes ? 'k' + x.cubes : x)).join('|')}|${t}"`); };
/** the pairs of different things of one weight that stand on this page */
const twinOnly = (twin, kind, same) => (twin < 0 ? same : [same[1]]);
const REL3 = (a) => ['tungere end', 'lettere end', WT[a][4] ? 'lige så tungt som' : 'lige så tung som'];
PAGES['G1-911'] = {
  mode: 'tungere-lettere', title: 'Tungere, lettere eller lige tung?',
  how: {
    1: 'Tag først to rigtige ting i hænderne, og gæt, hvilken der er tungest. På vægten går skålen med den tungeste ting ned. Står vægten lige, er tingene lige tunge. Barnet sætter ring om de ord, der gør sætningen rigtig.',
    2: 'To vægte fortæller om tre ting. Barnet finder rækkefølgen og skriver 1 ved den tungeste, 2 ved den midterste og 3 ved den letteste.',
    3: 'Vægten står lige, når det i de to skåle vejer lige meget. Barnet tæller klodserne og finder forskellen. Nederst finder barnet ud af, hvor mange klodser der skal lægges til.',
  },
  need: 'En skålvægt eller en bøjle med to poser og klodser, der er lige store.',
  talk: { 1: 'Kan en lille ting være tungere end en stor? Find sådan to ting.', 2: 'Behøver du at veje den første og den sidste ting mod hinanden? Hvorfor ikke?', 3: 'Hvad sker der med vægten, hvis du tager én klods fra begge skåle?' },
  fn(lv) {
    const ks = Object.keys(WT), heavier = (a, b) => WT[a][3] >= WT[b][3] * 5;
    if (lv === 1) {
      const kind = mix([0, 1, 2, 0, 1, 2]), twin = page().v % 2 ? -1 : kind.indexOf(2), same = until(() => { const s = deal(EQUAL, 2, 'ens').map((x) => (pick([0, 1]) ? x : x.slice().reverse())); return s[0][0] !== s[1][0] && s[0][1] !== s[1][1] ? s : null; }), used = twinOnly(twin, kind, same), Q = many(6, (i) => { const a = pick(ks), b = pick(ks); if (kind[i] === 2) return i === twin ? (a === b && !used.flat().includes(a) ? [a, a, 2] : null) : [...same[kind.indexOf(2) === i ? 0 : 1], 2]; if (a === b || used.some((s) => s[0] === a || s[1] === b)) return null; return (kind[i] ? heavier(b, a) : heavier(a, b)) ? [a, b, kind[i]] : null; }, (x) => [x[0] + 'l', x[1] + 'r']), at = spots(6, 2);
      return { html: [part('Se på vægten. Sæt ring om de ord, der passer.', () => cols(Q.map(([a, b, k], i) => { const l = lab(i), R3 = REL3(a), r = R3[k], w = pick(R3.filter((x) => x !== r)), side = (s) => `${WT[a][4] ? 'Det' : 'Den'} ${s} ${WT[a][1]}`; return card(`<div style="display:flex;flex-direction:column;gap:5px;width:100%;align-items:center"><div style="display:flex;width:100%">${l}${mid(bal(a, b, [-1, 1, 0][k], 216, 91), 'flex:1')}</div><div style="display:flex;align-items:center;gap:8px;width:100%;justify-content:center">${pic(WT[a][0], 40)}${w800(a === b ? `${side('venstre')} er` : `${up(WT[a][2])} er`, a === b ? 16 : 17)}</div>${choice(seat(r, [w], at[i]), r, { fs: 16, gap: 8, fact: { t: 'rel', a, b } })}<div style="display:flex;align-items:center;gap:8px">${w800(a === b ? `${WT[a][4] ? 'det' : 'den'} højre ${WT[a][1]}.` : `${WT[b][2]}.`, 17)}</div></div>`, { h: 208 }); }), 2))] };
    }
    if (lv === 2) {
      const TR = many(3, () => { const t = mix(ks).slice(0, 3).sort((a, b) => WT[b][3] - WT[a][3]); return heavier(t[0], t[1]) && heavier(t[1], t[2]) ? t : null; }, (t) => t.join()); if (new Set(TR.map((t) => t[0])).size === 1) TR[2] = TR[0][0] === 'hammer' ? ['bog', 'gulerod', 'farvekridt'] : ['hammer', 'sok', 'blyant'];
      return { html: [part('Skriv 1 ved den tungeste, 2 ved den midterste og 3 ved den letteste.', () => TR.map((t, i) => { const l = lab(i), f = yesNo(2, 'p' + i), pr = mix([[t[0], t[1]], [t[1], t[2]]]), O = mix(t); note(`1 ${WT[t[0]][1]}, 2 ${WT[t[1]][1]}, 3 ${WT[t[2]][1]}`); return card(`${l}<div style="display:flex;flex-direction:column;gap:6px;align-items:center;flex:1"><div style="display:flex;gap:16px;line-height:0">${pr.map(([h, q], j) => (f[j] ? bal(h, q, -1, 262, 118) : bal(q, h, 1, 262, 118))).join('')}</div><div data-dm-fact='${JSON.stringify({ t: 'order', o: O })}' style="display:flex;gap:26px">${O.map((x) => `<span style="display:flex;align-items:center;gap:8px">${pic(WT[x][0], 50)}${w800(WT[x][1], 16)}${box(String(t.indexOf(x) + 1), { w: 44, h: 44, round: 1 })}</span>`).join('')}</div></div>`, { h: 208 }); }))] };
    }
    const CUB = [['aeble', 'gulerod', 'blyant'], ['bog', 'aeble', 'sok'], ['hammer', 'bog', 'aeble'], ['bog', 'gulerod', 'aeble'], ['rygsaek', 'hammer', 'bog'], ['aeble', 'sok', 'gulerod']], t3 = deal(CUB, 1, 'k')[0].slice().sort((a, b) => WT[a][3] - WT[b][3]), n3 = many(3, () => ri(2, 9)).sort((a, b) => a - b), O = mix([0, 1, 2]);
    const Ad = many(2, () => { const l = ri(5, 9), r = ri(2, 7); return l - r >= 2 && l - r <= 5 ? [l, r] : null; }, (x) => ['d' + (x[0] - x[1]), 'l' + x[0]]);
    const big = page().v % 2;
    return { html: [
      part('Hvor mange klodser vejer tingen? Skriv tallet.', () => cols(O.map((j, i) => { const l = lab(i); note(`${WT[t3[j]][1]} ${n3[j]}`); return card(`<div style="display:flex;flex-direction:column;gap:10px;align-items:center;width:100%"><div style="width:100%">${l}</div>${bal(t3[j], { cubes: n3[j] }, 0, 200, 96)}<div style="display:flex;align-items:center;gap:8px">${w800(WT[t3[j]][1], 17)}${box(String(n3[j]), { w: 50, h: 42, fact: { t: 'cub' } })}</div></div>`, { h: 206 }); }), 3)),
      part('Sammenlign to af tingene fra opgave 1.', () => { const [p, q] = big ? [2, 0] : pick([[2, 1], [1, 0], [2, 0]].filter(([x, y]) => n3[x] - n3[y] > 1)); note(`${n3[p]} − ${n3[q]} = ${n3[p] - n3[q]}`); return card(`${text(`Hvor mange klodser tungere er ${WT[t3[p]][2]} end ${WT[t3[q]][2]}?`, { w: 520 })}<span style="flex:1"></span>${box(String(n3[p] - n3[q]), { w: 56, h: 44, fact: { t: 'const', n: n3[p] - n3[q] } })}`, { h: 66 }); }),
      part('Hvor mange klodser skal du lægge i højre skål, så vægten står lige?', () => cols(Ad.map(([l0, r0], i) => { const l = lab(i); note(String(l0 - r0)); return card(`${l}${mid(bal({ cubes: l0 }, { cubes: r0 }, -1, 196, 100), 'flex:1')}${box(String(l0 - r0), { w: 52, h: 48, fact: { t: 'add', l: l0, r: r0 } })}`, { h: 138 }); }), 2)),
      part('Tegn to ting: en tung og en let.', () => { note('barnets egne tegninger'); return row([w800('tung', 17), draw(226, 92), w800('let', 17), draw(226, 92)], 12); }),
    ] };
  },
};

/* ------------------------------------------------------------------ G1-912 */
const M5 = [1, 2, 5, 10, 20];
const mny = (l, s = 1) => `<div data-dm-purse="${l.join()}" style="display:flex;flex-wrap:wrap;gap:5px;align-items:center;justify-content:center;line-height:0">${l.map((v) => krone(v, s)).join('')}</div>`;
/** every purse of two to four coins, 20 kroner at most */
const PURSE = (() => { const L = [], go = (l, i) => { if (l.length > 1 && l.reduce((a, b) => a + b, 0) <= 22) L.push(l); if (l.length < 4) for (let k = i; k < 5; k++) go([...l, [20, 10, 5, 2, 1][k]], k); }; go([], 0); return L; })();
const least = (v) => { const out = []; for (const m of [20, 10, 5, 2, 1]) while (v >= m) { out.push(m); v -= m; } return out; };
const plus = (l) => `${l.join(' + ')}`;
/** fix round, level 1: other sums and other ways in copies 2 to 5; s = the scale of ALL the money of the page (four coins side by side need a little less) */
const BELOEB = {
  2: { s: 0.45, ways: { 50: [20, 10, 10, 10] }, sets: { 0: [[5, 2, 2], [5, 2, 1, 1], [5, 2, 1], [5, 5]], 1: [[10, 2], [10, 2, 1], [10, 5], [5, 5, 2, 1]] } },
  3: { s: 0.45, ways: { 20: [5, 5, 5, 5] }, sets: { 0: [[5, 2], [5, 2, 1], [5, 2, 2], [2, 2, 2, 2]] } },
  4: { s: 0.43, ways: { 50: [20, 20, 5, 5], 20: [10, 10], 10: [5, 2, 1, 1, 1] }, sets: { 1: [[10, 5, 1], [10, 5], [10, 2, 2, 2], [10, 5, 2]] } },
  5: { s: 0.45, ways: { 50: [20, 10, 10, 10], 5: [1, 1, 1, 1, 1] } },
};
PAGES['G1-912'] = {
  mode: 'samme-beloeb', title: 'Samme beløb på flere måder',
  how: {
    1: 'Læg først rigtige penge eller legepenge på bordet. Barnet tæller pengene sammen, den største mønt først, og finder dem, der giver det samme beløb.',
    2: 'Barnet laver det samme beløb på to forskellige måder. Mønterne tegnes som cirkler med tallet i. Så finder barnet den rude, hvor beløbet ikke passer.',
    3: 'Barnet veksler: Hvor mange små giver det samme som den store? Så betaler barnet med så få mønter som muligt og finder til sidst flere måder at betale det samme beløb på.',
  },
  need: { 1: 'Legepenge: enkroner, tokroner, femkroner, tikroner, tyvekroner og halvtredskronesedler.', 2: 'Legepenge: enkroner, tokroner, femkroner og tikroner.', 3: 'Legepenge: mønter fra 1 til 20 kroner og sedler på 50 og 100 kroner.' },
  know: 'Der findes mønter på 50 øre og på 1, 2, 5, 10 og 20 kroner. Den mindste seddel er på 50 kroner. Femkronen er større end tikronen, men den er mindre værd.',
  talk: { 1: 'Hvad er mest: tre tokroner eller én femkrone?', 2: 'Hvem fandt en anden måde end dig?', 3: 'Hvornår er det godt at have små mønter?' },
  fn(lv) {
    if (lv === 1) {
      const F50 = [[[20, 20, 10], [20, 10, 10, 10]], [[20, 20, 5], [20, 10, 10], [20, 20, 20], [20, 10, 5]]], fits = (l) => l.reduce((a, b) => a + { 20: 36.5, 10: 31.6, 5: 38.6, 2: 33.2, 1: 27.4 }[b], 5 * (l.length - 1)) <= 150, sums = (s) => PURSE.filter((l) => TOTAL(l) === s && fits(l)), sums3 = (s) => sums(s).filter((l) => l.length < 4), Q = mix([5, 10, 20, 50]), at = spots(4, 3);
      const sets = many(2, () => { const s = ri(7, 18), two = mix(sums3(s)).slice(0, 2), o = many(2, () => { const t = s + pick([-3, -2, -1, 1, 2, 3]); return sums3(t).length ? [t] : null; }, (x) => ['t' + x[0]]); if (two.length < 2 || two[0].length + two[1].length > 7) return null; return [s, mix([[...two[0]], [...two[1]]].map((l) => [l, 1]).concat(o.map(([t]) => [pick(sums3(t)), 0])))]; }, (x) => ['s' + x[0]]), my = BELOEB[page().v] || {}, ks = my.s || 0.52; Object.entries(my.sets || {}).forEach(([i, L]) => { const T4 = L.map(TOTAL), s = T4.find((x, j) => T4.indexOf(x) !== j); sets[i] = [s, L.map((l) => [l, TOTAL(l) === s ? 1 : 0])]; });
      return { html: [
        part('Hvilke penge giver det samme beløb? Sæt ring om dem.', () => Q.map((v, i) => { const l = lab(i), r0 = v === 50 ? pick(F50[0]) : pick(sums(v).filter((p) => p.length < 5)), r = (my.ways || {})[v] || r0, w = v === 50 ? mix(F50[1]).slice(0, 2) : until(() => { const o = mix(PURSE.filter((p) => { const d = TOTAL(p) - v; return d && Math.abs(d) <= (v === 5 ? 2 : 3) && p.length <= 4 && !p.includes(v) && fits(p); })).slice(0, 2); return TOTAL(o[0]) !== TOTAL(o[1]) ? o : null; }); return card(`${l}${mid(krone(v, ks), 'width:76px')}<span style="font-weight:800;font-size:26px">=</span>${pics(seat(r, w, at[i]).map((p) => ({ w: `${TOTAL(p)} kr. (${plus(p)})`, right: p === r, html: mny(p, ks) })), { h: 66, gap: 8, st: 'flex:1', key: `${plus(r)} = ${v} kr.`, fact: { t: 'same$', v } })}`, { h: 86 }); })),
        part('Skriv beløbet i hver rude. Sæt ring om de to, der er lige store.', () => sets.map(([s, l4], i) => { const l = lab(i); return card(`${l}${pics(l4.map(([p, r]) => ({ w: `${TOTAL(p)} kr. (${plus(p)})`, right: !!r, html: colm([`<div style="height:46px;display:flex;align-items:center">${mny(p, ks)}</div>`, flex([box(String(TOTAL(p)), { w: 50, h: 36 }), `<span style="font-weight:700;font-size:17px;line-height:22px">kr.</span>`], 5)], 4) })), { h: 104, gap: 8, st: 'flex:1', key: `${l4.map(([p]) => TOTAL(p)).join(', ')} kr.; lige store: ${s} kr. og ${s} kr.`, fact: { t: 'two$' } })}`, { h: 122 }); })),
      ] };
    }
    if (lv === 2) {
      const V = many(2, () => ri(7, 19)), at = spots(3, 3), C = many(3, () => { const s = ri(6, 20), F = PURSE.filter((l) => l.reduce((a, b) => a + { 20: 36.5, 10: 31.6, 5: 38.6, 2: 33.2, 1: 27.4 }[b], 5 * (l.length - 1)) <= 150), L = F.filter((l) => TOTAL(l) === s), W2 = F.filter((l) => { const d = TOTAL(l) - s; return d && Math.abs(d) <= 2; }); if (L.length < 2 || V.includes(s)) return null; const [a, b] = mix(L); return [s, pick(W2), a, b]; }, (x) => ['s' + x[0]]);
      return { html: [
        part('Vis beløbet på to forskellige måder. Tegn mønterne.', () => V.map((v, i) => { const l = lab(i), L = least(v), o = L.flatMap((x, j) => (j === L.findIndex((y) => y >= 5) ? { 5: [2, 2, 1], 10: [5, 5], 20: [10, 10] }[x] || [x] : [x])); note(`for eksempel ${plus(L)} = ${v} kr. og ${plus(o)} = ${v} kr.`); return row([`<div style="width:86px;display:flex;flex-direction:column;gap:6px">${l}${tag(v, 82)}</div>`, draw(280, 144), draw(280, 144)], 10); })),
        part('Hvor passer beløbet ikke? Sæt ring om den rude.', () => C.map(([s, w, a, b], i) => card(`${lab(i)}${tag(s, 82)}${pics(seat(w, [a, b], at[i]).map((p) => ({ w: `${TOTAL(p)} kr. (${plus(p)})`, right: p === w, html: mny(p, 0.52) })), { h: 84, gap: 10, st: 'flex:1', key: `${plus(w)} = ${TOTAL(w)} kr.`, fact: { t: 'not$', s } })}`, { h: 100 }))),
      ] };
    }
    const V = walk(grid2(3, 19, 0, 0, (v) => least(v).length >= 2 && least(v).length <= 4), 3, 'praecis').map((x) => x[0]).sort((a, b) => ((a % 10 >= 5) === (b % 10 >= 5) ? 0 : (a % 10 >= 5) === (page().v % 2 === 1) ? -1 : 1)), ow = until(() => { const v = ri(11, 19); return !V.includes(v) ? v : null; });
    return { html: [
      part('Hvor mange skal du bruge for at få det samme beløb?', () => cols(mix([[20, 10, 2], [50, 10, 5], [20, 5, 4], [100, 50, 2], [10, 5, 2], [10, 2, 5], [100, 20, 5]].filter((_, i) => ![0, 1, 3].some((d) => (page().v + d) % 7 === i))).map(([a, b, n], i) => { const l = lab(i); note(`${n}`); return card(`${l}${mid(krone(a, 0.72), 'flex:1')}${w800('=', 24)}${box(String(n), { w: 48, h: 46, fact: { t: 'change', a, b } })}${mid(krone(b, 0.72), 'flex:1')}`, { h: 80 }); }), 2)),
      part('Betal præcis med så få mønter som muligt. Skriv, hvor mange. Lad feltet være tomt, hvis du ikke skal bruge mønten.', () => { K.page().printed.push(...[10, 5, 2, 1].map((x) => `${x} kr.`)); return `<div style="display:flex;flex-direction:column;gap:7px"><div style="display:flex;align-items:center;padding-left:140px;line-height:0">${[10, 5, 2, 1].map((x) => `<span style="width:130px;display:flex;justify-content:center">${krone(x, 0.8)}</span>`).join('')}</div>${V.map((v, i) => { const l = lab(i), L = least(v); note(`${plus(L)} = ${v} kr.`); return `<div data-dm-fact='${JSON.stringify({ t: 'least', v })}' style="display:flex;align-items:center"><span style="width:140px;display:flex;align-items:center;gap:8px">${l}${tag(v, 88)}</span>${[10, 5, 2, 1].map((x) => { const n = L.filter((y) => y === x).length; return `<span style="width:130px;text-align:center">${box(n ? String(n) : 'tomt', { w: 58, h: 48 })}</span>`; }).join('')}</div>`; }).join('')}</div>`; }),
      part(`Hvor mange måder kan du finde at betale ${ow} kr. på? Skriv regnestykker.`, () => lines(3, '', `for eksempel ${plus(least(ow))} = ${ow}`, W, 38)),
    ] };
  },
};

/* ------------------------------------------------------------------ G1-671: whole kroner as in the shop of the class or at a loppemarked */
const GOODS = [['toys/ball', 'bold', 6], ['classroom/notebook', 'hæfte', 2], ['classroom/pencil', 'blyant', 1], ['classroom/scissors', 'saks', 4], ['toys/car', 'legetøjsbil', 7], ['classroom/book', 'bog', 12], ['toys/teddy_bear', 'bamse', 15], ['winter/hat', 'hue', 10], ['toys/kite', 'drage', 9], ['toys/boat', 'båd', 8], ['kitchen tools/mug', 'krus', 5], ['toys/dice', 'terning', 1], ['toys/robot', 'robot', 14], ['classroom/glue', 'lim', 3], ['toys/bucket', 'spand', 4], ['toys/dinosaur', 'dinosaur', 11]];
/** fix round: no sum in more than two copies; level 1: place → [thing, coin]; level 3: the five things of task 2 */
const KOEB = { 2: { 1: ['terning', 10], 2: ['spand', 20] }, 4: { 1: ['hæfte', 10], 2: ['båd', 10] }, 5: { 0: ['krus', 20], 1: ['robot', 20], 5: ['blyant', 20] } };
const TO_TING = { 2: ['lim', 'bamse'], 5: ['hue', 'krus'] };
const TYVE = { 4: ['saks', 'bamse', 'terning', 'krus', 'hæfte'], 5: ['dinosaur', 'bog', 'blyant', 'bold', 'båd'] };
const good = (g, px = 66) => colm([pic(g[0], px), tag(g[2], px + 6)], 4);
PAGES['G1-671'] = {
  mode: 'penge-tilbage', title: 'I butikken: betal, og få penge tilbage',
  how: {
    1: 'Leg først butik: Kunden giver en mønt, og ekspedienten giver penge tilbage. Barnet kan tælle op fra prisen til det, der er betalt, eller trække prisen fra.',
    2: 'Barnet køber to ting. Barnet lægger priserne sammen og finder så ud af, hvor mange penge man får tilbage af 20 kroner.',
    3: 'Barnet tjekker, om kunden har fået de rigtige penge tilbage. Så finder barnet to ting, der koster 20 kroner tilsammen, og køber selv ind.',
  },
  need: 'Legepenge, ting og prisskilte til jeres egen butik.',
  know: 'Penge tilbage er dem, man får, når man betaler med mere, end tingen koster. Priserne er som på et loppemarked.',
  talk: { 1: 'Hvordan kan du tjekke, at du har fået de rigtige penge tilbage?', 2: 'Hvad var lettest: at tælle op eller at trække fra?', 3: 'Hvad siger du i butikken, hvis du har fået for få penge tilbage?' },
  fn(lv) {
    const G = GOODS, ch = (n) => `${n}`;
    if (lv === 1) {
      const all = (p, lo, hi) => G.filter((g) => g[2] >= lo && g[2] <= hi).map((g) => [g, p, p - g[2]]), KY = (x) => [x[0][1], 'c' + x[2]], sn = new Set(), S = [...walk(all(5, 1, 4), 2, 'fem', KY, sn), ...walk(all(10, 3, 9), 2, 'ti', KY, sn), ...walk(all(20, 7, 15), 2, 'tyve', KY, sn)], O = mix(S); Object.entries(KOEB[page().v] || {}).forEach(([i, [w, p]]) => { const g = G.find((x) => x[1] === w); O[i] = [g, p, p - g[2]]; });
      return { html: [part('Du betaler med mønten. Hvor mange penge får du tilbage?', () => cols(O.map(([g, p, c], i) => { const l = lab(i); note(`${p} − ${g[2]} = ${c} kr.`); return card(`<div style="display:flex;flex-direction:column;gap:12px;width:100%"><div style="display:flex;align-items:center;gap:10px">${l}${mid(good(g, 84), 'flex:1')}${mid(krone(p, 1.05), 'flex:1')}</div><div style="display:flex;align-items:center;gap:6px;justify-content:center">${eq(`${p} kr. − ${g[2]} kr. = [${c}] kr.`, { nokey: 1, fact: { t: 'change1', p, g: g[2] } })}</div></div>`, { h: 204 }); }), 2))] };
    }
    if (lv === 2) {
      const S = many(4, () => { const a = pick(G), b = pick(G), s = a[2] + b[2]; return a !== b && s >= 8 && s <= 19 ? [a, b, s] : null; }, (x) => [x[0][1], x[1][1], 's' + x[2]]); if (TO_TING[page().v]) S[3] = (([a, b]) => [a, b, a[2] + b[2]])(TO_TING[page().v].map((w) => G.find((x) => x[1] === w)));
      return { html: [part('Du køber to ting og betaler med 20 kr. Hvor mange penge får du tilbage?', () => S.map(([a, b, s], i) => { const l = lab(i); note(`${a[2]} + ${b[2]} = ${s}, 20 − ${s} = ${20 - s} kr.`); return card(`${l}<div style="display:flex;gap:14px">${good(a, 80)}${good(b, 80)}</div><span style="width:3px;height:112px;background:${T.creamDeep}"></span><div style="display:grid;grid-template-columns:auto auto;gap:14px 16px;flex:1;align-items:center;justify-content:center">${w800('i alt', 17)}${eq(`${a[2]} kr. + ${b[2]} kr. = [${s}] kr.`, { nokey: 1, fs: 19 })}${w800('tilbage', 17)}${eq(`20 kr. − [${s}] kr. = [${20 - s}] kr.`, { nokey: 1, fs: 19, fact: { t: 'change2', a: a[2], b: b[2] } })}</div>`, { h: 148 }); }))] };
    }
    const okk = K.half('rigtig'), S = again(() => many(4, (i) => { const g = pick(G), p = g[2] >= 10 ? 20 : pick([10, 20]), c = p - g[2]; if (c < 2) return null; const gv = okk[i] ? c : c + pick([-1, 1]); const m = makeUp(gv > 12 ? 0 : gv, gv >= 5); return gv >= 1 && gv <= 12 && m && m.length ? [g, p, c, gv, m] : null; }, (x) => [x[0][1], 'c' + x[2]])), nm = deal(KIDS, 4, 'k');
    const shop = until(() => { const s = TYVE[page().v] ? TYVE[page().v].map((w) => G.find((x) => x[1] === w)) : mix(G).slice(0, 5), pr = []; if (new Set(s.map((x) => x[2])).size < 5) return null; for (let i = 0; i < 5; i++) for (let j = i + 1; j < 5; j++) if (s[i][2] + s[j][2] === 20) pr.push([i, j]); const rest = pr.length === 1 ? s.filter((_, i) => !pr[0].includes(i)) : []; return rest.some((x) => rest.some((y) => x !== y && x[2] + y[2] < 20)) ? [s, pr[0]] : null; }), [ss, [pi, pj]] = shop, other = ss.filter((_, i) => i !== pi && i !== pj), ex = page().v === 5 ? ['bold', 'dinosaur'].map((w) => G.find((x) => x[1] === w)) : until(() => { const a = pick(other), b = pick(other); return a !== b && a[2] + b[2] < 20 ? [a, b] : null; });
    return { html: [
      part('Får barnet de rigtige penge tilbage? Sæt ring om ja eller nej.', () => cols(S.map(([g, p, c, gv, m], i) => { const l = lab(i), y = c === gv ? 'ja' : 'nej'; return card(`<div style="display:flex;flex-direction:column;gap:7px;width:100%"><div style="display:flex;align-items:center;gap:8px">${l}${good(g, 54)}${krone(p, 0.72)}<span style="flex:1"></span>${choice(['ja', 'nej'], y, { key: y === 'ja' ? 'ja' : `nej, det skal være ${c} kr.`, gap: 7, fact: { t: 'okchange', p, g: g[2], m } })}</div><div style="display:flex;align-items:center;gap:8px"><span style="white-space:nowrap">${w800(`${nm[i]} får:`, 16)}</span>${mny(m, 0.72)}</div></div>`, { h: 160 }); }), 2)),
      part('Hvilke to ting koster 20 kr. tilsammen? Sæt ring om dem begge.', () => pics(ss.map((g, i) => ({ w: `${g[1]} ${g[2]} kr.`, right: i === pi || i === pj, html: good(g, 62) })), { h: 116, gap: 9, fact: { t: 'twenty' } })),
      part('Vælg to andre ting, der koster mindre end 20 kr. tilsammen. Hvor mange penge får du tilbage?', () => { note(`for eksempel ${ex[0][1]} og ${ex[1][1]}: 20 − ${ex[0][2]} − ${ex[1][2]} = ${20 - ex[0][2] - ex[1][2]} kr.`); return `<div data-dm-own="1">${row([eq('20 kr. − [?] kr. − [?] kr. = [?] kr.', { plain: 1, nokey: 1, w: 58, h: 44, fs: 23 })])}</div>`; }),
    ] };
  },
};

/* ------------------------------------------------------------------ G1-920 */
const CMD = { A: 'frem', D: 'drej til højre', G: 'drej til venstre' };
const cmdW = (p) => (p === 'D' || p === 'G' ? CMD[p] : `frem ${p}`);
const cmdArt = (p, px = 30) => svg(40, 40, p === 'D' || p === 'G' ? `<g transform="${p === 'G' ? 'translate(40 0) scale(-1 1)' : ''}"><path d="M9 36 V20 Q9 11 18 11 H27" fill="none" stroke="${INK}" stroke-width="5"/><path d="M25 3 L38 11 L25 19 Z" fill="${CO}" stroke="${INK}" stroke-width="1.6"/></g>` : `<path d="M20 38 V16" stroke="${INK}" stroke-width="5"/><path d="M11 18 L20 3 L29 18 Z" fill="#5FA35A" stroke="${INK}" stroke-width="1.6"/>`, { px });
const cmdBox = (p, o = {}) => { K.page().printed.push(cmdW(p)); return `<span data-dm-cmd="${p}" style="display:inline-flex;align-items:center;gap:7px;border:2px solid ${T.grid};border-radius:10px;background:#FFFFFF;padding:3px 10px 3px 6px;height:${o.h || 38}px;box-sizing:border-box;line-height:0">${cmdArt(p, 28)}<span style="font-weight:700;font-size:16px;line-height:20px;white-space:nowrap">${cmdW(p)}</span></span>`; };
const progBox = (l, d) => `<div style="display:flex;flex-wrap:wrap;gap:6px;flex:1;align-content:center" data-dm-prog="${d}">${l.join('')}</div>`;
const GOAL = [['toys/ball', 'bolden'], ['fruits/apple', 'æblet'], ['toys/blocks', 'klodserne'], ['classroom/book', 'bogen'], ['toys/car', 'bilen'], ['fruits/banana', 'bananen']];
const grid = (c, r, s, o) => { const sv = D.robotGrid(c, r, s, o, K.src); return sv.replace('<svg', '<svg data-dm-box'); };
const inG = (c, r, path, walls = []) => path.every(([x, y]) => x >= 0 && y >= 0 && x < c && y < r && !walls.some((w) => w[0] === x && w[1] === y));

/** a program of k moves with turns between them that stays on the grid */
const prog = (c, r, k, walls = [], turnsMin = 1) => until(() => { const st = [ri(0, c - 1), ri(0, r - 1), pick(['N', 'E', 'S', 'O'])], p = []; for (let i = 0; i < k; i++) { p.push(String(ri(1, 3))); if (i < k - 1) p.push(pick(['D', 'G'])); } const e = D.run(st, p); return inG(c, r, e.path, walls) && new Set(e.path.map(String)).size === e.path.length && p.filter((x) => /\D/.test(x)).length >= turnsMin ? { st, p, e } : null; }, 'program');
PAGES['G1-920'] = {
  mode: 'vis-robotten-vej', title: 'Vis robotten vej: frem og drej',
  how: {
    1: 'Leg det først: Et barn er robot og følger beskederne. Når robotten drejer, bliver den stående på det samme felt. Den røde spids viser, hvilken vej robotten ser. Barnet følger beskederne og sætter ring om det bogstav, robotten ender ved.',
    2: 'Der mangler én besked. Barnet følger vejen med fingeren og finder ud af, hvad der mangler, for at robotten kan nå hen til tingen.',
    3: 'Barnet skriver selv beskeder til robotten og prøver dem af med en ven. Robotten kan ikke gå på de grå felter. Nederst er der en række beskeder med én fejl.',
  },
  need: 'En blyant og en lille ting, der kan være robot på felterne.',
  know: 'En besked fortæller robotten, hvad den skal gøre. »Frem 2« betyder to felter frem. »Drej« betyder en kvart omgang på stedet. Højre og venstre er set fra robotten.',
  talk: { 1: 'Hvilken vej ser robotten til sidst?', 2: 'Hvordan fandt du ud af, hvilken besked der manglede?', 3: 'Virkede det med det samme? Hvad rettede du?' },
  fn(lv) {
    if (lv === 1) {
      const Q = many(4, (i) => { const x = prog(5, 4, i < 2 ? 2 : 3); return x; }, (x) => [x.p.join(), 'e' + [x.e.c, x.e.r]]), at = spots(4, 3), LT = ['A', 'B', 'C'];
      return { html: [part('Hvor ender robotten? Følg beskederne, og sæt ring om bogstavet.', () => Q.map((q, i) => {
        const turned = (fl) => { const e = D.run(q.st, q.p.map((x) => (x === 'D' ? 'G' : x === 'G' ? 'D' : x))); void fl; return [e.c, e.r]; }, used = [String([q.e.c, q.e.r]), String(q.st.slice(0, 2))], w = [];
        const t = turned(); if (t[0] >= 0 && t[1] >= 0 && t[0] < 5 && t[1] < 4 && !used.includes(String(t))) { w.push(t); used.push(String(t)); }
        while (w.length < 2) { const n = until(() => { const z = [q.e.c + ri(-2, 2), q.e.r + ri(-2, 2)]; return z[0] >= 0 && z[1] >= 0 && z[0] < 5 && z[1] < 4 && !used.includes(String(z)) ? z : null; }); w.push(n); used.push(String(n)); }
        const cells = seat([q.e.c, q.e.r], w, at[i]), l = lab(i);
        return card(`${l}${grid(5, 4, 34, { robot: q.st, letters: cells.map((z, j) => [...z, LT[j]]) })}${progBox(q.p.map((x) => cmdBox(x)), q.p.join())}${choice(LT, LT[at[i]], { minW: 50, stack: 1, fact: { t: 'robot', st: q.st, p: q.p, cells } })}`, { h: 156 });
      }))] };
    }
    if (lv === 2) {
      const at = spots(4, 3), Q = many(4, (i) => { const x = prog(5, 4, i < 2 ? 2 : 3), j = i % 2 ? pick(x.p.map((_, k) => k).filter((k) => /\d/.test(x.p[k]))) : pick(x.p.map((_, k) => k).filter((k) => /\D/.test(x.p[k]))); return { ...x, j }; }, (x) => [x.p.join() + x.j, 'e' + [x.e.c, x.e.r]]), GG = deal(GOAL, 4, 'maal');
      return { html: [part('Hvilken besked mangler, før robotten når hen til tingen? Sæt ring om den.', () => Q.map((q, i) => {
        const r = q.p[q.j], opts = /\D/.test(r) ? [r, r === 'D' ? 'G' : 'D', '1'] : [r, ...near(Number(r), 2, 1, 4).map(String)], l = lab(i), hits = opts.filter((x) => { const p = q.p.slice(); p[q.j] = x; const e = D.run(q.st, p); return e.c === q.e.c && e.r === q.e.r && inG(5, 4, e.path); });
        if (hits.length !== 1) opts.bad = 1; const three = seat(r, mix(opts.filter((x) => x !== r)), at[i]);
        return card(`${l}${grid(5, 4, 34, { robot: q.st, pics: [[q.e.c, q.e.r, GG[i][0]]] })}${progBox(q.p.map((x, k) => (k === q.j ? `<span style="display:inline-block;width:64px;height:38px;box-sizing:border-box;border:2.4px dashed ${CO};border-radius:10px;font-weight:800;font-size:20px;line-height:33px;text-align:center">?</span>` : cmdBox(x))), q.p.map((x, k) => (k === q.j ? '_' : x)).join())}${choice(three.map(cmdW), cmdW(r), { fs: 15, stack: 1, fact: { t: 'missing', st: q.st, p: q.p, j: q.j, end: [q.e.c, q.e.r], o: three } })}`, { h: 156 });
      }))] };
    }
    const GG = deal(GOAL, 2, 'maal'), wl = until(() => { const w = []; while (w.length < 3) { const z = [ri(0, 5), ri(0, 3)]; if (!w.some((q) => String(q) === String(z))) w.push(z); } const x = prog(6, 4, 3, w, 2), dx = Math.abs(x.e.c - x.st[0]), dy = Math.abs(x.e.r - x.st[1]); const [a, b] = x.st, c = x.e.c, d = x.e.r, on = (p, q, z) => (z - p) * (z - q) <= 0, way = w.some((z) => (z[1] === b && on(a, c, z[0])) || (z[0] === c && on(b, d, z[1])) || (z[0] === a && on(b, d, z[1])) || (z[1] === d && on(a, c, z[0]))); return dx + dy >= 4 && way && !w.some((z) => String(z) === String([a, b])) ? { w, x } : null; });
    const bug = until(() => { const x = prog(6, 4, 3, [], 2), ds = x.p.map((_, k) => k).filter((k) => k > 0), j = pick(ds), b = /\D/.test(x.p[j]) ? (x.p[j] === 'D' ? 'G' : 'D') : pick(['1', '2', '3'].filter((y) => y !== x.p[j])), p = x.p.slice(); p[j] = b; const e = D.run(x.st, p); if (!inG(6, 4, e.path) || (e.c === x.e.c && e.r === x.e.r)) return null;
      let n = 0; for (let k = 0; k < p.length; k++) for (const y of ['1', '2', '3', '4', '5', 'D', 'G']) { if (y === p[k]) continue; const q = p.slice(); q[k] = y; const z = D.run(x.st, q); if (inG(6, 4, z.path) && z.c === x.e.c && z.r === x.e.r) n++; } return n === 1 ? { ...x, j, bad: p } : null; }, 'bug');
    return { html: [
      part('Skriv beskeder, så robotten når hen til tingen. Gå uden om de grå felter. Der må gerne være tomme linjer.', () => { note('for eksempel ' + wl.x.p.map(cmdW).join(', ')); return card(`${mid(grid(6, 4, 46, { robot: wl.x.st, walls: wl.w, pics: [[wl.x.e.c, wl.x.e.r, GG[0][0]]] }), '')}<div data-dm-own="1" data-dm-fact='${JSON.stringify({ t: 'write', st: wl.x.st, walls: wl.w, end: [wl.x.e.c, wl.x.e.r], p: wl.x.p })}' style="display:flex;flex-direction:column;gap:3px;flex:1">${[1, 2, 3, 4, 5, 6, 7].map((n) => `<div style="display:flex;align-items:flex-end;gap:8px"><span style="font-weight:800;font-size:16px;line-height:24px;width:18px">${n}.</span><span style="flex:1;height:26px;border-bottom:2px solid ${T.inkSoft}"></span></div>`).join('')}</div>`, { h: 212 }); }),
      part('Robotten nåede ikke hen til tingen. Én besked er forkert. Sæt ring om den.', () => { const r = bug.j; note(`besked ${r + 1}: der skal stå »${cmdW(bug.p[r])}«`); return card(`${mid(grid(6, 4, 40, { robot: bug.st, pics: [[bug.e.c, bug.e.r, GG[1][0]]] }), '')}<div data-dm-item="q" data-dm-need="1" data-dm-fact='${JSON.stringify({ t: 'bug', st: bug.st, p: bug.bad, end: [bug.e.c, bug.e.r] })}' style="display:flex;flex-direction:column;gap:5px">${bug.bad.map((x, k) => `<span data-dm-opt="${k + 1}. ${cmdW(x)}" data-dm-right="${k === r ? 1 : 0}" style="display:flex;align-items:center;gap:7px"><span style="font-weight:800;font-size:16px;line-height:20px;width:18px">${k + 1}.</span>${cmdBox(x, { h: 34 })}</span>`).join('')}</div>`, { h: 206, st: 'justify-content:space-around' }); }),
      part('Skriv beskeden rigtigt.', () => { note(cmdW(bug.p[bug.j])); return `<div data-dm-write="1" style="height:36px;border-bottom:2px solid ${T.inkSoft};width:420px"></div>`; }),
    ] };
  },
};

module.exports = { PAGES, WT, LEN, GOODS, CMD, STUFF };
