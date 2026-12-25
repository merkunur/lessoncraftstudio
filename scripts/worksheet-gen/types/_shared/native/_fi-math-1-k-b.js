/** _fi-math-1-k-b.js: esiopetus pages, part b (batch fi-math-1): K-955, K-087, K-821, K-180, K-956, K-135, K-727. Kit: _fi-math-1-kit.js. */
'use strict';
const K = require('./_fi-math-1-kit.js');
const { walk, grid2, T, W, NB, A, SK, SP, D, D4, rows, num, nOpt, pic, pOpt, dOpt, spots, yesNo, numOpts, near, deal, ri, pick, mix, seat, many, until, THING, n1, NUMS, box, draw, flex, colm, svg, tx, up, note, say, page, tag, text, look } = K;
const INK = T.ink, CO = T.coral;
const PAGES = {};
const place3 = ['ensimmäinen', 'keskimmäinen', 'viimeinen'];

/* ------------------------------------------------------------------ K-955: things that carry a number */
const fontN = (x, y, s, fs, c = INK) => tx(x, y, s, fs, { f: "'Baloo 2'", b: 700, c });
const thingN = (id, n, px) => {
  const S = (inner) => svg(100, 100, inner, { px, attr: ` data-fy-thing="${id}" data-fy-value="${n}"` });
  const st = `stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"`, fs = String(n).length > 2 ? 22 : 27;
  if (id === 'talo') return S(`<path d="M8 46 L50 10 L92 46 Z" fill="#6B4A3A" ${st}/><rect x="16" y="46" width="68" height="48" fill="#C9503E" ${st}/><rect x="56" y="58" width="19" height="36" fill="#FFFFFF" ${st}/><rect x="21" y="54" width="31" height="26" rx="3" fill="#2F67A8" ${st}/>${fontN(36.5, 74, n, 20, '#FFFFFF')}`);
  if (id === 'bussi') return S(`<rect x="10" y="12" width="80" height="72" rx="9" fill="#2F7DC4" ${st}/><rect x="18" y="38" width="64" height="26" rx="3" fill="#D6ECF7" ${st}/><rect x="22" y="16" width="56" height="19" rx="3" fill="#22262B"/>${tx(50, 32, n, 18, { c: '#FFC83D' })}<circle cx="22" cy="74" r="5" fill="#FFF3B0" ${st}/><circle cx="78" cy="74" r="5" fill="#FFF3B0" ${st}/><rect x="18" y="84" width="13" height="10" rx="3" fill="${INK}"/><rect x="69" y="84" width="13" height="10" rx="3" fill="${INK}"/>`);
  if (id === 'hinta') return S(`<path d="M24 22 H95 V78 H24 L5 50 Z" fill="#FFF3C4" stroke="#B4752A" stroke-width="2.6" stroke-linejoin="round"/><circle cx="21" cy="50" r="4.4" fill="#FFFFFF" stroke="#B4752A" stroke-width="2"/>${tx(60, 60, `${n}${NB}€`, 26)}`);
  if (id === 'kalenteri') return S(`<rect x="14" y="14" width="72" height="78" rx="6" fill="#FFFFFF" ${st}/><path d="M14 20 q0 -6 6 -6 H80 q6 0 6 6 V36 H14 Z" fill="#D9483B" ${st}/><path d="M32 8 V22 M68 8 V22" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>${fontN(50, 78, n, 42)}`);
  if (id === 'paita') return S(`<path d="M32 12 L10 24 L18 46 L27 42 V90 H73 V42 L82 46 L90 24 L68 12 Q50 26 32 12 Z" fill="#F4C542" ${st}/>${fontN(50, 74, n, 34)}`);
  if (id === 'hissi') return S(`<rect x="16" y="8" width="68" height="84" rx="8" fill="#D5DADF" ${st}/><circle cx="50" cy="60" r="21" fill="#FFF8DC" stroke="#E08A3C" stroke-width="5"/>${fontN(50, 70, n, 28)}<path d="M50 14 L60 28 H40 Z" fill="#E08A3C" stroke="${INK}" stroke-width="1.6"/>`);
  if (id === 'kakku') return S(`<rect x="12" y="58" width="76" height="32" rx="6" fill="#F7D3DE" ${st}/><path d="M12 66 q9 10 19 0 q9 10 19 0 q9 10 19 0 q9 10 19 0 V62 q0 -6 -6 -6 H18 q-6 0 -6 6 Z" fill="#FFFFFF" ${st}/>${tx(50, 54, n, 46, { f: "'Baloo 2'", b: 800, c: '#2F67A8' })}<path d="M50 4 q6 8 0 13 q-6 -5 0 -13 Z" fill="#F2A03D" stroke="${INK}" stroke-width="1.4"/>`);
  if (id === 'kengat') return S(`<image href="${K.src('sachunterricht/gympasko')}" x="3" y="0" width="50" height="50"/><image href="${K.src('sachunterricht/gympasko')}" x="46" y="0" width="50" height="50"/><rect x="8" y="50" width="84" height="44" rx="3" fill="#E9A15B" ${st}/><rect x="4" y="42" width="92" height="13" rx="3" fill="#D98A3F" ${st}/><rect x="28" y="60" width="44" height="28" rx="3" fill="#FFFFFF" ${st}/>${fontN(50, 83, n, 25)}`);
  if (id === 'puhelin') return S(`<rect x="24" y="4" width="52" height="92" rx="9" fill="#2A2F36" ${st}/><rect x="29" y="13" width="42" height="72" rx="3" fill="#EAF5FA"/>${tx(50, 42, n, 22)}<circle cx="50" cy="66" r="11" fill="#3FA45B"/><path d="M45 61 q-2 6 3 9 q6 4 8 0 l-3 -3 l-3 1 q-2 -1 -2 -4 l2 -2 Z" fill="#FFFFFF"/>`);
  throw new Error('fi-math-1: thing ' + id);
};
const WHERE = {
  talo: ['talon seinässä', 'Mikä numero on talon seinässä?', 'missä talossa joku asuu', () => ri(2, 9)], bussi: ['bussissa', 'Mikä numero on bussissa?', 'mikä bussi on tulossa', () => ri(2, 9)], hinta: ['hintalapussa', 'Mikä numero on hintalapussa?', 'mitä tavara maksaa', () => ri(2, 9)],
  kalenteri: ['kalenterissa', 'Mikä numero on kalenterissa?', 'monesko päivä on', () => ri(2, 9)], paita: ['pelipaidassa', 'Mikä numero on pelipaidassa?', 'kuka pelaaja on', () => ri(2, 9)], hissi: ['hissin napissa', 'Mikä numero on hissin napissa?', 'mihin kerrokseen hissi menee', () => ri(2, 6)],
  kakku: ['kakussa', 'Mikä numero on kakussa?', 'montako vuotta joku täyttää', () => ri(4, 9)], kengat: ['kenkälaatikossa', 'Mikä numero on kenkälaatikossa?', 'minkä kokoiset kengät ovat', () => ri(27, 34)],
};
PAGES['K-955'] = {
  mode: 'missa-numeroita', title: 'Missä numeroita on?',
  how: {
    1: 'Katsokaa kuvaa ja nimetkää se. Lapsi etsii numeron kuvasta, sanoo sen ääneen ja ympyröi saman numeron rivin lopusta.',
    2: 'Numero kertoo jotakin. Lue kysymys. Lapsi miettii, missä kuvassa on se numero, ja ympyröi kuvan.',
    3: 'Lapsi ympyröi hätänumeron, etsii oikean bussin, täydentää kalenterin ja piirtää lopuksi numeroita, joita hän löytää eskarista. Harjoitelkaa hätänumeroa puhumalla, ei soittamalla.',
  },
  need: { 1: 'Kynä. Kävelkää sen jälkeen eskarissa numeroita etsimässä.', 2: 'Kynä. Kerätkää pöydälle oikeita tavaroita, joissa on numero.', 3: 'Kynä ja värikynät.' },
  talk: { 1: 'Mitä kävisi, jos taloissa ei olisi numeroita?', 2: 'Kertooko pelipaidan numero, montako pelaajaa on?', 3: 'Milloin soitetaan hätänumeroon? Kuka voi auttaa sinua soittamaan?' },
  fn(lv) {
    const ids = Object.keys(WHERE).filter((k) => lv === 2 || k !== 'kengat');
    if (lv === 1) {
      const L = deal(ids, 5, 'paikka'), N = many(5, (i) => WHERE[L[i]][3]()), at = spots(5, 3);
      return { html: [rows(L.map((k, i) => ({ say: WHERE[k][1], key: String(N[i]), fact: { t: 'thing' }, lead: (w, h) => thingN(k, N[i], Math.min(h, 122)), opts: numOpts(N[i], 3, at[i], 1, 9) })), { avail: 704, leadW: 190 })] };
    }
    if (lv === 2) {
      const L = deal(ids, 4, 'paikka'), at = spots(4, 3);
      return { html: [rows(L.map((k, i) => { const o = mix(ids.filter((x) => x !== k)).slice(0, 2); return { say: `Missä numero kertoo, ${WHERE[k][2]}?`, key: `numero ${WHERE[k][0]}`, fact: { t: 'tells', k }, opts: seat(k, o, at[i]).map((x) => dOpt(x, x === k, (w, h) => thingN(x, WHERE[x][3](), Math.min(w, h, 130)))) }; }), { avail: 704 })] };
    }
    const at = spots(2, 3), hat = seat('112', mix(['121', '211', '12', '111']).slice(0, 2), at[0]), a = until(() => { const x = ri(1, 5), y = ri(1, 9); return x !== y ? [x, y] : null; }), b = `${a[0]}${a[1]}`, bus = seat(b, [`${a[1]}${a[0]}`, String(pick(a))], at[1]), d0 = ri(1, 4) * 1, d = d0 + ri(0, 2) * 7, open = mix([1, 2, 3, 4, 5]).slice(0, 2);
    const r = rows([
      { say: 'Mihin numeroon soitetaan, kun joku tarvitsee nopeasti apua?', key: '112', fact: { t: 'sos' }, lead: () => pic('sachunterricht/ambulans-norden', 112), opts: hat.map((x) => dOpt(x, x === '112', (w, h) => thingN('puhelin', x, Math.min(h, 122)))) },
      { say: `Odotamme bussia numero ${b}. Mikä bussi se on? (${{ 1: 'yksi', 2: 'kaksi', 3: 'kolme', 4: 'neljä', 5: 'viisi' }[a[0]]}, ${NUMS[a[1]]})`, key: b, fact: { t: 'bus', b }, lead: () => K.kid(ri(0, 7), 96), opts: bus.map((x) => dOpt(x, x === b, (w, h) => thingN('bussi', x, Math.min(w, h, 122)))) },
      { say: 'Mitkä päivät puuttuvat kalenterista? Kirjoita numerot.', key: open.slice().sort().map((i) => d + i).join(', '), fact: { t: 'week', d, open }, leadW: 0, tail: (w) => `<div data-fy-week="1" style="display:grid;grid-template-columns:repeat(7,79px);gap:4px">${['ma', 'ti', 'ke', 'to', 'pe', 'la', 'su'].map((x) => `<div style="height:26px;border-radius:7px;background:${T.teal};color:#FFFFFF;font-weight:800;font-size:17px;line-height:26px;text-align:center">${x}</div>`).join('')}${[0, 1, 2, 3, 4, 5, 6].map((i) => (open.includes(i) ? box(String(d + i), { w: 79, h: 62 }) : `<div class="fy-o" style="height:62px">${num(d + i, 58, { k: 0.56 })}</div>`)).join('')}</div>` },
    ], { avail: 440, leadW: 118 });
    page().lab = 'Alaosa'; say('Etsi eskarista kolme numeroa. Piirrä, missä ne ovat.'); note('lapsen omat löydöt'); page().lab = '';
    return { html: [r, `<div style="display:flex;gap:10px;width:${W}px">${[0, 1, 2].map(() => draw(218, 240)).join('')}</div>`] };
  },
};

