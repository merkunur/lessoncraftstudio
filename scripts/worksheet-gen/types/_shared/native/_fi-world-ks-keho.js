/**
 * _fi-world-ks-keho.js: the Finnish esiopetus pages of batch fi-world-ks for the unit about the body (fik-ymp-keho), with the new
 * type K-172 (the diary of sleep and moving). The form of an entry stands in _fi-world-ks-syksy.js.
 */
'use strict';
const K = require('./_fi-world-ks-kit.js');
const { SV, T, V, FW, cell, pic, again, RING, kies, tabel, oordeel, klopt, orde, alle, lijn, teken, vrij, add } = K;
add(require('../../../data/sach/fi-world-ks.js').D);
const LIST = [];
const p = (id, mode, title, lv, full, short, spec, nieuw) => LIST.push({ id, mode, title, lv, doel: short, full, short, spec: { doel: full, ...spec }, ...(nieuw ? { nieuw } : {}) });

/* ---------------------------------------------------------------- K-001 */
const NIVEL = { cou: 'kaula', epaule: 'olkapää', coude: 'kyynärpää', poignet: 'ranne', hanche: 'lonkka', genou: 'polvi', cheville: 'nilkka' };
const VARI = [['punainen', '#D9534F'], ['sininen', '#4A7BD0'], ['vihreä', '#5FAF5B'], ['keltainen', '#F4C542'], ['oranssi', '#F08A3C'], ['violetti', '#8E6CC5'], ['ruskea', '#8B5E3C']];
const nivelet = (sets, h) => vrij((env) => {
  const v = SV.noOf(env.ctx), joints = sets[(v - 1) % sets.length], order = K.makeRng(`fks|nivel|${env.tag}|${v}`).shuffle(joints.slice()), n = order.length, cr = VARI.slice(0, n).map((_, i, a) => a[(i + v) % n]);
  const strip = order.map((j, i) => cell(FW.obj('crayon', 48, cr[i][1]) + `<span class="vk-dot" data-dk-box style="width:34px;height:34px;flex-shrink:0;background:${cr[i][1]}"></span>`, 'height:76px;gap:8px;padding:4px', `data-fks-nivel="${j}"`)).join('');
  return { html: `<div style="display:flex;gap:26px;align-items:center;justify-content:center;width:${V}px;height:${h}px"><div style="line-height:0">${FW.corps(joints, Math.floor(h * 0.62), h, v)}</div><div style="display:grid;grid-template-columns:${n > 4 ? '1fr 1fr' : '1fr'};gap:12px;width:${n > 4 ? 280 : 170}px">${strip}</div></div>`, say: order.map((j, i) => `${K.cap(cr[i][0])} kynä: ${NIVEL[j]}.`), key: [order.map((j, i) => `${NIVEL[j]}: ${cr[i][0]}`).join(' · ')], words: order.map((j, i) => NIVEL[j] + ' ' + cr[i][0]) };
});
const TAIPUU = [['koukussa', (px) => FW.obj('ico-plie', px)], ['suorana', (px) => FW.obj('ico-tendu', px)]];
p('K-001', 'nivelet', 'Missä kehoni taipuu? Nivelet',
  ['Näytä paikka itsestäsi. Etsi se kuvasta ja väritä sen ympyrä.', 'Taivuta ensin itse. Väritä sitten kuvan ympyrä oikealla värillä.', 'Onko nivel koukussa vai suorana? Ympyröi merkki. Piirrä alas istuva lapsi.'],
  'Lapsi taivuttaa ja ojentaa kehoaan, etsii itsestään ja kuvasta nivelet, kuten kyynärpään, polven ja nilkan, ja oppii niiden nimet.', 'Löydän kehostani paikat, joista se taipuu, ja nimeän ne.',
  {
    weten: 'Nivel on paikka, jossa kaksi luuta kohtaa. Siksi keho taipuu siitä. Myös sormissa, varpaissa ja selässä on niveliä. Kaikki kehot eivät taivu samalla tavalla, eikä taipuisuutta verrata.',
    lv: [
      { zo: 'Nouskaa seisomaan. Taivuttakaa ja ojentakaa käsi: se taipuu kyynärpäästä. Kokeilkaa samoin muita paikkoja. Lue sitten väri ja sana. Lapsi värittää kuvasta oikean ympyrän; yksi puoli riittää.',
        b: [nivelet([['cou', 'coude', 'genou'], ['epaule', 'coude', 'genou'], ['coude', 'poignet', 'genou'], ['cou', 'epaule', 'genou'], ['coude', 'genou', 'cheville']], 690)], praat: 'Kävele huoneen poikki polvet suorina. Mitä tapahtuu?' },
      { zo: 'Taivuttakaa jokaista kohtaa, ennen kuin etsitte sen kuvasta. Lue väri ja sana. Lapsi värittää ympyrän samalla värillä joko yhdeltä puolelta tai molemmilta.',
        b: [nivelet([['cou', 'epaule', 'coude', 'poignet', 'genou'], ['epaule', 'coude', 'poignet', 'genou', 'cheville'], ['cou', 'coude', 'poignet', 'hanche', 'genou'], ['epaule', 'coude', 'hanche', 'genou', 'cheville'], ['cou', 'poignet', 'hanche', 'genou', 'cheville']], 690)], praat: 'Mikä kohta taipuu, kun juot? Entä kun sidot kengännauhat?' },
      { zo: 'Lapsi ottaa ensin itse saman asennon kuin kuvan lapsi ja vastaa sitten. Ensimmäinen merkki tarkoittaa: koukussa. Toinen merkki tarkoittaa: suorana. Alhaalle hän piirtää istuvan lapsen ja näyttää, mistä keho taipuu.',
        b: [oordeel({ n: 4, h: 470, tekens: TAIPUU, bank: [
          { p: 's:a-coudeplie', ok: true, say: 'Lapsi juo vettä. Onko kyynärpää koukussa vai suorana?' }, { p: 's:a-brastendus', ok: false, say: 'Kädet osoittavat sivuille. Ovatko kyynärpäät koukussa vai suorina?' }, { p: 's:a-genouleve', ok: true, say: 'Lapsi nostaa jalan ylös. Onko nostetun jalan polvi koukussa vai suorana?' }, { p: 's:a-coupdepied', ok: false, say: 'Lapsi potkaisee palloa. Onko potkaisevan jalan polvi koukussa vai suorana?' },
          { p: 's:a-accroupi', ok: true, say: 'Lapsi on kyykyssä. Ovatko polvet koukussa vai suorina?' }, { p: 's:a-mainshanches', ok: true, say: 'Kädet ovat lanteilla. Ovatko kyynärpäät koukussa vai suorina?' }, { p: 's:a-debout', ok: false, say: 'Lapsi seisoo ryhdikkäästi. Ovatko polvet koukussa vai suorina?' },
        ] }), teken({ h: 200 })], praat: 'Näytä piirroksestasi kaikki paikat, jotka taipuvat, kun lapsi istuu.' },
    ],
  });

