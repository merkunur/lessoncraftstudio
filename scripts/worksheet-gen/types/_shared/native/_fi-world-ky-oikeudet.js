/**
 * _fi-world-ky-oikeudet.js: the Finnish esiopetus pages of batch fi-world-ky, unit fik-yht-oikeudet: rights, the day of the rights of the child, a children's meeting, fair, for everybody, own way to learn, help.
 */
'use strict';
const K = require('./_fi-world-ky-kit.js'), Z = require('./_fi-world-ky-blok.js');
const { V, kies, tabel, oordeel, klopt, hoor, orde, alle, lijn, eigen, proef, teken, vrij, wissel, plaat, add, pic, again } = K;
add(require('../../../data/sach/fi-world-ky.js').D);
const LIST = [];
const p = (id, mode, title, lv, full, short, spec, nieuw) => LIST.push({ id, mode, title, lv, doel: short, full, short, spec: { doel: full, ...spec }, ...(nieuw ? { nieuw } : {}) });
/** a bank of sentences: [text, right?] */
const S = (L) => L.map(([t, ok]) => ({ t, ok: !!ok }));
/** a bank of scenes: [picture, right?, spoken sentence, what the key calls it] */
const O = (L) => L.map(([q, ok, say, key]) => ({ p: q, ok: !!ok, say, key }));
/** the line for the staff about child protection, the same on every sheet that needs it (Lastensuojelulaki 25 §, see SOURCES.md) */
const LASU = 'Jos huoli lapsesta herää, esiopetuksen henkilöstöllä on velvollisuus tehdä itse viipymättä lastensuojeluilmoitus. Jos epäilet, että lapseen on kohdistunut väkivaltaa tai seksuaalirikos, ilmoita siitä heti myös poliisille. Hädässä soita 112.';
/* ================================================================ K-751, K-142 */
const OIKEUS = [['lapset leikkivät', 'a:leker'], ['lapset oppivat uutta', 'a:forskola'], ['sairas lapsi saa hoitoa', 'm:legebesok'], ['lapsi kertoo mielipiteensä', 'm:mening'], ['lapsi nukkuu ja lepää', 'a:sover'], ['lapsella on turvallinen koti', 'o:hab-pavillon'], ['lapset saavat ruokaa', 'a:lunch'], ['lapsi saa huolenpitoa', 'a:kram'], ['lapsi saa oman nimen', 'su/recht-name'], ['lapsi saa apua, kun on hätä', 'a:grater']];
const TOIVE = [['lelurobotti', 'toys/robot'], ['uusi polkupyörä', 'vehicles/bicycle'], ['koiranpentu', 'pets/dog'], ['karkkia joka päivä', 'At the Supermarket/candy'], ['monta lahjaa', 'christmas/present'], ['kultainen kruunu', 'accessories/crown'], ['iso dinosaurus', 'toys/dinosaur'], ['oma televisio', 'o:fil#tele'], ['iso kakku', 'bakery/cake'], ['lelujuna', 'toys/train']];
const OT = [['oikeus', 'oikeus', 'x:kring'], ['toive', 'toive', 'k:toive']];
p('K-751', 'oikeudet', 'Kaikilla lapsilla on oikeuksia',
  ['Kuuluuko tämä kaikille lapsille vai onko se toive? Väritä oikea ympyrä.', 'Katso kuusi kuvaa. Oikeus vai toive? Väritä oikea ympyrä.', 'Mihin kaikilla lapsilla on oikeus? Ympyröi neljä kuvaa. Piirrä tärkein.'],
  'Lapsi tietää joitakin lapsen oikeuksia, kuten leikin, levon ja huolenpidon, ja osaa erottaa oikeuden siitä, mitä vain toivotaan.', 'Tiedän, mihin kaikilla lapsilla on oikeus.',
  {
    weten: 'YK:n lapsen oikeuksien sopimus on vuodelta 1989. Se koskee kaikkia alle 18-vuotiaita: sillä ei ole väliä, mitä lapsi osaa, mistä hän tulee tai mihin perhe uskoo.',
    letop: 'Lapsi voi kertoa, että häneltä puuttuu jotain tärkeää. Kuuntele, kiitä kertomisesta ja jatka juttelua kahden kesken. ' + LASU,
    lv: [
      { zo: 'Selitä kuvat ylhäällä: lapset piirissä tarkoittaa, että asia kuuluu kaikille lapsille. Ajatuskupla, jossa on tähti, tarkoittaa toivetta. Lue yksi kuva kerrallaan. Toivoa saa mitä vain, mutta oikeus on jokaisella.', b: [tabel({ n: 4, h: 690, headH: 124, colPx: 100, leadW: 200, kop: OT, bak: [OIKEUS, TOIVE] })], praat: ['Kuka voi auttaa lasta, joka ei saa sitä, mihin hänellä on oikeus?', 'Mitä lapsi tarvitsee joka päivä?', 'Mitä eroa on toiveella ja tarpeella?'] },
      { zo: 'Lapset piirissä tarkoittaa: asia kuuluu kaikille lapsille. Ajatuskupla, jossa on tähti, tarkoittaa toivetta. Nyt rivejä on kuusi. Lue ne ja anna lapsen päättää.', b: [tabel({ n: 6, h: 690, headH: 114, colPx: 84, leadW: 160, kop: OT, bak: [OIKEUS, TOIVE] })], praat: ['Mitä tapahtuisi, jos lapset eivät saisi leikkiä?', 'Missä täällä voi levätä?', 'Kenellä kaikilla on oikeus oppia?'] },
      { zo: 'Lue kysymys. Neljä kuvaa on oikeuksia, muut ovat toiveita. Ruutuun lapsi piirtää sen oikeuden, joka on hänestä tärkein.', b: [alle({ need: 4, n: 8, cols: 4, h: 400, picMax: 130, ja: OIKEUS, nee: TOIVE }), teken({ h: 280 })], key: 'Ruudussa kaikki on oikein. Anna lapsen kertoa, miksi hän valitsi sen.', praat: ['Milloin saat olla mukana päättämässä täällä?', 'Mikä oikeus on sinusta tärkein? Miksi?', 'Miten aikuiset voivat huolehtia, että oikeudet toteutuvat?'] },
    ],
  });
