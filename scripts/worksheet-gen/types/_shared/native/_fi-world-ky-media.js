/**
 * _fi-world-ky-media.js: the Finnish esiopetus pages of batch fi-world-ky, unit fik-yht-media-ja-kauppa: screens, something unpleasant on the screen, a bakery, true or tale or advertisement.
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
/* ================================================================ K-889 */
const LAITE = [
  { say: 'Mitä kameralla tehdään?', l: ['kamera', 'k:kamera'], r: ['valokuva', 'k:tosi#orava'] }, { say: 'Mitä kuulokkeilla tehdään?', l: ['kuulokkeet', 'o:af-casque'], r: ['kuunnella satua', 'w:ljudbok'] }, { say: 'Mitä tietokoneella tehdään?', l: ['tietokone', 'w:laptop'], r: ['kirjoittaa', 'x:skrive'] }, { say: 'Mitä puhelimella tehdään?', l: ['puhelin', 'su/alypuhelin'], r: ['soittaa videopuhelu', 'a:fjarr'] }, { say: 'Mitä kaiuttimesta kuuluu?', l: ['kaiutin', 'o:au-enceinte'], r: ['musiikkia, jota tanssitaan', 'a:dansar'] }, { say: 'Mitä televisiosta katsotaan?', l: ['televisio', 'su/platt-tv'], r: ['ohjelmaa yhdessä sohvalla', 'k:katsovat'] }, { say: 'Mitä tabletilla tehdään?', l: ['tabletti', 'su/tablet-klick'], r: ['piirtää', 'o:ac-peinture'] }];
/* two devices that can do the work of each other never stand on one sheet */
const SAMAT = [['tietokone', 'tabletti'], ['kuulokkeet', 'puhelin'], ['kuulokkeet', 'kaiutin'], ['puhelin', 'tabletti']];
const eiYhta = (a, b) => SAMAT.some((q) => q.includes(a.l[0]) && q.includes(b.l[0]));
const RUUTU = O([['k:ruutu-poyta#0', 1, 'Katso, miten lapsi istuu ja missä ruutu on.', 'selkä nojaa, ja ruutu on pöydällä'], ['su/kopfhoerer-leise', 1, 'Katso kuulokkeita: miten ääni kulkee?', 'hiljainen ääni'], ['k:ruutu-tauko#2', 1, 'Katso, mitä lapsi tekee ja missä ruutu on.', 'silmät lepäävät, ruutu on kiinni'], ['k:ruutu-kysyy#4', 1, 'Lapsi on aikuisen luona. Katso, mitä hän tekee.', 'kysyy ensin luvan'], ['a:sk4', 1, 'Katso, kuka on lapsen vieressä.', 'katsoo aikuisen kanssa'], ['k:ruutu-kuva#1', 1, 'Lapsi ottaa kuvan oravasta. Katso, missä hän seisoo.', 'kuva otetaan kauempaa'],
  ['k:ruutu-sanky#0', 0, 'On yö. Katso, missä lapsi on.', 'ruutu sängyssä yöllä'], ['su/kopfhoerer-laut', 0, 'Katso kuulokkeita: miten ääni kulkee?', 'liian kova ääni'], ['k:ruutu-lattia#3', 0, 'Katso, miten lähellä ruutu on.', 'ruutu on aivan silmien edessä'], ['k:ruutu-syo#6', 0, 'Lapsi on syömässä. Katso, mitä hänellä on kädessä.', 'ruutu ruokapöydässä']]);