/* ---------------------------------------------------------------- K-096 */
add({ osSydan: ['sydän', 'x:lijf#hart'], osKeuhkot: ['keuhkot', 'x:lijf#longen'], osLihakset: ['lihakset', 'x:lijf#spieren'], osKyynar: ['kyynärpää', 'x:lijf#elleboog'], osPolvi: ['polvi', 'x:lijf#knie'], osVatsa: ['mahalaukku', 'x:lijf#maag'],
  tJuoksu: ['lapsi juoksee, ja sydän hakkaa', 'x:doe#hart'], tKuplat: ['lapsi puhaltaa saippuakuplia', 'x:doe#longen'], tTyontaa: ['lapsi työntää painavaa laatikkoa', 's:k_lada#3'], tJuo: ['lapsi juo, ja käsi taipuu', 'x:doe#elleboog'], tPortaat: ['lapsi nousee portaita', 'x:doe#knie'], tSyo: ['lapsi syö voileipää', 'x:doe#maag'],
  nSydan: ['sydämen lyönnit', 'x:sneller#hart'], nHengitys: ['hengitys', 'x:sneller#adem'], nHius: ['hiusten kasvu', 'x:sneller#haar'], nHammas: ['hampaan kasvu', 'x:sneller#tand'], nKynsi: ['kynnen kasvu', 'x:sneller#nagel'] });