const PV = [['leikkiä yhdessä', 'a:leker'], ['pitää lasten kokous', 'x:haandopp'], ['tehdä yhteinen maalaus', 'a:malarbord'], ['tanssia piirissä', 'a:ringdans'], ['laulaa', 'a:sjunger'], ['leipoa', 's:p4'], ['retkeillä metsässä', 'x:turskog'], ['rakentaa', 'a:bygga'], ['kuunnella satu', 's:histoirelue'], ['käydä kirjastossa', 's:salle-biblio']];
const TARKEA = [['a:leker', 'leikkiä'], ['a:lunch', 'saada ruokaa'], ['a:sover', 'levätä'], ['a:kram', 'saada halaus'], ['m:legebesok', 'saada hoitoa'], ['a:forskola', 'oppia'], ['m:mening', 'sanoa mielipiteensä'], ['a:grater', 'saada apua'], ['o:hab-pavillon', 'asua turvassa'], ['su/recht-name', 'saada oma nimi'], ['x:turskog', 'ulkoilla'], ['a:bjuder', 'päästä mukaan']].map(([q, w]) => [w, q]);
const KOLMEN = (say, lead, a, b) => ({ lead, say, o: TARKEA.slice(a, b) });
p('K-142', 'lapsenpaiva', 'Lapsen oikeuksien päivä 20. marraskuuta',
  ['Kumpi kuva kiinnostaa sinua? Väritä joka riviltä yksi ympyrä.', 'Mikä on sinusta tärkeintä? Väritä joka riviltä yksi ympyrä.', 'Miten juhlitte tätä päivää? Väritä ympyrät. Piirrä jotain, mitä jokainen lapsi tarvitsee.'],
  'Lapsi tietää, että 20. marraskuuta vietetään lapsen oikeuksien päivää, kertoo, mikä hänestä on tärkeää, ja kuuntelee kaverin valintaa.', 'Kerron, mikä jokaiselle lapselle on tärkeää.',
  {
    weten: 'Lapsen oikeuksien päivä on 20. marraskuuta. Silloin YK hyväksyi vuonna 1989 sopimuksen lapsen oikeuksista. Päivä on Suomessa myös liputuspäivä.',
    letop: 'Jokainen valinta on oikein. Jos lapsi kertoo jotain huolestuttavaa, kuuntele, kiitä kertomisesta ja jatka kahden kesken. ' + LASU,
    lv: [
      { zo: 'Katsokaa kuvat rauhassa ja nimetkää ne. Lapsi värittää joka riviltä sen kuvan ympyrän, joka kiinnostaa häntä enemmän, ja kertoo, mitä kuva tuo mieleen.', b: [eigen({ rijen: [KOLMEN('Kumpi kuva on sinulle tärkeämpi?', 'x:kring', 0, 4), KOLMEN('Kummasta haluat jutella?', 'x:kring~2', 4, 8), KOLMEN('Kumman haluat näyttää kaverille?', 'x:kring~3', 8, 12)], n: 3, k: 2, h: 690, leadW: 130, picMax: 170 })], key: 'Kaikki valinnat ovat oikein.', praat: ['Mitä kuvassa tapahtuu?', 'Milloin sinulla on ollut hyvä olla?', 'Mitä teet, kun kaveri on surullinen?'] },
      { zo: 'Lue kysymys. Lapsi värittää joka riviltä yhden ympyrän: mikä näistä on hänestä tärkeintä? Vertailkaa kaverin kanssa. Saatte olla eri mieltä.', b: [eigen({ rijen: [KOLMEN('Mikä on tärkeintä joka päivä?', 'x:kring', 0, 4), KOLMEN('Mikä on tärkeintä, kun on vaikeaa?', 'x:kring~2', 4, 8), KOLMEN('Mikä on tärkeintä jokaiselle lapselle?', 'x:kring~3', 8, 12), { lead: 'x:kring~4', say: 'Mitä haluat tehdä muiden kanssa?', o: PV.slice(0, 5) }], n: 4, k: 3, h: 690, leadW: 110 })], key: 'Kaikki valinnat ovat oikein. Kysy: miksi juuri se?', praat: ['Miksi valitsit sen? Mitä kaveri valitsi?', 'Mitä jokainen lapsi maailmassa tarvitsee?', 'Mikä valinta oli vaikein?'] },
      { zo: 'Suunnitelkaa ryhmän oma juhlapäivä. Lapsi värittää kummaltakin riviltä sen kuvan ympyrän, joka näyttää, mitä hän haluaa tehdä. Laskekaa, mikä sai eniten. Ruutuun lapsi piirtää jotain, mitä jokainen lapsi tarvitsee.', b: [eigen({ rijen: [{ lead: 'k:kalenteri', say: 'Mitä teemme aamulla?', o: PV.slice(0, 5) }, { lead: 'k:kalenteri~2', say: 'Mitä teemme iltapäivällä?', o: PV.slice(5) }], n: 2, k: 4, h: 330 }), teken({ h: 346 })], key: 'Kaikki valinnat ovat oikein. Jos lapsi haluaa, piirustus ripustetaan eteiseen huoltajien nähtäväksi.', praat: ['Keitä kutsumme juhlaan?', 'Mitä haluaisit sanoa aikuisille?', 'Minkä säännön lapset voisivat päättää?'] },
    ],
  });

