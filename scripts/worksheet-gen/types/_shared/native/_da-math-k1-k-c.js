/** _da-math-k1-k-c.js: pages of 0. klasse, part c (batch da-math-k1): K-886, K-137, K-138, K-823, K-160, K-181, K-139, K-768. Kit: _da-math-k1-kit.js. */
'use strict';
const K = require('./_da-math-k1-kit.js');
const { T, W, NB, A, SK, SP, D, rows, num, nOpt, pic, pOpt, dOpt, spots, yesNo, numOpts, near, deal, ri, pick, mix, seat, many, until, THING, n1, w1, ord, NUMS, DA, box, draw, flex, colm, svg, tx, up, note, say, page, tag, krone, look, fact } = K;
const INK = T.ink;
const PAGES = {};
const FA = require('./_da-math-k1-art.js');
const FS = (id, w, h, v) => require('./_fr-world-k-art.js').scene(id, w, h, v);
const sky = (k, w, h) => require('./_nl-math-gaps-d.js').lucht({ morgen: 'ochtend', middag: 'middag', aften: 'avond', nat: 'nacht' }[k], w, h);

/* ------------------------------------------------------------------ K-886 */
const DAY = [
  ['reveil', 'morgen', 'Barnet vågner og strækker sig.', 'barnet vågner', 'billedet, hvor barnet vågner'], ['ptitdej', 'morgen', 'Barnet spiser havregrød og skal snart i skole.', 'morgenmad', 'morgenmaden'], ['samling', 'morgen', 'Klokken er otte. Skoledagen begynder med samling.', 'samling', 'samlingen'], ['lunch', 'middag', 'Klokken er tolv. Børnene spiser deres madpakker.', 'madpakke', 'madpakkerne'],
  ['mellanmal', '', '', 'frugt i SFO’en', 'frugten i SFO’en'], ['hamtning', '', '', 'barnet bliver hentet', 'billedet, hvor barnet bliver hentet'], ['avantmanger', 'aften', 'Klokken er seks. Barnet har været i SFO og spiser varm mad nu.', 'aftensmad', 'aftensmaden'], ['pyjama', 'aften', 'Barnet har fået pyjamas på og skal snart i seng.', 'nattøj på', 'billedet, hvor barnet har nattøj på'], ['histoire', 'aften', 'Barnet ligger i sengen og får læst en historie.', 'godnathistorie', 'godnathistorien'], ['nuit', 'nat', 'Alle sover. Det er helt mørkt udenfor.', 'barnet sover', 'billedet, hvor barnet sover'],
];
const dayPic = (d, w, h, v) => { const f = Math.min(w, h * 4 / 3), a = Math.floor(f), b = Math.floor(f * 0.75), id = d[0]; return id === 'lunch' ? FA.madpakke(SP.scene('lunch', a, b, v)) : ['samling', 'mellanmal', 'hamtning'].includes(id) ? SP.scene(id, a, b, v) : id === 'avantmanger' ? FS(id, a, b, v) : /pyjama|histoire/.test(id) ? FA.evening(FS(id === 'pyjama' ? 'pyjama' : 'j-' + id, a, b, v)) : FS('j-' + id, a, b, v); };
PAGES['K-886'] = {
  mode: 'morgen-aften', title: 'Morgen, middag, aften og nat',
  how: {
    1: 'Se først på de små billeder: Om morgenen står solen op, midt på dagen står den højt, om aftenen går den ned, og om natten er månen fremme. Læs sætningen højt. Barnet sætter ring om den rigtige tid på dagen.',
    2: 'Billederne i rækken er blandet. Barnet fortæller, hvad der sker først, og skriver 1, 2 og 3 i felterne eller tegner lige så mange streger.',
    3: 'Øverst ser I en skoledag i rækkefølge. Barnet finder svaret der og sætter ring om det rigtige billede. Til sidst tegner barnet, hvad det selv gør om morgenen og om aftenen.',
  },
  need: { 1: 'En blyant. Leg dagen igennem: Stå op, spis, gå i skole, kom hjem, og gå i seng.', 2: 'En blyant og gerne klassens egne billeder af dagen.', 3: 'En blyant og farveblyanter.' },
  talk: { 1: 'Hvad gør du som det første om morgenen? Og som det sidste om aftenen?', 2: 'Hvad laver du om formiddagen? Og om eftermiddagen?', 3: 'Er en lørdag ligesom en skoledag? Hvad er anderledes?' },
  fn(lv) {
    const v = ri(0, 7), Q = ['morgen', 'middag', 'aften', 'nat'];
    if (lv === 1) {
      const pt = deal([[0, 3, 6, 9], [1, 3, 8, 9], [2, 3, 7, 9], [1, 3, 6, 7], [0, 2, 6, 9], [2, 3, 8, 9]], 1, 'dag')[0], L = mix(pt).map((i) => DAY[i]), at = spots(4, 3);
      return { html: [rows(L.map((d, i) => ({ say: `${d[2]} Hvornår på dagen er det?`, key: d[1], fact: { t: 'part', id: d[0] }, lead: (w, h) => dayPic(d, w, h, v + i), opts: seat(d[1], mix(Q.filter((x) => x !== d[1])).slice(0, 2), at[i]).map((k) => dOpt(k, k === d[1], (w, h) => sky(k, w, h))) })), { avail: 704, leadW: 200 })] };
    }
    if (lv === 2) {
      const tr = deal([[0, 3, 9], [1, 4, 8], [2, 3, 5], [0, 5, 7], [1, 3, 6], [2, 4, 7], [0, 4, 8], [1, 5, 9], [2, 6, 9]], 3, 'raekke'), O = many(3, () => mix([0, 1, 2]), (x) => x.join()).map((o) => (o.join() === '0,1,2' ? [1, 0, 2] : o));
      return { html: [rows(tr.map((t, i) => ({ say: 'Begynd med morgenen. Hvad sker der først, hvad så, og hvad til sidst? Skriv 1, 2 og 3.', key: O[i].map((j) => `${DAY[t[j]][3]} ${j + 1}`).join('; '), fact: { t: 'dayorder', ids: O[i].map((j) => DAY[t[j]][0]) }, tail: () => flex(O[i].map((j) => colm([dayPic(DAY[t[j]], 186, 138, v + i), box(String(j + 1), { w: 52, h: 52 })], 8)), 8) })), { avail: 704 })] };
    }
    const S = deal([[1, 2, 3, 4, 5], [0, 2, 3, 4, 8], [1, 2, 3, 5, 6], [0, 1, 3, 4, 5], [1, 3, 4, 6, 8]], 1, 'paiva5')[0], at = spots(2, 3), [a, b] = until(() => { const x = ri(1, 3), y = ri(1, 3); return x !== y ? [x, y] : null; });
    const after = (i) => ({ r: S[i + 1], w: mix(S.filter((x, j) => Math.abs(j - i) !== 0 && j !== i + 1)).slice(0, 2), s: `Find ${DAY[S[i]][4]}. Hvad sker der lige bagefter?`, i, d: 1 }), before = (i) => ({ r: S[i - 1], w: mix(S.filter((x, j) => j !== i && j !== i - 1)).slice(0, 2), s: `Find ${DAY[S[i]][4]}. Hvad sker der lige før?`, i, d: -1 });
    say('Det her er en skoledag: ' + S.map((i) => DAY[i][3]).join(', ') + '.');
    const r = rows([after(a), before(b)].map((q, i) => ({ say: q.s, key: DAY[q.r][3], fact: { t: 'next', d: q.d, id: DAY[S[q.i]][0], S: S.map((x) => DAY[x][0]) }, lead: (w, h) => dayPic(DAY[S[q.i]], w, h, v), opts: seat(q.r, q.w, at[i]).map((x) => dOpt(DAY[x][0], x === q.r, (w, h) => dayPic(DAY[x], w, h, v))) })), { avail: 292, leadW: 130 });
    say('Tegn, hvad du gør om morgenen, og hvad du gør om aftenen.'); page().lab = 'Nederst'; note('barnets egne tegninger'); page().lab = '';
    return { html: [look(S.map((i) => dayPic(DAY[i], 124, 93, v)).join(''), 116, { gap: 5 }), r, `<div style="display:flex;gap:12px;width:${W}px">${['morgen', 'aften'].map((k) => `<div class="dm-draw" data-dm-draw="1" style="width:331px;height:246px;align-items:flex-start;justify-content:flex-start;padding:6px">${sky(k, 78, 58)}</div>`).join('')}</div>`] };
  },
};