/* ------------------------------------------------------------------ K-087 */
const FOOD = { pannkaka: ['pannukakku', 'pannukakku'], smorgas: ['leipä', 'leipä'], ost: ['juusto', 'juustopala'], choklad: ['suklaa', 'suklaalevy'], kaka: ['keksi', 'keksi'], melon: ['meloni', 'meloniviipale'], pizza: ['pizza', 'pizza'], servett: ['servetti', 'servetti'] };
const HALVE = ['omena', 'keksi', 'paaryna', 'mansikka', 'porkkana', 'banaani', 'tomaatti'];
PAGES['K-087'] = {
  mode: 'puolikas', title: 'Kokonainen ja puolikas',
  how: {
    1: 'Lapsi etsii joka riviltä kuvan, jossa molemmat palat ovat yhtä suuret. Silloin kumpikin pala on puolikas.',
    2: 'Lapsi ympyröi muodot, jotka on jaettu kahteen yhtä suureen osaan, ja värittää niistä toisen puolikkaan. Muut hän jättää tyhjiksi. Oikeita muotoja on kolme tai neljä.',
    3: 'Kaksi lasta jakaa ruoat niin, että kumpikin saa yhtä monta. Lapsi piirtää viivan jokaisesta ruoasta jommallekummalle lautaselle ja kirjoittaa, montako kumpikin saa. Sanokaa lopuksi yhdessä: Kumpikin saa puolet.',
  },
  need: 'Alkuun oikea leipäviipale tai omena ja lasten veitsi: leikatkaa se kahteen yhtä suureen palaan.',
  talk: { 1: 'Ovatko nämä palat puolikkaita, jos toinen on isompi? Miksi eivät?', 2: 'Miten voit taittaa paperin niin, että saat kaksi puolikasta?', 3: 'Mitä teet, jos yksi jää yli?' },
  fn(lv) {
    if (lv === 1) {
      const L = deal(Object.keys(FOOD), 4, 'ruoka'), at = spots(4, 3);
      return { html: [rows(L.map((id, i) => { const c = [pick(['v', 'h']), pick(['v', 'h'])], o = mix([0.52, -0.52, 0.44, -0.44]); const wrong = [[c[0], o[0]], [c[0] === 'v' ? 'h' : 'v', o[1]]]; return { say: `Missä kuvassa ${FOOD[id][1]} on jaettu kahteen yhtä suureen palaan?`, key: `${place3[at[i]]} kuva`, fact: { t: 'half' }, opts: seat([c[1], 0], wrong, at[i]).map(([q, off]) => dOpt(off === 0 ? 'puolikkaat' : `eri kokoiset ${q}${off}`, off === 0, (w, h) => SK.cutFood(id, q, off, Math.min(w, h, 138)))) }; }), { avail: 704 })] };
    }
    if (lv === 2) {
      const S = many(6, () => ['cirkel', 'kvadrat', 'rektangel', 'oval'][ri(0, 3)] + '|' + pick(['v', 'h']), (x) => x), nR = 3 + (page().v % 2), pos = mix([0, 1, 2, 3, 4, 5]).slice(0, nR), w = 212;
      const cells = S.map((s, i) => { const [id, c] = s.split('|'), ok = pos.includes(i); return `<div class="fy-o" data-fy-opt="${ok ? 'puolikkaat' : 'eri'}${i}" data-fy-right="${ok ? 1 : 0}" style="height:330px;flex-direction:column">${SK.cutShape(id, c, ok ? 0 : pick([0.5, -0.5]), 178)}</div>`; });
      say('Mitkä muodot on jaettu kahteen yhtä suureen osaan? Ympyröi ne. Väritä niistä toinen puolikas.'); note(`Oikein on ${nR} muotoa: ` + pos.slice().sort().map((i) => `${i < 3 ? 'ylärivin' : 'alarivin'} ${['ensimmäinen', 'keskimmäinen', 'viimeinen'][i % 3]}`).join(', '));
      return { html: [`<div data-fy-item="q" data-fy-need="${nR}" data-fy-fact='{"t":"half"}' style="display:grid;grid-template-columns:repeat(3,${w}px);gap:19px;width:${W}px">${cells.join('')}</div>`] };
    }
    const FN = walk(HALVE.flatMap((x) => [2, 3, 4, 5].map((y) => [x, y])), 3, 'jako', (x) => [x[0], 'n' + x[1]]), F = FN.map((x) => x[0]), N = FN.map((x) => x[1]);
    return { html: [rows(F.map((k, i) => ({ say: `Lautasille jaetaan ${n1(k, N[i] * 2)}. Kumpikin saa yhtä monta. Montako kumpikin saa?`, key: String(N[i]), fact: { t: 'share' }, lead: () => A.many(THING[k][0], N[i] * 2, { per: N[i] * 2 > 6 ? 5 : N[i], s: 46, gx: 6 }).replace('<svg', `<svg data-fy-n="${N[i] * 2}"`), tail: () => flex([colm([A.plate(THING[k][0], 0, 128), A.plate(THING[k][0], 0, 128)], 10), box(String(N[i]), { w: 68, h: 70 })], 22) })), { avail: 704, leadW: 270 })] };
  },
};