/* ================================================================ K-966 */
const AANI = { zandbak: 'hiekkalaatikko', schommel: 'keinu', voetbal: 'jalkapallo', glijbaan: 'liukumäki', stoepkrijt: 'katuliitu', bosje: 'metsä', appel: 'omena', peer: 'päärynä', banaan: 'banaani', aardbei: 'mansikka' }, sw = (k) => [AANI[k], 'x:keus#' + k];
const vaali = (L) => { const m = L.reduce((a, b) => (b[1] > a[1] ? b : a)); return { say: L.length === 2 ? 'Kumpi sai enemmän ääniä?' : 'Mikä sai eniten ääniä?', lead: 'x:stem#' + L.map(([k, n]) => k + n).join('-'), g: L.map((q) => q[0]).sort().join(), r: sw(m[0]), x: L.filter((q) => q !== m).map((q) => sw(q[0])) }; };
p('K-966', 'kokous', 'Lasten kokous: jokaisella on yksi ääni',
  ['Punainen piste on yksi ääni. Kumpi sai enemmän ääniä? Ympyröi se.', 'Laske kolmen rivin pisteet. Mikä sai eniten ääniä? Ympyröi se.', 'Äänestäkää: jokainen värittää yhden ympyrän. Laskekaa. Piirrä, mikä voitti.'],
  'Lapsi osallistuu lasten kokoukseen: hän kertoo ideansa, kuuntelee muita, antaa yhden äänen ja hyväksyy sen, minkä useimmat valitsevat.', 'Äänestän ja hyväksyn sen, minkä useimmat valitsevat.',
  {
    weten: 'Näin pidätte kokouksen: yksi johtaa puhetta, jokainen halukas saa kertoa ideansa, ja sitten äänestetään. Jokaisella lapsella on yksi ääni. Samalla tavalla aikuiset äänestävät vaaleissa.',
    lv: [
      { zo: 'Jokainen punainen piste on yhden lapsen ääni. Laskekaa kummankin rivin pisteet. Kumpi sai enemmän?', b: [kies({ n: 4, k: 2, h: 690, leadW: 250, picMax: 130, free: true, bank: [[['zandbak', 5], ['schommel', 2]], [['voetbal', 3], ['glijbaan', 6]], [['stoepkrijt', 4], ['bosje', 1]], [['appel', 2], ['banaan', 4]], [['schommel', 6], ['stoepkrijt', 4]], [['peer', 5], ['appel', 3]], [['glijbaan', 1], ['zandbak', 3]], [['bosje', 6], ['voetbal', 5]], [['aardbei', 3], ['peer', 4]], [['banaan', 2], ['aardbei', 5]]].map(vaali) })], praat: ['Miltä tuntuu, kun oma ehdotus ei voita?', 'Mitä olette päättäneet yhdessä?', 'Miksi jokaisella on vain yksi ääni?'] },
      { zo: 'Nyt vaihtoehtoja on kolme. Laske joka rivin punaiset pisteet. Lapsi ympyröi sen, joka sai eniten ääniä.', b: [kies({ n: 4, k: 3, h: 690, leadW: 230, picMax: 104, free: true, bank: [[['zandbak', 4], ['schommel', 6], ['voetbal', 3]], [['glijbaan', 5], ['bosje', 4], ['stoepkrijt', 2]], [['appel', 3], ['peer', 1], ['banaan', 5]], [['voetbal', 2], ['stoepkrijt', 5], ['zandbak', 6]], [['schommel', 5], ['glijbaan', 3], ['bosje', 4]], [['peer', 6], ['banaan', 5], ['appel', 4]], [['stoepkrijt', 1], ['voetbal', 4], ['schommel', 3]], [['bosje', 2], ['zandbak', 3], ['glijbaan', 5]], [['aardbei', 6], ['appel', 2], ['banaan', 4]], [['peer', 3], ['aardbei', 1], ['appel', 6]]].map(vaali) })], praat: ['Mitä voimme tehdä niiden hyväksi, jotka halusivat muuta?', 'Mitä jos kaksi asiaa saa yhtä monta ääntä?', 'Miten kerrot ideasi niin, että muut kuulevat sen?'] },
      { zo: 'Kysy: mitä teemme yhdessä perjantaina? Laita yksi moniste seinälle tai kierrättäkää sitä. Jokainen lapsi värittää yhden ympyrän haluamansa kuvan viereen. Laskekaa yhdessä. Alaruutuun lapsi piirtää, mitä ryhmä tekee.', b: [Z.stemblad({ n: 3, h: 420, keus: [['pelata jalkapalloa', 'x:keus#voetbal'], ['piirtää katuliidulla', 'toys/crayons'], ['lähteä metsään', 'x:turskog'], ['soittaa rumpuja', 'music/drum'], ['katsoa elokuva', 'o:fil#tele'], ['leipoa', 's:p4'], ['pukeutua hassusti', 's:fr-carnaval'], ['pelata pelejä', 'toys/dice'], ['käydä kirjastossa', 's:salle-biblio']] }), teken({ h: 256 })], key: 'Ryhmä päättää. Kuva, jonka vieressä on eniten väritettyjä ympyröitä, voittaa.', praat: ['Saivatko kaikki halukkaat puhua ennen äänestystä?', 'Mitä päätämme seuraavaksi yhdessä?', 'Kuka johtaa seuraavaa kokousta?'] },
    ],
  });