/** three photos of one day or one piece of work: every copy has a story of its own */
const FOTOT = [[['lapsi syö aamupalaa', 'k:paiva#aamupala'], ['lapsi laskee mäkeä', 'k:paiva#pulkassa'], ['lapsi kuuntelee iltasatua', 'k:paiva#iltasatu5']], [['reppu on selässä kotona', 'k:sarja#retki1'], ['istutaan nuotiolla', 'k:sarja#retki2'], ['kävellään pimeässä', 'k:sarja#retki3']], [['lapsi kaulii taikinaa', 'k:paiva#taikina'], ['tähdet ovat uunissa', 'k:paiva#uunissa'], ['lapsi koristelee tähtiä', 'k:paiva#koristelu']], [['lapsi panee siemeniä multaan', 'k:sarja#kylvo1'], ['mullassa on pieni taimi', 'k:sarja#kylvo2'], ['ruukussa on kukka', 'k:sarja#kylvo3']], [['lapsi kantaa tyynyjä', 'k:sarja#maja1'], ['peitto levitetään päälle', 'k:sarja#maja2'], ['kaksi lasta istuu majassa', 'k:sarja#maja3']]].map((L) => L.map(([w, q]) => ({ w, p: q })));
p('K-889', 'ruutuaika', 'Tabletti, kamera ja kuulokkeet',
  ['Mitä laitteella tehdään? Vedä viivat: jokainen laite saa oman kuvan.', 'Onko tämä hyvä tapa käyttää laitetta? Ympyröi peukalo.', 'Kolme valokuvaa: mitä tapahtui ensin? Kirjoita 1, 2 ja 3. Piirrä neljäs kuva.'],
  'Lapsi käyttää laitetta aikuisen luvalla, istuu hyvin, lepuuttaa silmiään, pitää äänen hiljaisena ja kertoo tarinan kolmella valokuvalla.', 'Käytän laitetta hyvin ja kysyn ensin luvan.',
  {
    letop: 'Kuvia lapsista otetaan vain, kun huoltajat ovat antaneet luvan ja lapsi itse haluaa. Kuvia ei lähetetä eikä julkaista. Kaikilla ei ole kotona laitteita: siitä ei tehdä numeroa.',
    weten: 'Hyvä ruutuhetki: selkä nojaa tuoliin, ruutu on pöydällä käsivarren päässä, ääni on hiljainen, ja välillä katsotaan ikkunasta kauas.',
    lv: [
      { zo: 'Nimetkää vasemman puolen laitteet. Lue kysymys. Lapsi vetää viivan siihen, mitä laitteella tehdään. Jokainen laite saa yhden kuvan.', b: [lijn({ n: 4, h: 690, picMax: 140, noem: true, paren: LAITE, niet: eiYhta })], praat: ['Mitä laitteita meillä päiväkodissa on?', 'Mitä voi tehdä ilman laitetta?', 'Kuka opettaa sinua käyttämään laitteita?'] },
      { zo: 'Katsokaa kuvaa yhdessä ja lue lause. Voiko laitetta käyttää näin, niin että silmillä, korvilla ja selällä on hyvä olla?', b: [oordeel({ n: 4, h: 690, bank: RUUTU })], praat: ['Miten istut, kun katsot ruutua?', 'Mitä silmäsi tekevät tauolla?', 'Mistä tiedät, että on aika lopettaa?'] },
      { zo: 'Katsokaa kolmea valokuvaa. Mitä tapahtui ensin, sitten ja viimeksi? Lapsi kirjoittaa numerot ja kertoo tarinan. Ruutuun hän piirtää neljännen kuvan: mitä tapahtuu seuraavaksi? Ottakaa sitten yhdessä kolme kuvaa omasta päivästänne.', b: [orde({ cols: 3, h: 250, nr: true, rijen: FOTOT }), teken({ h: 420 })], key: 'Ruudussa on lapsen oma neljäs kuva.', praat: ['Mitä kolme kuvaa kertoisi tästä päivästä?', 'Mitä kysyt, ennen kuin otat kuvan kaverista?', 'Mistä kuvasta pidät? Miksi?'] },
    ],
  });

