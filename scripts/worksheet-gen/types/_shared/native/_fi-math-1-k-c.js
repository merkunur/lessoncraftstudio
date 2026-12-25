/** _fi-math-1-k-c.js: esiopetus pages, part c (batch fi-math-1): K-886, K-137, K-138, K-823, K-160, K-181, K-139, K-768. Kit: _fi-math-1-kit.js. */
'use strict';
const K = require('./_fi-math-1-kit.js');
const { T, W, NB, A, SK, SP, D, rows, num, nOpt, pic, pOpt, dOpt, spots, yesNo, numOpts, near, deal, ri, pick, mix, seat, many, until, THING, n1, NUMS, box, draw, flex, colm, svg, tx, up, note, say, page, tag, euro, look, fact } = K;
const INK = T.ink;
const PAGES = {};
const FA = require('./_fi-math-1-art.js');
const FS = (id, w, h, v) => require('./_fr-world-k-art.js').scene(id, w, h, v);
const sky = (k, w, h) => require('./_nl-math-gaps-d.js').lucht({ aamu: 'ochtend', 'päivä': 'middag', ilta: 'avond', 'yö': 'nacht' }[k], w, h);

/* ------------------------------------------------------------------ K-886 */
const DAY = [
  ['reveil', 'aamu', 'Lapsi herää ja venyttelee.', 'herääminen'], ['ptitdej', 'aamu', 'Lapsi syö aamupalaa ennen eskaria.', 'aamupala'], ['samling', 'aamu', 'Eskaripäivä alkaa aamupiirillä.', 'aamupiiri'], ['lunch', 'päivä', 'Lapset syövät lounasta. Kello on yksitoista.', 'lounas'], ['mellanmal', 'päivä', 'Lounaasta on jo aikaa. Lapset syövät välipalaa.', 'välipala'],
  ['hamtning', 'päivä', 'Välipala on syöty. Lapsi haetaan eskarista kotiin.', 'kotiinlähtö'], ['pyjama', 'ilta', 'Lapsi on pukenut yöpuvun ja menee kohta nukkumaan.', 'yöpuku päälle'], ['histoire', 'ilta', 'Lapselle luetaan iltasatua.', 'iltasatu'], ['nuit', 'yö', 'Kaikki nukkuvat. Ulkona on pimeää.', 'nukkuminen'],
];
const dayPic = (d, w, h, v) => { const f = Math.min(w, h * 4 / 3), a = Math.floor(f), b = Math.floor(f * 0.75); return ['samling', 'lunch', 'mellanmal', 'hamtning'].includes(d[0]) ? SP.scene(d[0], a, b, v) : d[1] === 'ilta' ? FA.evening(FS(d[0] === 'pyjama' ? 'pyjama' : 'j-' + d[0], a, b, v)) : FS('j-' + d[0], a, b, v); };
const GEN = { 'herääminen': ['heräämisen', 'heräämistä'], aamupala: ['aamupalan', 'aamupalaa'], aamupiiri: ['aamupiirin', 'aamupiiriä'], lounas: ['lounaan', 'lounasta'], 'välipala': ['välipalan', 'välipalaa'], 'kotiinlähtö': ['kotiinlähdön', 'kotiinlähtöä'], 'yöpuku päälle': ['yöpuvun pukemisen', 'yöpuvun pukemista'], iltasatu: ['iltasadun', 'iltasatua'], nukkuminen: ['nukkumisen', 'nukkumista'] };
PAGES['K-886'] = {
  mode: 'aamu-ilta', title: 'Aamu, päivä, ilta ja yö',
  how: {
    1: 'Katsokaa ensin pikkukuvia: aamulla aurinko nousee, päivällä se on korkealla, illalla se laskee ja yöllä näkyy kuu. Lue lause. Lapsi ympyröi oikean vuorokaudenajan.',
    2: 'Rivin kuvat ovat sekaisin. Lapsi miettii, mitä tapahtuu ensin, ja kirjoittaa ruutuihin 1, 2 ja 3 tai piirtää yhtä monta viivaa.',
    3: 'Ylhäällä on eskaripäivä järjestyksessä. Lapsi etsii sieltä vastauksen ja ympyröi kuvan. Lopuksi hän piirtää, mitä itse tekee aamulla ja illalla.',
  },
  need: { 1: 'Kynä. Leikkikää päivä läpi: herätkää, syökää, lähtekää eskariin, tulkaa kotiin ja menkää nukkumaan.', 2: 'Kynä. Eskarin omat päiväjärjestyksen kuvat.', 3: 'Kynä ja värikynät.' },
  talk: { 1: 'Mitä teet aamulla ensimmäiseksi? Entä illalla viimeiseksi?', 2: 'Mitä tapahtuu eskarissa lounaan jälkeen?', 3: 'Onko viikonloppuna samanlainen päivä? Mikä on erilaista?' },
  fn(lv) {
    const v = ri(0, 7), Q = ['aamu', 'päivä', 'ilta', 'yö'];
    if (lv === 1) {
      const pt = deal([[0, 4, 7], [1, 3, 6], [2, 5, 7], [0, 5, 6], [2, 4, 7], [1, 5, 6]], 1, 'paiva')[0], L = mix([...pt, 8]).map((i) => DAY[i]), at = spots(4, 3);
      return { html: [rows(L.map((d, i) => ({ say: `${d[2]} Mikä vuorokaudenaika silloin on?`, key: d[1], fact: { t: 'part', id: d[0] }, lead: (w, h) => dayPic(d, w, h, v + i), opts: seat(d[1], mix(Q.filter((x) => x !== d[1])).slice(0, 2), at[i]).map((k) => dOpt(k, k === d[1], (w, h) => sky(k, w, h))) })), { avail: 704, leadW: 200 })] };
    }
    if (lv === 2) {
      const tr = deal([[0, 3, 8], [1, 4, 7], [2, 3, 5], [0, 5, 6], [1, 3, 8], [2, 4, 6], [0, 4, 7], [1, 5, 8], [2, 3, 7]], 3, 'sarja'), O = many(3, () => mix([0, 1, 2]), (x) => x.join()).map((o) => (o.join() === '0,1,2' ? [1, 0, 2] : o));
      return { html: [rows(tr.map((t, i) => ({ say: 'Aloita aamusta. Mitä tapahtuu ensin, mitä sitten ja mitä viimeiseksi? Kirjoita 1, 2 ja 3.', key: O[i].map((j) => `${DAY[t[j]][3]} ${j + 1}`).join('; '), fact: { t: 'dayorder', ids: O[i].map((j) => DAY[t[j]][0]) }, tail: () => flex(O[i].map((j) => colm([dayPic(DAY[t[j]], 186, 138, v + i), box(String(j + 1), { w: 52, h: 52 })], 8)), 8) })), { avail: 704 })] };
    }
    const S = deal([[1, 2, 3, 4, 5], [0, 2, 3, 4, 7], [1, 2, 3, 5, 6], [0, 1, 3, 4, 5], [1, 3, 4, 5, 7]], 1, 'paiva5')[0], at = spots(2, 3), [a, b] = until(() => { const x = ri(1, 3), y = ri(1, 3); return x !== y ? [x, y] : null; });
    const after = (i) => ({ r: S[i + 1], w: mix(S.filter((x, j) => Math.abs(j - i) !== 0 && j !== i + 1)).slice(0, 2), s: `Mitä tapahtuu heti ${GEN[DAY[S[i]][3]][0]} jälkeen?`, i, d: 1 }), before = (i) => ({ r: S[i - 1], w: mix(S.filter((x, j) => j !== i && j !== i - 1)).slice(0, 2), s: `Mitä tapahtuu juuri ennen ${GEN[DAY[S[i]][3]][1]}?`, i, d: -1 });
    say('Tämä on eskaripäivä: ' + S.map((i) => DAY[i][3]).join(', ') + '.');
    const r = rows([after(a), before(b)].map((q, i) => ({ say: q.s, key: DAY[q.r][3], fact: { t: 'next', d: q.d, id: DAY[S[q.i]][0], S: S.map((x) => DAY[x][0]) }, lead: (w, h) => dayPic(DAY[S[q.i]], w, h, v), opts: seat(q.r, q.w, at[i]).map((x) => dOpt(DAY[x][0], x === q.r, (w, h) => dayPic(DAY[x], w, h, v))) })), { avail: 292, leadW: 130 });
    say('Piirrä, mitä sinä teet aamulla ja mitä illalla.'); page().lab = 'Alaosa'; note('lapsen oma piirros'); page().lab = '';
    return { html: [look(S.map((i) => dayPic(DAY[i], 124, 93, v)).join(''), 116, { gap: 5 }), r, `<div style="display:flex;gap:12px;width:${W}px">${['aamu', 'ilta'].map((k) => `<div class="fy-draw" data-fy-draw="1" style="width:331px;height:246px;align-items:flex-start;justify-content:flex-start;padding:6px">${sky(k, 78, 58)}</div>`).join('')}</div>`] };
  },
};