const TYO = [['osSydan', 'tJuoksu', 'Sydän lyö yötä päivää. Milloin tunnet, että se hakkaa?'], ['osKeuhkot', 'tKuplat', 'Keuhkoilla hengität sisään ja ulos. Mihin tarvitset paljon ilmaa?'], ['osLihakset', 'tTyontaa', 'Lihakset liikuttavat luita. Mihin tarvitset voimaa?'], ['osKyynar', 'tJuo', 'Kyynärpää on keskellä kättä. Milloin se taipuu?'], ['osPolvi', 'tPortaat', 'Polvi on keskellä jalkaa. Milloin se taipuu?'], ['osVatsa', 'tSyo', 'Mahalaukku on vatsan sisällä. Milloin se saa töitä?']].map(([l, r, say]) => ({ l, r, say }));
const yhdessa = (a, b) => { const s = [a.l, b.l]; return (s.includes('osLihakset') && s.includes('osPolvi')) || (s.includes('osVatsa') && s.includes('osKyynar')); };   // the stomach works when you drink too, and the arm bends when you eat
/** level 2, below: the same body at work and at rest */
const VERTAA = [['Milloin sydän lyö nopeammin?', ['lapsi leikkii hippaa', 'w:springa'], [['lapsi nukkuu', 'a:sover'], ['lapsi katselee kirjaa', 'a:lashorna']]], ['Milloin lihakset lepäävät?', ['lapsi makaa patjalla', 'a:vilar'], ['tTyontaa', 'tPortaat']], ['Milloin hengität rauhallisemmin?', ['lapsi katselee kirjaa', 'a:lashorna'], [['lapsi leikkii hippaa', 'w:springa'], ['lapsi hyppii narua', 'a:mRep']]], ['Milloin polvi taipuu monta kertaa?', 'tPortaat', [['lapsi nukkuu', 'a:sover'], ['lapsi makaa patjalla', 'a:vilar']]]].map(([say, r, x]) => ({ say, r, x }));
p('K-096', 'kehotyo', 'Sydän, keuhkot ja lihakset töissä',
  ['Mitä kehon osa tekee? Vedä viiva pisteestä pisteeseen.', 'Vedä viivat. Kuuntele sitten ja ympyröi yksi kuva joka riviltä.', 'Vedä viivat. Ympyröi sitten kaksi asiaa, jotka nopeutuvat, kun juokset.'],
  'Lapsi tunnustelee ja kuuntelee kehoaan ennen liikettä ja sen jälkeen ja kertoo, mitä sydän, keuhkot, lihakset ja nivelet tekevät.', 'Kerron, mitä sydän, keuhkot ja lihakset tekevät.',
  {
    weten: 'Sydän on nyrkin kokoinen lihas, joka pumppaa verta koko kehoon. Kun juoksemme, lihakset tarvitsevat enemmän happea, ja siksi sydän lyö ja hengitys kulkee nopeammin.',
    letop: 'Jos ryhmässä on lapsi, jolla on sydän- tai keuhkosairaus tai joka ei liiku samalla tavalla kuin muut, valitkaa liike, joka sopii kaikille.',
    lv: [
      { zo: 'Olkaa ensin aivan hiljaa ja etsikää sydän kädellä. Hyppikää sitten hetki ja tunnustelkaa uudelleen. Lue rivin kysymys. Lapsi vetää viivan kehon osasta oikeaan kuvaan.',
        b: [lijn({ n: 3, h: 690, picMax: 170, noem: true, niet: yhdessa, paren: TYO })], praat: 'Missä muualla kuin rinnassa tunnet, että sydän lyö?' },
      { zo: 'Kokeilkaa jokaista kohtaa: puhaltakaa käteen, taivuttakaa kyynärpää, työntäkää seinää. Lue sitten kysymys. Lapsi vetää viivan ja näyttää saman kohdan itsestään. Alhaalla hän vertaa kahta tekemistä: hyppikää ensin ja maatkaa sitten hetki lattialla, niin eron tuntee.',
        b: [lijn({ n: 3, h: 420, picMax: 116, noem: true, niet: yhdessa, paren: TYO }), kies({ n: 2, k: 2, h: 256, picMax: 104, free: true, bank: VERTAA })], praat: 'Mitkä lihakset tekevät töitä, kun naurat?' },
      { zo: 'Lapsi vetää ensin viivat. Juoskaa sitten paikallanne, kunnes hengästytte, ja miettikää: Mikä kulki nyt nopeammin kuin äsken? Lapsi ympyröi kaksi kuvaa.',
        b: [lijn({ n: 3, h: 440, picMax: 120, noem: true, niet: yhdessa, paren: TYO }), alle({ need: 2, n: 4, cols: 4, h: 230, vol: true, picMax: 120, say: 'Mitkä kaksi asiaa nopeutuvat heti, kun juokset?', ja: ['nSydan', 'nHengitys'], nee: ['nHius', 'nHammas', 'nKynsi'] })], praat: 'Miten kauan kesti, ennen kuin sydän löi taas rauhallisesti?' },
    ],
  });

