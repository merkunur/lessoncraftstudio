/**
 * _fi-world-ks-kevat.js: the Finnish esiopetus pages of batch fi-world-ks for the unit about spring (fik-ymp-kevat).
 * The form of an entry stands in _fi-world-ks-syksy.js.
 */
'use strict';
const K = require('./_fi-world-ks-kit.js');
const { SV, T, V, cell, num, pic, kies, tabel, oordeel, klopt, orde, teken, vrij, add } = K;
add(require('../../../data/sach/fi-world-ks.js').D);
const LIST = [];
const p = (id, mode, title, lv, full, short, spec, nieuw) => LIST.push({ id, mode, title, lv, doel: short, full, short, spec: { doel: full, ...spec }, ...(nieuw ? { nieuw } : {}) });
const nr = (env) => SV.noOf(env.ctx);

/* ---------------------------------------------------------------- K-702 */
const PAPU = ['papu on märän pumpulin päällä', 'pieni juuri tulee esiin', 'varsi kaartuu ylös', 'varsi suoristuu', 'kaksi ensimmäistä lehteä avautuu', 'kasvi on iso, ja siinä on monta lehteä'], papu = (l) => l.map((i) => ({ w: PAPU[i], p: `o:haricot#${i + 1}` }));
p('K-702', 'siemenpaivakirja', 'Siemenpäiväkirja',
  ['Mitä tapahtuu ensin? Kirjoita kuvien alle 1, 2, 3 ja 4.', 'Piirrä kasvi neljänä päivänä. Onko se kasvanut? Väritä ympyrä.', 'Mitä tapahtuu ensin? Kirjoita 1, 2, 3, 4, 5 ja 6. Piirrä, mitä sitten tapahtuu.'],
  'Lapsi panee siemenen itämään, katselee sitä kahden viikon ajan, piirtää, mitä hän oikeasti näkee, ja kertoo muutoksista.', 'Seuraan ja piirrän, miten siemen itää ja kasvaa.',
  {
    letop: 'Raakoja papuja ei syödä: niistä tulee vatsa kipeäksi. Siemen ei kuulu nenään eikä korvaan. Kädet pestään, kun olette kosketelleet siemeniä ja multaa.',
    weten: 'Tarhapapu itää hyvin lasipurkissa märän pumpulin tai paperin päällä. Juuri tulee ensin, sitten varsi, joka nostaa pavun ylös. Herneen siemen jää alas. Kuivasta siemenestä lehtiin kuluu noin kaksi viikkoa.',
    lv: [
      { zo: 'Pankaa muutama kuiva tarhapapu (esimerkiksi valkoinen papu) märän pumpulin päälle lasipurkkiin ikkunalle. Katsokaa kuvia yhdessä. Etsikää siemen, jossa ei ole vielä juurta: se on numero 1.',
        b: [orde({ cols: 2, h: 690, rijen: [[0, 1, 3, 5], [0, 1, 2, 4], [0, 2, 4, 5], [1, 2, 3, 5], [0, 1, 4, 5]].map(papu) })], praat: 'Juuri tulee ensin. Mihin kasvi tarvitsee sitä?' },
      { zo: 'Piirtäkää sinä päivänä, kun panette siemenen pumpulille, ja sitten kolmen tai neljän päivän välein. Kirjoita päivä ruudun reunaan. Lapsi piirtää, mitä hän näkee, ei sitä, mitä hän odottaa. Kolmen viimeisen ruudun alla hän värittää: kasvi on kasvanut (nuoli) tai se on yhtä pitkä kuin viimeksi (yhtä suuret).',
        b: [vrij((env) => { const ix = [[1, 2, 1], [2, 1, 2], [1, 1, 2], [2, 2, 1], [1, 2, 2]][(nr(env) - 1) % 5]; return { html: `<div data-vk-open="1" style="display:grid;grid-template-columns:1fr 1fr;gap:12px;width:${V}px">${[0, 1, 2, 3].map((i) => `<div style="display:flex;flex-direction:column;gap:6px"><div class="vk-draw" data-dk-box data-vk-draw="1" style="position:relative;height:256px"><div style="position:absolute;left:8px;top:8px">${num(i + 1)}</div></div>${i ? `<div style="display:flex;gap:8px">${(ix[i - 1] % 2 ? ['o:ico-grandit', 'o:ico-pareil'] : ['o:ico-pareil', 'o:ico-grandit']).map((q) => cell(pic(q, 56, 56, K.again) + K.RING(T.ink), 'flex:1 1 0;height:70px;gap:14px;padding:3px')).join('')}</div>` : `<div style="display:flex;gap:8px;justify-content:center">${cell(pic('o:haricot#1', 60, 60, K.again), 'flex:1 1 0;height:70px;padding:3px')}</div>`}</div>`).join('')}</div>`, words: ix }; })], key: 'Päiväkirjassa ei ole yhtä oikeaa vastausta. Piirtäkää, mitä näette, myös silloin, kun mitään ei ole tapahtunut.', praat: 'Miksi yksi siemen itää ja toinen ei?' },
      { zo: 'Lapsi kertoo, mitä kuudessa kuvassa tapahtuu, ja kirjoittaa numerot. Alhaalle hän piirtää, mitä tapahtuu, kun kasvi pääsee multaan.',
        b: [vrij((env) => orde({ cols: 3, h: 480, rijen: [papu([0, 1, 2, 3, 4, 5])] })(env)), teken({ h: 186 })], praat: 'Mullassa kasvi kasvaa pitkäksi, kukkii ja tekee uusia siemeniä. Montako siementä yhdestä voi tulla?' },
    ],
  });