/* ================================================================ K-721 */
const lautaset = (a, b) => [`${a} ja ${b} keksiä`, `x:verdeeld#${a}-${b}`];
p('K-721', 'reilu', 'Reilua vai epäreilua? Jaamme keksit',
  ['Missä kummallakin on yhtä monta keksiä? Ympyröi se kuva.', 'Jaa keksit niin, että jokainen saa yhtä monta. Piirrä ne lautasille.', 'Kuuntele. Onko se reilua? Ympyröi peukalo. Piirrä alas jotain, minkä jaat.'],
  'Lapsi jakaa tavaroita tasan ja huomaa, että reilua voi olla myös se, että jokainen saa juuri sen avun, jota hän tarvitsee.', 'Osaan jakaa tasan ja kertoa, mikä on reilua.',
  {
    weten: 'Reilu ei aina tarkoita, että kaikki saavat saman. Se, jonka jalka on kipeä, tarvitsee tuolin. Lyhin tarvitsee paikan edestä. Kokeilkaa jakamista ensin oikeilla palikoilla.',
    lv: [
      { zo: 'Laskekaa yhdessä kummankin lautasen keksit. Yhdessä kuvassa kahdella lapsella on yhtä monta keksiä. Lapsi ympyröi sen.', b: [kies({ n: 4, k: 2, h: 690, picMax: 156, free: true, dubbel: 4, namen: false, bank: [[2, [3, 1], [1, 3]], [3, [2, 4], [5, 1]], [1, [2, 1], [1, 2]], [4, [3, 5], [5, 3]], [2, [1, 4], [2, 3]], [3, [4, 2], [3, 4]], [5, [4, 5], [5, 4]], [4, [5, 2], [4, 1]]].map(([n, a, b]) => ({ say: 'Missä kummallakin on yhtä monta?', g: n, r: lautaset(n, n), x: [lautaset(...a), lautaset(...b)] })) })], praat: ['Mitä teette, kun yksi keksi jää yli?', 'Mitä muuta jaamme täällä joka päivä?', 'Miltä tuntuu saada vähemmän kuin muut?'] },
      { zo: 'Jakakaa ensin oikeita palikoita: yksi sinulle, yksi sinulle. Sitten lapsi piirtää keksit lautasille niin, että jokainen saa yhtä monta.', b: [Z.verdeel({ h: 330, aantal: [6, 8, 4, 10, 2], k: 2 }), Z.verdeel({ h: 350, aantal: [3, 9, 6, 3, 9], k: 3 })], praat: ['Miten voit olla varma, että jokainen sai yhtä monta?', 'Miten jaat palikat, jos lapsia on neljä?', 'Kuka saa valita ensin?'] },
      { zo: 'Lue lause ja jutelkaa: sopiiko tämä kaikille? Lapsi ympyröi peukalon. Alaruutuun hän piirtää jotain, minkä hän jakaa muiden kanssa.', b: [klopt({ n: 5, h: 480, bank: S([['Omenia on neljä ja lapsia neljä. Jokainen saa yhden.', 1], ['Se, jonka jalka on kipeä, saa tuolin.', 1], ['Lyhimmät seisovat edessä, että kaikki näkevät.', 1], ['Arvalla päätetään, kuka aloittaa.', 1], ['Tiimalasi kertoo, milloin vuoro vaihtuu.', 1], ['Aloittaja vaihtuu joka päivä.', 1], ['Allergiselle lapselle on oma välipala.', 1],
        ['Kovimmin huutava saa kaiken.', 0], ['Kahdella lapsella on kuusi keksiä. Toinen ottaa niistä viisi.', 0], ['Leikkiin pääsevät vain parhaat kaverit.', 0], ['Isoimmat saavat aina aloittaa.', 0], ['Kaikki leikkivät, mutta yksi siivoaa joka kerta yksin.', 0], ['Yksi keinuu koko ajan. Muut odottavat.', 0], ['Joku muuttaa sääntöjä kesken pelin, kun hän on häviämässä.', 0]]) }), teken({ h: 196 })], key: 'Ruudussa on jotain, minkä lapsi jakaa.', praat: ['Kerro jostain, mikä oli epäreilua. Mitä olisi voinut tehdä?', 'Miksi joku tarvitsee enemmän apua kuin toinen?', 'Onko arpominen aina reilua?'] },
    ],
  });