/* ---------------------------------------------------------------- K-901 */
const HYVA = [['a:nysarm', 'Lapsi aivastaa hihaan. Onko se hyvä tapa?', 'pisarat jäävät hihaan'], ['a:nysduk', 'Lapsi aivastaa nenäliinaan. Onko se hyvä tapa?', 'pisarat jäävät nenäliinaan'], ['a:tvatta', 'Lapsi pesee kädet saippualla. Onko se hyvä tapa?', 'virukset lähtevät veden mukana'], ['x:smitte#kast', 'Lapsi panee nenäliinan heti roskiin. Onko se hyvä tapa?', 'nenäliina on käytetty'], ['a:hemmasjuk', 'Lapsella on kuumetta, ja hän lepää kotona. Onko se hyvä tapa?', 'keho saa levätä']].map(([q, say, key]) => ({ p: q, say, key, ok: true }));
const HUONO = [['x:smitte#nys', 'Lapsi aivastaa päin kaveria. Onko se hyvä tapa?', 'aivastan hihaan'], ['a:hostut', 'Lapsi yskii hedelmien päälle. Onko se hyvä tapa?', 'yskin hihaan'], ['x:smitte#kopp', 'Kaksi lasta juo samasta mukista. Onko se hyvä tapa?', 'jokaisella on oma muki'], ['x:smitte#neshand', 'Lapsi pyyhkii nenän käteen ja koskee palikoihin. Onko se hyvä tapa?', 'nenäliina ja käsienpesu'], ['x:smitte#skje', 'Kaksi lasta syö samalla lusikalla. Onko se hyvä tapa?', 'jokaisella on oma lusikka']].map(([q, say, key]) => ({ p: q, say, key, ok: false }));
const KASI = [{ w: 'kastelen kädet', p: 'x:vask#1' }, { w: 'otan saippuaa', p: 'x:vask#2' }, { w: 'hieron käsiä, myös sormien välistä', p: 'x:vask#3' }, { w: 'huuhtelen saippuan pois', p: 'x:vask#4' }, { w: 'kuivaan kädet', p: 'x:vask#5' }];
/* two whole rows of the washing: no step is left out in the middle */
const PESU5 = [[0, 1, 2, 3], [1, 2, 3, 4]].map((a) => a.map((i) => KASI[i]));
p('K-901', 'flunssa', 'Flunssa: miten se tarttuu?',
  ['Mitä lapsi tekee? Onko se hyvä tapa? Ympyröi peukalo.', 'Miten pesemme kädet? Kuva 1 on valmiina. Kirjoita 2, 3 ja 4.', 'Onko se hyvä tapa? Ympyröi peukalo. Kirjoita lopuksi 2, 3 ja 4.'],
  'Lapsi oppii, että flunssa tarttuu pisaroista ja käsistä, erottaa hyvät tavat huonoista ja osaa käsienpesun vaiheet järjestyksessä.', 'Tiedän, miten flunssa tarttuu ja miten pesen kädet.',
  {
    letop: 'Sairastuminen ei ole kenenkään vika. Puhukaa siitä, mitä kaikki voivat tehdä, ei siitä, kuka tartutti kenet.',
    weten: 'Flunssan aiheuttavat virukset. Yski ja aivasta nenäliinaan tai hihaan, heitä nenäliina heti roskiin ja pese kädet: ulkoa tultua, ennen ruokaa, vessassa käynnin ja niistämisen jälkeen. Kuumeinen lapsi on kotona. Rokotukset saa neuvolasta, ja ne suojaavat monelta taudilta.',
    lv: [
      { zo: 'Pankaa hieman kimalletta yhden lapsen käsiin ja tervehtikää toisianne: niin virukset kulkevat kädestä käteen. Lue sitten kuvan lause. Peukalo ylös: hyvä tapa. Peukalo alas: ei ole. Lapsi ympyröi peukalon.',
        b: [oordeel({ n: 4, h: 690, bank: HYVA.concat(HUONO) })], praat: 'Mitä teet, kun aivastuttaa eikä nenäliinaa ole?' },
      { zo: 'Peskää kädet ensin yhdessä ja laulakaa samalla lyhyt laulu, niin pesu kestää tarpeeksi kauan. Yhdessä kuvassa on jo numero 1. Lapsi etsii, mitä sitten tehdään, ja kirjoittaa 2, 3 ja 4.',
        b: [orde({ cols: 2, h: 690, given: 1, rijen: PESU5 })], praat: 'Montako kertaa päivässä pesemme kädet? Laskekaa yhdessä.' },
      { zo: 'Lue kuvan lause. Lapsi ympyröi peukalon ja kertoo, miten asian voisi tehdä toisin. Alimmalle riville hän kirjoittaa käsienpesun järjestyksen.',
        b: [oordeel({ n: 6, h: 500, bank: HYVA.concat(HUONO) }), orde({ cols: 4, h: 230, given: 1, nr: true, rijen: PESU5 })], praat: 'Mikä sinusta tuntuu hyvältä, kun olet kipeä?' },
    ],
  });