/* ---------------------------------------------------------------- K-972 */
add({ siemenpussi: ['siemenpussi', 'o:sachetgraines'], istutuslapio: ['istutuslapio', 'su/pflanzkelle'], harava2: ['rautaharava', 'o:rateaufer'], ruukku: ['ruukku ja multaa', 'o:pot~1'], kori: ['kori', 'o:paniervide'], hanskat: ['puutarhahanskat', 'w:handskar'] });
const RET = [{ w: 'kylvämme retiisin siemenet', p: 'a:o1' }, { w: 'kastelemme', p: 'a:o2' }, { w: 'lehdet tulevat esiin', p: 'a:o3' }, { w: 'retiisit ovat valmiita', p: 'a:o4' }], MAA = [{ w: 'teemme multaan vaon', p: 'w:sa1' }, { w: 'panemme siemenet vakoon', p: 'w:sa2' }, { w: 'peitämme siemenet mullalla', p: 'w:sa3' }, { w: 'kastelemme mullan', p: 'w:sa4' }];
p('K-972', 'kasvimaa', 'Kylvämme kasvimaalle',
  ['Mitä teemme ensin? Kirjoita 1, 2 ja 3. Piirrä loppuun, mitä haluat kylvää.', 'Numeroi kumpikin rivi: 1, 2, 3 ja 4. Piirrä alas, mitä haluat syödä kasvimaalta.', 'Mitä tarvitsemme? Ympyröi yksi kuva joka riviltä. Piirrä alas oma kasvimaasi.'],
  'Lapsi kylvää, kastelee ja hoitaa kasveja kasvimaalla tai ikkunalaudalla ja kertoo omin sanoin, mitä tehdään ensin ja mitä sitten.', 'Kerron, miten pienestä siemenestä kasvaa ruokaa.',
  {
    letop: 'Kädet pestään, kun lopetatte työn mullassa, ja vihannekset huuhdellaan ennen maistamista. Harava jätetään aina piikit alaspäin.',
    weten: 'Retiisi, herne ja salaatti kylvetään ulos toukokuussa, kun maa on lämmennyt, pohjoisessa vasta kesäkuussa. Jos pihalla ei ole kasvimaata, laatikko ikkunalaudalla riittää. Retiisi on valmis noin kuukaudessa.',
    lv: [
      { zo: 'Kylväkää ensin oikeasti jotakin, vaikka purkkiin ikkunalle. Lapsi kertoo, mitä kuvissa tapahtuu, ja kirjoittaa 1, 2 ja 3.',
        b: [orde({ cols: 2, h: 690, last: 'x', rijen: [[RET[0], RET[2], RET[3]], [MAA[0], MAA[1], MAA[3]], [RET[0], RET[1], RET[2]], [MAA[1], MAA[2], MAA[3]], [RET[1], RET[2], RET[3]]] })], key: 'Tyhjään ruutuun lapsi piirtää, mitä hän itse haluaa kylvää.', praat: 'Mistä tiedämme, että siemen kasvaa mullan alla, kun emme näe sitä?' },
      { zo: (v) => 'Lapset kertovat ensin itse, miten kylvetään. Ylärivillä kylvämme ja odotamme satoa. ' + (v % 2 ? 'Alarivillä näemme läheltä, mitä teemme mullassa.' : 'Alarivillä papu itää purkissa: etsikää siemen, jossa ei ole vielä juurta.') + ' Kummallakin rivillä on oma numero 1.',
        b: [orde({ cols: 4, h: 250, nr: true, rijen: [RET] }), orde({ cols: 4, h: 250, nr: true, rijen: [MAA, papu([0, 1, 3, 5]), MAA, papu([0, 2, 4, 5]), MAA] }), teken({ h: 180 })], praat: 'Miksi kastelemme, vaikka mitään vihreää ei vielä näy?' },
      { zo: 'Lue, mitä teemme kasvimaalla. Lapsi ympyröi sen, mitä siihen tarvitaan. Alhaalle hän piirtää kasvimaan tai purkin, joka teillä on.',
        b: [kies({ n: 4, h: 480, picMax: 104, free: true, bank: [{ say: 'Multa on kuivaa.', r: 'kastelukannu', x: ['harava2', 'kori', 'sakset'] }, { say: 'Kaivamme pienen kuopan perunalle.', r: 'istutuslapio', x: ['kastelukannu', 'kori', 'harja'] }, { say: 'Keräämme kasaan lehdet, jotka ovat maassa.', r: 'harava2', x: ['siemenpussi', 'kastelukannu', 'lusikka'] }, { say: 'Nostamme retiisit. Mihin panemme ne?', r: 'kori', x: ['harava2', 'siemenpussi', 'kastelukannu'] }, { say: 'Haluamme kylvää jotakin uutta.', r: 'siemenpussi', x: ['kivi', 'harja', 'kori'] }, { say: 'Kitkemme nokkosia. Mitä panemme käsiin?', r: 'hanskat', x: ['siemenpussi', 'kastelukannu', 'hellehattu'] }, { say: 'Siirrämme ison kasan multaa.', r: 'kottikarryt', x: ['kastelukannu', 'siemenpussi', 'lusikka'] }, { say: 'Pieni kasvi muuttaa ikkunalle. Mihin istutamme sen?', r: 'ruukku', x: ['harava2', 'istutuslapio', 'hanskat'] }] }), teken({ h: 200 })], praat: 'Kuka kastelee, kun kaikki ovat kotona?' },
    ],
  });