/* ================================================================ K-854 */
/** five things that can happen: every copy has a story of its own */
const kuvat = (nimi, L) => L.map((w, i) => ({ w, p: nimi === 'sk' ? 'a:sk' + (i + 1) : `k:sarja#${nimi}${i + 1}` }));
const IKAVAT = [kuvat('sk', ['ruudulla näkyy jotain ikävää', 'lapsi laittaa laitteen pois', 'lapsi menee aikuisen luo', 'he puhuvat siitä yhdessä']), kuvat('uutinen', ['televisiossa on pelottava uutinen', 'lapsi sulkee television', 'lapsi etsii aikuisen', 'aikuinen kuuntelee ja selittää']), kuvat('viesti', ['laitteeseen tulee outo viesti', 'lapsi ei vastaa ja panee laitteen pois', 'lapsi näyttää viestin aikuiselle', 'aikuinen poistaa viestin']), kuvat('video', ['kaveri näyttää ikävää videota', 'lapsi sanoo ei', 'lapsi kertoo aikuiselle', 'lapset leikkivät pallolla']), kuvat('uni', ['lapsi herää pahaan uneen', 'lapsi menee aikuisen luo', 'he juttelevat sängyn vieressä', 'lapsi nukkuu taas'])];
p('K-854', 'ikavajuttu', 'Ikävä juttu ruudulla? Näytä aikuiselle',
  ['Ruudulla näkyy jotain ikävää. Auttaako tämä? Ympyröi peukalo.', 'Mitä tapahtuu ensin, mitä sitten? Kirjoita 1, 2, 3 ja 4.', 'Kirjoita 1, 2, 3 ja 4. Kuuntele. Onko näin hyvä? Ympyröi peukalo. Piirrä auttaja.'],
  'Lapsi lopettaa katsomisen, kun ruudulla näkyy jotain ikävää, ja kertoo siitä heti tutulle aikuiselle, joka auttaa ja lohduttaa.', 'Lopetan katsomisen ja kerron heti aikuiselle.',
  {
    letop: 'Sano aina: hyvä, että kerroit. Älä ota laitetta pois rangaistukseksi, muuten lapsi ei kerro seuraavalla kerralla. Älä pyydä lasta kuvailemaan pelottavaa asiaa koko ryhmän kuullen.',
    weten: 'Lasten ja nuorten puhelin 116 111 on maksuton. Se on auki joka päivä, ei kuitenkaan yöllä: ajat ovat sivulla nuortennetti.fi. Myös vanhemmat saavat neuvoja MLL:n vanhempainpuhelimesta. Ikäraja, esimerkiksi 7 tai 12, kertoo, että ohjelma voi olla haitallinen sitä nuoremmille.',
    lv: [
      { zo: 'Kerro: lapsi katsoo videota, ja yhtäkkiä tulee jotain pelottavaa. Lue sitten lauseet. Auttaako tämä lasta?', b: [plaat({ p: 'a:sk1', h: 170 }), klopt({ n: 5, h: 500, bank: S([['Lapsi laittaa laitteen pois.', 1], ['Lapsi näyttää sen heti aikuiselle.', 1], ['Lapsi sanoo aikuiselle: minua pelotti.', 1], ['Lapsi kutsuu aikuisen katsomaan.', 1], ['Aikuinen halaa ja sanoo: hyvä, että kerroit.', 1], ['Aikuinen etsii tilalle toisen ohjelman.', 1], ['Lapsi sulkee silmät ja huutaa aikuisen apuun.', 1], ['Lapsi kertoo mummille, ukille tai muulle tutulle aikuiselle.', 1],
        ['Lapsi katsoo pelottavan videon uudestaan.', 0], ['Lapsi ei kerro kenellekään.', 0], ['Lapsi näyttää videon pienemmälle lapselle.', 0], ['Lapsi etsii lisää pelottavia videoita.', 0], ['Aikuinen nauraa lapselle.', 0], ['Lapsi jää yksin ruudun ääreen.', 0], ['Kaverit yllyttävät katsomaan loppuun asti.', 0]]) })], praat: ['Mitä on mukava katsoa yhdessä aikuisen kanssa?', 'Kenelle aikuiselle voit kertoa täällä?', 'Mikä auttaa, kun jokin pelottaa?'] },
      { zo: ['Kerro kuvista rauhallisesti: ruudulla näkyy jotain ikävää. Mitä lapsi tekee? Lapsi kirjoittaa numerot ja kertoo tarinan.', 'Kerro kuvista rauhallisesti: televisiossa on uutinen, joka pelottaa. Mitä lapsi tekee? Lapsi kirjoittaa numerot ja kertoo tarinan.', 'Kerro kuvista rauhallisesti: laitteeseen tulee viesti, joka tuntuu oudolta. Mitä lapsi tekee? Lapsi kirjoittaa numerot ja kertoo tarinan.', 'Kerro kuvista rauhallisesti: kaveri näyttää videota, jota toinen ei halua katsoa. Mitä hän tekee? Lapsi kirjoittaa numerot ja kertoo tarinan.', 'Kerro kuvista rauhallisesti: lapsi näki päivällä pelottavan videon ja näkee siitä yöllä pahaa unta. Mitä hän tekee? Lapsi kirjoittaa numerot ja kertoo tarinan.'], b: [orde({ cols: 2, h: 690, rijen: IKAVAT })], praat: ['Miltä tuntuu, kun joku kuuntelee?', 'Mitä aikuinen voisi sanoa lapselle?', 'Mitä lapsi ja aikuinen tekevät seuraavaksi?'] },
      { zo: 'Lapsi kirjoittaa ensin numerot. Lue sitten lauseet, ja lapsi ympyröi peukalon. Alaruutuun hän piirtää jonkun, joka auttaa.', b: [orde({ cols: 4, h: 200, nr: true, rijen: [2, 3, 4, 0, 1].map((i) => IKAVAT[i]) }), klopt({ n: 3, h: 270, bank: S([['Lapsi lopettaa katsomisen heti, kun hän haluaa.', 1], ['Aikuinen kiittää lasta, joka kertoo.', 1], ['Aikuinen katsoo ensin, mikä ohjelman ikäraja on.', 1], ['Lapsi miettii: elokuvan hirviö on keksitty.', 1], ['Lapsi kysyy luvan, ennen kuin hän ottaa kuvan kaverista.', 1],
        ['Lapsi uskoo kaiken, mitä ruudulla näkyy.', 0], ['Lapsi katsoo ohjelman loppuun, vaikka se pelottaa.', 0], ['Aikuinen suuttuu lapselle, joka kertoo.', 0], ['Lapsi kertoo kotiosoitteen kenelle tahansa, joka kysyy sitä netissä.', 0], ['Lapsi pelkää yksin eikä pyydä apua.', 0]]) }), teken({ h: 200 })], key: 'Ruudussa on aikuinen, joka auttaa.', praat: ['Mistä ohjelmasta pidät? Katsotaan se yhdessä.', 'Mistä tiedät, että jokin on vain tarinaa?', 'Mitä sanot, kun et halua katsoa?'] },
    ],
  });