/* ================================================================ K-103 */
const KAIKKI = [
  { lead: 'o:pinceaupot#propre', say: 'Mikä väri on sinun suosikkisi?', o: [['vaaleanpunainen', 'colors/pink'], ['sininen', 'colors/blue'], ['vihreä', 'colors/green'], ['musta', 'colors/black'], ['keltainen', 'colors/yellow'], ['violetti', 'colors/purple']] },
  { lead: 'o:pl-caisse', say: 'Minkä lelun otat?', o: [['nukke', 'toys/doll'], ['auto', 'toys/car'], ['nalle', 'toys/teddy_bear'], ['palikat', 'toys/blocks'], ['robotti', 'toys/robot'], ['dinosaurus', 'toys/dinosaur']] },
  { lead: 'o:pl-patere', say: 'Minkä vaatteen puet?', o: [['mekko', 'clothing/dress'], ['farkut', 'clothing/jeans'], ['huppari', 'clothing/hoodie'], ['trikoot', 'clothing/leggings'], ['shortsit', 'clothing/shorts']] },
  { lead: 'su/esirippu-kiinni', say: 'Kuka olet joulujuhlan esityksessä?', o: [['tonttu', 'christmas/elf'], ['tähti', 'christmas/star'], ['enkeli', 'christmas/angel'], ['lumiukko', 'christmas/snowman'], ['poro', 'christmas/reindeer']] },
  { lead: 'toys/ball', say: 'Mitä harrastaisit?', o: [['tanssia', 'k:tanssi'], ['jääkiekkoa', 'k:jaakiekko'], ['ompelua', 'k:ompelu'], ['jalkapalloa', 'a:fotboll'], ['laulamista', 'a:sjunger'], ['hiihtoa', 'k:hiihto#3']] },
  { lead: 'accessories/party_hat', say: 'Minkä asun valitset naamiaisiin?', o: [['kuninkaan kruunu', 'accessories/crown'], ['palomiehen asu', 'occupations/firefighter'], ['taikurin sauva', 'accessories/wand'], ['karhun asu', 'forest creatures/bear'], ['lohikäärmeen asu', 'Things That Fly/dragon'], ['kissan asu', 'pets/cat']] },
  { lead: 'kitchen tools/whisk', say: 'Mitä teet keittiössä?', o: [['leivot', 's:p4'], ['katat pöydän', 's:metlatable'], ['viet astiat pois', 's:debarrasse'], ['sekoitat taikinaa', 'k:taikina~2'], ['pilkot hedelmiä', 'o:frukt']] },
  { lead: 'accessories/backpack', say: 'Mitä otat mukaan metsään?', o: [['nuken', 'toys/doll~2'], ['kiikarin', 'camping/binoculars'], ['taskulampun', 'w:ficklampa'], ['köyden', 'camping/rope'], ['kirjan', 'classroom/book']] },
];
p('K-103', 'kuuluukaikille', 'Lelut, värit ja vaatteet kuuluvat kaikille',
  ['Mitä sinä valitset? Väritä joka riviltä yksi ympyrä.', 'Musta ympyrä on sinun, oranssi on kaverisi. Väritä oma ympyräsi joka riviltä.', 'Kuuntele. Onko se ystävällisesti sanottu? Ympyröi peukalo. Piirrä itsesi.'],
  'Lapsi valitsee leluja, värejä, vaatteita ja leikkejä sen mukaan, mistä hän itse pitää, ja antaa muidenkin valita vapaasti.', 'Valitsen itse, ja kaverikin saa valita itse.',
  {
    letop: 'Ei ole tyttöjen ja poikien leluja, värejä eikä vaatteita. Jos lapsi sanoo niin, vastaa lyhyesti: jokainen valitsee itse. Sama koskee juhlien rooleja: Lucia, tähtipoika tai tonttu voi olla kuka vain.',
    lv: [
      { zo: 'Lue kysymys. Lapsi värittää sen kuvan ympyrän, jonka hän valitsee. Jos hänen valintansa ei ole kuvissa, hän kertoo sen.', b: [eigen({ rijen: KAIKKI, n: 3, k: 3, h: 690, leadW: 130, picMax: 150 })], key: 'Kaikki valinnat ovat oikein.', praat: ['Kuka valitsi saman kuin sinä?', 'Oletko joskus halunnut jotain, mitä et uskaltanut valita?', 'Kuka päättää, mitä sinä puet?'] },
      { zo: 'Kaksi lasta tekee yhdessä. Se, jonka moniste on, värittää mustan ympyrän. Kaveri värittää oranssin.', b: [eigen({ rijen: KAIKKI, n: 4, k: 3, h: 690, leadW: 110, twee: true })], key: 'Kaikki valinnat ovat oikein. Jutelkaa: missä valitsitte saman, missä eri?', praat: ['Mitä haluaisit kokeilla, koska kaverisi valitsi sen?', 'Mitä sanot, jos joku nauraa valinnalle?', 'Mikä kaverin valinta yllätti sinut?'] },
      { zo: 'Lue, mitä joku sanoo. Tuleeko siitä kaikille hyvä mieli? Alaruutuun lapsi piirtää itsensä lempivaatteissaan.', b: [klopt({ n: 5, h: 480, bank: S([['Pidät tanssista ja minä rakentamisesta. Kumpikin on hienoa.', 1], ['Vaaleanpunainen on kaikkien väri.', 1], ['Leikitään nukeilla ja autoilla yhdessä.', 1], ['Kuka tahansa saa olla Lucia.', 1], ['Sinun mekkosi on hieno.', 1], ['Saat itse valita, mitä puet.', 1], ['Jokainen saa itkeä, kun sattuu.', 1], ['Tule sinäkin pelaamaan jääkiekkoa.', 1],
        ['Pojat eivät saa pitää mekkoa.', 0], ['Tytöt eivät osaa pelata jalkapalloa.', 0], ['Sinulla on väärän värinen reppu.', 0], ['Nuket ovat vain tytöille.', 0], ['Pääset mukaan vain, jos sinulla on samanlainen paita.', 0], ['Hyi, miksi sinä tuollaisen puit?', 0], ['Pojat eivät itke.', 0]]) }), teken({ h: 196 })], key: 'Ruudussa on lapsi itse.', praat: ['Mitä vastaat, jos joku sanoo: tuo on vain tytöille?', 'Kuka voi olla joulujuhlassa Lucia?', 'Mitkä vaatteet tuntuvat sinusta hyvältä?'] },
    ],
  });