/* ------------------------------------------------------------------ K-821 */
const WAY = { alla: 'laskin kaikki', vidare: 'laskin eteenpäin', bakat: 'laskin taaksepäin', fingrar: 'käytin sormia', rita: 'piirsin' };
const signWay = (k, px) => (k === 'fingrar' ? D4.hand(px) : SK.countSign(k, px));
/** story: [key of the thing, a, b, plus?, sentence(a, b)] */
const TALES = {
  1: [['auto', 'Pihalla on # autoa. Sitten paikalle tulee % lisää.', 1, 'pihalla'], ['perhonen', 'Kukalla on # perhosta. Sitten paikalle lentää % lisää.', 1, 'kukalla'], ['kapy', 'Aino löytää # käpyä. Sitten hän löytää @ lisää.', 1, 'Ainolla'], ['pallo', 'Korissa on # palloa. Onni tuo @ lisää.', 1, 'korissa'], ['kala', 'Altaassa on # kalaa. Sitten paikalle ui % lisää.', 1, 'altaassa'], ['keksi', 'Lautasella on # keksiä. Leo laittaa siihen @ lisää.', 1, 'lautasella'], ['omena', 'Pöydällä on # omenaa. Helmi tuo @ lisää.', 1, 'pöydällä'], ['kirja', 'Hyllyssä on # kirjaa. Amina tuo @ lisää.', 1, 'hyllyssä'], ['tammenterho', 'Venlalla on # tammenterhoa. Hän löytää @ lisää.', 1, 'Venlalla'], ['kukka', 'Maljakossa on # kukkaa. Eeli tuo @ lisää.', 1, 'maljakossa']],
  3: [['omena', 'Korissa on # omenaa. Lapset syövät niistä @.', 0, 'korissa'], ['auto', 'Pihalla on # autoa. Sitten % ajaa pois.', 0, 'pihalla'], ['keksi', 'Lautasella on # keksiä. Lapset syövät niistä @.', 0, 'lautasella'], ['kapy', 'Leolla on # käpyä. Hän antaa @ kaverille.', 0, 'Leolla'], ['perhonen', 'Niityllä on # perhosta. Sitten % lentää pois.', 0, 'niityllä'], ['pallo', 'Korissa on # palloa. Lapset vievät niistä @ ulos.', 0, 'korissa'], ['mansikka', 'Kulhossa on # mansikkaa. Omar syö niistä @.', 0, 'kulhossa'], ['kirja', 'Laatikossa on # kirjaa. Aino ottaa niistä @ pois.', 0, 'laatikossa']],
};
const tale = ([k, s, , where], a, b) => `${s.replace('#', NUMS[a]).replace('%', NUMS[b]).replace('@', b === 1 ? 'yhden' : NUMS[b])} Montako ${THING[k][2]} ${where} on nyt?`;
const ways = (ks) => `<div data-fy-own="1" style="display:flex;gap:9px;width:${W}px">${ks.map((k) => `<div class="fy-o" style="flex:1 1 0;height:112px;flex-direction:column;gap:3px;border-color:${T.tealSoft}">${signWay(k, 74)}<span style="font-weight:700;font-size:16px;line-height:20px">${WAY[k]}</span></div>`).join('')}</div>`;
PAGES['K-821'] = {
  mode: 'nayta-kerro', title: 'Näytä ja kerro, miten ratkaisit',
  how: {
    1: 'Lue tarina kaksi kertaa. Lapsi laskee kuvista ja ympyröi luvun. Kysy sitten: Miten sait sen selville? Lapsi ympyröi alhaalta kuvan omasta tavastaan. Kaikki tavat ovat oikein, eikä mitään tarvitse kirjoittaa.',
    2: 'Lue tarina. Lapsi asettaa kymmenruudukkoon nappeja tai piirtää palloja ja kirjoittaa luvun tai piirtää yhtä monta viivaa. Lopuksi hän näyttää ja kertoo, miten ratkaisi.',
    3: 'Lue tarina. Lapsi piirtää, miten hän ajattelee, ja kirjoittaa luvun. Lopuksi hän kertoo kaverille: ensin tein näin, sitten näin. Vertailkaa kahta eri tapaa.',
  },
  need: { 1: 'Kynä. Nappeja tai käpyjä, joilla tarinan voi näyttää.', 2: 'Kynä ja kymmenen nappia.', 3: 'Kynä ja halutessanne nappeja.' },
  talk: { 1: 'Kertokaa näin: Laskin ensin …, sitten …', 2: 'Tekikö kaveri samalla tavalla? Mikä oli erilaista?', 3: 'Mikä tapa oli nopein? Mikä oli varmin?' },
  fn(lv) {
    const L = deal(lv === 2 ? TALES[1] : TALES[lv], 2, 'tarina', false), at = spots(2, 3);
    const S = L.map((q, i) => { const plus = q[2]; return until(() => { const a = plus ? ri(2, lv === 1 ? 4 : 6) : ri(5, 9), b = ri(lv === 1 ? 1 : 2, lv === 1 ? 3 : 4), x = plus ? a + b : a - b; return x <= (lv === 1 ? 6 : 10) && x > 0 && a !== b && (!i || true) ? [a, b, x] : null; }); });
    if (S[0][2] === S[1][2]) { if (L[1][2]) { S[1][0] += S[1][0] + 1 === S[1][1] ? -1 : 1; } else S[1][0] += S[1][0] === 9 ? -1 : 1; S[1][2] = L[1][2] ? S[1][0] + S[1][1] : S[1][0] - S[1][1]; }
    const W4 = lv < 3 ? ['alla', 'vidare', 'fingrar', 'rita'] : ['bakat', 'alla', 'fingrar', 'rita'];
    const r = rows(L.map((q, i) => { const [a, b, x] = S[i], p = THING[q[0]][0]; return {
      say: tale(q, a, b), key: String(x), fact: { t: 'story', a, b, p: q[2] },
      ...(lv === 1 ? { lead: () => flex([A.many(p, a, { per: 2, s: 50, gx: 6 }), `<span style="width:3px;height:110px;background:${T.creamDeep}"></span>`, A.many(p, b, { per: 2, s: 50, gx: 6 })], 14), opts: numOpts(x, 3, at[i], 1, 8), leadW: 290 }
        : lv === 2 ? { lead: () => pic(p, 84), leadW: 96, tail: () => flex([`<div data-fy-draw="1" style="display:grid;grid-template-columns:repeat(5,64px);border:2.4px solid ${INK}">${Array.from({ length: 10 }, () => `<span style="box-sizing:border-box;width:64px;height:64px;border:1.2px solid ${INK};background:#FFFFFF"></span>`).join('')}</div>`, box(String(x), { w: 72, h: 74 })], 20) }
          : { lead: () => pic(p, 84), leadW: 96, tail: (w, h) => flex([draw(360, h - 6), box(String(x), { w: 72, h: 74 })], 18) }) }; }), { avail: 530, optH: 130 });
    say('Miten ratkaisit? Ympyröi oma tapasi.');
    return { html: [r, `<div class="fy-t" style="width:${W}px">Näin minä ratkaisin</div>`, ways(W4)], key: 'Tapa: jokainen lapsen oma tapa on oikein.' };
  },
};