/* ================================================================ K-888 */
const LUKU = { 2: 'kaksi', 3: 'kolme', 4: 'neljä', 5: 'viisi' }, PART = { pulla: 'korvapuustia', leipa: 'karjalanpiirakkaa', sampyla: 'sämpylää' };
const pel = (k, n) => [`${LUKU[n]} ${PART[k]}`, `k:pelti#${k}-${n}`];
const TOINEN = { pulla: 'leipa', leipa: 'sampyla', sampyla: 'pulla' };
const EUR = ['nolla euroa', 'yksi euro', 'kaksi euroa', 'kolme euroa', 'neljä euroa', 'viisi euroa', 'kuusi euroa'], rahat = (s) => { const L = s.split('-').map(Number); return [EUR[L.reduce((a, b) => a + b, 0)] + (L.length > 1 ? ': ' + L.join(' + ') : ''), 'k:raha#' + s]; };
const NIMI = { pulla: 'korvapuusti', leipa: 'karjalanpiirakka', sampyla: 'sämpylä', munkki: 'munkki', kakku: 'kakkupala' };
const osta = (k, n, r, x) => ({ g: k + n, say: `Mitä maksat? Hinta on lapussa: ${NIMI[k]}.`, lead: `k:hinta#${k}-${n}`, r: rahat(r), x: x.map(rahat) });
/** level 2: every thing for sale and every price stands once on a sheet */
const HINNAT = [
  [osta('sampyla', 1, '1', ['2', '1-1']), osta('munkki', 2, '1-1', ['1', '2-1']), osta('pulla', 3, '2-1', ['2-2', '1-1']), osta('leipa', 4, '2-2', ['2-1', '2-2-1'])],
  [osta('kakku', 5, '2-2-1', ['2-2', '2-2-2']), osta('leipa', 3, '1-1-1', ['1-1', '2-2']), osta('munkki', 2, '2', ['1', '2-1']), osta('sampyla', 1, '1', ['1-1', '2'])],
  [osta('kakku', 4, '2-1-1', ['1-1-1', '2-2-1']), osta('pulla', 2, '1-1', ['1', '2-1']), osta('leipa', 3, '2-1', ['1-1', '2-2']), osta('munkki', 1, '1', ['2', '1-1'])],
  [osta('kakku', 6, '2-2-2', ['2-2-1', '2-1-1']), osta('pulla', 3, '1-1-1', ['1-1', '2-2']), osta('munkki', 2, '2', ['1', '2-1']), osta('leipa', 4, '2-1-1', ['2-1', '2-2-1'])],
  [osta('kakku', 5, '2-2-1', ['2-1-1', '2-2-2']), osta('pulla', 2, '1-1', ['1', '1-1-1']), osta('leipa', 4, '2-2', ['2-1', '2-2-1']), osta('munkki', 3, '2-1', ['2', '2-1-1'])]];