/* ---------------------------------------------------------------- K-968 */
const H = [{ w: 'panen tahnaa harjaan', p: 'a:smorjtandkram#5' }, { w: 'harjaan hampaat itse', p: 'a:borsta#5' }, { w: 'aikuinen harjaa vielä', p: 'x:napoetsen' }, { w: 'sylkäisen tahnan pois', p: 'a:spotta#5' }];
add({ hanaV: ['vesihana', 'o:robinet~2'], karies: ['karkki', 'At the Supermarket/candy~2'] });
p('K-968', 'hampaat', 'Harjaan hampaat aamulla ja illalla',
  ['Mitä teemme ensin? Kirjoita 1, 2 ja 3. Piirrä loppuun oma hammasharja.', 'Mitä tarvitsemme, kun harjaamme hampaat? Ympyröi neljä kuvaa.', 'Mitä kohtaa harja puhdistaa? Väritä ympyrä. Kirjoita sitten 1, 2 ja 3.'],
  'Lapsi osaa hampaiden harjaamisen vaiheet, tietää, mitä siihen tarvitaan, ja muistaa hampaan sisäpinnan, ulkopinnan ja purupinnan.', 'Osaan harjata hampaat aamulla ja illalla.',
  {
    weten: 'Hampaat harjataan aamulla ja illalla kaksi minuuttia fluorihammastahnalla. Aikuinen auttaa vielä kouluiässä. Tahna syljetään pois. Ksylitoli aterian jälkeen on hampaille hyväksi. Kuuden vuoden iässä ensimmäiset maitohampaat alkavat heilua.',
    letop: 'Jokaisella lapsella on vain oma hammasharja. Jos lapsi kertoo, ettei hänellä ole harjaa kotona, hoitakaa asia hiljaa perheen kanssa.',
    lv: [
      { zo: 'Näyttäkää ensin isolla harjalla ja nallella. Jos kuvassa harjaa aikuinen, sano: Ensin harjaan itse, sitten aikuinen harjaa vielä. Lapsi etsii, mitä teemme ensin, ja kirjoittaa 1, 2 ja 3.',
        b: [orde({ cols: 2, h: 690, last: 'x', rijen: [[H[0], H[1], H[3]], [H[0], H[1], H[2]], [H[1], H[2], H[3]], [H[0], H[2], H[3]]] })], key: 'Viimeiseen ruutuun lapsi piirtää oman hammasharjansa.', praat: 'Miten pitkä aika on kaksi minuuttia? Laulakaa, kunnes tiimalasi on tyhjä.' },
      { zo: 'Nimetkää kuvat. Lapsi ympyröi neljä tavaraa, joita käytämme, kun harjaamme hampaat.',
        b: [alle({ need: 4, n: 9, cols: 3, h: 690, picMax: 150, say: 'Mitkä neljä tavaraa auttavat, kun harjaamme hampaat?', altijd: ['hammasharja', 'hammastahna'], ja: ['hanaV', 'tiimalasi', 'peili'], nee: ['kampa', 'sakset', 'harja', 'lusikka', 'pensseli', 'vasara', 'taskulamppu', 'vispila', 'liima', 'karies'] })], praat: 'Milloin harjaat hampaat? Kuka auttaa sinua?' },
      { zo: 'Näyttäkää hampaan kolme puolta: sisäpinta kielen puolella, ulkopinta posken puolella ja purupinta, jolla pureskelemme. Lapsi katsoo, missä harja on, ja värittää ympyrän. Lopuksi hän numeroi kuvat.',
        b: [tabel({ n: 3, h: 380, headH: 104, colPx: 78, leadW: 160, kop: [['sisa', 'sisäpinta', 'x:kies#binnen'], ['ulko', 'ulkopinta', 'x:kies#buiten'], ['puru', 'purupinta', 'x:kies#boven']], bak: [['binnen', 'sisäpinta'], ['buiten', 'ulkopinta'], ['boven', 'purupinta']].map(([k, w]) => [1, 2].map((n) => ({ t: [`hammasharja: ${w}`, `x:poets#${k}${n}`], say: 'Mitä kohtaa harja puhdistaa?', key: w }))) }), orde({ cols: 3, h: 230, rijen: [[H[0], H[1], H[3]], [H[0], H[1], H[2]], [H[1], H[2], H[3]], [H[0], H[2], H[3]]] })], praat: 'Mikä kohta unohtuu helposti?' },
    ],
  });