/* ------------------------------------------------------------------ K-180 */
const FURN = { poyta: ['pöytä', 'pöydän', '#C98F55', 1], penkki: ['penkki', 'penkin', '#B07A4E', 1], matto: ['matto', 'maton', '#D9737A', 0], hylly: ['hylly', 'hyllyn', '#D8B98A', 1], lankku: ['lankku', 'lankun', '#C98F4C', 0], jakkara: ['jakkara', 'jakkaran', '#7FA8C9', 1], lauta: ['lauta', 'laudan', '#A9743F', 0] };
/** hands go on the furniture, feet on the floor: a tables and b things that lie down */
const furn = (a, b) => [...deal(Object.keys(FURN).filter((k) => FURN[k][3]), a, 'kasi'), ...deal(Object.keys(FURN).filter((k) => !FURN[k][3]), b, 'jalka')];
/** how many hands or feet: only a stool is as short as three or four hands */
const least = (k) => (FURN[k][3] && k !== 'jakkara' ? 5 : 3);
/** a thing n units long with units laid on it; shown = how many of them are drawn */
const measured = (k, unit, n, shown, u) => {
  const [, , c, legs] = FURN[k], w = n * u, H = u * (unit === 'kasi' ? 1.36 : 0.62), body = `<rect x="3" y="${H + 6}" width="${w}" height="${legs ? 13 : 20}" rx="3" fill="${c}" stroke="${INK}" stroke-width="2.2"/>` + (legs ? `<path d="M${14} ${H + 19} V${H + 46} M${w - 8} ${H + 19} V${H + 46}" stroke="${INK}" stroke-width="9"/><path d="M${14} ${H + 19} V${H + 45} M${w - 8} ${H + 19} V${H + 45}" stroke="${c}" stroke-width="5"/>` : k === 'matto' ? `<path d="M3 ${H + 12} H${w + 3} M3 ${H + 20} H${w + 3}" stroke="#FFFFFF" stroke-width="2.4"/>` : '');
  const units = Array.from({ length: shown }, (_, i) => (unit === 'kasi' ? `<g transform="translate(${3 + (i - 20 / 75) * u} 4)">${D4.hand(u * 4 / 3).replace(/^<svg[^>]*>|<\/svg>$/g, '')}</g>` : `<g transform="translate(${3 + i * u} ${H + 3}) rotate(-90)">${D4.foot(u * 0.96).replace(/^<svg[^>]*>|<\/svg>$/g, '')}</g>`)).join('');
  return svg(w + 8, H + (legs ? 50 : 30), body + units, { attr: ` data-fy-long="${n}" data-fy-shown="${shown}" data-fy-unit="${unit}"` });
};
PAGES['K-180'] = {
  mode: 'kasin-jaloin', title: 'Montako jalanjälkeä? Arvioi ja mittaa',
  how: {
    1: 'Kuvassa kädet on asetettu vierekkäin ja jalat peräkkäin, aivan kiinni toisiinsa. Lapsi laskee ne ja ympyröi luvun.',
    2: 'Kuvassa näkyy vain yksi käsi tai jalka. Lapsi arvioi, montako mahtuisi toiseen päähän asti, ja ympyröi luvun. Mitatkaa sitten kaksi oikeaa asiaa: ensin arvio, vasta sitten mitatkaa.',
    3: 'Lapsi arvioi ensin ja kirjoittaa arvion. Sitten hän mittaa omilla jaloillaan tai käsillään ja kirjoittaa, montako tuli. Alhaalla verrataan: aikuinen ja lapsi mittaavat saman asian.',
  },
  need: { 1: 'Kynä. Mitatkaa sen jälkeen oikea pöytä samalla tavalla.', 2: 'Kynä sekä matto, pöytä tai penkki, jonka voitte mitata.', 3: 'Kynä sekä pöytä, matto ja tila kävellä kantapää varpaissa kiinni.' },
  talk: { 1: 'Miksi käsien väliin ei saa jäädä rakoa?', 2: 'Oliko arvio lähellä? Mikä auttoi arvioimaan?', 3: 'Miksi aikuinen saa pienemmän luvun kuin lapsi?' },
  fn(lv) {
    const unitW = { kasi: ['kädenleveyttä', 'käsi'], jalka: ['jalkaa', 'jalka'] };
    if (lv === 1) {
      const F = mix(furn(2, 2)), N = many(4, (i) => ri(least(F[i]), 8)), at = spots(4, 3), U = F.map((k) => (FURN[k][3] ? 'kasi' : 'jalka'));
      return { html: [rows(F.map((k, i) => ({ say: `Montako ${unitW[U[i]][0]} pitkä ${FURN[k][0]} on?`, key: `${N[i]} ${unitW[U[i]][0]}`, fact: { t: 'long' }, lead: () => measured(k, U[i], N[i], N[i], Math.min(U[i] === 'kasi' ? 50 : 56, 306 / N[i])), opts: numOpts(N[i], 3, at[i], 2, 10) })), { avail: 704, leadW: 326 })] };
    }
    const own = (label, w) => `<div class="fy-c" style="width:${w}px;padding:10px 14px;justify-content:space-between;gap:14px">${draw(230, 104)}<div data-fy-own="1" style="display:flex;gap:16px;align-items:center;line-height:0">${D4.hand(66)}${D4.foot(66)}</div><div style="display:flex;gap:18px">${['Arvio', 'Tulos'].map((x) => colm([`<span style="font-weight:800;font-size:17px;line-height:22px">${x}</span>`, box(null, { w: 86, h: 74 })], 5)).join('')}</div></div>`;
    if (lv === 2) {
      const F = mix(page().v % 2 ? furn(2, 1) : furn(1, 2)), N = many(3, (i) => ri(least(F[i]), 7)), at = spots(3, 3), U = F.map((k) => (FURN[k][3] ? 'kasi' : 'jalka'));
      const far = (n, i) => { const o = [n * 2 + 1, Math.max(1, Math.round(n / 2) - 1), n * 3]; return n < 5 && i % 2 ? [o[0], o[2]] : [o[1], o[0]]; };
      const r = rows(F.map((k, i) => ({ say: `${up(unitW[U[i]][1])} on asetettu reunaan. Montako tällaista mahtuu ${U[i] === 'kasi' ? 'vierekkäin' : 'peräkkäin'} toiseen päähän asti? Arvioi.`, key: `noin ${N[i]}`, fact: { t: 'guess' }, lead: () => measured(k, U[i], N[i], 1, Math.min(U[i] === 'kasi' ? 44 : 60, 306 / N[i])), opts: seat(nOpt(N[i], true), mix(far(N[i], i + page().v)).map((x) => nOpt(x, false)), at[i]) })), { avail: 430, leadW: 326 });
      page().lab = 'Alaosa'; say('Piirrä kaksi asiaa, jotka mittaat. Ympyröi, mittaatko käsillä vai jaloilla. Kirjoita ensin arvio ja sitten tulos.'); note('lapsen omat luvut'); page().lab = '';
      return { html: [r, own('', W), own('', W)] };
    }
    const F = deal(['matto', 'lankku', 'lauta'], 1, 'vertaa')[0], [n, m] = deal([[4, 6], [5, 8], [6, 9], [4, 7], [6, 10], [5, 7]], 1, 'luvut')[0], who = yesNo(1, 'kuka')[0], big = measured(F, 'jalka', n, n, 300 / n), small = measured(F, 'jalka', m, m, 300 / (m));
    page().lab = 'Yläosa'; say('Valitse kaksi asiaa eskarista ja piirrä ne. Kirjoita arvio. Ympyröi, mittaatko käsillä vai jaloilla. Mittaa ja kirjoita, montako tuli.'); note('lapsen omat luvut'); page().lab = '';
    const top = [own('', W), own('', W)];
    const at = [0, 1, 1, 0, 1, 0, 0, 1, 1, 0][(page().v - 1) % 10] !== (who ? 1 : 0), q = who ? 'Kummassa kuvassa mitattiin pienillä jaloilla? Ympyröi se.' : 'Kummassa kuvassa mitattiin isoilla jaloilla? Ympyröi se.';
    const r = rows([{ say: `Sama ${FURN[F][0]} mitattiin kaksi kertaa. ${q}`, key: `kuva, jossa on ${who ? m : n} jalkaa`, fact: { t: 'whose', small: who }, opts: (at ? [1, 0] : [0, 1]).map((j) => dOpt(j ? 'pienet jalat' : 'isot jalat', (j === 1) === who, (w) => `<div style="width:${w}px;display:flex;justify-content:center;transform:scale(0.86)">${j ? small : big}</div>`)) },
      { say: 'Kumpi luku on suurempi: isojen jalkojen vai pienten jalkojen luku? Laske ja kirjoita molemmat.', key: `isot jalat ${n}, pienet jalat ${m}`, fact: { t: 'two', n, m }, tail: () => flex([D4.foot(92), box(String(n), { w: 76, h: 76 }), `<span style="width:40px"></span>`, D4.foot(56), box(String(m), { w: 76, h: 76 })], 14) }], { avail: 400 });
    return { html: [...top, r] };
  },
};