/* ---------------------------------------------------------------- K-996 */
const MUNA = { w: 'munat nokkosen lehdellä', p: 'a:agg' }, TOUKKA = { w: 'toukka syö nokkosta', p: 'a:larv' }, KOTELO = { w: 'kotelo roikkuu', p: 'a:puppa' }, PERHO = { w: 'nokkosperhonen', p: 'a:fjaril' }, KIERTO = [MUNA, TOUKKA, KOTELO, PERHO];
/** kierto: four empty places in a ring with arrows; the pictures of the row below are drawn into them */
const kierto = ({ h, start }) => vrij((env) => { const v = nr(env), s = start[(v - 1) % start.length], sl = 142, gx = V - 2 * sl - 60, at = [[V / 2 - sl / 2, 0], [V - sl - 30, (h - sl) / 2], [V / 2 - sl / 2, h - sl], [30, (h - sl) / 2]]; void gx; const cx = V / 2, cy = h / 2, a = (x1, y1, x2, y2, qx, qy) => { const t = Math.atan2(y2 - qy, x2 - qx), w = 15, p1 = [x2 - w * Math.cos(t - 0.6), y2 - w * Math.sin(t - 0.6)], p2 = [x2 - w * Math.cos(t + 0.6), y2 - w * Math.sin(t + 0.6)]; return `<path d="M${x1},${y1} Q${qx},${qy} ${x2},${y2} M${p1.map(Math.round)} L${x2},${y2} L${p2.map(Math.round)}" fill="none" stroke="${T.coral}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`; };
  const arrows = [a(cx + 82, 70, V - 30 - sl / 2, cy - 84, V - 120, 80), a(V - 30 - sl / 2, cy + 84, cx + 84, h - 70, V - 120, h - 80), a(cx - 82, h - 70, 30 + sl / 2, cy + 84, 120, h - 80), a(30 + sl / 2, cy - 84, cx - 84, 70, 120, 80)].join('');
  return { html: `<div data-fks-kierto="1" style="position:relative;width:${V}px;height:${h}px;flex-shrink:0"><svg xmlns="http://www.w3.org/2000/svg" width="${V}" height="${h}" viewBox="0 0 ${V} ${h}" style="position:absolute;left:0;top:0">${arrows}</svg>${at.map(([x, y], i) => `<div class="${i ? 'vk-draw' : 'vk-cell vk-white'}" data-dk-box ${i ? 'data-vk-draw="1"' : ''} style="position:absolute;left:${Math.round(x)}px;top:${Math.round(y)}px;width:${sl}px;height:${sl}px;display:flex;align-items:center;justify-content:center">${i ? '' : pic(KIERTO[s].p, sl - 20, sl - 20)}</div>`).join('')}</div>`, words: ['alku ' + s], key: [[0, 1, 2, 3].map((i) => KIERTO[(s + i) % 4].w).join(' · ')] }; });