/* ---------------------------------------------------------------- K-706 */
const Y = [{ w: 'lapsi pukee yöpuvun', p: 's:pyjama#5' }, { w: 'lapsi harjaa hampaat', p: 's:cou-dents#5' }, { w: 'lapsi kuuntelee kirjaa', p: 'x:nattbok' }, { w: 'lapsi nukkuu', p: 'x:nattsov' }], KYLPY = { w: 'lapsi kylpee', p: 's:h-bain2' };
const LIIKE = [['lapsi pelaa palloa', 'a:fotboll'], ['lapsi pyöräilee', 'a:cyklar'], ['lapsi hyppii narua', 'a:mRep'], ['lapsi kiipeilee', 'w:klattra'], ['lapsi tanssii', 'a:dansar'], ['lapsi leikkii hippaa', 'w:springa'], ['lapsi potkulautailee', 'w:kickbike']], LEPO = [['lapsi nukkuu', 'a:sover'], ['lapsi kuuntelee kirjaa sohvalla', 'a:saga'], ['lapsi katselee kirjaa', 'a:lashorna'], ['lapsi makaa patjalla', 'a:vilar'], ['lapsi kuuntelee satua sängyssä', 's:saga'], ['lapsi makaa kylvyssä', 's:h-bain2']];
p('K-706', 'uniliike', 'Uni ja liike antavat voimia',
  ['Hyvää yötä! Mitä lapsi tekee ensin? Kirjoita 1, 2 ja 3. Piirrä loppuun oma iltasi.', 'Liikkuuko keho paljon, vai lepääkö se? Väritä oikea ympyrä.', 'Auttaako se nukkumaan hyvin? Ympyröi peukalo. Piirrä alas liike ja lepo.'],
  'Lapsi huomaa, että keho tarvitsee joka päivä sekä liikettä että lepoa, ja kertoo, mikä auttaa häntä itseään nukahtamaan illalla.', 'Kerron, miksi keho tarvitsee sekä unta että liikettä.',
  {
    weten: 'Suositus alle kahdeksanvuotiaille on kolme tuntia liikettä päivässä: leikkiä, ulkoilua ja kävelyä, ja siitä tunti vauhdikasta. Pitkä istuminen katkaistaan. Riittävä uni auttaa jaksamaan ja oppimaan.',
    letop: 'Kaikilla lapsilla ei ole omaa huonetta tai omaa sänkyä. Älkää kysykö siitä piirissä, älkääkä verratko, kuka nukkuu eniten.',
    lv: [
      { zo: 'Sano: Jokaisella on oma iltansa. Näin tekee kuvan lapsi. Lue alla oleva lause pari kertaa. Lapsi kirjoittaa kuviin 1, 2 ja 3.',
        b: [orde({ cols: 2, h: 690, last: 'x', rijen: [{ s: [Y[0], Y[2], Y[3]], say: 'Lapsi pukee ensin yöpuvun, sitten hän kuuntelee kirjaa, ja lopuksi hän nukkuu.' }, { s: [Y[1], Y[2], Y[3]], say: 'Lapsi harjaa ensin hampaat, sitten hän kuuntelee kirjaa, ja lopuksi hän nukkuu.' }, { s: [KYLPY, Y[0], Y[3]], say: 'Lapsi kylpee ensin, sitten hän pukee yöpuvun, ja lopuksi hän nukkuu.' }, { s: [KYLPY, Y[1], Y[2]], say: 'Lapsi kylpee ensin, sitten hän harjaa hampaat, ja lopuksi hän kuuntelee kirjaa.' }, { s: [Y[0], Y[1], Y[3]], say: 'Lapsi pukee ensin yöpuvun, sitten hän harjaa hampaat, ja lopuksi hän nukkuu.' }] })], key: 'Viimeiseen ruutuun lapsi piirtää, mitä hän itse tekee illalla.', praat: 'Mikä auttaa sinua nukahtamaan?' },
      { zo: 'Kokeilkaa ensin: juoskaa paikallanne ja käykää sitten makaamaan aivan hiljaa. Lue, mitä kuvan lapsi tekee. Lapsi värittää ympyrän: juoksija tarkoittaa liikettä, nukkuja lepoa. Molempia tarvitaan joka päivä.',
        b: [tabel({ n: 6, h: 690, headH: 128, colPx: 96, leadW: 170, kop: [['liikkuu', 'liikkuu paljon', 'x:rennen'], ['lepaa', 'lepää', 'x:slaapbed']], bak: [LIIKE, LEPO] })], praat: 'Milloin sydämesi hakkasi viimeksi kovaa?' },
      { zo: 'Lue lause ja kysy: Auttaako se nukkumaan hyvin? Lapsi ympyröi peukalon. Alhaalle hän piirtää vasemmalle, miten hän liikkuu, ja oikealle, miten hän lepää.',
        b: [klopt({ n: 4, h: 440, bank: [{ t: 'Lapsi on leikkinyt päivällä ulkona.', ok: true }, { t: 'Lapsi kuuntelee sängyssä rauhallista kirjaa.', ok: true }, { t: 'Huoneessa on hiljaista ja hämärää.', ok: true }, { t: 'Lapsi menee nukkumaan suunnilleen samaan aikaan joka ilta.', ok: true }, { t: 'Lapsi halaa nalleaan ja hengittää rauhassa.', ok: true }, { t: 'Lapsi katsoo jännittävää elokuvaa juuri ennen nukkumaanmenoa.', ok: false }, { t: 'Lapsi juo illalla ison lasin kolajuomaa.', ok: false }, { t: 'Lapsi pelaa tabletilla peiton alla.', ok: false }, { t: 'Lapsi hyppii sängyllä, ja valot ovat päällä.', ok: false }, { t: 'Lasta pelottaa pimeässä. Hän ei kerro siitä kenellekään.', ok: false, key: 'kerron aikuiselle' }] }), teken({ n: 2, h: 240, bij: ['x:rennen', 'x:slaapbed'] })], praat: 'Miltä sinusta tuntuu, kun olet nukkunut liian vähän?' },
    ],
  });