/* ------------------------------------------------------------------ K-956 */
const LONGS = [['kynä', 'kynän', (w) => `<path d="M0 0 H${w - 22} L${w} 11 L${w - 22} 22 H0 Z" fill="#F4C542" stroke="${INK}" stroke-width="2.2"/><path d="M${w - 9} 6.5 L${w} 11 L${w - 9} 15.5 Z" fill="${INK}"/><rect x="0" y="0" width="13" height="22" fill="#E98A8A" stroke="${INK}" stroke-width="2.2"/>`], ['nauha', 'nauhan', (w) => `<path d="M0 0 H${w} V22 H0 Z" fill="#8E6CC5" stroke="${INK}" stroke-width="2.2"/><path d="M4 11 H${w - 4}" stroke="#D9CBF0" stroke-width="3" stroke-dasharray="7 6"/>`], ['lusikka', 'lusikan', (w) => `<rect x="24" y="7" width="${w - 24}" height="8" rx="4" fill="#B9C3CC" stroke="${INK}" stroke-width="2"/><ellipse cx="17" cy="11" rx="17" ry="11" fill="#D5DDE3" stroke="${INK}" stroke-width="2.2"/>`], ['tikku', 'tikun', (w) => `<rect x="0" y="5" width="${w}" height="12" rx="6" fill="#9A6A3E" stroke="${INK}" stroke-width="2.2"/><path d="M${w * 0.35} 11 h12 M${w * 0.68} 9 h9" stroke="#5E3E26" stroke-width="2"/>`], ['juna', 'junan', (w) => `<rect x="0" y="0" width="${w}" height="17" rx="7" fill="#3FA45B" stroke="${INK}" stroke-width="2.2"/>${Array.from({ length: Math.max(2, Math.floor(w / 26)) }, (_, i) => `<rect x="${7 + i * 24}" y="4" width="12" height="7" fill="#EAF5FA" stroke="${INK}" stroke-width="1.2"/>`).join('')}<path d="M10 20 H${w - 10}" stroke="${INK}" stroke-width="5" stroke-dasharray="1 13" stroke-linecap="round"/>`]];
const COLB = ['#D9483B', '#3F78C8', '#F2C14E', '#5FA35A'];
/** a thing n blocks long on a row of blocks; how: ok | rako (gaps) | alku (does not begin at the end of the thing) | paalla (blocks overlap) */
const measuredBy = (t, n, how, u, room) => {
  const w = n * u, m = room || w, X = 4; let xs;
  if (how === 'ok') xs = Array.from({ length: n }, (_, i) => i * u); else if (how === 'rako') xs = Array.from({ length: n - 1 }, (_, i) => i * (w - u) / (n - 2)); else if (how === 'paalla') xs = Array.from({ length: n + 2 }, (_, i) => i * (w - u) / (n + 1)); else xs = Array.from({ length: n - 1 }, (_, i) => (i + 1.5) * u);
  const far = Math.max(w, ...xs.map((x) => x + u));
  /* blocks on top of each other: every second one lies across its two neighbours, tilted and higher, so that nobody can take it for a row */
  const over = how === 'paalla', y = over ? 40 : 30, block = (x, i) => `<rect x="${X + x}" y="${over && i % 2 ? y - 9 : y}" width="${u}" height="${u}" rx="2" fill="${COLB[i % 4]}" stroke="${INK}" stroke-width="2"${over && i % 2 ? ` transform="rotate(${i % 4 === 1 ? -14 : 14} ${X + x + u / 2} ${y - 9 + u / 2})"` : ''}/>`;
  return svg(Math.max(far, m) + 8, u + y + 6, `<g transform="translate(${X} 3)">${t[2](w)}</g>` + xs.map((x, i) => (over && i % 2 ? '' : block(x, i))).join('') + (over ? xs.map((x, i) => (i % 2 ? block(x, i) : '')).join('') : ''), { attr: ` data-fy-measure="${how}" data-fy-blocks="${xs.length}"` });
};
PAGES['K-956'] = {
  mode: 'mittaa-reilusti', title: 'Mittaa oikein palikoilla',
  how: {
    1: 'Oikein mitattu tarkoittaa: palikat alkavat esineen päästä, ne ovat kiinni toisissaan ja ulottuvat toiseen päähän. Lapsi ympyröi joka riviltä kuvan, jossa mitataan oikein.',
    2: 'Lapsi laskee palikat, jotka ovat esineen alla, ja ympyröi luvun. Päästä päähän, ilman rakoja.',
    3: 'Lapsi laskee molempien esineiden palikat ja kirjoittaa luvut. Sitten hän ympyröi pidemmän esineen. Kuva ei yksin riitä, sillä esineet eivät ala samasta kohdasta.',
  },
  need: 'Samankokoisia palikoita ja esineitä, joita voi mitata: kynä, lusikka, tikku, nauha.',
  talk: { 1: 'Mikä muissa kuvissa on pielessä? Miten sen voi korjata?', 2: 'Mitä tapahtuu luvulle, jos mittaat isommilla palikoilla?', 3: 'Miten voit verrata kahta esinettä, jos niitä ei voi viedä vierekkäin?' },
  fn(lv) {
    if (lv === 1) {
      const L = deal(LONGS, 4, 'esine'), at = spots(4, 3), S = many(4, () => ri(4, 6) + '|' + ri(0, 9), (x) => x).map((x) => Number(x[0])), P2 = [['rako', 'alku'], ['alku', 'paalla'], ['rako', 'paalla'], ['alku', 'rako']];
      return { html: [rows(L.map((t, i) => ({ say: `Missä kuvassa ${t[0]} mitataan oikein?`, key: `${place3[at[i]]} kuva`, fact: { t: 'fair' }, opts: seat('ok', mix(P2[(i + page().v) % 4]), at[i]).map((h) => dOpt(h, h === 'ok', () => measuredBy(t, S[i], h, Math.floor(148 / (S[i] + 0.6))))) })), { avail: 704 })] };
    }
    if (lv === 2) {
      const L = deal(LONGS, 4, 'esine'), N = many(4, () => ri(4, 9)), at = spots(4, 3);
      return { html: [rows(L.map((t, i) => ({ say: `Montako palikkaa pitkä ${t[0]} on?`, key: `${N[i]} palikkaa`, fact: { t: 'blocks' }, lead: () => measuredBy(t, N[i], 'ok', Math.min(38, 318 / N[i])), opts: numOpts(N[i], 3, at[i], 3, 11) })), { avail: 704, leadW: 334 })] };
    }
    const U = 34, Q = many(3, () => { const a = ri(4, 9), b = ri(4, 9); return Math.abs(a - b) >= 1 && Math.abs(a - b) <= 2 ? [a, b] : null; }), up1 = yesNo(3, 'kumpi'), pair = deal([[0, 1], [2, 3], [4, 0], [1, 3], [3, 0], [2, 4], [1, 2], [4, 3]], 3, 'pari');
    return { html: [rows(Q.map(([a0, b0], i) => { const [a, b] = up1[i] ? [Math.max(a0, b0), Math.min(a0, b0)] : [Math.min(a0, b0), Math.max(a0, b0)], X = LONGS[pair[i][0]], Y = LONGS[pair[i][1]], sh = a > b ? [0, Math.max(0, (9 - b))] : [Math.max(0, 9 - a), 0];
      const line = (t, n, off, right) => `<div data-fy-opt="${t[0]}" data-fy-right="${right ? 1 : 0}" style="display:flex;align-items:center;width:416px;height:78px;border:2px solid ${T.grid};border-radius:14px;background:#FFFFFF;box-sizing:border-box;padding-left:${10 + Math.min(off * U, 386 - n * U)}px">${measuredBy(t, n, 'ok', U)}</div>`;
      return { say: `Kumpi on pidempi, ${X[0]} vai ${Y[0]}? Laske palikat ja kirjoita luvut. Ympyröi pidempi.`, key: `${X[0]} ${a}, ${Y[0]} ${b}; pidempi on ${a > b ? X[0] : Y[0]}`, tail: () => `<div data-fy-item="q" data-fy-need="1" data-fy-fact='{"t":"longer"}' style="display:grid;grid-template-columns:416px 70px;gap:12px;align-items:center">${line(X, a, sh[0], a > b)}${box(String(a), { w: 66, h: 64 })}${line(Y, b, sh[1], b > a)}${box(String(b), { w: 66, h: 64 })}</div>` }; }), { avail: 704 })] };
  },
};