add({ nokkonen: ['nokkonen', 'o:ortie'], heinaK: ['heinä', 'w:ho'], hKotelo: ['kotelo', 'a:puppa'], hToukka: ['toukka', 'a:larv'], hMuna: ['munat', 'a:agg'], hPerho: ['perhonen', 'a:fjaril'] });
p('K-996', 'perhonen', 'Toukasta perhoseksi',
  ['Miten toukasta tulee perhonen? Kirjoita 1, 2 ja 3. Piirrä loppuun oma perhosesi.', 'Miten munasta tulee perhonen? Kirjoita 1, 2, 3 ja 4. Ympyröi sitten vastaukset.', 'Yksi kuva on valmiina. Piirrä muut kolme ruutuihin nuolten mukaan.'],
  'Lapsi seuraa nokkosperhosen elämää munasta toukaksi, koteloksi ja perhoseksi ja huomaa, että kaikki alkaa aina uudelleen.', 'Kerron vaiheittain, miten toukasta tulee perhonen.',
  {
    letop: 'Toukat jätetään omalle kasvilleen. Nokkonen polttaa ihoa: katselemme sitä koskematta. Siipiin ei kosketa, sillä ne menevät helposti rikki.',
    weten: 'Kuvissa on nokkosperhonen. Sen toukat syövät nokkosta. Aikuinen perhonen talvehtii ja on kevään ensimmäisiä perhosia. Kesällä kuluu munasta perhoseksi muutama viikko.',
    lv: [
      { zo: 'Leikkikää ensin: olkaa munia, ryömikää toukkina, olkaa kotelossa aivan hiljaa ja levittäkää siivet. Lapsi kertoo kuvista ja kirjoittaa 1, 2 ja 3. Viimeiseen ruutuun hän piirtää oman perhosensa.',
        b: [orde({ cols: 2, h: 690, last: 'x', rijen: [[TOUKKA, KOTELO, PERHO], [MUNA, TOUKKA, PERHO], [MUNA, TOUKKA, KOTELO], [MUNA, KOTELO, PERHO], [MUNA, TOUKKA, PERHO]] })], key: 'Viimeiseen ruutuun lapsi piirtää oman perhosensa.', praat: 'Mitä luulet, että kotelon sisällä tapahtuu?' },
      { zo: 'Lapsi numeroi neljä kuvaa. Lue sitten alarivien kysymykset. Lapsi ympyröi vastauksen.',
        b: [vrij((env) => orde({ cols: 4, h: 230, rijen: [KIERTO] })(env)), kies({ n: 3, h: 450, picMax: 116, free: true, bank: [{ say: 'Mitä tämä toukka syö?', lead: 'a:larv', r: 'nokkonen', x: ['porkkana', 'juusto', 'heinaK'] }, { say: 'Kuka näistä osaa lentää?', r: 'hPerho', x: ['hToukka', 'hKotelo', 'hMuna'] }, { say: 'Kuka näistä ei liiku eikä syö mutta muuttuu silti?', r: 'hKotelo', x: ['hToukka', 'hPerho', 'mato'] }, { say: 'Kuka näistä syö koko ajan ja kasvaa?', r: 'hToukka', x: ['hKotelo', 'hMuna', 'kivi'] }, { say: 'Mistä pieni toukka tulee ulos?', r: 'hMuna', x: ['hKotelo', 'hToukka', 'omena'] }, { say: 'Mistä kaikki alkaa?', r: 'hMuna', x: ['hPerho', 'hKotelo', 'hToukka'] }, { say: 'Kuka imee ruokaa kukista?', r: 'hPerho', x: ['hToukka', 'hKotelo', 'mato'] }, { say: 'Kuka tulee ulos kotelosta?', r: 'hPerho', x: ['hToukka', 'mato', 'etana'] }] })], praat: 'Missä kohdassa eläin on kaikkein pisimpään paikallaan?' },
      { zo: 'Nyt lapsi tekee elämästä renkaan. Yksi kuva on valmiina. Hän katsoo nuolta, muistaa, mitä tapahtuu seuraavaksi, ja piirtää sen. Lopuksi hän kertoo renkaan kaverille: missä se loppuu?',
        b: [kierto({ h: 560, start: [1, 0, 3, 2, 1] }), vrij((env) => ({ html: `<div style="display:flex;justify-content:center;gap:12px;width:${V}px;height:110px;flex-shrink:0">${[[0, 2, 3, 1], [3, 1, 0, 2], [2, 0, 1, 3], [1, 3, 0, 2], [3, 0, 2, 1]][(nr(env) - 1) % 5].map((i) => cell(pic(KIERTO[i].p, 94, 94, K.again), 'width:124px;height:110px;padding:4px')).join('')}</div>`, words: ['apu ' + nr(env)] }))], praat: 'Rengas ei lopu koskaan. Mikä muu luonnossa alkaa aina uudelleen?' },
    ],
  });