/* ================================================================ K-852 */
const APUV = [{ say: 'Tämä lapsi liikkuu pyörätuolilla. Ovella on porras.', l: ['pyörätuoli ja porras', 's:af-marche'], r: ['luiska', 'o:af-rampe'] }, { say: 'Tämä lapsi kuulee huonosti.', l: ['kuulla huonosti', 's:af-entend'], r: ['kuulolaite', 'o:af-appareil'] }, { say: 'Tätä lasta kovat äänet väsyttävät.', l: ['väsyä kovista äänistä', 's:af-bruit'], r: ['kuulosuojaimet', 'o:af-casque'] }, { say: 'Tämä lapsi näkee kaiken sumeana.', l: ['nähdä sumeasti', 's:af-voit'], r: ['silmälasit', 'o:lunettes'] }, { say: 'Tämä lapsi ei puhu. Hän osoittaa.', l: ['osoittaa', 's:af-parle'], r: ['kommunikointitaulu', 'x:praatkaart'] }, { say: 'Tämän lapsen kynä lipsuu kädessä.', l: ['kynä lipsuu', 'k:kyna'], r: ['kynätuki', 'o:af-grip'] }, { say: 'Tämä lapsi ei yletä hanaan.', l: ['hana on korkealla', 'k:korkea'], r: ['jakkara', 'furniture/stool'] }];
const TAPA = [
  ['Miten voi tutustua satuun?', [['kuunnella äänikirjaa', 'w:ljudbok'], ['katsoa kuvakirjaa', 'classroom/book'], ['kuunnella, kun joku lukee', 'a:saga'], ['lukea sormilla', 'x:braille']], [['jättää kirja hyllyyn', 'around the house/bookshelf'], ['laittaa kirja reppuun', 'accessories/backpack'], ['puhua muiden päälle', 's:parlenttous']]],
  ['Miten voi kertoa jotain toiselle?', [['puhua', 'a:hej#2'], ['viittoa', 'o:af-signes'], ['näyttää kuvia', 'x:praatkaart'], ['piirtää', 'o:ac-peinture']], [['kääntää selkänsä', 's:dos-g'], ['seistä hiljaa yksin', 'a:ensam#3'], ['napata lelu toiselta', 's:arrache#2']]],
  ['Miten voi tulla aamulla tänne?', [['kävellä', 'n:lopen'], ['pyöräillä', 'a:cyklar'], ['tulla bussilla', 'vehicles/bus'], ['tulla taksilla', 'su/taxi-europa'], ['liikkua pyörätuolilla', 'su/maedchen-rollstuhl']], [['jäädä nukkumaan', 'a:sover'], ['jäädä hiekkalaatikolle', 'a:sandlada'], ['jäädä lukemaan sohvalle', 'a:lashorna#2']]],
  ['Miten voi oppia laulun?', [['laulaa muiden mukana', 'a:sjunger'], ['kuunnella sitä', 'o:au-enceinte'], ['rummuttaa mukana', 'music/drum'], ['leikkiä se', 'a:ringdans']], [['panna kuulosuojaimet korville', 'o:af-casque'], ['juosta ympäriinsä', 's:couloircourt#3'], ['nukkua', 's:j-repos']]],
  ['Miten voi laskea viiteen?', [['sormilla', 'body parts/hand'], ['palikoilla', 'toys/blocks'], ['helmitaululla', 'k:helmitaulu'], ['ääneen', 'a:rakna#4']], [['nukkumalla', 's:j-repos~2'], ['katsomalla ikkunasta', 'around the house/window'], ['arvaamalla', 'o:ico-pense']]],
].map(([say, ja, nee]) => (h) => alle({ need: 3, n: 5, cols: 5, h, picMax: 104, say, ja, nee }));
p('K-852', 'omallatavalla', 'Jokainen oppii omalla tavallaan',
  ['Mikä auttaa tätä lasta? Vedä viiva oikeaan kuvaan.', 'Kuuntele. Onko se hyvä tapa toimia? Ympyröi peukalo.', 'Tapoja on monta. Ympyröi joka riviltä kolme kuvaa. Piirrä, mikä auttaa sinua.'],
  'Lapsi tietää, että ihmiset oppivat ja toimivat eri tavoilla, tuntee joitakin apuvälineitä ja kysyy, ennen kuin auttaa toista.', 'Kysyn ensin, millaista apua toinen haluaa.',
  {
    letop: 'Puhukaa siitä, mikä auttaa, ei siitä, mitä joltakulta ”puuttuu”. Jos joku ryhmän lapsista käyttää apuvälinettä, kysy ensin häneltä ja hänen perheeltään, haluaako hän kertoa siitä.',
    lv: [
      { zo: 'Lue lause ja katsokaa yhdessä: minkä avulla lapsi pääsee mukaan?', b: [lijn({ n: 4, h: 690, picMax: 140, noem: true, paren: APUV })], praat: ['Mikä auttaa sinua, kun opettelet uutta?', 'Mitä apuvälineitä olet nähnyt?', 'Mikä täällä on liian korkealla tai liian kapeaa?'] },
      { zo: 'Lue, mitä joku sanoo tai tekee. Tuntuuko se toisesta hyvältä?', b: [klopt({ n: 6, h: 690, bank: S([['Joku kysyy: haluatko apua vai teetkö itse?', 1], ['Joku odottaa rauhassa, kun toinen tarvitsee enemmän aikaa.', 1], ['Lapset muuttavat leikkiä niin, että kaikki pääsevät mukaan.', 1], ['Joku kääntyy toista kohti ja puhuu niin, että suu näkyy.', 1], ['Joku kysyy ystävällisesti, mihin kuulosuojaimia tarvitaan.', 1], ['Joku siirtää tuolin pois pyörätuolin tieltä.', 1], ['Joku opettelee kaverin viittomat.', 1], ['Joku näyttää kuvasta, mitä hän tarkoittaa.', 1],
        ['Joku työntää toisen pyörätuolia kysymättä.', 0], ['Joku matkii toisen puhetta, että muut nauraisivat.', 0], ['Joku sanoo: et pääse mukaan, olet liian hidas.', 0], ['Joku ottaa toisen silmälasit ja kokeilee niitä.', 0], ['Joku puhuu toiselle kuin vauvalle.', 0], ['Joku huutaa kovaa, kun toinen ei kuule.', 0], ['Joku vastaa aina toisen puolesta.', 0], ['Joku tuijottaa ja supattaa kaverin korvaan.', 0]]) })], praat: ['Miten kysyt, haluaako toinen apua?', 'Millaista leikkiä voimme muuttaa niin, että kaikki pääsevät mukaan?', 'Milloin haluat tehdä jotain itse?'] },
      { zo: 'Lue kummankin rivin kysymys. Tapoja on monta. Lapsi ympyröi kummaltakin riviltä kolme kuvaa. Alaruutuun hän piirtää, mikä auttaa häntä oppimaan.', b: [wissel(TAPA[0](200), TAPA[1](200), TAPA[2](200), TAPA[3](200), TAPA[4](200)), wissel(TAPA[3](200), TAPA[4](200), TAPA[0](200), TAPA[1](200), TAPA[2](200)), teken({ h: 250 })], key: 'Ruudussa on se, mikä auttaa lasta oppimaan.', praat: ['Opitko mieluiten katsomalla, kuuntelemalla vai kokeilemalla?', 'Mitä osaat opettaa toiselle?', 'Mitä opit viimeksi? Miten opit sen?'] },
    ],
  });