/* ------------------------------------------------------------------ K-135: things with a weight in grams (about) */
const WT = {
  ilmapallo: ['toys/balloon', 'ilmapallo', 3], lehti: ['spring/leaf', 'lehti', 1], sukka: ['accessories/sock', 'sukka', 25], kyna: ['classroom/pencil', 'kynä', 6], noppa: ['toys/dice', 'noppa', 5], porkkana: ['vegetables/carrot', 'porkkana', 80], omena: ['fruits/apple', 'omena', 160], appelsiini: ['fruits/orange', 'appelsiini', 200],
  kirja: ['classroom/book', 'kirja', 450], kurpitsa: ['vegetables/pumpkin', 'kurpitsa', 2500], vasara: ['tools/hammer', 'vasara', 600], kapy: ['miscellaneous/pinecone', 'käpy', 12], muki: ['kitchen tools/mug', 'muki', 300], mansikka: ['fruits/strawberry', 'mansikka', 15],
};
const bal = (l, r, tilt, w, h) => A.weeg(l, r, tilt, { w, h });
PAGES['K-135'] = {
  mode: 'tasapainovaaka', title: 'Tasapainovaaka',
  how: {
    1: 'Vaaka painuu alas sillä puolella, jolla on painavampi esine. Lapsi katsoo vaakaa ja ympyröi oikean esineen. Kuunnelkaa tarkasti: joskus kysytään kevyempää.',
    2: 'Vaaka on vielä tyhjä. Lapsi miettii, mitä tapahtuu, kun esineet laitetaan vaa’alle, ja ympyröi oikean vaa’an.',
    3: 'Vaaka on suorassa, kun molemmilla puolilla on yhtä paljon. Lapsi laskee, montako palikkaa esine painaa, ja päättelee, mikä esineistä on painavin tai kevyin.',
  },
  need: 'Tasapainovaaka tai vaatehenkari, jonka päissä on kaksi pussia. Esineitä, joita voi punnita.',
  talk: { 1: 'Onko iso esine aina painavampi kuin pieni? Kokeilkaa ilmapalloa ja noppaa.', 2: 'Miten saat vaa’an suoraksi?', 3: 'Mitä vaaka näyttää, jos otat yhden palikan pois?' },
  fn(lv) {
    const pairs = []; const ks = Object.keys(WT); for (const a of ks) for (const b of ks) if (WT[a][2] >= WT[b][2] * 5) pairs.push([a, b]);
    if (lv === 1) {
      const S = pickPairs(pairs, 4), left = yesNo(4, 'puoli'), heavy = yesNo(4, 'kys');
      return { html: [rows(S.map(([h, l], i) => { const L = left[i] ? h : l, R = left[i] ? l : h, r = heavy[i] ? h : l; return { say: `Kumpi on ${heavy[i] ? 'painavampi' : 'kevyempi'}, ${WT[L][1]} vai ${WT[R][1]}? Ympyröi.`, key: WT[r][1], fact: { t: 'bal', q: heavy[i] ? 'heavy' : 'light', l: WT[L][1], r: WT[R][1] }, lead: (w, ih) => bal(WT[L][0], WT[R][0], left[i] ? -1 : 1, 270, ih), opts: (left[i] === (i % 2 === 0) ? [L, R] : [R, L]).map((k) => pOpt(WT[k][0], WT[k][1], k === r, 104)) }; }), { avail: 704, leadW: 276 })] };
    }
    if (lv === 2) {
      const S = pickPairs(pairs, 3), kind = deal([['L', '=', 'R'], ['R', 'L', '='], ['=', 'R', 'L'], ['L', 'R', '='], ['R', '=', 'L'], ['=', 'L', 'R']], 1, 'laji')[0], at = spots(3, 3);
      return { html: [rows(S.map(([h, l], i) => { const k = kind[i], L = k === 'R' ? l : h, R = k === 'L' ? l : h, t = { L: -1, '=': 0, R: 1 }[k]; return {
        say: k === '=' ? `Vaa’alle laitetaan kaksi samanlaista: ${WT[h][1]} ja ${WT[h][1]}. Miten vaaka asettuu?` : `Vasemmalle laitetaan ${WT[L][1]} ja oikealle ${WT[R][1]}. Miten vaaka asettuu?`, key: k === '=' ? 'suorassa: yhtä painavat' : `${WT[h][1]} painuu alas (${k === 'L' ? 'vasen' : 'oikea'} puoli)`, fact: { t: 'tilt', l: WT[L][1], r: WT[R][1] },
        lead: () => flex([pic(WT[L][0], 78), pic(WT[R][0], 78)], 12), leadW: 172, opts: seat(t, [-1, 0, 1].filter((x) => x !== t), at[i]).map((x) => dOpt(['vasen alas', 'suorassa', 'oikea alas'][x + 1], x === t, (w, ih) => bal(null, null, x, w - 2, 104))) }; }), { avail: 704, optH: 140 })] };
    }
    const CUB = deal([{ noppa: 2, kyna: 3, kapy: 5 }, { porkkana: 2, omena: 4, appelsiini: 5 }, { kyna: 2, mansikka: 5, sukka: 8 }, { omena: 3, appelsiini: 4, muki: 6 }, { noppa: 2, kapy: 4, mansikka: 5 }, { porkkana: 2, appelsiini: 5, muki: 8 }], 1, 'esine')[0], E = Object.keys(CUB), base = Object.values(CUB), O = mix([0, 1, 2]), at = page().v % 2;
    const r = rows([...O.map((j) => ({ say: `Montako palikkaa painaa yhtä paljon kuin ${WT[E[j]][1]}? Kirjoita.`, key: String(base[j]), fact: { t: 'cubes' }, lead: (w, ih) => bal(WT[E[j]][0], { cubes: base[j] }, 0, 300, ih), leadW: 320, tail: () => box(String(base[j]), { w: 84, h: 84 }) })),
      { say: at ? 'Mikä näistä kolmesta on painavin?' : 'Mikä näistä kolmesta on kevyin?', key: WT[E[at ? 2 : 0]][1], fact: { t: 'most', q: at ? 'heavy' : 'light', n: Object.fromEntries(E.map((e, j) => [WT[e][1], base[j]])) }, opts: mix([0, 1, 2]).map((j) => pOpt(WT[E[j]][0], WT[E[j]][1], j === (at ? 2 : 0), 112)) }], { avail: 704 });
    return { html: [r] };
  },
};
/** n pairs [heavy, light] without a thing twice; the bigger thing is not always the heavier one */
function pickPairs(pairs, n) { return mix(walk(pairs, n, 'parit' + n, (p) => p)); }