/* ---------------------------------------------------------------- K-973 */
const KUUSJ = ['leppakerttu', 'muurahainen', 'perhonen', 'kimalainen', 'sudenkorento'], NOLLAJ = ['kotiloelain', 'etana', 'mato'], KAHDEKSANJ = ['hamahakki', 'siira', 'tuhatjalkainen'];
p('K-973', 'pikkuelaimet', 'Pihan pikkueläimet',
  ['Laske jalat. Kenellä on kuusi jalkaa? Ympyröi yksi eläin joka riviltä.', 'Montako jalkaa? Väritä oikea ympyrä.', 'Kuuntele arvoitus. Kuka se on? Ympyröi se. Piirrä alas eläin, jonka löysit.'],
  'Lapsi etsii pihalta pikkueläimiä, katselee niitä suurennuslasilla, laskee jalat ja päästää eläimen takaisin sinne, mistä sen löysi.', 'Tutkin pihan pikkueläimiä ja lasken niiden jalat.',
  {
    letop: 'Eläimet palautetaan samaan paikkaan. Kimalaista ja ampiaista katsotaan vain kauempaa. Punkkiin ei kosketa: lapsi kertoo siitä heti aikuiselle. Punkki irrotetaan pian punkkipihdeillä yksikön ohjeen mukaan. Tehkää punkkitarkastus retken jälkeen.',
    lv: [
      { zo: 'Lähtekää pihalle suurennuslasin kanssa: katsokaa kivien alle, lehtien alle ja puun runkoon. Laskekaa sitten kuvista jalat. Lapsi ympyröi eläimen, jolla on tasan kuusi jalkaa.',
        b: [kies({ n: 4, k: 3, h: 690, picMax: 138, free: true, bank: KUUSJ.map((r, i) => ({ say: ['Kenellä on kuusi jalkaa?', 'Laske tarkasti: kenellä on kuusi?', 'Laske jalat. Kenellä on tasan kuusi?', 'Etsi eläin, jolla on kuusi jalkaa.', 'Kuka näistä kävelee kuudella jalalla?'][i], r, x: NOLLAJ.concat(KAHDEKSANJ) })) })], praat: 'Eläimet, joilla on kuusi jalkaa, ovat hyönteisiä. Mitä hyönteisiä olet nähnyt pihalla?' },
      { zo: 'Sarakkeet ovat: ei yhtään jalkaa, kuusi jalkaa ja kahdeksan tai enemmän. Lapsi laskee jalat ja värittää ympyrän.',
        b: [tabel({ n: 6, h: 690, headH: 112, kop: [['nolla', 'ei jalkoja', 'x:poten#0'], ['kuusi', '6 jalkaa', 'x:poten#6'], ['kahdeksan', '8 tai enemmän', 'x:poten#8']], bak: [NOLLAJ, KUUSJ, KAHDEKSANJ] })], weten: 'Hämähäkillä on kahdeksan jalkaa ja siiralla neljätoista. Siira ei ole hyönteinen vaan ravun sukulainen.', praat: 'Miten etana liikkuu, kun sillä ei ole jalkoja?' },
      { zo: 'Lue arvoitus kaksi kertaa. Lapsi kuuntelee molemmat vihjeet, ennen kuin hän ympyröi eläimen. Alhaalle hän piirtää eläimen, jonka hän löysi pihalta.',
        b: [kies({ n: 4, k: 4, h: 510, picMax: 112, free: true, bank: [
          { say: 'Minulla on kahdeksan jalkaa, ja kudon verkon.', r: 'hamahakki', x: ['muurahainen', 'kotiloelain', 'sudenkorento', 'mato'] }, { say: 'Minulla on kuusi jalkaa. Olen punainen, ja minulla on mustia pilkkuja.', r: 'leppakerttu', x: ['hamahakki', 'kimalainen', 'etana', 'siira'] },
          { say: 'Minulla ei ole jalkoja, ja kannan taloani selässä.', r: 'kotiloelain', x: ['mato', 'muurahainen', 'siira', 'hamahakki'] }, { say: 'Minulla ei ole jalkoja, ja kaivan käytäviä multaan.', r: 'mato', x: ['tuhatjalkainen', 'kotiloelain', 'muurahainen', 'sudenkorento'] },
          { say: 'Minulla on kuusi jalkaa. Olen pyöreä ja karvainen ja surisen kukasta kukkaan.', r: 'kimalainen', x: ['sudenkorento', 'hamahakki', 'muurahainen', 'siira'] }, { say: 'Minulla on neljätoista jalkaa, ja viihdyn kostean kiven alla.', r: 'siira', x: ['muurahainen', 'hamahakki', 'leppakerttu', 'etana'] },
          { say: 'Minulla on kuusi jalkaa ja neljä pitkää siipeä. Lennän veden yllä.', r: 'sudenkorento', x: ['kotiloelain', 'leppakerttu', 'tuhatjalkainen', 'mato'] }, { say: 'Olen aivan pieni, ja minulla on kuusi jalkaa. Asumme yhdessä keossa.', r: 'muurahainen', x: ['perhonen', 'hamahakki', 'sudenkorento', 'kotiloelain'] },
        ] }), teken({ h: 170 })], praat: 'Miksi viemme eläimen takaisin sinne, mistä löysimme sen?' },
    ],
  });