/* ================================================================ K-786 */
const HATA = [
  { say: 'Lapsi kaatui. Polveen tuli haava.', l: ['haava polvessa', 's:genou'], r: ['laastari', 'su/pflaster'] }, { say: 'Lapsen hiha on jumissa.', l: ['hiha on jumissa', 's:manchecoincee'], r: ['auttaa takin päälle', 'o:ai-manche'] }, { say: 'Kassit ovat raskaat.', l: ['raskaat kassit', 'a:tung'], r: ['kantaa yhdessä', 'o:ai-porter'] }, { say: 'Lasi kaatui.', l: ['maitoa pöydällä', 's:laitrenverse'], r: ['rätti', 'x:doek'] }, { say: 'Lapsi seisoo yksin ja haluaisi leikkiä.', l: ['olla yksin', 'a:ensam'], r: ['ottaa mukaan leikkiin', 'o:ai-main'] }, { say: 'Lapsi kastuu sateessa.', l: ['seisoa sateessa', 'a:blot'], r: ['jakaa sateenvarjo', 'o:ai-parapluie'] }, { say: 'Lapsella on jano.', l: ['olla janoissaan', 'a:torstig'], r: ['lasi vettä', 'o:verreeau'] },
  { say: 'Lapsella on nälkä.', l: ['olla nälissään', 'a:hungrig'], r: ['voileipä', 'x:brodskive'] }, { say: 'Lapsella on kylmä.', l: ['palella', 'a:fryser'], r: ['toppatakki', 'x:boblejakke'] }, { say: 'Lapsi pelkää pimeää.', l: ['pelätä pimeää', 'k:pimea'], r: ['yövalo', 'x:nachtlamp'] }];