/* ------------------------------------------------------------------ K-727: about how much goes in (litres) */
const VOL = {
  lusikka: ['kitchen tools/spoon', 'lusikka', 0.015, 'lusikkaan'], muki: ['kitchen tools/mug', 'muki', 0.3, 'mukiin'], kattila: ['kitchen tools/pot', 'kattila', 4, 'kattilaan'], ampari: ['nlg:emmer', 'ämpäri', 10, 'ämpäriin'], kannu: ['nlg:kan', 'kannu', 1.5, 'kannuun'], amme: ['around the house/bathtub', 'kylpyamme', 150, 'kylpyammeeseen'], lasi: ['kitchen tools/glass', 'lasi', 0.25, 'lasiin'],
};
const cups = (n) => A.bekers(n, { s: 0.94, per: 4, of: 4 }).replace('<svg', `<svg data-fy-cups="${n}"`);
PAGES['K-727'] = {
  mode: 'mihin-mahtuu', title: 'Mihin mahtuu eniten?',
  how: {
    1: 'Kuvitelkaa, että jokainen astia täytetään vedellä. Lapsi ympyröi astian, johon mahtuu eniten tai vähiten. Kuunnelkaa kysymys tarkasti. Kuvat eivät ole oikeassa koossa: miettikää oikeita astioita.',
    2: 'Astiat täytettiin mukeilla. Lapsi laskee, montako mukillista kumpaankin mahtui, ja ympyröi oikean astian.',
    3: 'Lapsi laskee jokaisen astian mukit ja kirjoittaa luvun. Sitten hän päättelee järjestyksen ja kirjoittaa pieneen ympyrään 1 siihen, johon mahtuu vähiten, sitten 2 ja 3.',
  },
  need: 'Vettä tai riisiä, muki ja kolme erikokoista astiaa, esimerkiksi ämpäri, kattila ja kannu. Lapsi täyttää astian mukilla ja laskee ääneen.',
  talk: { 1: 'Monellako lusikallisella muki täyttyy? Arvioikaa ja kokeilkaa.', 2: 'Mistä tiedät varmasti, kumpaan mahtuu enemmän?', 3: 'Voiko korkeaan astiaan mahtua vähemmän kuin matalaan?' },
  fn(lv) {
    if (lv === 1) {
      const ks = Object.keys(VOL), S = many(4, () => { const t = mix(ks).slice(0, 3); const s = t.map((k) => VOL[k][2]).sort((a, b) => a - b); return s[1] / s[0] >= 2.5 && s[2] / s[1] >= 2.5 ? t : null; }, (t) => t.slice().sort().join()), most = yesNo(4, 'eniten'), at = spots(4, 3);
      return { html: [rows(S.map((t, i) => { const o = t.slice().sort((a, b) => VOL[b][2] - VOL[a][2]), r = most[i] ? o[0] : o[2], rest = mix(o.filter((x) => x !== r)); return { say: `Mihin mahtuu ${most[i] ? 'eniten' : 'vähiten'} vettä?`, key: VOL[r][3], fact: { t: 'holds', q: most[i] ? 'max' : 'min' }, opts: seat(r, rest, at[i]).map((k) => pOpt(VOL[k][0], VOL[k][1], k === r, 126)) }; }), { avail: 704 })] };
    }
    const shapes = ['hoog', 'breed', 'glas', 'schaal', 'pot', 'smal'], vis = (k, n) => A.water(k, 0.97, 25 * Math.cbrt(n / A.volume(k)), {});
    if (lv === 2) {
      const S = many(4, () => { const [a, b] = mix(shapes); return [a, b].join(); }), N = many(4, () => { const a = ri(2, 8), b = ri(2, 8); return a !== b && Math.abs(a - b) <= 3 ? [a, b] : null; }), most = yesNo(4, 'enemman'), seatOf = spots(4, 2, 'oikea').map((x) => (page().v % 4 < 2 ? x : 1 - x)), first = most.map((q, i) => (seatOf[i] === 0) === q);
      return { html: [rows(S.map((s, i) => { const [a, b] = s.split(','), [x, y] = first[i] ? [Math.max(...N[i]), Math.min(...N[i])] : [Math.min(...N[i]), Math.max(...N[i])], r = most[i] ? (x > y ? 0 : 1) : (x < y ? 0 : 1);
        return { say: `Kumpaan astiaan mahtui ${most[i] ? 'enemmän' : 'vähemmän'}? Laske mukit.`, key: `astia, johon mahtui ${[x, y][r]} mukillista`, fact: { t: 'cups', q: most[i] ? 'max' : 'min' }, opts: [[a, x], [b, y]].map(([k, n], j) => dOpt(`${n} mukia`, j === r, (w, h) => flex([vis(k, n), cups(n)], 12))) }; }), { avail: 704 })] };
    }
    const S = deal([['hoog', 'breed', 'glas'], ['schaal', 'smal', 'pot'], ['breed', 'pot', 'hoog'], ['glas', 'schaal', 'smal'], ['pot', 'hoog', 'schaal'], ['smal', 'breed', 'pot']], 1, 'astiat')[0], N = many(3, () => ri(3, 8)), ord = N.map((n) => N.filter((x) => x <= n).length);
    return { html: [rows(S.map((k, i) => ({ say: i ? 'Montako mukillista tähän mahtuu? Kirjoita.' : 'Montako mukillista tähän mahtuu? Kirjoita luku. Merkitse lopuksi ympyrään järjestys: vähiten on 1, eniten on 3.', key: `${N[i]} mukillista, järjestys ${ord[i]}`, fact: { t: 'order', n: N[i], all: N }, lead: () => vis(k, N[i]), leadW: 140, tail: () => flex([cups(N[i]), box(String(N[i]), { w: 78, h: 78 }), box(String(ord[i]), { w: 70, h: 70, round: 1 })], 26) })), { avail: 704 })] };
  },
};
module.exports = { PAGES, thingN, WT, VOL };