/* ------------------------------------------------------------------ K-137 */
const WD = ['ma', 'ti', 'ke', 'to', 'pe', 'la', 'su'], WDN = ['maanantai', 'tiistai', 'keskiviikko', 'torstai', 'perjantai', 'lauantai', 'sunnuntai'];
const dayTag = (i, w, h, inner = '', o = {}) => `<div data-fy-day="${i}" style="box-sizing:border-box;width:${w}px;height:${h}px;border:2px solid ${o.on ? T.coral : T.teal};${o.on ? `background:${T.coralSoft};border-width:4px;` : `background:${i > 4 ? '#FFF3D6' : '#FFFFFF'};`}border-radius:10px;display:flex;flex-direction:column;align-items:center;justify-content:${inner ? 'space-between' : 'center'};padding:4px 0;font-weight:800;font-size:${o.fs || 21}px;line-height:26px">${WD[i]}${inner}</div>`;
const EV = [['desserts and sweets/cake', 'syntymäpäivään', 'syntymäpäivä'], ['camping/backpack', 'retkeen', 'retki'], ['activities/swimming', 'uimahallipäivään', 'uimahallipäivä'], ['activities/theater', 'nukketeatteriin', 'nukketeatteri'], ['toys/teddy_bear', 'lelupäivään', 'lelupäivä'], ['sachunterricht/tunn-pannkaka', 'lettupäivään', 'lettupäivä']];
const WDP = ['maanantaita', 'tiistaita', 'keskiviikkoa', 'torstaita', 'perjantaita', 'lauantaita', 'sunnuntaita'];
PAGES['K-137'] = {
  mode: 'kalenteri', title: 'Kalenteri: montako yötä vielä?',
  how: {
    1: 'Viikko alkaa maanantaista. Tämä päivä on merkitty oranssilla reunalla. Lapsi miettii, mikä päivä on huomenna tai mikä oli eilen, ja ympyröi päivän. Lue viikonpäivät yhdessä ääneen ja osoita samalla.',
    2: 'Oranssi reuna on tänään. Kuva näyttää päivän, jota odotetaan. Lapsi laskee yöt: yksi hyppy päivästä seuraavaan on yksi yö.',
    3: 'Tässä on kokonainen kuukausi. Lapsi etsii päivät, laskee yöt ja kirjoittaa tai ympyröi vastauksen. Laskekaa yöt sormella hyppien.',
  },
  need: 'Eskarin oma viikko- tai kuukausikalenteri ja kynä.',
  talk: { 1: 'Mikä päivä on tänään? Mitä teemme huomenna?', 2: 'Miksi laskemme öitä emmekä päiviä?', 3: 'Mitä sinä odotat? Montako yötä siihen on?' },
  fn(lv) {
    if (lv === 1) {
      const TD = many(4, () => ri(0, 6)), tom = yesNo(4, 'huom'), at = spots(4, 3);
      return { html: [rows(TD.map((d, i) => { const r = (d + (tom[i] ? 1 : 6)) % 7, w = [(d + (tom[i] ? 6 : 1)) % 7, (d + pick([2, 3])) % 7].filter((x) => x !== r); return { say: `Tänään on ${WDN[d]}. ${tom[i] ? 'Mikä päivä on huomenna?' : 'Mikä päivä oli eilen?'}`, key: WDN[r], fact: { t: 'wday', d, k: tom[i] ? 1 : -1 }, lead: () => `<div style="display:flex;gap:3px">${WD.map((_, j) => dayTag(j, 45, 78, '', { on: j === d, fs: 19 })).join('')}</div>`, opts: seat(r, mix(w), at[i]).map((x) => dOpt(WD[x], x === r, () => dayTag(x, 58, 74, '', { fs: 24 }))) }; }), { avail: 704, leadW: 340, optH: 118 })] };
    }
    if (lv === 2) {
      const E = deal(EV, 4, 'juhla'), S = many(4, () => { const a = ri(0, 3), n = ri(1, 6); return a + n < 7 ? [a, n] : null; }, (x) => 'n' + x[1]), at = spots(4, 3);
      return { html: [rows(S.map(([a, n], i) => ({ say: `Tänään on ${WDN[a]}. Montako yötä on vielä ${E[i][1]}?`, key: `${n} ${n === 1 ? 'yö' : 'yötä'}`, fact: { t: 'nights', a, b: a + n }, lead: () => `<div style="display:flex;gap:3px">${WD.map((_, j) => dayTag(j, 56, 104, j === a + n ? pic(E[i][0], 46) : ' ', { on: j === a })).join('')}</div>`, opts: numOpts(n, 3, at[i], 1, 7) })), { avail: 704, leadW: 412 })] };
    }
    const len = pick([30, 31]), st = (page().v * 2 + ri(0, 1)) % 7, E = deal(EV, 2, 'juhla'), a = ri(2, 9), n = [7, 10, 5, 12, 8, 11, 6, 9][(page().v - 1) % 8], b = a + n, c = b + ri(3, len - b - 1 > 9 ? 9 : Math.max(3, len - b - 1)), cw = 58, ch = 50;
    const wd = (d) => (st + d - 1) % 7, asks = ri(11, 28), howMany = (q) => Array.from({ length: len }, (_, i) => i + 1).filter((d) => wd(d) === q).length, five = page().v % 5 === 2 || page().v % 5 === 4, many1 = pick([0, 1, 2, 3, 4, 5, 6].filter((q) => howMany(q) === (five ? 5 : 4))), cntW = howMany(many1);
    const cells = Array.from({ length: Math.ceil((st + len) / 7) * 7 }, (_, i) => { const d = i - st + 1; return d < 1 || d > len ? `<div style="height:${ch}px"></div>` : `<div data-fy-date="${d}" style="box-sizing:border-box;height:${ch}px;border:${d === a ? `4px solid ${T.coral};background:${T.coralSoft}` : `1.6px solid ${T.grid};background:${i % 7 > 4 ? '#FFF3D6' : '#FFFFFF'}`};border-radius:7px;display:flex;align-items:center;justify-content:center;gap:3px;font-weight:800;font-size:18px;line-height:20px">${d}${d === b ? pic(E[0][0], 28) : d === c ? pic(E[1][0], 28) : ''}</div>`; }).join('');
    const cal = `<div data-fy-box data-fy-cal="${st},${len}" style="width:${W}px;display:grid;grid-template-columns:repeat(7,90px);gap:4px;justify-content:center">${WD.map((w) => `<div style="height:26px;border-radius:7px;background:${T.teal};color:#FFFFFF;font-weight:800;font-size:17px;line-height:26px;text-align:center">${w}</div>`).join('')}${cells}</div>`, at = spots(2, 3), rw = wd(asks), left = 690 - 30 - (cells.match(/data-fy-date|<div style="height/g).length / 7) * (ch + 4);
    return { html: [cal, rows([
      { say: `Oranssi reuna on tänään. Montako yötä on vielä ${E[0][1]}?`, key: `${n} yötä`, fact: { t: 'nights', a, b }, leadW: 70, lead: () => pic(E[0][0], 60), opts: numOpts(n, 3, at[0], 2, 14) },
      { say: `Etsi kalenterista luku ${asks}. Mikä viikonpäivä silloin on?`, key: WDN[rw], fact: { t: 'date', d: asks, st }, leadW: 70, lead: () => num(asks, 64, { k: 0.62 }), opts: seat(rw, mix([0, 1, 2, 3, 4, 5, 6].filter((x) => x !== rw)).slice(0, 2), at[1]).map((x) => dOpt(WD[x], x === rw, (w, h) => dayTag(x, 74, Math.min(h, 62), '', { fs: 24 }))) },
      { say: `Montako ${WDP[many1]} tässä kuussa on? Laske ja kirjoita.`, key: String(cntW), fact: { t: 'count', st, len, w: many1 }, leadW: 70, lead: () => dayTag(many1, 62, 56, '', { fs: 24 }), tail: () => box(String(cntW), { w: 76, h: 60 }) },
    ], { avail: Math.min(360, left) })] };
  },
};

/* ------------------------------------------------------------------ K-138: [name, minutes (about), drawing (w, h), genitive form for "kestää"] */
const sauna = (w, h) => svg(160, 120, `<rect width="160" height="120" rx="8" fill="#D9A566"/><path d="M0 24 H160 M0 48 H160 M0 72 H160" stroke="#B98343" stroke-width="2"/><rect y="96" width="160" height="24" fill="#A9743F"/><rect x="66" y="62" width="88" height="10" rx="2" fill="#F0CF9B" stroke="${INK}" stroke-width="2"/><path d="M76 72 V96 M144 72 V96" stroke="${INK}" stroke-width="7"/><path d="M76 72 V95 M144 72 V95" stroke="#F0CF9B" stroke-width="3.4"/><rect x="14" y="60" width="38" height="38" rx="3" fill="#5B636B" stroke="${INK}" stroke-width="2.4"/><g fill="#A5ADB4" stroke="${INK}" stroke-width="1.6"><ellipse cx="22" cy="57" rx="8" ry="6"/><ellipse cx="34" cy="55" rx="8" ry="7"/><ellipse cx="45" cy="58" rx="7" ry="5"/></g><path d="M24 44 q-6 -8 0 -15 q6 -7 0 -15 M42 44 q-6 -8 0 -15 q6 -7 0 -15" fill="none" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round"/><path d="M98 44 h28 l-3 18 h-22 Z" fill="#C98F55" stroke="${INK}" stroke-width="2"/><path d="M98 44 q14 -16 28 0" fill="none" stroke="${INK}" stroke-width="2"/>`, { px: Math.min(w, h * 4 / 3) });
const sc43 = (f) => (w, h, v) => { const a = Math.floor(Math.min(w, h * 4 / 3)); return f(a, Math.floor(a * 0.75), v); };
const DUR = {
  kadet: ['käsien pesu', 0.7, (w, h) => SP.obj('tval', Math.min(w, h, 116))], hampaat: ['hampaiden pesu', 2, (w, h) => pic('around the house/toothbrush', Math.min(w, h, 116))], pipo: ['pipon laittaminen päähän', 0.1, (w, h) => pic('winter/hat', Math.min(w, h, 116))], kenka: ['kengännauhojen solmiminen', 1, sc43((a, b, v) => FS('lacet', a, b, v))],
  heitto: ['yksi pallonheitto', 0.05, sc43((a, b, v) => SP.scene('kasta', a, b, v))], lounas: ['lounaan syöminen', 25, sc43((a, b, v) => SP.scene('lunch', a, b, v))], yo: ['yöuni', 600, sc43((a, b, v) => FS('j-nuit', a, b, v))], sauna: ['saunominen', 30, sauna], retki: ['metsäretki', 180, (w, h) => pic('activities/hiking', Math.min(w, h, 126))],
  uinti: ['uimahallissa käynti', 60, (w, h) => pic('activities/swimming', Math.min(w, h, 126))], palapeli: ['ison palapelin kokoaminen', 25, (w, h) => FA.jigsaw(Math.min(w, h * 1.3, 140))], maalaus: ['kuvan maalaaminen', 20, sc43((a, b, v) => SP.scene('malar', a, b, v))],
};
PAGES['K-138'] = {
  mode: 'kestaa-kauemmin', title: 'Kumpi kestää kauemmin?',
  how: {
    1: 'Nimetkää ensin kuvat. Lapsi miettii, kumpi kestää kauemmin, ja ympyröi sen. Joskus kysytään, kumpi on nopeammin ohi.',
    2: 'Nyt vertaillaan kolmea asiaa. Lapsi ympyröi sen, joka kestää kauimmin tai on nopeimmin ohi.',
    3: 'Taputtakaa tasaisesti ja laskekaa ääneen, kun yksi lapsista tekee asian. Lapsi kirjoittaa ensin arvion, sitten taputusten määrän. Alhaalla on valmiita tuloksia vertailtavaksi.',
  },
  need: { 1: 'Kynä. Kokeilkaa: ehditkö laittaa pipon päähän ennen kuin kaveri on pessyt kädet?', 2: 'Kynä ja halutessanne tiimalasi.', 3: 'Kynä.' },
  talk: { 1: 'Mitä ehdit tehdä, kun peset hampaita?', 2: 'Tuntuuko odottaminen pitkältä? Mikä menee nopeasti?', 3: 'Miksi pitää taputtaa tasaisesti?' },
  fn(lv) {
    const ks = Object.keys(DUR), v = ri(0, 7);
    if (lv === 1) {
      const all = []; for (const a of ks) for (const b of ks) if (DUR[a][1] >= DUR[b][1] * 8) all.push([a, b]);
      const S = many(4, () => pick(all), (x) => x), long = yesNo(4, 'kauemmin'), at = spots(4, 2);
      return { html: [rows(S.map(([a, b], i) => { const r = long[i] ? a : b, o = seat(r, [r === a ? b : a], at[i]); return { say: `${long[i] ? 'Kumpi kestää kauemmin' : 'Kumpi on nopeammin ohi'}: ${DUR[o[0]][0]} vai ${DUR[o[1]][0]}?`, key: DUR[r][0], fact: { t: 'time', q: long[i] ? 'max' : 'min' }, opts: o.map((k) => dOpt(DUR[k][0], k === r, (w, h) => DUR[k][2](Math.min(w, 200), h, v + i))) }; }), { avail: 704 })] };
    }
    if (lv === 2) {
      const S = many(4, () => { const t = mix(ks).slice(0, 3), s = t.map((k) => DUR[k][1]).sort((a, b) => a - b); return s[1] >= s[0] * 4 && s[2] >= s[1] * 4 ? t : null; }, (t) => t.slice().sort().join()), long = yesNo(4, 'kauimmin'), at = spots(4, 3);
      return { html: [rows(S.map((t, i) => { const o = t.slice().sort((a, b) => DUR[b][1] - DUR[a][1]), r = long[i] ? o[0] : o[2]; return { say: ((n) => `${long[i] ? 'Mikä kestää kauimmin' : 'Mikä on nopeimmin ohi'}: ${n[0]}, ${n[1]} vai ${n[2]}?`)(t.map((k) => DUR[k][0]).sort((x, y) => x.localeCompare(y, 'fi'))), key: DUR[r][0], fact: { t: 'time', q: long[i] ? 'max' : 'min' }, opts: seat(r, mix(o.filter((x) => x !== r)), at[i]).map((k) => dOpt(DUR[k][0], k === r, (w, h) => DUR[k][2](w, h, v + i))) }; }), { avail: 704 })] };
    }
    const TRY = deal([['Rakenna viiden palikan torni.', (h) => A.bouw([['k', 0, 0], ['k', 0, 1], ['k', 0, 2], ['k', 0, 3], ['k', 0, 4]], Math.floor((h - 14) / 5.2), {}), 'viisi palikkaa'], ['Heitä pallo koriin kolme kertaa.', (h) => SP.scene('kasta', Math.floor(h * 1.33), h, v), 'pallo', 'kori'], ['Kulje hiljaa huoneen toiselle puolelle.', (h) => pic('activities/hiking', h)], ['Laita pipo päähän ja ota se pois.', (h) => pic('winter/hat', h), 'pipo'], ['Piirrä kukka.', (h) => pic('spring/flower', h), 'paperi'], ['Hyppää kymmenen kertaa.', (h) => SK.move('hoppa', Math.floor(h * 1.33), h, v)], ['Kyykisty viisi kertaa.', (h) => SK.move('boj', Math.floor(h * 1.33), h, v)], ['Hae kirja ja vie se takaisin.', (h) => pic('classroom/book', h), 'kirja']], 3, 'kokeile');
    const cl = `<span style="line-height:0">${A.klap(38)}</span>`, hd = (x) => `<span style="font-weight:800;font-size:16px;line-height:20px">${x}</span>`;
    const top = rows(TRY.map(([s, f]) => ({ say: `${s} Montako taputusta se kestää? Arvioi ensin.`, key: 'lapsen omat luvut', fact: { t: 'own' }, lead: (w, h) => f(Math.min(h, 104)), tail: () => flex([colm([hd('Arvio'), box(null, { w: 92, h: 70 })], 4), cl, colm([hd('Tulos'), box(null, { w: 92, h: 70 })], 4)], 22) })), { avail: 400, leadW: 170 });
    const N = until(() => { const a = [ri(4, 7), ri(8, 11), ri(12, 15)]; return a; }), P3 = deal([['vehicles/car', 'auto', 'Auton'], ['toys/train', 'juna', 'Junan'], ['toys/ball', 'pallo', 'Pallon'], ['toys/robot', 'robotti', 'Robotin'], ['toys/boat', 'vene', 'Veneen']], 3, 'matka'), O = mix([0, 1, 2]), slow = page().v % 2 === 0, rj = slow ? 2 : 0;
    const clapN = (n) => svg(176, 58, Array.from({ length: n }, (_, i) => `<g transform="translate(${3 + (i % 8) * 21.5} ${3 + Math.floor(i / 8) * 28})"><path d="M10 1 L12.6 7.4 L19 8 L14 12.4 L15.6 19 L10 15.4 L4.4 19 L6 12.4 L1 8 L7.4 7.4 Z" fill="#F2A03D" stroke="${INK}" stroke-width="1.3" stroke-linejoin="round"/></g>`).join(''), { attr: ` data-fy-claps="${n}"` });
    const low = rows([{ say: `Yksi oranssi tähti on yksi taputus. Kolme lelua kulki lattian poikki. ${slow ? 'Minkä lelun matka kesti kauimmin?' : 'Mikä lelu oli nopeimmin perillä?'}`, key: `${P3[O[O.indexOf(rj)]][1]}, ${N[rj]} taputusta`, fact: { t: 'claps', q: slow ? 'max' : 'min' }, opts: O.map((j) => dOpt(P3[j][1], j === rj, () => colm([pic(P3[j][0], 92), clapN(N[j])], 8))) }], { avail: 226 });
    const need = ['kynä', ...TRY.flatMap((x) => x.slice(2))]; return { html: [top, low], need: up(need.length > 1 ? need.slice(0, -1).join(', ') + ' ja ' + need[need.length - 1] : need[0]) + '.' };
  },
};

/* ------------------------------------------------------------------ K-823 */
const FIND = { kapy: ['käpy', 'käpyjä', (x, y, s) => im('miscellaneous/pinecone', x, y, s)], lehti: ['lehti', 'lehtiä', (x, y, s) => im('spring/leaf', x, y, s)], kivi: ['kivi', 'kiviä', (x, y, s) => `<svg x="${x}" y="${y}" width="${s}" height="${s}" viewBox="0 0 100 100"><path d="M8 80 Q8 34 48 30 Q90 32 92 80 Z" fill="#9AA3AB" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/><path d="M24 58 Q30 44 46 42" fill="none" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round"/></svg>`], terho: ['tammenterho', 'tammenterhoja', (x, y, s) => im('miscellaneous/acorn', x, y, s)], sieni: ['sieni', 'sieniä', (x, y, s) => im('sachunterricht/karljohan', x, y, s)], vadelma: ['vadelma', 'vadelmia', (x, y, s) => im('fruits/raspberry', x, y, s)] };
const im = (p, x, y, s) => `<image href="${K.src(p)}" x="${x}" y="${y}" width="${s}" height="${s}"/>`;
const chart = (ks, v, max, cw, ch, fill) => { const H = max * ch, w = 40 + ks.length * (cw + 16); let b = ''; for (let i = 1; i <= max; i++) b += tx(18, 6 + H - (i - 0.5) * ch + 6, i, 17); ks.forEach((k, i) => { const x = 40 + i * (cw + 16); for (let j = 0; j < max; j++) { const y = 6 + H - (j + 1) * ch; b += `<rect x="${x}" y="${y}" width="${cw}" height="${ch}" fill="#FFFFFF" stroke="${fill ? '#6E675C' : T.grid}" stroke-width="1.6"/>`; if (!fill && j < v[i]) b += FIND[k][2](x + (cw - ch + 4) / 2, y + 2, ch - 4); } b += FIND[k][2](x + (cw - 46) / 2, H + 13, 46); }); return svg(w, H + 62, b + `<path d="M36 6 V${H + 6} H${w}" fill="none" stroke="${INK}" stroke-width="3"/>`, { attr: fill ? ` data-fy-tofill="${v ? v.join() : 'own'}"` : ` data-fy-chart="${v.join()}"` }); };
const fOpt = (k, r) => dOpt(FIND[k][0], r, (w, h) => svg(100, 100, FIND[k][2](4, 4, 92), { px: Math.min(w, h, 92) }));
PAGES['K-823'] = {
  mode: 'kuvadiagrammi', title: 'Mitä löysimme eniten? Kuvadiagrammi',
  how: {
    1: 'Lapset keräsivät metsästä aarteita ja asettivat ne pinoihin. Yksi kuva on yksi löytö. Lapsi katsoo, mikä pino on korkein ja mikä matalin, ja ympyröi vastauksen.',
    2: 'Lapsi laskee yläreunan löydöt laji kerrallaan ja värittää yhtä monta ruutua, alhaalta ylöspäin. Sitten hän vastaa kysymyksiin diagrammin avulla.',
    3: 'Lapsi lukee ensin valmiin diagrammin. Sitten ryhmä tekee oman tutkimuksen: jokainen valitsee yhden kolmesta, ja jokaista valintaa kohti väritetään yksi ruutu.',
  },
  need: { 1: 'Metsästä kerättyjä aarteita: rakentakaa sama diagrammi lattialle.', 2: 'Värikynä. Aluksi voitte lajitella oikeita käpyjä, lehtiä ja kiviä.', 3: 'Värikynä. Kysykää korkeintaan seitsemältä lapselta.' },
  talk: { 1: 'Mitä näet heti, ilman että lasket?', 2: 'Montako löytöä on yhteensä?', 3: 'Mitä saitte selville? Mitä kysyisitte seuraavaksi?' },
  fn(lv) {
    const k3 = deal(Object.keys(FIND), lv === 3 ? 4 : 3, 'laji'), mx = lv === 3 ? 7 : 6, V = until(() => { const v = k3.map(() => ri(1, mx)); return new Set(v).size === v.length && Math.max(...v) >= mx - 1 ? v : null; }), hi = V.indexOf(Math.max(...V)), lo = V.indexOf(Math.min(...V)), at = spots(3, 3), idx = V.map((_, i) => i);
    const most = (big, i) => { const r = big ? hi : lo; return { say: big ? 'Mitä löytyi eniten?' : 'Mitä löytyi vähiten?', key: `${FIND[k3[r]][0]}, ${V[r]}`, fact: { t: 'chart', q: big ? 'max' : 'min', k: k3.map((x) => FIND[x][0]) }, opts: seat(r, mix(idx.filter((x) => x !== r)).slice(0, 2), at[i]).map((x) => fOpt(k3[x], x === r)) }; };
    const cnt = (i) => { const j = pick(idx); return { say: `Montako kuvaa tässä pinossa on? (${FIND[k3[j]][0]})`, key: String(V[j]), fact: { t: 'chart', q: 'n', j, k: k3.map((x) => FIND[x][0]) }, leadW: 100, lead: () => svg(100, 100, FIND[k3[j]][2](4, 4, 92), { px: 80 }), opts: numOpts(V[j], 3, at[i], 1, 8) }; };
    const diff = (i) => { const [a, b] = until(() => { const x = pick(idx), y = pick(idx); return V[x] - V[y] >= 1 && V[x] - V[y] <= 4 ? [x, y] : null; }), d = V[a] - V[b], first = (page().v + lv) % 2 ? [a, b] : [b, a]; return { say: `Kumpaa löytyi enemmän: ${FIND[k3[first[0]]][1]} vai ${FIND[k3[first[1]]][1]}? Montako enemmän? Ympyröi luku.`, key: `${FIND[k3[a]][1]}, ${d} enemmän`, fact: { t: 'chart', q: 'diff', a, b, k: k3.map((x) => FIND[x][0]) }, leadW: 150, lead: () => flex(first.map((x) => svg(100, 100, FIND[k3[x]][2](4, 4, 92), { px: 68 })), 6), opts: numOpts(d, 3, at[i], 1, 6) }; };
    if (lv === 1) return { html: [look(chart(k3, V, 6, 96, 42), 334), rows([most(true, 0), most(false, 1), cnt(2)], { avail: 352 })] };
    if (lv === 2) {
      const all = mix(k3.flatMap((k, i) => Array(V[i]).fill(k))), per = Math.ceil(all.length / 2), s = Math.min(48, Math.floor(630 / per));
      say('Laske, montako löytöä kutakin on, ja väritä yhtä monta ruutua.'); page().lab = 'Diagrammi'; note(k3.map((k, i) => `${FIND[k][0]} ${V[i]}`).join('; ')); page().lab = '';
      return { html: [look(svg(per * s + 6, 2 * s + 6, all.map((k, j) => FIND[k][2](3 + (j % per) * s, 3 + Math.floor(j / per) * s, s - 5)).join(''), { attr: ` data-fy-pile="${k3.map((k) => V[k3.indexOf(k)]).join()}"` }), 120), flex([chart(k3, V, 6, 96, 38, true)], 0, `width:${W}px`), rows([most(page().v % 2 === 1, 0), diff(1)], { avail: 250 })] };
    }
    const own = deal(['kapy', 'lehti', 'kivi', 'terho', 'sieni', 'vadelma'], 3, 'oma');
    const top = look(chart(k3, V, 7, 96, 28), 266), ask = rows([most(page().v % 2 === 0, 0), diff(1)], { avail: 204 });
    say('Kysykää kavereilta: Minkä näistä sinä haluaisit löytää metsäretkellä? Värittäkää jokaista vastausta kohti yksi ruutu.');
    page().lab = 'Oma tutkimus'; note('ryhmän omat vastaukset'); page().lab = '';
    return { html: [top, ask, flex([chart(own, null, 7, 96, 21, true)], 0, `width:${W}px`)] };
  },
};

/* ------------------------------------------------------------------ K-160 */
const pawn = (px, c) => svg(60, 100, `<path d="M30 4 a16 16 0 0 1 9 29 Q42 58 54 82 Q56 94 46 96 H14 Q4 94 6 82 Q18 58 21 33 A16 16 0 0 1 30 4 Z" fill="${c}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>`, { px });
const TOK = [['sininen', '#3F78C8', '#C9DAF0'], ['punainen', '#D9483B', '#F5CFCA'], ['vihreä', '#5FA35A', '#D2E6CF'], ['keltainen', '#F2C14E', '#FBECC6'], ['violetti', '#8E6CC5', '#DDD1F0']];
/** green = forward, red = back; on the lower row of the game forward points to the left (left = true) */
const dirArrow = (fwd, px, left = false) => svg(60, 44, `<path d="${fwd !== left ? 'M4 15 H34 V4 L56 22 L34 40 V29 H4 Z' : 'M56 15 H26 V4 L4 22 L26 40 V29 H56 Z'}" fill="${fwd ? '#5FA35A' : '#D9483B'}" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/>`, { px, attr: ` data-fy-dir="${fwd ? 'eteen' : 'taakse'},${fwd !== left ? 'oikealle' : 'vasemmalle'}"` });
const board = (n, per, sq, o) => `<div style="display:grid;grid-template-columns:repeat(${per},${sq}px);gap:${o.gap || 3}px;row-gap:${o.rg || 3}px;padding-top:0">${Array.from({ length: n }, (_, i) => { const k = i + 1, tk = (o.tokens || []).find((t) => t[0] === k); return `<div ${o.right === undefined ? '' : `data-fy-opt="${k}" data-fy-right="${k === o.right ? 1 : 0}"`} style="box-sizing:border-box;width:${sq}px;height:${o.h || sq}px;border:2px solid ${INK};border-radius:7px;background:${k % 2 ? '#FFFFFF' : '#F7F1E3'};display:flex;flex-direction:column;align-items:center;justify-content:flex-end;line-height:0;padding-bottom:3px">${tk ? pawn(o.pw || 22, tk[1]) : ''}<span style="font-weight:800;font-size:${o.fs || 17}px;line-height:${(o.fs || 17) + 3}px">${k}</span></div>`; }).join('')}</div>`;
PAGES['K-160'] = {
  mode: 'pelilauta', title: 'Pelilauta: eteenpäin ja taaksepäin',
  how: {
    1: 'Nappula siirtyy eteenpäin niin monta ruutua kuin nopassa on pisteitä. Ruutu, jossa nappula on, ei ole ensimmäinen askel. Lapsi ympyröi ruudun, johon nappula tulee.',
    2: 'Vihreä nuoli tarkoittaa eteenpäin, punainen taaksepäin. Lapsi siirtää nappulaa ja ympyröi ruudun, johon se tulee. Rivin lopusta jatketaan seuraavan rivin alkuun.',
    3: 'Vaalea nappula näyttää, mistä lähdettiin, ja tumma, mihin tultiin. Lapsi ympyröi nopan, joka heitettiin. Pelatkaa sitten alhaalla: vihreästä ruudusta siirrytään kaksi ruutua eteenpäin, punaisesta kaksi ruutua taaksepäin. Se voittaa, joka on ensin ruudussa 20.',
  },
  need: { 1: 'Kynä ja pieni nappula tai nappi.', 2: 'Kynä ja pieni nappula tai nappi.', 3: 'Noppa ja kaksi eriväristä nappulaa tai nappia.' },
  talk: { 1: 'Monellako pääsisit ruutuun 10?', 2: 'Mitä tapahtuu luvulle, kun mennään taaksepäin?', 3: 'Mikä nopan luku olisi paras juuri nyt? Miksi?' },
  fn(lv) {
    const C = deal(TOK, 3, 'nappula');
    if (lv < 3) {
      const n = lv === 1 ? 5 : 4, top = lv === 1 ? 10 : 20, fwd = lv === 1 ? Array(5).fill(true) : yesNo(4, 'suunta');
      const S = many(n, (i) => { const a = ri(1, top), d = ri(1, 6), e = fwd[i] ? a + d : a - d; return e >= 1 && e <= top && (lv === 1 || a > 4) ? [a, d, e] : null; }, (x) => ['a' + x[0], 'e' + x[2]]);
      return { html: [`<div style="display:flex;flex-direction:column;gap:11px">${S.map(([a, d, e], i) => rows([{ say: `Nappula on ruudussa ${a}. Siirrä sitä ${n1w(d)} ${fwd[i] ? 'eteenpäin' : 'taaksepäin'}. Mihin ruutuun se tulee?`, key: `ruutuun ${e}`, fact: { t: 'move', a, d: fwd[i] ? d : -d }, leadW: 118, lead: () => flex([D.die(d, 56), dirArrow(fwd[i], 52)], 8), tail: () => `<div data-fy-item="q" data-fy-need="1">${board(top, 10, 41, { tokens: [[a, C[i % 3][1]]], right: e, h: lv === 1 ? 84 : 64, pw: lv === 1 ? 24 : 18 })}</div>` }], { avail: lv === 1 ? 126 : 166 })).join('')}</div>`] };
    }
    const S = many(3, () => { const a = ri(1, 15), d = ri(2, 6), s = pick([1, -1]), e = a + s * d; return e >= 1 && e <= 20 ? [a, e, d] : null; }, (x) => ['a' + x[0], 'd' + x[2]]), at = spots(3, 3), sp = until(() => { const f = mix([3, 6, 8, 12, 15]).slice(0, 2), b = mix([5, 9, 13, 16, 18]).slice(0, 2); const all = [...f, ...b]; return f.every((x) => !all.includes(x + 2)) && b.every((x) => !all.includes(x - 2)) ? { f, b } : null; });
    const game = `<div data-fy-task="1" data-fy-game="1" style="display:grid;grid-template-columns:repeat(10,63px);gap:5px;width:${W}px">${Array.from({ length: 20 }, (_, i) => { const r = Math.floor(i / 10), k = r ? 30 - i : i + 1, f = sp.f.includes(k), b = sp.b.includes(k); return `<div data-fy-square="${k}" style="box-sizing:border-box;height:78px;border:2.4px solid ${INK};border-radius:9px;background:${k === 20 ? '#FFF0B8' : f ? '#D2E6CF' : b ? '#F5CFCA' : '#FFFFFF'};display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;line-height:0"><span style="font-weight:800;font-size:21px;line-height:24px">${k}</span>${f ? dirArrow(true, 34, r === 1) : b ? dirArrow(false, 34, r === 1) : k === 20 ? SK.rowSign('stjarna', 28) : ''}</div>`; }).join('')}</div>`;
    const r = `<div style="display:flex;flex-direction:column;gap:11px">${S.map(([a, e, d], i) => rows([{ say: 'Vaalea nappula on lähtöruutu, tumma on se ruutu, johon tultiin. Mikä nopan luku heitettiin?', key: `${d} (ruudusta ${a} ruutuun ${e})`, fact: { t: 'dieof', a, e }, leadW: 392, lead: () => board(20, 10, 36, { tokens: [[a, C[i % 3][2]], [e, C[i % 3][1]]], h: 58, pw: 16, fs: 16 }), opts: seat(d, near(d, 2, 1, 6), at[i]).map((x) => dOpt(String(x), x === d, () => D.die(x, 46))) }], { avail: 146 })).join('')}</div>`;
    say('Pelatkaa alhaalla. Ylärivillä mennään oikealle, alarivillä takaisin vasemmalle.');
    return { html: [r, game] };
  },
};
const n1w = (n) => (n === 1 ? 'yksi ruutu' : `${NUMS[n]} ruutua`);

/* ------------------------------------------------------------------ K-181 */
const tally = (n, h = 34) => { const g = Math.floor(n / 5), r = n % 5; let x = 4, b = ''; const l = (x1, y1, x2, y2) => `<path d="M${x1} ${y1} L${x2} ${y2}" stroke="${INK}" stroke-width="3.6" stroke-linecap="round"/>`; for (let i = 0; i < g; i++) { for (let j = 0; j < 4; j++) b += l(x + j * 9, 4, x + j * 9, 34); b += l(x - 5, 30, x + 32, 8); x += 46; } for (let j = 0; j < r; j++) b += l(x + j * 9, 4, x + j * 9, 34); return svg(Math.max(30, x + (r ? r * 9 : -8) + 2), 38, b, { attr: ` data-fy-tally="${n}"` }); };
PAGES['K-181'] = {
  mode: 'noppa-viivat', title: 'Noppa ja viivat: mikä luku tuli useimmin?',
  how: {
    1: 'Tämä on tukkimiehen kirjanpito: yksi heitto on yksi viiva, ja joka viides viiva vedetään neljän yli. Lapsi katsoo viivoja ja ympyröi nopan, joka tuli useimmin tai harvimmin.',
    2: 'Ylhäällä näkyvät kaikki heitot. Lapsi vetää jokaisesta heitosta yhden viivan oikean nopan kohdalle. Viides viiva vedetään neljän yli. Sitten hän vastaa kysymyksiin.',
    3: 'Lapsi heittää noppaa 20 kertaa ja vetää joka heitosta viivan. Lopuksi hän ympyröi luvun, joka tuli useimmin. Jos kaksi lukua tuli yhtä monta kertaa, hän ympyröi molemmat.',
  },
  need: { 1: 'Kynä ja tikkuja, joilla voitte tehdä samat viivat.', 2: 'Kynä. Ruksatkaa heitto, kun viiva on vedetty.', 3: 'Iso noppa ja kynä.' },
  talk: { 1: 'Miksi viides viiva vedetään poikittain?', 2: 'Montako kertaa heitettiin yhteensä?', 3: 'Voiko etukäteen tietää, mikä luku tulee useimmin? Tuliko kaverilla sama?' },
  fn(lv) {
    const cell = (d, n) => (w, h) => colm([D.die(d, 52), tally(n)], 12);
    if (lv === 1) {
      const S = many(4, () => { const v = [ri(1, 9), ri(1, 9), ri(1, 9)], s = v.slice().sort((a, b) => a - b); return s[0] < s[1] && s[1] < s[2] && s[2] - s[1] <= 4 ? v : null; }), F = many(4, () => mix([1, 2, 3, 4, 5, 6]).slice(0, 3).sort((a, b) => a - b), (x) => x.join()), most = yesNo(4, 'useimmin');
      return { html: [rows(S.map((v, i) => { const r = v.indexOf(most[i] ? Math.max(...v) : Math.min(...v)); return { say: most[i] ? 'Mikä luku tuli useimmin?' : 'Mikä luku tuli harvimmin?', key: `${F[i][r]}, ${v[r]} kertaa`.replace(/, 1 kertaa/, ', 1 kerran'), fact: { t: 'tally', q: most[i] ? 'max' : 'min' }, opts: F[i].map((d, j) => dOpt(String(d), j === r, cell(d, v[j]))) }; }), { avail: 704 })] };
    }
    if (lv === 2) {
      const F = mix([1, 2, 3, 4, 5, 6]).slice(0, 3).sort((a, b) => a - b), V = until(() => { const v = [ri(1, 7), ri(1, 7), ri(1, 7)], s = v[0] + v[1] + v[2]; return new Set(v).size === 3 && s >= 11 && s <= 14 && Math.max(...v) >= 5 ? v : null; }), all = mix(F.flatMap((d, i) => Array(V[i]).fill(d)));
      const tab = `<div data-fy-task="1" style="display:flex;flex-direction:column;gap:9px;width:${W}px">${F.map((d, i) => `<div class="fy-c" style="padding:7px 14px;gap:18px;height:78px">${D.die(d, 58)}${draw(530, 60).replace('data-fy-draw="1"', `data-fy-draw="1" data-fy-key="${V[i]}" data-fy-of="${d}"`)}</div>`).join('')}</div>`;
      say('Vedä jokaisesta heitosta yksi viiva oikean nopan kohdalle.'); page().lab = 'Viivat'; note(F.map((d, i) => `${d}: ${V[i]} ${V[i] === 1 ? 'viiva' : 'viivaa'}`).join('; ')); page().lab = '';
      const q = (big) => { const r = V.indexOf(big ? Math.max(...V) : Math.min(...V)); return { say: big ? 'Mikä luku tuli useimmin?' : 'Mikä luku tuli harvimmin?', key: String(F[r]), fact: { t: 'throws', q: big ? 'max' : 'min', all }, opts: F.map((d, j) => dOpt(String(d), j === r, () => D.die(d, 54))) }; };
      return { html: [look(`<div data-fy-throws="${all.join()}" style="display:grid;grid-template-columns:repeat(7,64px);gap:9px 14px">${all.map((d) => D.die(d, 52)).join('')}</div>`, 144), tab, rows(page().v % 2 ? [q(true), q(false)] : [q(false), q(true)], { avail: 216 })] };
    }
    const V = until(() => { const v = [ri(2, 8), ri(2, 8), ri(2, 8)]; return new Set(v).size === 3 ? v : null; }), F = mix([1, 2, 3, 4, 5, 6]).slice(0, 3).sort((a, b) => a - b), r = V.indexOf(Math.max(...V)), rest = V.filter((_, j) => j !== r), nx = Math.max(...rest), j2 = V.indexOf(nx);
    const t = rows([{ say: `Kaveri heitti noppaa. Kuinka monta viivaa enemmän on luvulla ${F[r]} kuin luvulla ${F[j2]}? Kirjoita.`, key: `${V[r]} − ${nx} = ${V[r] - nx}`.replace(/^.*= /, ''), fact: { t: 'more', a: V[r], b: nx }, tail: () => flex([...F.map((d, j) => cell(d, V[j])()), box(String(V[r] - nx), { w: 74, h: 74 })], 30) }], { avail: 150 });
    say('Heitä noppaa 20 kertaa. Vedä joka heitosta yksi viiva. Ympyröi lopuksi luku, joka tuli useimmin.'); page().lab = 'Oma taulukko'; note('lapsen omat heitot, yhteensä 20 viivaa'); page().lab = '';
    return { html: [t, `<div data-fy-task="1" style="display:flex;flex-direction:column;gap:8px;width:${W}px">${[1, 2, 3, 4, 5, 6].map((d) => `<div class="fy-c" style="padding:6px 14px;gap:18px;height:82px">${D.die(d, 60)}${draw(530, 62)}</div>`).join('')}</div>`] };
  },
};

/* ------------------------------------------------------------------ K-139 */
const SHOP = [['fruits/apple', 'omena', 1], ['fruits/banana', 'banaani', 1], ['sachunterricht/mjolkpaket-ensam', 'maito', 2], ['At the Supermarket/bread', 'leipä', 3], ['At the Supermarket/juice', 'mehu', 2], ['At the Supermarket/cheese', 'juusto', 5], ['At the Supermarket/chocolate_bar', 'suklaalevy', 3], ['At the Supermarket/pizza', 'pizza', 4], ['toys/ball', 'pallo', 6], ['classroom/book', 'kirja', 9], ['toys/teddy_bear', 'nalle', 10], ['toys/car', 'leikkiauto', 7], ['winter/hat', 'pipo', 8], ['fruits/watermelon', 'vesimeloni', 4], ['toys/kite', 'leija', 9], ['toys/doll', 'nukke', 8]];
const TOTAL = (l) => l.reduce((a, b) => a + b, 0);
const purse = (list, s, w) => `<div data-fy-purse="${list.join()}" style="display:flex;flex-wrap:wrap;gap:4px;align-items:center;justify-content:center;width:${w}px">${list.map((v) => euro(v, s)).join('')}</div>`;
/** a set of coins and notes that makes v */
const makeUp = (v, big) => { const L = []; let r = v; if (big && r >= 5) { L.push(5); r -= 5; if (r >= 5 && pick([0, 1])) { L.push(5); r -= 5; } } while (r >= 2 && (L.length < 5 ? pick([0, 1, 1]) : 1)) { L.push(2); r -= 2; } while (r > 0) { L.push(1); r--; } return L.length <= 5 ? L : null; };
PAGES['K-139'] = {
  mode: 'maksa-tasan', title: 'Kauppaleikki: maksa tasan',
  how: {
    1: 'Lapsi katsoo hintalappua ja etsii rahat, joilla voi maksaa täsmälleen saman verran. Muistakaa: kahden euron kolikko on kaksi euroa, vaikka se on yksi kolikko.',
    2: 'Mukana on nyt myös viiden euron seteli. Lapsi laskee rahat ja ympyröi ne, joilla voi maksaa tasan.',
    3: 'Lapsi ostaa kaksi tavaraa, laskee hinnat yhteen ja kirjoittaa, paljonko tavarat maksavat yhteensä. Sitten hän ympyröi rahat, jotka riittävät tasan.',
  },
  need: 'Leikkirahaa: 1 ja 2 euron kolikoita ja 5 euron seteleitä. Tavaroita ja hintalappuja omaan kauppaan.',
  talk: { 1: 'Millä muulla tavalla voit maksaa saman hinnan?', 2: 'Kumpi on enemmän: kolme kahden euron kolikkoa vai yksi viiden euron seteli?', 3: 'Mitä kaupassa tapahtuu, jos annat liikaa rahaa?' },
  fn(lv) {
    const purses = (v, big, lo, hi) => until(() => { const r = makeUp(v, big); if (!r) return null; const w = []; for (let i = 0; i < 40 && w.length < 2; i++) { const x = pick([v - 2, v - 1, v + 1, v + 2]); if (x < lo || x > hi || w.some((q) => TOTAL(q) === x)) continue; const m = makeUp(x, big); if (m) w.push(m); } return w.length === 2 && (v < 3 || w.some((q) => q.length === r.length || q.length > r.length)) ? [r, w] : null; }, 'purse ' + v);
    if (lv < 3) {
      const n = 4, G = many(n, () => pick(SHOP.filter((x) => (lv === 1 ? x[2] >= 2 && x[2] <= 6 : x[2] >= 5))), (x) => [x[0], '€' + x[2]]), at = spots(n, 3);
      return { html: [rows(G.map((g, i) => { const [r, w] = purses(g[2], lv === 2, 1, 12), o = seat(r, w, at[i]); return { say: `${up(g[1])} maksaa ${g[2]} euroa. Millä rahoilla maksat tasan?`, key: `${r.map((x) => `${x} €`).join(' + ')}`, fact: { t: 'price', p: g[2] }, lead: () => colm([pic(g[0], 84), tag(g[2], 84)], 4), opts: o.map((m) => dOpt(`${TOTAL(m)} € (${m.join('+')})`, m === r, (w1) => purse(m, 0.78, w1))) }; }), { avail: 704, leadW: 112 })] };
    }
    const G = many(3, () => { const a = pick(SHOP), b = pick(SHOP), s = a[2] + b[2]; return a !== b && s >= 4 && s <= 10 ? [a, b, s] : null; }, (x) => [x[0][0], x[1][0], 's' + x[2]]), at = spots(3, 2);
    return { html: [rows(G.map(([a, b, s], i) => { const [r, w] = purses(s, s >= 5, 2, 12), o = seat(r, [w[0]], at[i]); return { say: `Ostat kaksi tavaraa: ${a[1]} maksaa ${a[2]} ${a[2] === 1 ? 'euron' : 'euroa'} ja ${b[1]} ${b[2]} ${b[2] === 1 ? 'euron' : 'euroa'}. Montako euroa ne maksavat yhteensä? Kirjoita luku. Millä rahoilla maksat tasan?`, key: `${s} €; ${r.map((x) => `${x} €`).join(' + ')}`, fact: { t: 'two', a: a[2], b: b[2] }, lead: () => flex([colm([pic(a[0], 74), tag(a[2], 74)], 4), colm([pic(b[0], 74), tag(b[2], 74)], 4), box(String(s), { w: 60, h: 66 })], 8), opts: o.map((m) => dOpt(`${TOTAL(m)} € (${m.join('+')})`, m === r, (w1) => purse(m, 0.8, w1))) }; }), { avail: 704, leadW: 244 })] };
  },
};

/* ------------------------------------------------------------------ K-768 */
const TOYS = [['toys/ball', 'pallo'], ['toys/car', 'auto'], ['toys/teddy_bear', 'nalle'], ['toys/train', 'juna'], ['classroom/book', 'kirja'], ['kitchen tools/mug', 'muki'], ['toys/doll', 'nukke'], ['toys/robot', 'robotti'], ['toys/dinosaur', 'dinosaurus'], ['toys/drum', 'rumpu'], ['winter/hat', 'pipo'], ['toys/rocket', 'raketti'], ['toys/boat', 'vene'], ['fruits/apple', 'omena'], ['classroom/scissors', 'sakset'], ['toys/bucket', 'ämpäri']].filter((x) => x[0] !== 'toys/drum');
const shelf = (list, n, px, h) => `<div data-fy-shelf="${list.filter(Boolean).map((x) => x[1]).join()}" style="box-sizing:border-box;width:${W}px;height:${h}px;background:${T.cream};border:2px solid ${T.creamDeep};border-bottom:12px solid #B07A4E;border-radius:12px 12px 4px 4px;display:flex;align-items:flex-end;justify-content:space-evenly;padding:0 8px 2px;line-height:0">${list.map((x) => (x ? pic(x[0], px) : `<span style="box-sizing:border-box;width:${Math.round(px * 0.8)}px;height:${Math.round(px * 0.8)}px;border:3px dashed ${T.inkSoft};border-radius:12px;margin-bottom:8px"></span>`)).join('')}</div>`;
PAGES['K-768'] = {
  mode: 'mika-katosi', title: 'Mikä katosi? Muistileikki',
  how: {
    1: 'Peitä ensin alahylly paperilla. Nimetkää ylähyllyn tavarat. Siirrä sitten paperi ylähyllyn päälle: yksi tavara on kadonnut. Mikä? Lapsi ympyröi sen. Lopuksi hän katsoo ylähyllyltä, muistiko oikein.',
    2: 'Peitä alahylly, nimetkää ylähyllyn tavarat ja siirrä paperi ylähyllyn päälle. Varo: tavarat ovat vaihtaneet paikkaa. Lapsi ympyröi kadonneen.',
    3: 'Peitä alahylly, nimetkää ylähyllyn tavarat ja siirrä paperi ylähyllyn päälle. Nyt katosi kaksi tavaraa. Lapsi ympyröi molemmat.',
  },
  need: 'Paperi, jolla hylly peitetään. Leikkikää samaa oikeilla tavaroilla liinan alla.',
  talk: { 1: 'Miten painoit tavarat mieleen?', 2: 'Auttoiko, että sanoitte nimet ääneen?', 3: 'Keksi tarina, jossa kaikki hyllyn tavarat ovat mukana. Muistatko ne nyt helpommin?' },
  fn(lv) {
    const n = [3, 5, 6][lv - 1], gone = lv === 3 ? 2 : 1, k = [2, 3, 4][lv - 1], both = lv < 3 ? 2 : 1, L = deal(TOYS, Math.min(TOYS.length, both * (n + k - gone)), 'lelut');
    const px = lv === 1 ? 96 : lv === 2 ? 92 : 92, html = [];
    for (let b = 0; b < both; b++) {
      const my = L.slice(b * (n + k - gone), (b + 1) * (n + k - gone)), A1 = my.slice(0, n), out = mix(A1).slice(0, gone), extra = my.slice(n), B1 = lv === 1 ? A1.map((x) => (out.includes(x) ? null : x)) : mix([...A1.filter((x) => !out.includes(x)), ...Array(gone).fill(null)]);
      const at = lv < 3 ? spots(2, k)[b] : 0, opts = lv < 3 ? seat(out[0], extra, at) : mix([...out, ...extra]);
      const hs = lv === 3 ? 170 : 116;
      html.push(shelf(A1, n, lv === 3 ? 98 : px, hs), shelf(B1, n, lv === 3 ? 98 : px, hs), rows([{ say: gone === 1 ? 'Mikä katosi?' : 'Mitkä kaksi katosivat?', key: out.map((x) => x[1]).join(' ja '), fact: { t: 'gone', b }, opts: opts.map((x) => pOpt(x[0], x[1], out.includes(x), 110)) }], { avail: lv === 3 ? 170 : 104 }));
    }
    if (lv === 3) { say('Piirrä hyllylle itse kaksi tavaraa. Kaveri katsoo, sulkee silmät, ja sinä peität toisen.'); html.push(`<div style="display:flex;gap:12px;width:${W}px">${draw(331, 130)}${draw(331, 130)}</div>`); }
    return { html };
  },
};
module.exports = { PAGES, DAY, DUR, tally, purse, makeUp, TOTAL, pawn };