const SOPII = [[1, 2], [2, 0], [0, 1], [2, 4], [2, 3], [4, 3], [0, 1], [4, 3], [6, 0], [3, 7]];
p('K-786', 'apua', 'Kuka tarvitsee apua? Kysyn ensin',
  ['Mikä auttaa tässä? Ympyröi oikea kuva.', 'Mitä kukin tarvitsee? Vedä viiva oikeaan apuun.', 'Kuuntele. Miten autat parhaiten? Ympyröi 1, 2 tai 3.'],
  'Lapsi huomaa, että joku tarvitsee apua, kysyy ensin, haluaako toinen apua, ja miettii, mikä häntä juuri siinä tilanteessa auttaa.', 'Huomaan, kuka tarvitsee apua, ja kysyn ensin.',
  {
    lv: [
      { zo: 'Kerro, mitä on tapahtunut. Kysy ensin: mitä sinä sanoisit? Sitten lapsi ympyröi kuvan, joka auttaa.', b: [kies({ n: 4, k: 2, h: 690, picMax: 150, leadW: 210, free: true, bank: HATA.map((q, i) => ({ say: q.say, lead: q.l[1], r: q.r, x: SOPII[i].map((j) => HATA[j].r) })) })], praat: ['Kuka on auttanut sinua tänään?', 'Miltä tuntuu auttaa toista?', 'Mitä sanot, kun haluat apua?'] },
      { zo: 'Vasemmalla joku tarvitsee apua. Oikealla on apu. Lue lause ja anna lapsen vetää viiva.', b: [lijn({ n: 5, h: 690, picMax: 118, noem: true, paren: HATA })], praat: ['Mitä teet, jos toinen ei halua apua?', 'Milloin pitää hakea aikuinen?', 'Ketä sinä voit auttaa täällä?'] },
      { zo: 'Lue, mitä tapahtuu, ja sitten kolme lausetta. Mikä niistä sopii toiselle parhaiten?', b: [hoor({ n: 4, h: 690, leadW: 190, bank: [
        { v: 'Kaverin takki ei mene kiinni.', lead: 's:blousonbloque', r: 'Kysyn, haluaako hän apua.', x: ['Vedän vetoketjun ylös niin kovaa kuin jaksan.', 'Lähden ulos ilman häntä.'] }, { v: 'Lapsi on satuttanut polvensa.', lead: 's:genou', r: 'Jään viereen ja huudan aikuisen apuun.', x: ['Juoksen pois, koska polvesta tulee verta.', 'Sanon: ”Älä itke, ei se satu.”'] },
        { v: 'Lapsi rakentaa ja sanoo: haluan itse.', lead: 'a:t1', r: 'Katson ja autan, jos hän pyytää.', x: ['Laitan viimeisen palikan paikalleen hänen puolestaan.', 'Sanon koko ajan, miten hänen pitää rakentaa.'] }, { v: 'Lapsi on surullinen.', lead: 'a:nashand', r: 'Kysyn, voinko istua viereen.', x: ['Sanon: ”Lopeta tuollainen heti.”', 'Kerron kaikille, että hän itkee.'] },
        { v: 'Naapuri kantaa painavia kasseja.', lead: 'a:tung', r: 'Kysyn, voinko kantaa jotain.', x: ['Vedän kassin hänen kädestään.', 'Kävelen ohi ja katson muualle.'] }, { v: 'Lapsi kaatoi maitonsa.', lead: 's:laitrenverse', r: 'Haen rätin ja pyyhin hänen kanssaan.', x: ['Huudan: ”Katsokaa, mikä sotku!”', 'Työnnän lasin jonkun toisen eteen.'] },
        { v: 'Kaveri pelkää pimeää.', lead: 'k:pimea', r: 'Pidän kädestä ja sytytän valon.', x: ['Sammutan vielä taskulampunkin.', 'Sanon, että vain vauvat pelkäävät.'] }, { v: 'Uusi lapsi ei tiedä, missä vessa on.', lead: 'a:lasa', r: 'Näytän, missä se on, ja tulen mukaan.', x: ['Sanon: ”Etsi itse.”', 'Näytän väärän oven, koska se on hauskaa.'] },
        { v: 'Pieni lapsi ei yletä hanaan.', lead: 'k:korkea', r: 'Tuon hänelle jakkaran.', x: ['Sanon: ”Kasva ensin isoksi.”', 'Pesen vain omat käteni ja menen.'] }] })], praat: ['Milloin haluat selvitä itse?', 'Mitä sanot, kun joku on auttanut sinua?', 'Mitä eroa on auttamisella ja puolesta tekemisellä?'] },
    ],
  });

module.exports = LIST;