/* ---------------------------------------------------------------- K-971 */
add({ koiranruoka: ['koiranruoka', 'w:torrfoder'], vesikuppi: ['kuppi, jossa on raikasta vettä', 'w:vattenskal'], hakki: ['puhdas häkki', 'w:bur'], koirankori: ['koirankori', 'x:mand'], akvaario: ['akvaario ja kasveja', 'o:aquariumvide'], kalanruoka: ['kalanruoka', 'o:flocons'], raapimispuu: ['raapimispuu', 'w:klosbrada'], hiekkalaatikkoK: ['kissan hiekkalaatikko', 'w:kattlada'], suklaa: ['suklaalevy', 'At the Supermarket/chocolate_bar'], jaateloR: ['jäätelö', 'beach/ice_cream'] });
p('K-971', 'elainhoito', 'Hoidan eläintä hellästi',
  ['Onko eläimellä hyvä olla? Ympyröi peukalo.', 'Mitä eläin tarvitsee? Ympyröi yksi kuva joka riviltä.', 'Tuntuuko se eläimestä hyvältä? Ympyröi peukalo. Piirrä alas eläin, jota hoidat.'],
  'Lapsi miettii, mitä eläin tarvitsee ja miltä siitä tuntuu, ja oppii kysymään lupaa, ennen kuin hän koskee toisen koiraan.', 'Hoidan eläintä rauhassa ja kysyn ensin luvan.',
  {
    letop: 'Ennen koiran koskettamista kysytään lupa aikuiselta, joka on koiran kanssa. Koira saa itse tulla haistamaan. Kädet pestään eläimen hoitamisen jälkeen. Kysykää perheiltä, onko jollakulla allergiaa.',
    lv: [
      { zo: 'Lasiastiassa asuu kotiloita, joita lapset hoitavat muutaman päivän, ja akvaariossa kala. Kerro, mitä kuvan lapsi tekee, ja kysy: Onko eläimellä hyvä olla? Lapsi ympyröi peukalon.',
        b: [oordeel({ n: 4, h: 690, bank: [{ p: 's:e-salade#1', ok: true, say: 'Lapsi antaa kotilolle salaatinlehden.' }, { p: 's:e-eau#4', ok: true, say: 'Lapsi suihkuttaa astiaan vähän vettä.' }, { p: 's:e-regarde#3', ok: true, say: 'Lapsi katsoo kotiloa suurennuslasilla.' }, { p: 's:e-pose#5', ok: true, say: 'Lapsi laskee kotilon mullalle.' }, { p: 's:e-secoue#*', ok: false, say: 'Lapsi ravistaa astiaa.' }, { p: 's:e-tape#*', ok: false, say: 'Lapsi koputtaa lujaa akvaarion lasiin.' }, { p: 's:e-bonbon#*', ok: false, say: 'Lapsi antaa kotilolle karkin.' }, { p: 's:e-soleil#*', ok: false, say: 'Lapsi jättää astian kuumaan auringonpaisteeseen.' }] })], praat: 'Mistä huomaa, että eläin pelkää? Kotilo vetää tuntosarvet sisään ja menee kuoreensa.' },
      { zo: 'Lue rivin lause ja nimetkää kuvat. Lapsi ympyröi sen, mitä eläin tarvitsee.',
        b: [kies({ n: 4, h: 690, picMax: 138, leadW: 160, free: true, bank: [{ say: 'Tämä eläin on nälkäinen. Mitä se saa?', lead: 'pets/dog', r: 'koiranruoka', x: ['suklaa', 'heinaK', 'kalanruoka'] }, { say: 'Kani jyrsii koko päivän. Mitä se tarvitsee paljon?', lead: 'farm animals/rabbit', r: 'heinaK', x: ['kalanruoka', 'jaateloR', 'suklaa'] }, { say: 'Kissa teroittaa kynsiään. Mitä se saa käyttää siihen?', lead: 'pets/cat', r: 'raapimispuu', x: ['sohva', 'kengat', 'kirja'] }, { say: 'Missä kultakala asuu?', lead: 'pets/goldfish', r: 'akvaario', x: ['koirankori', 'hakki', 'pahvilaatikko'] }, { say: 'Missä marsu voi nukkua ja syödä?', lead: 'pets/guinea_pig', r: 'hakki', x: ['akvaario', 'ampari', 'reppu'] }, { say: 'Kissalla on sisällä pissahätä. Mihin se menee?', lead: 'farm animals/cat', r: 'hiekkalaatikkoK', x: ['sanky', 'akvaario', 'kengat'] }, { say: 'On helle. Mitä koira tarvitsee?', lead: 'farm animals/dog', r: 'vesikuppi', x: ['jaateloR', 'kauluri', 'heinaK'] }, { say: 'Akvaarion asukkailla on nälkä. Mitä niille annetaan aivan vähän?', lead: 'pets/fish', r: 'kalanruoka', x: ['juusto', 'koiranruoka', 'heinaK'] }] })], praat: 'Kuka hoitaa eläintä, kun sen omistaja on matkalla?' },
      { zo: 'Lue lause ja kysy: Tuntuuko se eläimestä hyvältä? Lapsi ympyröi peukalon. Alhaalle hän piirtää eläimen, jota hän hoitaa tai haluaisi hoitaa.',
        b: [klopt({ n: 4, h: 440, bank: [{ t: 'Kysyn omistajalta: Saanko silittää koiraasi?', ok: true }, { t: 'Kissa lähtee pois. Annan sen mennä.', ok: true }, { t: 'Puhun hiljaa ja istun rauhassa.', ok: true }, { t: 'Koira syö. Odotan, kunnes se on valmis.', ok: true }, { t: 'Vien leppäkertun takaisin lehdelle.', ok: true }, { t: 'Koira nukkuu. Kiipeän sen selkään.', ok: false }, { t: 'Nostan kanin korvista.', ok: false }, { t: 'Vien sammakon taskussa kotiin.', ok: false }, { t: 'Juoksen huutaen lampaiden luo.', ok: false }, { t: 'Annan koiralle palan suklaata.', ok: false, key: 'koira voi tulla siitä hyvin sairaaksi' }] }), teken({ h: 230 })], praat: 'Eläin ei osaa puhua. Miten se näyttää, mitä se haluaa?' },
    ],
  });