/* ------------------------------------------------------------------ K-137 */
const WD = ['ma', 'ti', 'on', 'to', 'fr', 'lø', 'sø'], WDN = ['mandag', 'tirsdag', 'onsdag', 'torsdag', 'fredag', 'lørdag', 'søndag'];
const dayTag = (i, w, h, inner = '', o = {}) => `<div data-dm-day="${i}" style="box-sizing:border-box;width:${w}px;height:${h}px;border:2px solid ${o.on ? T.coral : T.teal};${o.on ? `background:${T.coralSoft};border-width:4px;` : `background:${i > 4 ? '#FFF3D6' : '#FFFFFF'};`}border-radius:10px;display:flex;flex-direction:column;align-items:center;justify-content:${inner ? 'space-between' : 'center'};padding:4px 0;font-weight:800;font-size:${o.fs || 21}px;line-height:26px">${WD[i]}${inner}</div>`;
const EV = [['sachunterricht/da-foedselsdagsbord', 'det er fødselsdag'], ['camping/backpack', 'vi skal på tur'], ['activities/swimming', 'vi skal i svømmehallen'], ['activities/theater', 'vi skal i teatret'], ['toys/teddy_bear', 'det er bamsedag'], ['da:pandekager', 'vi skal spise pandekager']];
const isBear = (e) => /teddy_bear/.test(e[0]);
PAGES['K-137'] = {
  mode: 'kalender', title: 'Hvor mange gange skal vi sove?',
  how: {
    1: 'Ugen begynder med mandag. Dagen i dag har en orange kant. Barnet finder ud af, hvilken dag det er i morgen, eller hvilken dag det var i går, og sætter ring om den. Sig ugens dage højt sammen, og peg imens.',
    2: 'Den orange kant viser i dag. Billedet viser den dag, vi glæder os til. Barnet hopper med fingeren fra dag til dag: Hvert hop er én gang, vi skal sove.',
    3: 'Her er en hel måned. Barnet finder dagene, hopper med fingeren fra dag til dag og sætter ring om svaret eller skriver det.',
  },
  need: 'Klassens egen kalender og en blyant.',
  talk: { 1: 'Hvilken dag er det i dag? Hvad skal vi lave i morgen?', 2: 'Hvorfor tæller vi, hvor mange gange vi skal sove, og ikke alle dagene?', 3: 'Hvad glæder du dig til? Hvor mange gange skal du sove?' },
  fn(lv) {
    if (lv === 1) {
      const TD = many(4, () => ri(0, 6)), tom = K.half('huom'), at = spots(4, 3);
      return { html: [rows(TD.map((d, i) => { const r = (d + (tom[i] ? 1 : 6)) % 7, w = [(d + (tom[i] ? 6 : 1)) % 7, (d + pick([2, 3])) % 7].filter((x) => x !== r); return { say: `I dag er det ${WDN[d]}. ${tom[i] ? 'Hvilken dag er det i morgen?' : 'Hvilken dag var det i går?'}`, key: WDN[r], fact: { t: 'wday', d, k: tom[i] ? 1 : -1 }, lead: () => `<div style="display:flex;gap:3px">${WD.map((_, j) => dayTag(j, 45, 78, '', { on: j === d, fs: 19 })).join('')}</div>`, opts: seat(r, mix(w), at[i]).map((x) => dOpt(WD[x], x === r, () => dayTag(x, 58, 74, '', { fs: 24 }))) }; }), { avail: 704, leadW: 340, optH: 118 })] };
    }
    if (lv === 2) {
      const E = deal(EV, 4, 'juhla'), S = many(4, () => { const a = ri(0, 3), n = ri(1, 6); return a + n < 7 ? [a, n] : null; }, (x) => 'n' + x[1]), at = spots(4, 3), bj = E.findIndex(isBear);
      /* the day of the teddy bears is a day of school or SFO: Monday to Friday (fix round) */
      if (bj >= 0) { if (S[bj][1] > 4) { const k = S.findIndex((x) => x[1] <= 4); [E[bj], E[k]] = [E[k], E[bj]]; } const q = S[E.findIndex(isBear)]; q[0] -= Math.max(0, q[0] + q[1] - 4); }
      return { html: [rows(S.map(([a, n], i) => ({ say: `I dag er det ${WDN[a]}. Hvor mange gange skal vi sove, før ${E[i][1]}?`, key: `${n} ${n === 1 ? 'gang' : 'gange'}`, fact: { t: 'nights', a, b: a + n }, lead: () => `<div style="display:flex;gap:3px">${WD.map((_, j) => dayTag(j, 56, 104, j === a + n ? pic(E[i][0], 46) : ' ', { on: j === a })).join('')}</div>`, opts: numOpts(n, 3, at[i], 1, 7) })), { avail: 704, leadW: 412 })] };
    }
    const len = pick([30, 31]), st = (page().v * 2 + ri(0, 1)) % 7, E = deal(EV, 2, 'juhla'), a0 = ri(2, 9), n = [7, 10, 5, 12, 8, 11, 6, 9][(page().v - 1) % 8], c0 = a0 + n + ri(3, len - a0 - n - 1 > 9 ? 9 : Math.max(3, len - a0 - n - 1)), week = (d) => (st + d - 1) % 7 < 5,
      a = isBear(E[0]) ? a0 - [0, 1, -1].find((k) => week(a0 + n - k)) : a0, b = a + n, c = isBear(E[1]) ? c0 - [0, 1, 2].find((k) => week(c0 - k)) : c0, cw = 58, ch = 50;
    const wd = (d) => (st + d - 1) % 7, asks = ri(11, 28), howMany = (q) => Array.from({ length: len }, (_, i) => i + 1).filter((d) => wd(d) === q).length, five = page().v % 5 === 2 || page().v % 5 === 4, many1 = pick([0, 1, 2, 3, 4, 5, 6].filter((q) => howMany(q) === (five ? 5 : 4))), cntW = howMany(many1);
    const cells = Array.from({ length: Math.ceil((st + len) / 7) * 7 }, (_, i) => { const d = i - st + 1; return d < 1 || d > len ? `<div style="height:${ch}px"></div>` : `<div data-dm-date="${d}" style="box-sizing:border-box;height:${ch}px;border:${d === a ? `4px solid ${T.coral};background:${T.coralSoft}` : `1.6px solid ${T.grid};background:${i % 7 > 4 ? '#FFF3D6' : '#FFFFFF'}`};border-radius:7px;display:flex;align-items:center;justify-content:center;gap:3px;font-weight:800;font-size:18px;line-height:20px">${d}${d === b ? pic(E[0][0], 28) : d === c ? pic(E[1][0], 28) : ''}</div>`; }).join('');
    const cal = `<div data-dm-box data-dm-cal="${st},${len}" style="width:${W}px;display:grid;grid-template-columns:repeat(7,90px);gap:4px;justify-content:center">${WD.map((w) => `<div style="height:26px;border-radius:7px;background:${T.teal};color:#FFFFFF;font-weight:800;font-size:17px;line-height:26px;text-align:center">${w}</div>`).join('')}${cells}</div>`, at = spots(2, 3), rw = wd(asks), left = 690 - 30 - (cells.match(/data-dm-date|<div style="height/g).length / 7) * (ch + 4);
    return { html: [cal, rows([
      { say: `Den orange kant viser i dag. Hvor mange gange skal vi sove, før ${E[0][1]}?`, key: `${n} gange`, fact: { t: 'nights', a, b }, leadW: 70, lead: () => pic(E[0][0], 60), opts: numOpts(n, 3, at[0], 2, 14) },
      { say: `Find den ${asks}. i kalenderen. Hvilken ugedag er det?`, key: WDN[rw], fact: { t: 'date', d: asks, st }, leadW: 70, lead: () => num(asks + '.', 64, { k: 0.62 }), opts: seat(rw, mix([0, 1, 2, 3, 4, 5, 6].filter((x) => x !== rw)).slice(0, 2), at[1]).map((x) => dOpt(WD[x], x === rw, (w, h) => dayTag(x, 74, Math.min(h, 62), '', { fs: 24 }))) },
      { say: `Hvor mange ${WDN[many1]}e er der i måneden? Tæl, og skriv tallet.`, key: String(cntW), fact: { t: 'count', st, len, w: many1 }, leadW: 70, lead: () => dayTag(many1, 62, 56, '', { fs: 24 }), tail: () => box(String(cntW), { w: 76, h: 60 }) },
    ], { avail: Math.min(360, left) })] };
  },
};

/* ------------------------------------------------------------------ K-138: [name, minutes (about), drawing (w, h)] */
const sc43 = (f) => (w, h, v) => { const a = Math.floor(Math.min(w, h * 4 / 3)); return f(a, Math.floor(a * 0.75), v); };
const DUR = {
  haender: ['at vaske hænder', 0.7, (w, h) => SP.obj('tval', Math.min(w, h, 116))], taender: ['at børste tænder', 2, (w, h) => pic('around the house/toothbrush', Math.min(w, h, 116))], hue: ['at tage hue på', 0.1, (w, h) => pic('winter/hat', Math.min(w, h, 116))], snoere: ['at binde snørebånd', 1, sc43((a, b, v) => FS('lacet', a, b, v))],
  kast: ['at kaste en bold én gang', 0.05, sc43((a, b, v) => SP.scene('kasta', a, b, v))], madpakke: ['at spise madpakke', 20, sc43((a, b, v) => FA.madpakke(SP.scene('lunch', a, b, v)))], nat: ['at sove om natten', 600, sc43((a, b, v) => FS('j-nuit', a, b, v))], cykel: ['at cykle til skole', 12, (w, h) => pic('toys/bicycle', Math.min(w, h, 126))], tur: ['at gå en lang tur i skoven', 180, (w, h) => pic('activities/hiking', Math.min(w, h, 126))],
  svoem: ['at tage i svømmehallen', 100, (w, h) => pic('activities/swimming', Math.min(w, h, 126))], puslespil: ['at lægge et stort puslespil', 90, (w, h) => FA.jigsaw(Math.min(w, h * 1.3, 140))], maling: ['at male et billede', 15, sc43((a, b, v) => SP.scene('malar', a, b, v))],
};
PAGES['K-138'] = {
  mode: 'laengst-tid', title: 'Hvad tager længst tid?',
  how: {
    1: 'Sig først, hvad billederne viser. Barnet finder ud af, hvad der tager længst tid, og sætter ring om det. I nogle rækker spørger I efter det, der tager kortest tid.',
    2: 'Nu er der tre billeder i hver række. Barnet sætter ring om det, der tager længst eller kortest tid.',
    3: 'Klap i en jævn takt, og tæl højt, mens et barn gør det, der står på arket. Barnet skriver først sit gæt og så antallet af klap. Nederst er der færdige resultater, I kan sammenligne.',
  },
  need: { 1: 'En blyant. Prøv selv: Kan du tage hue på, før din ven har vasket hænder?', 2: 'En blyant og måske et timeglas.', 3: 'En blyant.' },
  talk: { 1: 'Hvad kan du nå, mens du børster tænder?', 2: 'Føles det som lang tid, når man venter? Hvad går hurtigt?', 3: 'Hvorfor skal vi klappe i en jævn takt?' },
  fn(lv) {
    const ks = Object.keys(DUR), v = ri(0, 7);
    if (lv === 1) {
      const all = []; for (const a of ks) for (const b of ks) if (DUR[a][1] >= DUR[b][1] * 8) all.push([a, b]);
      const S = many(4, () => pick(all), (x) => x), long = K.half('kauemmin'), at = spots(4, 2);
      return { html: [rows(S.map(([a, b], i) => { const r = long[i] ? a : b, o = seat(r, [r === a ? b : a], at[i]); return { say: `Hvad tager ${long[i] ? 'længst' : 'kortest'} tid: ${DUR[o[0]][0]} eller ${DUR[o[1]][0]}?`, key: DUR[r][0], fact: { t: 'time', q: long[i] ? 'max' : 'min' }, opts: o.map((k) => dOpt(DUR[k][0], k === r, (w, h) => DUR[k][2](Math.min(w, 200), h, v + i))) }; }), { avail: 704 })] };
    }
    if (lv === 2) {
      const S = until(() => { const q = many(4, () => { const t = mix(ks).slice(0, 3), s = t.map((k) => DUR[k][1]).sort((a, b) => a - b); return s[1] >= s[0] * 4 && s[2] >= s[1] * 4 ? t : null; }, (t) => t.slice().sort().join()); return K.mixed(q) ? q : null; }), long = yesNo(4, 'kauimmin'), at = spots(4, 3);
      return { html: [rows(S.map((t, i) => { const o = t.slice().sort((a, b) => DUR[b][1] - DUR[a][1]), r = long[i] ? o[0] : o[2]; return { say: ((n) => `Hvad tager ${long[i] ? 'længst' : 'kortest'} tid: ${n[0]}, ${n[1]} eller ${n[2]}?`)(t.map((k) => DUR[k][0]).sort((x, y) => x.localeCompare(y, 'da'))), key: DUR[r][0], fact: { t: 'time', q: long[i] ? 'max' : 'min' }, opts: seat(r, mix(o.filter((x) => x !== r)), at[i]).map((k) => dOpt(DUR[k][0], k === r, (w, h) => DUR[k][2](w, h, v + i))) }; }), { avail: 704 })] };
    }
    const TRY = deal([['Byg et tårn af fem klodser.', (h) => A.bouw([['k', 0, 0], ['k', 0, 1], ['k', 0, 2], ['k', 0, 3], ['k', 0, 4]], Math.floor((h - 14) / 5.2), {}), 'fem klodser'], ['Kast en bold i kurven tre gange.', (h) => SP.scene('kasta', Math.floor(h * 1.33), h, v), 'en bold', 'en kurv'], ['Gå stille hen til den modsatte væg.', (h) => FA.gaa(Math.floor(h * 1.33), h, v)], ['Tag en hue på, og tag den af igen.', (h) => pic('winter/hat', h), 'en hue'], ['Tegn en blomst.', (h) => pic('spring/flower', h), 'papir'], ['Hop ti gange.', (h) => FA.bevaeg('hoppa', Math.floor(h * 1.33), h, v)], ['Gå ned i knæ fem gange.', (h) => FA.bevaeg('boj', Math.floor(h * 1.33), h, v)], ['Hent en bog, og læg den tilbage igen.', (h) => pic('classroom/book', h), 'en bog']], 3, 'proev');
    const cl = `<span style="line-height:0">${A.klap(38)}</span>`, hd = (x) => `<span style="font-weight:800;font-size:16px;line-height:20px">${x}</span>`;
    const top = rows(TRY.map(([s, f]) => ({ say: `${s} Hvor mange klap tager det? Gæt først.`, key: 'barnets egne tal', fact: { t: 'own' }, lead: (w, h) => f(Math.min(h, 104)), tail: () => flex([colm([hd('Mit gæt'), box(null, { w: 92, h: 70 })], 4), cl, colm([hd('Klap'), box(null, { w: 92, h: 70 })], 4)], 22) })), { avail: 400, leadW: 170 });
    const N = until(() => { const a = [ri(4, 7), ri(8, 11), ri(12, 15)]; return a; }), P3 = deal([['vehicles/car', 'bil', 'bilen'], ['toys/train', 'tog', 'toget'], ['toys/ball', 'bold', 'bolden'], ['toys/robot', 'robot', 'robotten'], ['vehicles/bus', 'bus', 'bussen']], 3, 'gulv'), O = mix([0, 1, 2]), slow = page().v % 2 === 0, rj = slow ? 2 : 0;
    const clapN = (n) => svg(176, 58, Array.from({ length: n }, (_, i) => `<g transform="translate(${3 + (i % 8) * 21.5} ${3 + Math.floor(i / 8) * 28})"><path d="M10 1 L12.6 7.4 L19 8 L14 12.4 L15.6 19 L10 15.4 L4.4 19 L6 12.4 L1 8 L7.4 7.4 Z" fill="#F2A03D" stroke="${INK}" stroke-width="1.3" stroke-linejoin="round"/></g>`).join(''), { attr: ` data-dm-claps="${n}"` });
    const low = rows([{ say: `Én stjerne er ét klap. Vi klappede, mens tre stykker legetøj kom hen over gulvet. Hvad tog ${slow ? 'længst' : 'kortest'} tid?`, key: `${P3[rj][2]}, ${N[rj]} klap`, fact: { t: 'claps', q: slow ? 'max' : 'min' }, opts: O.map((j) => dOpt(P3[j][1], j === rj, () => colm([pic(P3[j][0], 92), clapN(N[j])], 8))) }], { avail: 226 });
    const need = ['en blyant', ...TRY.flatMap((x) => x.slice(2))]; return { html: [top, low], need: up(need.length > 1 ? need.slice(0, -1).join(', ') + ' og ' + need[need.length - 1] : need[0]) + '.' };
  },
};

/* ------------------------------------------------------------------ K-823 */
const FIND = { kogle: ['kogle', 'kogler', (x, y, s) => im('miscellaneous/pinecone', x, y, s)], blad: ['blad', 'blade', (x, y, s) => im('spring/leaf', x, y, s)], sten: ['sten', 'sten', (x, y, s) => `<svg x="${x}" y="${y}" width="${s}" height="${s}" viewBox="0 0 100 100">${FA.STEN}</svg>`], agern: ['agern', 'agern', (x, y, s) => im('miscellaneous/acorn', x, y, s)], skal: ['muslingeskal', 'muslingeskaller', (x, y, s) => im('beach/seashell', x, y, s)] };
/** no mushrooms: small children do not pick them (fix round); where the list says so, a cone, a stone or a shell lies there instead */
const FUND = ['kogle', 'blad', 'sten', 'agern', '-', 'skal'], fund = (L, n) => { const o = ['kogle', 'sten', 'skal'].filter((k) => !L.includes(k)); return L.map((k) => (k === '-' ? o[n % o.length] : k)); };
const im = (p, x, y, s) => `<image href="${K.src(p)}" x="${x}" y="${y}" width="${s}" height="${s}"/>`;
const chart = (ks, v, max, cw, ch, fill) => { const H = max * ch, w = 40 + ks.length * (cw + 16); let b = ''; for (let i = 1; i <= max; i++) b += tx(18, 6 + H - (i - 0.5) * ch + 6, i, 17); ks.forEach((k, i) => { const x = 40 + i * (cw + 16); for (let j = 0; j < max; j++) { const y = 6 + H - (j + 1) * ch; b += `<rect x="${x}" y="${y}" width="${cw}" height="${ch}" fill="#FFFFFF" stroke="${fill ? '#6E675C' : T.grid}" stroke-width="1.6"/>`; if (!fill && j < v[i]) b += FIND[k][2](x + (cw - ch + 4) / 2, y + 2, ch - 4); } b += FIND[k][2](x + (cw - 46) / 2, H + 13, 46); }); return svg(w, H + 62, b + `<path d="M36 6 V${H + 6} H${w}" fill="none" stroke="${INK}" stroke-width="3"/>`, { attr: fill ? ` data-dm-tofill="${v ? v.join() : 'own'}"` : ` data-dm-chart="${v.join()}"` }); };
const fOpt = (k, r) => dOpt(FIND[k][0], r, (w, h) => svg(100, 100, FIND[k][2](4, 4, 92), { px: Math.min(w, h, 92) }));
PAGES['K-823'] = {
  mode: 'billeddiagram', title: 'Hvad fandt vi flest af? Lav et billeddiagram',
  how: {
    1: 'Børnene har samlet ting på en tur og sat dem i søjler. Ét billede er én ting. Barnet ser, hvilken søjle der er højest, og hvilken der er lavest, og sætter ring om svaret.',
    2: 'Barnet tæller tingene øverst, én slags ad gangen, og farver lige så mange felter, nedefra og op. Så svarer barnet på spørgsmålene ved at se på diagrammet.',
    3: 'Barnet læser først det færdige diagram. Så laver I jeres egen undersøgelse: Hvert barn vælger én af de tre ting, og I farver ét felt for hvert valg.',
  },
  need: { 1: 'Ting, I selv har samlet: Læg det samme diagram på gulvet.', 2: 'En farveblyant. Begynd gerne med at sortere rigtige kogler, blade og sten.', 3: 'En farveblyant. Spørg højst syv børn.' },
  talk: { 1: 'Hvad kan du se med det samme, uden at tælle?', 2: 'Hvor mange ting er der i alt?', 3: 'Hvad fandt I ud af? Hvad vil I spørge om næste gang?' },
  fn(lv) {
    const k3 = fund(deal(FUND, lv === 3 ? 4 : 3, 'laji'), page().v + lv), mx = lv === 3 ? 7 : 6, V = until(() => { const v = k3.map(() => ri(1, mx)); return new Set(v).size === v.length && Math.max(...v) >= mx - 1 ? v : null; }), hi = V.indexOf(Math.max(...V)), lo = V.indexOf(Math.min(...V)), at = spots(3, 3), idx = V.map((_, i) => i);
    const most = (big, i) => { const r = big ? hi : lo; return { say: big ? 'Hvad er der flest af?' : 'Hvad er der færrest af?', key: `${FIND[k3[r]][1]}`, fact: { t: 'chart', q: big ? 'max' : 'min', k: k3.map((x) => FIND[x][0]) }, opts: seat(r, mix(idx.filter((x) => x !== r)).slice(0, 2), at[i]).map((x) => fOpt(k3[x], x === r)) }; };
    const cnt = (i) => { const j = pick(idx); return { say: `Hvor mange ${FIND[k3[j]][1]} er der?`, key: String(V[j]), fact: { t: 'chart', q: 'n', j, k: k3.map((x) => FIND[x][0]) }, leadW: 100, lead: () => svg(100, 100, FIND[k3[j]][2](4, 4, 92), { px: 80 }), opts: numOpts(V[j], 3, at[i], 1, 8) }; };
    const diff = (i) => { const [a, b] = until(() => { const x = pick(idx), y = pick(idx); return V[x] - V[y] >= 1 && V[x] - V[y] <= 4 ? [x, y] : null; }), d = V[a] - V[b], first = (page().v + lv) % 2 ? [a, b] : [b, a]; return { say: `Hvad er der flest af: ${FIND[k3[first[0]]][1]} eller ${FIND[k3[first[1]]][1]}? Hvor mange flere er der? Sæt ring om tallet.`, key: `${d} ${FIND[k3[a]][d === 1 ? 0 : 1]} ${d === 1 ? 'mere' : 'flere'} end ${FIND[k3[b]][1]}`, fact: { t: 'chart', q: 'diff', a, b, k: k3.map((x) => FIND[x][0]) }, leadW: 150, lead: () => flex(first.map((x) => svg(100, 100, FIND[k3[x]][2](4, 4, 92), { px: 68 })), 6), opts: numOpts(d, 3, at[i], 1, 6) }; };
    if (lv === 1) return { html: [look(chart(k3, V, 6, 96, 42), 334), rows([most(true, 0), most(false, 1), cnt(2)], { avail: 352 })] };
    if (lv === 2) {
      const all = mix(k3.flatMap((k, i) => Array(V[i]).fill(k))), per = Math.ceil(all.length / 2), s = Math.min(48, Math.floor(630 / per));
      say('Tæl, hvor mange der er af hver slags. Farv lige så mange felter.'); page().lab = 'Diagrammet'; note(k3.map((k, i) => `${V[i]} ${FIND[k][V[i] === 1 ? 0 : 1]}`).join('; ')); page().lab = '';
      return { html: [look(svg(per * s + 6, 2 * s + 6, all.map((k, j) => FIND[k][2](3 + (j % per) * s, 3 + Math.floor(j / per) * s, s - 5)).join(''), { attr: ` data-dm-pile="${k3.map((k) => V[k3.indexOf(k)]).join()}"` }), 120), flex([chart(k3, V, 6, 96, 38, true)], 0, `width:${W}px`), rows([most(page().v % 2 === 1, 0), diff(1)], { avail: 250 })] };
    }
    const own = fund(deal(FUND, 3, 'egen'), page().v);
    const top = look(chart(k3, V, 7, 96, 28), 266), ask = rows([most(page().v % 2 === 0, 0), diff(1)], { avail: 204 });
    say('Spørg de andre: Hvad vil du helst finde på en tur? Farv ét felt for hvert svar.');
    page().lab = 'Jeres undersøgelse'; note('jeres egne svar'); page().lab = '';
    return { html: [top, ask, flex([chart(own, null, 7, 96, 21, true)], 0, `width:${W}px`)] };
  },
};

/* ------------------------------------------------------------------ K-160 */
const pawn = (px, c) => svg(60, 100, `<path d="M30 4 a16 16 0 0 1 9 29 Q42 58 54 82 Q56 94 46 96 H14 Q4 94 6 82 Q18 58 21 33 A16 16 0 0 1 30 4 Z" fill="${c}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>`, { px });
const TOK = [['blå', '#3F78C8', '#C9DAF0'], ['rød', '#D9483B', '#F5CFCA'], ['grøn', '#5FA35A', '#D2E6CF'], ['gul', '#F2C14E', '#FBECC6'], ['lilla', '#8E6CC5', '#DDD1F0']];
/** green = forward, red = back; on the lower row of the game forward points to the left (left = true) */
const dirArrow = (fwd, px, left = false) => svg(60, 44, `<path d="${fwd !== left ? 'M4 15 H34 V4 L56 22 L34 40 V29 H4 Z' : 'M56 15 H26 V4 L4 22 L26 40 V29 H56 Z'}" fill="${fwd ? '#5FA35A' : '#D9483B'}" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/>`, { px, attr: ` data-dm-dir="${fwd ? 'frem' : 'tilbage'},${fwd !== left ? 'hoejre' : 'venstre'}"` });
const board = (n, per, sq, o) => `<div style="display:grid;grid-template-columns:repeat(${per},${sq}px);gap:${o.gap || 3}px;row-gap:${o.rg || 3}px;padding-top:0">${Array.from({ length: n }, (_, i) => { const k = i + 1, tk = (o.tokens || []).find((t) => t[0] === k); return `<div ${o.right === undefined ? '' : `data-dm-opt="${k}" data-dm-right="${k === o.right ? 1 : 0}"`} style="box-sizing:border-box;width:${sq}px;height:${o.h || sq}px;border:2px solid ${INK};border-radius:7px;background:${k % 2 ? '#FFFFFF' : '#F7F1E3'};display:flex;flex-direction:column;align-items:center;justify-content:flex-end;line-height:0;padding-bottom:3px">${tk ? pawn(o.pw || 22, tk[1]) : ''}<span style="font-weight:800;font-size:${o.fs || 17}px;line-height:${(o.fs || 17) + 3}px">${k}</span></div>`; }).join('')}</div>`;
PAGES['K-160'] = {
  mode: 'braetspil', title: 'Brætspil: frem og tilbage',
  how: {
    1: 'Brikken rykker lige så mange felter frem, som terningen viser. Det felt, brikken står på, tæller ikke med. Barnet sætter ring om det felt, brikken kommer til.',
    2: 'Den grønne pil betyder frem, og den røde pil betyder tilbage. Barnet rykker brikken og sætter ring om det felt, den kommer til. Efter felt 10 går I videre til felt 11 i rækken nedenunder.',
    3: 'Den lyse brik viser, hvor turen begyndte. Den mørke brik viser, hvor den sluttede. Barnet sætter ring om det, terningen viste. Spil så spillet nederst: Fra et grønt felt rykker I to felter frem, fra et rødt felt to felter tilbage. Den, der først når felt 20, har vundet.',
  },
  need: { 1: 'En blyant og en lille brik eller en knap.', 2: 'En blyant og en lille brik eller en knap.', 3: 'En terning og en brik til hver, i forskellige farver.' },
  talk: { 1: 'Brikken står på felt 7. Hvad skal terningen vise, for at den kommer til felt 10?', 2: 'Hvad sker der med tallet, når brikken går tilbage?', 3: 'Hvad er det bedste, terningen kan vise lige nu? Hvorfor?' },
  fn(lv) {
    const C = deal(TOK, 3, 'nappula');
    if (lv < 3) {
      const n = lv === 1 ? 5 : 4, top = lv === 1 ? 10 : 20, fwd = lv === 1 ? Array(5).fill(true) : K.half('suunta');
      const S = lv === 1 ? until(() => { const r = mix([1, 2, 3, 4, 5, 6]).slice(0, 5).map((d) => { const a = ri(1, top - d); return [a, d, a + d]; }); return new Set(r.map((x) => x[0])).size === 5 && new Set(r.map((x) => x[2])).size === 5 ? r : null; }) : many(n, (i) => { const a = ri(1, top), d = ri(1, 6), e = fwd[i] ? a + d : a - d; return e >= 1 && e <= top && a > 4 ? [a, d, e] : null; }, (x) => ['a' + x[0], 'e' + x[2]]);
      return { html: [`<div style="display:flex;flex-direction:column;gap:11px">${S.map(([a, d, e], i) => rows([{ say: `Brikken står på felt ${a}. Ryk den ${n1w(d)} ${fwd[i] ? 'frem' : 'tilbage'}. Hvilket felt kommer den til?`, key: `felt ${e}`, fact: { t: 'move', a, d: fwd[i] ? d : -d }, leadW: 118, lead: () => flex([D.die(d, 56), dirArrow(fwd[i], 52)], 8), tail: () => `<div data-dm-item="q" data-dm-need="1">${board(top, 10, 41, { tokens: [[a, C[i % 3][1]]], right: e, h: lv === 1 ? 84 : 64, pw: lv === 1 ? 24 : 18 })}</div>` }], { avail: lv === 1 ? 126 : 166 })).join('')}</div>`] };
    }
    const S = many(3, () => { const a = ri(1, 15), d = ri(2, 6), s = pick([1, -1]), e = a + s * d; return e >= 1 && e <= 20 ? [a, e, d] : null; }, (x) => ['a' + x[0], 'd' + x[2]]), at = spots(3, 3), sp = until(() => { const f = mix([3, 6, 8, 12, 15]).slice(0, 2), b = mix([5, 9, 13, 16, 18]).slice(0, 2); const all = [...f, ...b]; return f.every((x) => !all.includes(x + 2)) && b.every((x) => !all.includes(x - 2)) ? { f, b } : null; });
    const game = `<div data-dm-task="1" data-dm-game="1" style="display:grid;grid-template-columns:repeat(10,63px);gap:5px;width:${W}px">${Array.from({ length: 20 }, (_, i) => { const r = Math.floor(i / 10), k = r ? 30 - i : i + 1, f = sp.f.includes(k), b = sp.b.includes(k); return `<div data-dm-square="${k}" style="box-sizing:border-box;height:78px;border:2.4px solid ${INK};border-radius:9px;background:${k === 20 ? '#FFF0B8' : f ? '#D2E6CF' : b ? '#F5CFCA' : '#FFFFFF'};display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;line-height:0"><span style="font-weight:800;font-size:21px;line-height:24px">${k}</span>${f ? dirArrow(true, 34, r === 1) : b ? dirArrow(false, 34, r === 1) : k === 20 ? SK.rowSign('stjarna', 28) : ''}</div>`; }).join('')}</div>`;
    const r = `<div style="display:flex;flex-direction:column;gap:11px">${S.map(([a, e, d], i) => rows([{ say: `Den lyse brik stod på felt ${a}. Nu står brikken på felt ${e}. Hvad viste terningen?`, key: `${d} (fra felt ${a} til felt ${e})`, fact: { t: 'dieof', a, e }, leadW: 392, lead: () => board(20, 10, 36, { tokens: [[a, C[i % 3][2]], [e, C[i % 3][1]]], h: 58, pw: 16, fs: 16 }), opts: seat(d, near(d, 2, 1, 6), at[i]).map((x) => dOpt(String(x), x === d, () => D.die(x, 46))) }], { avail: 146 })).join('')}</div>`;
    say('Spil spillet nederst. I den øverste række går I mod højre, i den nederste mod venstre.');
    return { html: [r, game] };
  },
};
const n1w = (n) => (n === 1 ? 'ét felt' : `${NUMS[n]} felter`);

/* ------------------------------------------------------------------ K-181 */
const tally = (n, h = 34) => { const g = Math.floor(n / 5), r = n % 5; let x = 4, b = ''; const l = (x1, y1, x2, y2) => `<path d="M${x1} ${y1} L${x2} ${y2}" stroke="${INK}" stroke-width="3.6" stroke-linecap="round"/>`; for (let i = 0; i < g; i++) { for (let j = 0; j < 4; j++) b += l(x + j * 9, 4, x + j * 9, 34); b += l(x - 5, 30, x + 32, 8); x += 46; } for (let j = 0; j < r; j++) b += l(x + j * 9, 4, x + j * 9, 34); return svg(Math.max(30, x + (r ? r * 9 : -8) + 2), 38, b, { attr: ` data-dm-tally="${n}"` }); };
/** where the right box stands in four rows of three: every place at least once, never twice in a row */
const PLADS = Array.from({ length: 81 }, (_, m) => [0, 1, 2, 3].map((i) => Math.floor(m / 3 ** i) % 3)).filter((p) => new Set(p).size === 3 && p.every((x, i) => !i || x !== p[i - 1]));
PAGES['K-181'] = {
  mode: 'terning-streger', title: 'Terning og streger: hvilket tal kom flest gange?',
  how: {
    1: 'Hver streg er ét slag med terningen, og den femte streg går på tværs over de fire andre. Barnet ser på stregerne og sætter ring om den terning, der kom flest eller færrest gange.',
    2: 'Øverst ser I alle slagene. Barnet sætter én streg for hvert slag ud for den rigtige terning. Den femte streg går på tværs. Så svarer barnet på spørgsmålene.',
    3: 'Barnet slår 20 gange med terningen og sætter en streg for hvert slag. Til sidst sætter barnet ring om det tal, der kom flest gange. Er der to tal, der kom lige mange gange, sætter barnet ring om dem begge.',
  },
  need: { 1: 'En blyant og pinde eller sugerør, så I kan lægge de samme streger.', 2: 'En blyant. Sæt kryds over slaget, når stregen er sat.', 3: 'En stor terning og en blyant.' },
  talk: { 1: 'Hvorfor går den femte streg på tværs?', 2: 'Hvor mange slag er der i alt?', 3: 'Kan man vide på forhånd, hvilket tal der kommer flest gange? Fik din ven det samme?' },
  fn(lv) {
    const cell = (d, n) => (w, h) => colm([D.die(d, 52), tally(n)], 12);
    if (lv === 1) {
      const S = many(4, () => { const v = [ri(1, 9), ri(1, 9), ri(1, 9)], s = v.slice().sort((a, b) => a - b); return s[0] < s[1] && s[1] < s[2] && s[2] - s[1] <= 4 ? v : null; }), F = many(4, () => mix([1, 2, 3, 4, 5, 6]).slice(0, 3).sort((a, b) => a - b), (x) => x.join()), most = K.half('useimmin');
      /* first, middle and last box each hold an answer, and the die with one dot at most once (fix round) */
      const rt = (v, i) => v.indexOf(most[i] ? Math.max(...v) : Math.min(...v)), pl = PLADS[(page().v * 7) % PLADS.length].length && [...PLADS.keys()].map((k) => PLADS[(page().v * 7 + k * 5) % PLADS.length]).find((p) => { const s = p.map((x, i) => F[i][x]); return s.filter((x) => x === 1).length < 2 && new Set(s).size > 2; });
      S.forEach((v, i) => { const r = rt(v, i); [v[r], v[pl[i]]] = [v[pl[i]], v[r]]; });
      return { html: [rows(S.map((v, i) => { const r = v.indexOf(most[i] ? Math.max(...v) : Math.min(...v)); return { say: `Hvilket tal kom ${most[i] ? 'flest' : 'færrest'} gange?`, key: `${F[i][r]} (${v[r]} ${v[r] === 1 ? 'gang' : 'gange'})`, fact: { t: 'tally', q: most[i] ? 'max' : 'min' }, opts: F[i].map((d, j) => dOpt(String(d), j === r, cell(d, v[j]))) }; }), { avail: 704 })] };
    }
    if (lv === 2) {
      const c4 = page().v === 4, F = c4 ? [1, 4, 5] : mix([1, 2, 3, 4, 5, 6]).slice(0, 3).sort((a, b) => a - b), V = c4 ? [1, 5, 6] : until(() => { const v = [ri(1, 7), ri(1, 7), ri(1, 7)], s = v[0] + v[1] + v[2]; return new Set(v).size === 3 && s >= 11 && s <= 14 && Math.max(...v) >= 5 ? v : null; }), all = mix(F.flatMap((d, i) => Array(V[i]).fill(d)));
      const tab = `<div data-dm-task="1" style="display:flex;flex-direction:column;gap:9px;width:${W}px">${F.map((d, i) => `<div class="dm-c" style="padding:7px 14px;gap:18px;height:78px">${D.die(d, 58)}${draw(530, 60).replace('data-dm-draw="1"', `data-dm-draw="1" data-dm-key="${V[i]}" data-dm-of="${d}"`)}</div>`).join('')}</div>`;
      say('Sæt én streg for hvert slag ud for den rigtige terning.'); page().lab = 'Stregerne'; note(F.map((d, i) => `${d}: ${V[i]} ${V[i] === 1 ? 'streg' : 'streger'}`).join('; ')); page().lab = '';
      const q = (big) => { const r = V.indexOf(big ? Math.max(...V) : Math.min(...V)); return { say: `Hvilket tal kom ${big ? 'flest' : 'færrest'} gange?`, key: String(F[r]), fact: { t: 'throws', q: big ? 'max' : 'min', all }, opts: F.map((d, j) => dOpt(String(d), j === r, () => D.die(d, 54))) }; };
      return { html: [look(`<div data-dm-throws="${all.join()}" style="display:grid;grid-template-columns:repeat(7,64px);gap:9px 14px">${all.map((d) => D.die(d, 52)).join('')}</div>`, 144), tab, rows(page().v % 2 ? [q(true), q(false)] : [q(false), q(true)], { avail: 216 })] };
    }
    const V = until(() => { const v = [ri(2, 8), ri(2, 8), ri(2, 8)]; return new Set(v).size === 3 ? v : null; }), F = mix([1, 2, 3, 4, 5, 6]).slice(0, 3).sort((a, b) => a - b), r = V.indexOf(Math.max(...V)), rest = V.filter((_, j) => j !== r), nx = Math.max(...rest), j2 = V.indexOf(nx);
    const t = rows([{ say: `En ven har slået med terningen. Hvor mange flere streger er der ved ${F[r]} end ved ${F[j2]}? Skriv tallet.`, key: `${V[r]} − ${nx} = ${V[r] - nx}`.replace(/^.*= /, ''), fact: { t: 'more', a: V[r], b: nx }, tail: () => flex([...F.map((d, j) => cell(d, V[j])()), box(String(V[r] - nx), { w: 74, h: 74 })], 30) }], { avail: 150 });
    say('Slå 20 gange med terningen. Sæt en streg for hvert slag. Sæt ring om det tal, der kom flest gange.'); page().lab = 'Barnets eget skema'; note('barnets egne slag, 20 streger i alt'); page().lab = '';
    return { html: [t, `<div data-dm-task="1" style="display:flex;flex-direction:column;gap:8px;width:${W}px">${[1, 2, 3, 4, 5, 6].map((d) => `<div class="dm-c" style="padding:6px 14px;gap:18px;height:82px">${D.die(d, 60)}${draw(530, 62)}</div>`).join('')}</div>`] };
  },
};

/* ------------------------------------------------------------------ K-139 */
const SHOP = [['fruits/apple', 'æblet', 2], ['fruits/banana', 'bananen', 2], ['vegetables/carrot', 'guleroden', 1], ['bakery/bun', 'bollen', 3], ['At the Supermarket/juice', 'saften', 4], ['At the Supermarket/cookie', 'småkagen', 3], ['toys/ball', 'bolden', 5], ['classroom/book', 'bogen', 6], ['toys/teddy_bear', 'bamsen', 7], ['toys/car', 'bilen', 8], ['winter/hat', 'huen', 9], ['toys/kite', 'dragen', 8], ['toys/doll', 'dukken', 10], ['kitchen tools/mug', 'kruset', 4], ['classroom/crayon', 'farvekridtet', 1], ['toys/balloon', 'ballonen', 3], ['classroom/backpack', 'tasken', 9], ['toys/train', 'toget', 7], ['toys/robot', 'robotten', 6]];
const kr = (n) => (n === 1 ? '1 krone' : `${n} kroner`);
const TOTAL = (l) => l.reduce((a, b) => a + b, 0);
const purse = (list, s, w) => `<div data-dm-purse="${list.join()}" style="display:flex;flex-wrap:wrap;gap:4px;align-items:center;justify-content:center;width:${w}px">${list.map((v) => krone(v, s)).join('')}</div>`;
/** a set of coins and notes that makes v */
const makeUp = (v, big) => { const L = []; let r = v; if (big && r >= 10 && pick([0, 1])) { L.push(10); r -= 10; } if (big && r >= 5) { L.push(5); r -= 5; if (r >= 5) { L.push(5); r -= 5; } } while (r >= 2 && (L.length < 3 ? pick([0, 1, 1]) : 1)) { L.push(2); r -= 2; } while (r > 0) { L.push(1); r--; } return L.length <= 4 ? L : null; };
PAGES['K-139'] = {
  mode: 'butiksleg', title: 'Butiksleg: betal med kroner',
  how: {
    1: 'Barnet ser på prisen og finder de mønter, der passer præcis. Husk: En tokrone er to kroner, selv om det kun er én mønt.',
    2: 'Nu er femkronen også med. Barnet tæller pengene sammen og sætter ring om dem, der passer præcis til prisen.',
    3: 'Barnet køber to ting, lægger priserne sammen og skriver, hvor meget det bliver i alt. Så sætter barnet ring om de penge, der passer præcis.',
  },
  need: { 1: 'Legepenge: enkroner og tokroner. Ting og prisskilte til jeres egen butik.', 2: 'Legepenge: enkroner, tokroner og femkroner. Ting og prisskilte til jeres egen butik.', 3: 'Legepenge: enkroner, tokroner, femkroner og en tikrone. Ting og prisskilte til jeres egen butik.' },
  talk: { 1: 'Kan du betale den samme pris på en anden måde?', 2: 'Hvad er mest: tre tokroner eller én femkrone?', 3: 'Hvad sker der i butikken, hvis du giver for mange penge?' },
  know: 'Mønterne er tegnet, så deres størrelser passer til hinanden. Femkronen er størst, men tikronen er mere værd. Enkronen, tokronen og femkronen har et hul i midten.',
  fn(lv) {
    const purses = (v, big, lo, hi) => until(() => { const r = makeUp(v, big); if (!r) return null; const w = []; for (let i = 0; i < 40 && w.length < 2; i++) { const x = pick([v - 2, v - 1, v + 1, v + 2]); if (x < lo || x > hi || w.some((q) => TOTAL(q) === x)) continue; const m = makeUp(x, big); if (m) w.push(m); } return w.length === 2 && (lv !== 2 || !r.includes(10)) && (v < 4 || w.some((q) => q.length === r.length || q.length > r.length)) ? [r, w] : null; }, 'purse ' + v);
    if (lv < 3) {
      const n = 4, G = many(n, () => pick(SHOP.filter((x) => (lv === 1 ? x[2] >= 2 && x[2] <= 6 : x[2] >= 5))), (x) => [x[0], 'kr' + x[2]]), at = spots(n, 3);
      return { html: [rows(G.map((g, i) => { const [r, w0] = purses(g[2], lv === 2, 1, 12), w = lv === 2 ? w0.map((m) => m.flatMap((x) => (x === 10 ? [5, 5] : [x]))) : w0, o = seat(r, w, at[i]); return { say: `${up(g[1])} koster ${kr(g[2])}. Hvilke penge passer præcis? Sæt ring om dem.`, key: `${r.map((x) => `${x} kr.`).join(' + ')}`, fact: { t: 'price', p: g[2] }, lead: () => colm([pic(g[0], 84), tag(g[2], 84)], 4), opts: o.map((m) => dOpt(`${TOTAL(m)} kr. (${m.join('+')})`, m === r, (w1) => purse(m, 0.92, w1))) }; }), { avail: 704, leadW: 112 })] };
    }
    const G = many(3, () => { const a = pick(SHOP), b = pick(SHOP), s = a[2] + b[2]; return a !== b && s >= 4 && s <= 10 ? [a, b, s] : null; }, (x) => [x[0][0], x[1][0], 's' + x[2]]), at = spots(3, 2);
    return { html: [rows(G.map(([a, b, s], i) => { const [r, w] = purses(s, s >= 5, 2, 12), o = seat(r, [w[0]], at[i]); return { say: `${up(a[1])} koster ${kr(a[2])}, og ${b[1]} koster ${kr(b[2])}. Hvor mange kroner bliver det i alt? Skriv tallet. Hvilke penge passer præcis? Sæt ring om dem.`, key: `${s} kr. i alt; ${r.map((x) => `${x} kr.`).join(' + ')}`, fact: { t: 'two', a: a[2], b: b[2] }, lead: () => flex([colm([pic(a[0], 74), tag(a[2], 74)], 4), colm([pic(b[0], 74), tag(b[2], 74)], 4), box(String(s), { w: 60, h: 66 })], 8), opts: o.map((m) => dOpt(`${TOTAL(m)} kr. (${m.join('+')})`, m === r, (w1) => purse(m, 0.92, w1))) }; }), { avail: 704, leadW: 244 })] };
  },
};

/* ------------------------------------------------------------------ K-768 */
const TOYS = [['toys/ball', 'bolden'], ['toys/car', 'bilen'], ['toys/teddy_bear', 'bamsen'], ['toys/train', 'toget'], ['classroom/book', 'bogen'], ['kitchen tools/mug', 'kruset'], ['toys/doll', 'dukken'], ['toys/robot', 'robotten'], ['toys/dinosaur', 'dinosaurussen'], ['winter/hat', 'huen'], ['toys/rocket', 'raketten'], ['toys/boat', 'båden'], ['fruits/apple', 'æblet'], ['classroom/scissors', 'saksen'], ['toys/bucket', 'spanden']];
const shelf = (list, n, px, h) => `<div data-dm-shelf="${list.filter(Boolean).map((x) => x[1]).join()}" style="box-sizing:border-box;width:${W}px;height:${h}px;background:${T.cream};border:2px solid ${T.creamDeep};border-bottom:12px solid #B07A4E;border-radius:12px 12px 4px 4px;display:flex;align-items:flex-end;justify-content:space-evenly;padding:0 8px 2px;line-height:0">${list.map((x) => (x ? pic(x[0], px) : `<span style="box-sizing:border-box;width:${Math.round(px * 0.8)}px;height:${Math.round(px * 0.8)}px;border:3px dashed ${T.inkSoft};border-radius:12px;margin-bottom:8px"></span>`)).join('')}</div>`;
PAGES['K-768'] = {
  mode: 'hvad-er-vaek', title: 'Hvad er væk? Huskeleg',
  how: {
    1: 'Læg et stykke papir over den nederste hylde. Sig sammen, hvad der er på den øverste hylde. Flyt så papiret op: Nu er én ting væk. Hvilken? Barnet sætter ring om den. Kig til sidst på den øverste hylde, og se, om det passer.',
    2: 'Læg papiret over den nederste hylde, sig, hvad der er på den øverste, og flyt så papiret op. Pas på: Tingene har byttet plads. Barnet sætter ring om det, der er væk.',
    3: 'Læg papiret over den nederste hylde, sig, hvad der er på den øverste, og flyt så papiret op. Nu er to ting væk. Barnet sætter ring om dem begge.',
  },
  need: 'Et stykke papir til at dække hylden med. Leg det også med rigtige ting under et viskestykke.',
  talk: { 1: 'Hvad gjorde du for at huske tingene?', 2: 'Hjalp det at sige navnene højt?', 3: 'Find på en historie, hvor alle tingene er med. Er de så nemmere at huske?' },
  fn(lv) {
    const n = [3, 5, 6][lv - 1], gone = lv === 3 ? 2 : 1, k = [2, 3, 4][lv - 1], both = lv < 3 ? 2 : 1, L = deal(TOYS, Math.min(TOYS.length, both * (n + k - gone)), 'lelut');
    const px = lv === 1 ? 96 : lv === 2 ? 92 : 92, html = [];
    for (let b = 0; b < both; b++) {
      const my = L.slice(b * (n + k - gone), (b + 1) * (n + k - gone)), A1 = my.slice(0, n), out = mix(A1).slice(0, gone), extra = my.slice(n), B1 = lv === 1 ? A1.map((x) => (out.includes(x) ? null : x)) : mix([...A1.filter((x) => !out.includes(x)), ...Array(gone).fill(null)]);
      const at = lv < 3 ? spots(2, k)[b] : 0, opts = lv < 3 ? seat(out[0], extra, at) : mix([...out, ...extra]);
      const hs = lv === 3 ? 170 : 116;
      html.push(shelf(A1, n, lv === 3 ? 98 : px, hs), shelf(B1, n, lv === 3 ? 98 : px, hs), rows([{ say: gone === 1 ? 'Hvad er væk?' : 'Hvilke to ting er væk?', key: out.map((x) => x[1]).join(' og '), fact: { t: 'gone', b }, opts: opts.map((x) => pOpt(x[0], x[1], out.includes(x), 110)) }], { avail: lv === 3 ? 170 : 104 }));
    }
    if (lv === 3) { say('Tegn selv to ting. En ven ser på dem og lukker øjnene. Dæk den ene. Hvad er væk?'); html.push(`<div style="display:flex;gap:12px;width:${W}px">${draw(331, 130)}${draw(331, 130)}</div>`); }
    return { html };
  },
};
module.exports = { PAGES, DAY, DUR, tally, purse, makeUp, TOTAL, pawn };