const YHT = [[['sampyla', 1, 'pulla', 2, '2-1', ['1-1', '2-2']], ['kakku', 4, 'munkki', 2, '2-2-2', ['2-2', '2-2-1']]], [['munkki', 2, 'pulla', 2, '2-2', ['2-1', '2-2-1']], ['kakku', 4, 'sampyla', 1, '2-2-1', ['2-1-1', '2-2-2']]], [['leipa', 3, 'sampyla', 1, '2-1-1', ['2-1', '2-2-1']], ['munkki', 1, 'pulla', 1, '1-1', ['1', '2-1']]], [['leipa', 3, 'munkki', 2, '2-2-1', ['2-2', '2-1']], ['sampyla', 1, 'pulla', 2, '1-1-1', ['1-1', '2-2']]], [['kakku', 4, 'munkki', 2, '2-2-2', ['2-2-1', '2-1-1']], ['leipa', 2, 'sampyla', 1, '2-1', ['1-1', '2-2']]]];
const OST = ['tullaan ja sanotaan hei', 'kerrotaan, mitä halutaan', 'maksetaan', 'lähdetään leipä mukana'];
p('K-888', 'leipomo', 'Leikimme kauppaa: leipomo',
  ['Mitä asiakas haluaa? Kuuntele ja ympyröi oikea pelti.', 'Paljonko se maksaa? Katso hintalappua ja ympyröi oikeat kolikot.', 'Mitä leipomossa tapahtuu? Kirjoita 1, 2, 3 ja 4. Ympyröi sitten oikeat kolikot.'],
  'Lapsi leikkii kauppaa: hän kysyy, mitä asiakas haluaa, laskee oikean määrän, maksaa yhden ja kahden euron kolikoilla ja kiittää.', 'Leikin kauppaa: myyn, ostan, lasken ja kiitän.',
  {
    weten: 'Rakentakaa leipomo pöydästä ja esiliinasta. Muovailkaa pullat, piirakat ja sämpylät muovailuvahasta tai taikataikinasta. Yhden euron kolikossa on kultainen reuna, kahden euron kolikossa hopeinen.',
    letop: 'Leikissä jokainen on vuorollaan myyjä ja asiakas. Leikkirahaa on kaikille yhtä paljon. Oikeita pieniä kolikoita ei anneta lapselle, joka vielä panee esineitä suuhun.',
    lv: [
      { zo: 'Sinä olet asiakas ja luet lauseen. Lapsi on leipuri ja etsii oikean pellin. Hänen täytyy kuunnella, mitä haluat ja montako.', b: [kies({ n: 4, k: 3, h: 690, picMax: 150, free: true, namen: false, bank: [['pulla', 3], ['leipa', 2], ['sampyla', 5], ['pulla', 4], ['leipa', 5], ['sampyla', 2], ['pulla', 2], ['leipa', 4], ['sampyla', 3], ['pulla', 5]].map(([k, n]) => ({ g: k + n, say: `Hei! Saisinko ${pel(k, n)[0]}?`, r: pel(k, n), x: [pel(k, n === 5 ? 4 : n + 1), pel(TOINEN[k], n)] })) })], praat: ['Mitä myyjä sanoo, kun tulet ja kun lähdet?', 'Mitä muuta leipomosta voi ostaa?', 'Mikä leipä on sinusta parasta?'] },
      { zo: 'Lapussa on hinta euroina. Kolikot ovat yhden ja kahden euron kolikoita. Lapsi laskee, missä kuvassa on juuri sen verran rahaa. Leikkirahalla on helppo kokeilla.', b: [wissel(...HINNAT.map((bank) => kies({ n: 4, k: 3, h: 690, leadW: 150, picMax: 130, free: true, dubbel: 2, namen: false, bank })))], praat: ['Mikä meidän leipomossamme maksaa eniten?', 'Millä muulla tavalla voi maksaa kuin kolikoilla?', 'Mitä teet, jos rahat eivät riitä?'] },
      { zo: 'Katsokaa neljää kuvaa ja kysy: mitä kaupassa tapahtuu ensin? Lapsi kirjoittaa numerot. Alhaalla ostetaan kaksi asiaa. Lapsi laskee hinnat yhteen ja etsii oikeat kolikot.', b: [orde({ cols: 2, h: 400, nr: true, rijen: [0, 2, 5, 6, 4].map((v) => [1, 2, 3, 4].map((i) => ({ w: OST[i - 1], p: `k:ostos#${i}${v}` }))) }), wissel(...YHT.map((L) => kies({ n: 2, k: 3, h: 280, leadW: 210, picMax: 104, free: true, dubbel: 2, namen: false, bank: L.map(([a, n, b, m, r, x], i) => ({ g: i, say: 'Paljonko nämä maksavat yhteensä?', lead: `k:hinnat#${a}-${n}-${b}-${m}`, r: rahat(r), x: x.map(rahat) })) })))], praat: ['Mitä myyjä voi sanoa, kun leipä on loppu?', 'Miten puhut myyjälle ystävällisesti?', 'Kuka on seuraavaksi myyjä?'] },
    ],
  });