add({ sohva: ['sohva', 'furniture/couch'] });

/* ---------------------------------------------------------------- K-829 */
const MUOTO = { rund: 'pyöreä', kant: 'kulmikas', flat: 'litteä', liten: 'pieni' }, PINTA = { graa: 'harmaa', stripe: 'raidallinen', prikk: 'pilkullinen', glitter: 'kimalteleva', rod: 'punertava', svart: 'musta', hvit: 'vaalea' };
const st = (k) => { const [f, m] = k.split('-'); return [`${MUOTO[f]} ja ${PINTA[m]} kivi`, 'x:steinen#' + k]; }, kivi = (say, r, x) => ({ g: r, say, r: st(r), x: x.map(st), key: st(r)[0] });
p('K-829', 'kivet', 'Kivi suurennuslasin alla',
  ['Kuuntele vihje. Kumpi kivi se on? Ympyröi se.', 'Kuuntele vihje. Mikä kolmesta kivestä se on? Ympyröi se.', 'Kuuntele kaksi vihjettä. Mikä kivi sopii molempiin? Ympyröi se. Piirrä oma kivesi.'],
  'Lapsi tutkii kiviä suurennuslasilla ja sormilla ja kertoo muille, millainen kivi on muodoltaan, väriltään ja pinnaltaan.', 'Katson kiveä tarkasti ja kerron, millainen se on.',
  {
    letop: 'Kiviä ei heitetä ketään kohti, eivätkä pienet kivet kuulu suuhun.',
    weten: 'Suomen tavallisin kivi on graniitti. Se on harmaata tai punertavaa, ja siinä kimaltelee pieniä rakeita. Rannan kivet ovat usein pyöreitä ja sileitä: vesi on hionut niitä toisiaan vasten hyvin kauan.',
    lv: [
      { zo: 'Jokainen lapsi etsii ulkoa oman kiven ja tunnustelee sitä ensin silmät kiinni. Lue sitten rivin vihje. Lapsi katsoo molempia kiviä, ennen kuin hän ympyröi toisen.',
        b: [kies({ n: 4, k: 2, h: 690, picMax: 160, free: true, namen: false, bank: [kivi('Kivessä on reunoja, jotka tunnet sormella.', 'kant-graa', ['rund-graa', 'rund-svart']), kivi('Kivessä on raitoja.', 'rund-stripe', ['rund-graa', 'rund-prikk']), kivi('Kivi on niin litteä, että sillä voi heittää leipiä veteen.', 'flat-rod', ['kant-rod', 'rund-hvit']), kivi('Kivessä on paljon pieniä pilkkuja.', 'rund-prikk', ['rund-stripe', 'rund-graa']), kivi('Kivi on musta kuin yö.', 'rund-svart', ['rund-hvit', 'rund-graa']), kivi('Kivi kimaltelee, kun käännämme sitä.', 'kant-glitter', ['kant-graa', 'kant-rod']), kivi('Kivi on näistä kahdesta pienempi.', 'liten-hvit', ['rund-hvit', 'kant-graa'])] })], praat: 'Miltä kivesi tuntuu: sileältä vai karhealta, kylmältä vai lämpimältä?' },
      { zo: 'Nyt kiviä on kolme. Lue vihje kaksi kertaa. Lapsi osoittaa jokaista kiveä ja sanoo, sopiiko vihje siihen.',
        b: [kies({ n: 4, k: 3, h: 690, picMax: 138, free: true, namen: false, bank: [kivi('Kivessä on kulmia.', 'kant-rod', ['rund-graa', 'flat-rod', 'rund-prikk']), kivi('Kivessä on raitoja.', 'flat-stripe', ['flat-rod', 'rund-prikk', 'kant-graa']), kivi('Kivi on litteä.', 'flat-rod', ['kant-rod', 'rund-stripe', 'rund-svart']), kivi('Kivessä on pilkkuja.', 'rund-prikk', ['rund-stripe', 'kant-glitter', 'rund-hvit']), kivi('Kivi on aivan musta.', 'rund-svart', ['rund-graa', 'kant-graa', 'rund-stripe']), kivi('Kivi kimaltelee.', 'kant-glitter', ['kant-graa', 'rund-prikk', 'kant-rod']), kivi('Kivi on kaikkein pienin.', 'liten-hvit', ['rund-hvit', 'kant-graa', 'rund-prikk'])] })], praat: 'Miten muuten voisimme lajitella kivemme?' },
      { zo: 'Lue molemmat vihjeet. Yksi kivi sopii vain toiseen vihjeeseen, mutta yksi sopii molempiin. Lapsi ympyröi sen. Alhaalle hän piirtää kiven, jonka hän löysi, ja kaikki, mitä hän näki siinä suurennuslasilla.',
        b: [kies({ n: 4, k: 4, h: 500, picMax: 108, free: true, namen: false, bank: [kivi('Kivi on litteä, ja siinä on raitoja.', 'flat-stripe', ['flat-rod', 'rund-stripe', 'kant-graa']), kivi('Kivessä on kulmia, ja se on punertava.', 'kant-rod', ['kant-graa', 'flat-rod', 'rund-svart']), kivi('Kivi on vaalea, ja se on pieni.', 'liten-hvit', ['rund-hvit', 'rund-graa', 'kant-graa']), kivi('Kivi on pyöreä, ja siinä on raitoja.', 'rund-stripe', ['flat-stripe', 'rund-graa', 'kant-rod']), kivi('Kivessä on kulmia, ja se kimaltelee.', 'kant-glitter', ['kant-graa', 'rund-prikk', 'kant-rod']), kivi('Kivi on pyöreä, ja se on musta.', 'rund-svart', ['rund-hvit', 'rund-graa', 'kant-graa']), kivi('Kivi on pyöreä, ja siinä on pilkkuja.', 'rund-prikk', ['rund-stripe', 'rund-svart', 'flat-rod'])] }), teken({ h: 180 })], praat: 'Mistä löysit kivesi? Miten arvelet sen tulleen sinne?' },
    ],
  });
module.exports = LIST;