/* ---------------------------------------------------------------- K-172 (new): the diary of sleep and moving */
const NAAMAT = [['iloinen', 'emotions/happy'], ['väsynyt', 'emotions/tired'], ['harmissaan', 'emotions/sad']], PAIVA = ['ma', 'ti', 'ke', 'to', 'pe'];
/** paivakirja: a row for every day: its two letters, the moon and the shoe to colour, three faces with a circle each */
const paivakirja = ({ n, kenka, h, alut }) => vrij((env) => {
  const v = SV.noOf(env.ctx), gap = 10, rh = Math.floor((h - (n - 1) * gap) / n), faces = [[1, 2, 0], [2, 0, 1], [0, 1, 2], [2, 1, 0], [1, 0, 2]][(v - 1) % 5].map((i) => NAAMAT[i]), start = (alut || [0])[(v - 1) % (alut || [0]).length], days = Array.from({ length: n }, (_, i) => PAIVA[(start + i) % 5]), px = Math.min(rh - 16, 108), fpx = Math.min(rh - 48, 84), w = kenka ? 128 : 168;
  const row = (d) => `<div style="display:flex;align-items:center;gap:10px;width:${V}px;height:${rh}px" data-fks-paiva="${d}"><div data-dk-box style="width:62px;height:${Math.min(rh, 62)}px;border-radius:10px;background:${T.teal};color:#fff;font-family:'Baloo 2',cursive;font-weight:700;font-size:30px;line-height:30px;display:flex;align-items:center;justify-content:center;flex-shrink:0">${d}</div>${cell(pic('k:kuuviiva', px, px, again), `width:${w}px;height:${rh}px;padding:4px;flex-shrink:0`)}${kenka ? cell(pic('k:kenkaviiva', px, px, again), `width:${w}px;height:${rh}px;padding:4px;flex-shrink:0`) : ''}<div style="display:flex;flex:1 1 0;gap:8px;height:${rh}px">${faces.map(([, q]) => cell(pic(q, fpx, fpx, again) + RING(T.ink), `flex:1 1 0;height:${rh}px;padding:4px;flex-direction:column;gap:4px;justify-content:center`)).join('')}</div></div>`;
  return { html: `<div data-fks-viikko="1" style="display:flex;flex-direction:column;gap:${gap}px;width:${V}px;flex-shrink:0">${days.map(row).join('')}</div>`, words: days.concat(faces.map((q) => q[0])), namen: `Rivin alussa on viikonpäivä: ${days.join(', ')}. Kasvot vasemmalta oikealle: ${faces.map((q) => q[0]).join(', ')}.` };
});
const KULMA = [['a:sover', 'a:fotboll'], ['s:saga', 'a:cyklar'], ['a:vilar', 'a:mRep'], ['a:saga', 'a:dansar'], ['x:nattsov', 'w:kickbike']];
p('K-172', 'univiikko', 'Uni- ja liikuntaviikkoni: millainen olo on?',
  ['Väritä kuu, jos nukuit hyvin. Väritä kasvojen ympyrä. Piirrä, mikä auttaa nukkumaan.', 'Aamulla väritä kuu, iltapäivällä kenkä. Väritä kasvojen ympyrä.', 'Täytä viisi päivää, väritä ympyrät. Piirrä, mistä tuli hyvä ja mistä paha mieli.'],
  'Lapsi pitää aikuisen kanssa kuvapäiväkirjaa unesta, liikkumisesta ja olosta ja huomaa, mikä antaa hänelle itselleen hyvää oloa.', 'Huomaan, miten uni ja liike vaikuttavat olooni.',
  {
    letop: 'Päiväkirja on lapsen oma. Sitä ei arvostella, tuntimääriä ei lasketa eikä lapsia verrata. Jos lapsi on monta aamua hyvin väsynyt tai surullinen, puhukaa siitä rauhassa hänen perheensä kanssa.',
    weten: 'Tulostakaa moniste paksulle paperille ja säilyttäkää sitä lapsen omassa kansiossa, ei seinällä. Täyttäminen vie pari minuuttia aamulla ja pari minuuttia ennen kotiinlähtöä.',
    lv: [
      { zo: 'Täyttäkää päiväkirjaa kolmena aamuna. Kysy: Miten nukuit? Koko kuu keltaiseksi: nukuin hyvin. Puolikas kuu keltaiseksi: heräsin yöllä. Valkoinen kuu: nukuin huonosti. Lapsi värittää sitten ympyrän niiden kasvojen alta, jotka kertovat hänen olostaan. Jos mitkään kasvot eivät sovi, ympyrän saa jättää tyhjäksi ja kertoa omin sanoin.',
        b: [paivakirja({ n: 3, h: 470, alut: [0, 1, 2, 0, 1] }), teken({ h: 200, bij: (v) => [KULMA[(v - 1) % 5][0]] })], key: 'Kaikki vastaukset ovat oikein. Alhaalle lapsi piirtää, mikä auttaa häntä nukkumaan hyvin.', praat: 'Minä aamuna oli helpointa nousta sängystä?' },
      { zo: 'Täyttäkää päiväkirjaa viitenä päivänä. Aamulla lapsi värittää kuun: koko kuu, jos hän nukkui hyvin, puolikas, jos hän heräsi yöllä, eikä mitään, jos hän nukkui huonosti. Iltapäivällä hän värittää kengän: koko kenkä, jos hän liikkui paljon, puolikas, jos hän liikkui vähän. Lopuksi hän valitsee kasvot. Jos mitkään kasvot eivät sovi, ympyrän saa jättää tyhjäksi ja kertoa omin sanoin.',
        b: [paivakirja({ n: 5, h: 690, kenka: true })], key: 'Kaikki vastaukset ovat oikein.', praat: 'Mitä leikkiä leikit sinä päivänä, kun liikuit paljon?' },
      { zo: 'Täyttäkää viisi päivää niin, että aamulla väritetään kuu ja iltapäivällä kenkä ja kasvot. Jos mitkään kasvot eivät sovi, ympyrän saa jättää tyhjäksi ja kertoa omin sanoin. Perjantaina katsotte koko viikkoa. Kysy: Mikä päivä oli paras, ja miksi? Lapsi piirtää vasemmalle, mistä tuli hyvä mieli, ja oikealle, mistä tuli paha mieli. Ruudun saa jättää tyhjäksi, eikä piirrosta tarvitse selittää.',
        b: [paivakirja({ n: 5, h: 530, kenka: true }), teken({ n: 2, h: 156, bij: ['o:coeur', 'o:coeurtriste'] })], key: 'Kaikki vastaukset ovat oikein.', praat: 'Mitä voit tehdä ensi viikolla useammin, jotta olo on hyvä?' },
    ],
  }, { slug: 'sleep-and-move-week', name: 'My Sleep and Move Week' });
module.exports = LIST;