/* ================================================================ K-175 (new): true, tale or advertisement */
const TOSI = [['valokuva joutsenesta', 'k:tosi#joutsen'], ['valokuva lehmästä', 'k:tosi#lehma'], ['valokuva raitiovaunusta', 'k:tosi#raitio'], ['valokuva oravasta', 'k:tosi#orava'], ['luontofilmi ketusta', 'k:tosi#kettu'], ['luontofilmi kotilosta', 'k:tosi#etana'], ['valokuva paloautosta', 'k:tosi#palo']];
const TARU = [['elokuva puhuvasta karhusta', 'k:taru#karhu'], ['elokuva lohikäärmeestä', 'k:taru#lohi'], ['elokuva kruunupäisestä sammakosta', 'k:taru#sammakko'], ['elokuva lentävästä matosta', 'k:taru#matto']], TEMPPU = [['muutettu kuva: kissa on isompi kuin talo', 'k:taru#kissa'], ['muutettu kuva: mansikka on isompi kuin auto', 'k:taru#mansikka'], ['muutettu kuva: norsu mahtuu kädelle', 'k:taru#norsu'], ['muutettu kuva: kala lentää puun vieressä', 'k:taru#kala']];
const MAINOS = [['mainos lelusta', 'su/werbung-spielzeug'], ['mainos mehusta', 'su/werbung-saft'], ['mainos kengistä', 'su/werbung-schuhe'], ['mainos suklaapatukasta', 'su/werbung-riegel'], ['mainos robotista', 'k:lelumainos#0'], ['mainos autosta', 'k:lelumainos#1'], ['mainos junasta', 'k:lelumainos#2']];
const kuva = (say) => (q) => ({ t: q, say }), KATSO = kuva('Mikä kuva tämä on?');
const TKOP = [['totta', 'totta', 'x:kijk'], ['tarua', 'tarua', 'k:satukirja'], ['mainos', 'mainos', 'k:hintalappu']];
p('K-175', 'tottatarua', 'Totta, tarua vai mainos?',
  ['Onko kuva totta vai mainos? Väritä oikea ympyrä.', 'Totta, tarua vai mainos? Väritä oikea ympyrä.', 'Totta, tarua vai mainos? Väritä ympyrä. Mikä houkuttelee? Ympyröi kaksi.'],
  'Lapsi erottaa, mikä kuva on totta, mikä tarua ja mikä mainos, huomaa mainoksen keinoja ja kysyy aikuiselta, kun ei ole varma.', 'Erotan, mikä on totta, tarua ja mainosta.',
  {
    weten: 'Totta: kuva näyttää, mitä on oikeasti ollut. Tarua: joku on keksinyt asian tai muuttanut kuvaa. Mainos: joku haluaa myydä jotain. Myös valokuvaa voi muuttaa. Kuvien tuotteet ovat keksittyjä.',
    letop: 'Älä arvostele lapsen toiveita: jokainen meistä haluaa joskus mainoksen lelun. Jos lapsi vastaa toisin, kysy: mistä sen näkee?',
    lv: [
      { zo: 'Yläkuvat: silmä tarkoittaa, että kuva on totta, hintalappu tarkoittaa mainosta: joku haluaa myydä. Katsokaa yksi kuva kerrallaan. Onko joku kuvannut, mitä oikeasti on, vai haluaako joku myydä meille jotain?', b: [tabel({ n: 4, h: 690, headH: 118, colPx: 84, leadW: 230, kop: [TKOP[0], TKOP[2]], bak: [TOSI.map(KATSO), MAINOS.map(KATSO)] })], praat: ['Missä olet nähnyt mainoksia?', 'Mitä mainos haluaa meidän tekevän?', 'Keneltä kysyt, kun et ole varma?'] },
      { zo: 'Yläkuvat: silmä on totta, satukirja on tarua ja hintalappu on mainos. Katsokaa tarkasti: joku kuva on keksitty tai muutettu. Voiko niin olla oikeasti?', b: [tabel({ n: 5, h: 690, headH: 112, colPx: 88, leadW: 190, kop: TKOP, bak: [TOSI.slice(0, 5).map(KATSO), TARU.concat(TEMPPU.slice(0, 1)).map(KATSO), MAINOS.slice(0, 5).map(KATSO)] })], praat: ['Mistä näkee, että kuva on tarua?', 'Saako tarinoita keksiä? Milloin se on hauskaa?', 'Miksi mainoksessa on kirkkaita värejä?'] },
      { zo: 'Yläkuvat: silmä on totta, satukirja on tarua ja hintalappu on mainos. Kahta kuvaa on muutettu. Kysy: mistä huomasit? Alarivillä on mainoksen osia. Lapsi ympyröi kaksi, jotka houkuttelevat ostamaan.', b: [tabel({ n: 5, h: 500, headH: 92, colPx: 60, leadW: 150, kop: TKOP, bak: [TOSI.slice(3).map(KATSO), TEMPPU.map(KATSO), MAINOS.slice(3).map(KATSO)], sizes: [[1, 2, 2], [2, 2, 1], [1, 2, 2], [2, 2, 1], [1, 2, 2]] }), alle({ need: 2, n: 4, cols: 4, h: 176, picMax: 120, say: 'Mikä mainoksessa houkuttelee ostamaan?', ja: [['iso tähti', 'k:tahti~2'], ['iloiset lapset', 'k:mainoslapset'], ['lahjapaketti', 'k:lahjapaketti'], ['kirkkaat värit ja säteet', 'k:sateet']], nee: [['harmaa kivi', 'o:caillou'], ['harja', 'around the house/broom'], ['rätti', 'x:doek'], ['ämpäri', 'o:hink'], ['biojäteastia', 'k:biojate']] })], key: 'Muutettu kuva näyttää jotain, mikä ei voi olla totta: mansikka ei ole autoa isompi, eikä kala lennä.', praat: ['Miten tekisit oman hassun kuvan?', 'Mitä kysyt, ennen kuin uskot kuvaa?', 'Tarvitseeko mainoksen lelua oikeasti?'] },
    ],
  }, { slug: 'true-tale-or-ad', name: 'True, a Tale, or an Ad?', exerciseType: 'sorting-categories' });

module.exports = LIST;
