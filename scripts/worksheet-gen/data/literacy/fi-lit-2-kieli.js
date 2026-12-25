/**
 * fi-lit-2-kieli.js: «Kieltä ja esitystä tutkimassa» and «Elokuva, peli ja oma kirja» (Batch fi-lit-2, 2. luokka, 2026-12-24):
 * G2-729, 182, 011, 979, 658, 012, 013, 014, 730, 879. Languages, greetings and dialects: SOURCES.md.
 */
'use strict';
module.exports = {
  // G2-729: [as we often say it, as we write it]
  PUHE: [['Mä oon kotona.', 'Minä olen kotona.'], ['Me mennään uimaan.', 'Me menemme uimaan.'], ['Tuu tänne!', 'Tule tänne!'], ['Mis sä oot?', 'Missä sinä olet?'], ['Yks puuttuu.', 'Yksi puuttuu.'], ['Mul on nälkä.', 'Minulla on nälkä.'], ['Kato tota lintuu!', 'Katso tuota lintua!'], ['Onks tää sun?', 'Onko tämä sinun?'], ['Me tullaan kohta.', 'Me tulemme kohta.'], ['Ootsä valmis?', 'Oletko sinä valmis?'], ['Mä en tiiä.', 'Minä en tiedä.'], ['Otaks sä mehuu?', 'Otatko sinä mehua?']],
  SANAT: [['mä', 'minä'], ['sä', 'sinä'], ['yks', 'yksi'], ['kaks', 'kaksi'], ['viis', 'viisi'], ['tää', 'tämä'], ['oon', 'olen'], ['tuu', 'tule'], ['kato', 'katso'], ['mis', 'missä']],
  // [where, spoken language is fine there?]
  MISSA: [['leikki pihalla', true], ['kirje rehtorille', false], ['puhelu mummolle', true], ['tietoteksti siilistä', false], ['juttelu ruokalassa', true], ['kutsu koko koululle', false], ['pelihetki kotona', true], ['ohje luokan seinällä', false]],
  // a talk as it sounds: [title, lines [who, line, written]]
  JUTTU: [
    { t: 'Välitunnilla', l: [['Aino', 'Mennääks keinumaan?', 'Menemmekö keinumaan?'], ['Leo', 'Joo, mä tuun heti.', 'Joo, minä tulen heti.'], ['Aino', 'Ota sun hanskat.', 'Ota hanskasi.'], ['Leo', 'Ne on jo mun taskussa.', 'Ne ovat jo minun taskussani.'], ['Aino', 'Kuka ottaa vauhtii?', 'Kuka ottaa vauhtia?'], ['Leo', 'Mä voin alottaa.', 'Minä voin aloittaa.']], n: [1, 5] },
    { t: 'Ruokalassa', l: [['Sara', 'Mitä sä otat?', 'Mitä sinä otat?'], ['Omar', 'Mä otan keittoo.', 'Minä otan keittoa.'], ['Sara', 'Onks siin porkkanaa?', 'Onko siinä porkkanaa?'], ['Omar', 'On, ja perunaa kans.', 'On, ja perunaa myös.'], ['Sara', 'Sit mäkin otan.', 'Sitten minäkin otan.'], ['Omar', 'Tuu tähän viereen.', 'Tule tähän viereen.']], n: [0, 5] },
    { t: 'Kirjastossa', l: [['Venla', 'Kato, tääl on uus kirja!', 'Katso, täällä on uusi kirja!'], ['Eetu', 'Mist se kertoo?', 'Mistä se kertoo?'], ['Venla', 'Se kertoo avaruudesta.', 'Se kertoo avaruudesta.'], ['Eetu', 'Mä haluun lukee sen.', 'Minä haluan lukea sen.'], ['Venla', 'Luetaan yhes.', 'Luetaan yhdessä.'], ['Eetu', 'Sä voit alottaa.', 'Sinä voit aloittaa.']], n: [1, 5] },
    { t: 'Kotimatkalla', l: [['Ilo', 'Mis sä asut?', 'Missä sinä asut?'], ['Sara', 'Mä asun tos talossa.', 'Minä asun tuossa talossa.'], ['Ilo', 'Mun koti on kauempana.', 'Minun kotini on kauempana.'], ['Sara', 'Tuutsä huomenna meille?', 'Tuletko sinä huomenna meille?'], ['Ilo', 'Mä kysyn iskältä.', 'Minä kysyn isältä.'], ['Sara', 'Kiva, nähään!', 'Kiva, nähdään!']], n: [0, 4] },
    { t: 'Hiihtoretkellä', l: [['Omar', 'Onks sul kylmä?', 'Onko sinulla kylmä?'], ['Venla', 'Ei, mul on villapaita.', 'Ei, minulla on villapaita.'], ['Omar', 'Mun suksi luistaa.', 'Minun sukseni luistaa.'], ['Venla', 'Levätään tos kuusen alla.', 'Levätään tuossa kuusen alla.'], ['Omar', 'Sit juodaan kaakaoo.', 'Sitten juodaan kaakaota.'], ['Venla', 'Mä kaadan sulle.', 'Minä kaadan sinulle.']], n: [0, 5] },
  ],

  // G2-182: the same sentence in several ways of speaking: [written, the rest after the word for I]
  MURRE: [['Minä luen vielä.', 'luen vielä.', ['luen', 'vielä']], ['Minä istun tässä.', 'istun tässä.', ['istun', 'tässä']], ['Minä kerron sadun.', 'kerron sadun.', ['kerron', 'sadun']], ['Minä juoksen kotiin.', 'juoksen kotiin.', ['juoksen', 'kotiin']], ['Minä autan sinua.', 'autan sinua.', ['autan', 'sinua']]],
  MINA: [['Aino', 'Lappeenranta', 'mie', 'sie'], ['Leo', 'Tampere', 'mää', 'sää'], ['Sara', 'Helsinki', 'mä', 'sä'], ['Eetu', 'Rovaniemi', 'mie', 'sie']],

  // G2-011: signs in Finnish and Swedish
  KYLTTI: [['Asema', 'Station'], ['Kirjasto', 'Bibliotek'], ['Koulu', 'Skola'], ['Uimahalli', 'Simhall'], ['Satama', 'Hamn'], ['Apteekki', 'Apotek'], ['Tori', 'Torg'], ['Kahvila', 'Kafé'], ['Sairaala', 'Sjukhus'], ['Pysäkki', 'Hållplats']],
  // greetings: [as it is written, language]
  HEI: [['Hej', 'ruotsi'], ['Tere', 'viro'], ['Hello', 'englanti'], ['Привет', 'venäjä'], ['مرحبا', 'arabia'], ['Bures', 'pohjoissaame'], ['Terveh', 'karjala']],
  SUOMEA: ['Kiitos', 'Hyvää huomenta', 'Tervetuloa', 'Hyvää yötä', 'Anteeksi', 'Ole hyvä'],
  MUUTA: ['Tack', 'Thank you', 'Aitäh', 'Välkommen', 'Good night', 'Giitu'],
  KIELITEKSTI: [
    { t: 'Kieliä Suomessa', x: ['Suomessa puhutaan monia kieliä.', 'Suomi ja ruotsi ovat kansalliskieliä.', 'Pohjoisessa puhutaan kolmea saamen kieltä.', 'Karjala ja romanikieli ovat Suomen vanhoja kieliä.', 'Viittomakieltä käyttävät kuurot ja monet kuulevat.', 'Moni lapsi käyttää kotona kahta kieltä.', 'Jokainen kieli on arvokas.'], q: [['Mitkä ovat kansalliskieliä?', 'suomi ja ruotsi', 'suomi ja viro', 'ruotsi ja saame'], ['Missä puhutaan saamen kieliä?', 'pohjoisessa', 'vain saarilla', 'ei missään']] },
    { t: 'Saamen kielet', x: ['Saamelaiset ovat alkuperäiskansa.', 'He asuvat neljän maan alueella.', 'Suomessa puhutaan kolmea saamen kieltä.', 'Yksi niistä on pohjoissaame.', 'Pohjoissaameksi tervehditään: ”Bures!”', 'Syksyllä vietetään saamen kielten viikkoa.', 'Silloin kieliä kuulee tavallista enemmän.'], q: [['Montako saamen kieltä Suomessa puhutaan?', 'kolmea', 'yhtä', 'kymmentä'], ['Mitä Bures tarkoittaa?', 'hei', 'kiitos', 'hyvää yötä']] },
    { t: 'Viittomakieli', x: ['Viittomakieli on kieli niin kuin suomi.', 'Sitä viitotaan käsillä.', 'Myös kasvot ja vartalo kertovat paljon.', 'Suomessa on kaksi viittomakieltä.', 'Eri maissa viitotaan eri tavoin.', 'Kuurot ja monet kuulevat viittovat.', 'Tulkki auttaa, kun toinen puhuu ja toinen viittoo.'], q: [['Millä viitotaan?', 'käsillä ja kasvoilla', 'pelkillä sormilla', 'kovalla äänellä'], ['Viitotaanko kaikissa maissa samoin?', 'ei', 'kyllä', 'vain koulussa']] },
    { t: 'Karjala ja romanikieli', x: ['Karjala on suomen läheinen sukukieli.', 'Karjalaksi tervehditään: ”Terveh!”', 'Karjalaa puhutaan Suomessa ja Venäjällä.', 'Romanikieltä puhutaan monessa maassa.', 'Suomen romaneilla on oma romanikielensä.', 'Molempia kieliä voi opiskella.', 'Kieli elää, kun sitä käytetään.'], q: [['Mikä on suomen läheinen sukukieli?', 'karjala', 'englanti', 'arabia'], ['Miten kieli pysyy elossa?', 'sitä käytetään', 'se piilotetaan', 'se unohdetaan']] },
    { t: 'Omarin kielet', x: ['Omar puhuu kotona arabiaa ja suomea.', 'Koulussa hän lukee suomeksi.', 'Mummolle hän soittaa arabiaksi.', 'Kaverin perheessä puhutaan ruotsia.', 'Bussissa Omar kuulee myös venäjää.', 'Hän kerää vihkoon sanoja eri kielistä.', 'Kiitos on siellä jo kuudella kielellä.'], q: [['Millä kielellä Omar puhuu mummolle?', 'arabiaksi', 'ruotsiksi', 'venäjäksi'], ['Mitä Omar kerää vihkoon?', 'sanoja', 'tarroja', 'lehtiä']] },
  ],

  // G2-979: [what the body does, what it usually says here, two others]
  ELE: [['nyökkää', 'kyllä', 'ei', 'heippa'], ['pudistaa päätä', 'ei', 'kyllä', 'hyvin tehty'], ['kohauttaa olkapäitä', 'en tiedä', 'tule tänne', 'kyllä'], ['nostaa peukalon', 'hyvin tehty', 'en tiedä', 'ole hiljaa'], ['vilkuttaa', 'heippa', 'en tiedä', 'ei'], ['panee sormen huulille', 'ole hiljaa', 'heippa', 'hyvin tehty'], ['viittaa', 'haluan puhua', 'ei', 'heippa'], ['taputtaa käsiä', 'hyvin tehty', 'ei', 'ole hiljaa']],
  // [what you see, the feeling, two others]
  VARTALO: [['Hartiat ovat alhaalla ja katse maassa.', 'surullinen', 'iloinen', 'vihainen'], ['Kädet ovat nyrkissä ja kulmat kurtussa.', 'vihainen', 'väsynyt', 'iloinen'], ['Silmät loistavat, ja jalat hyppivät.', 'iloinen', 'surullinen', 'väsynyt'], ['Pää nuokkuu, ja suu haukottelee.', 'väsynyt', 'vihainen', 'innostunut'], ['Hän vilkuilee ovea, ja kädet tärisevät.', 'jännittynyt', 'ylpeä', 'väsynyt'], ['Selkä on suora ja leuka ylhäällä.', 'ylpeä', 'surullinen', 'väsynyt']],
  // words and body say different things: [who and what is said, what the body does, better question, two others]
  RISTIIN: [['Leo sanoo: ”Kaikki on hyvin.”', 'Hän katsoo maahan ja pyyhkii silmiään.', 'Haluatko kertoa, mikä on hätänä?', 'Lähdetkö pois, kun olet noin iloinen?', 'Tiedätkö muuten, mitä kello on nyt?'], ['Venla sanoo: ”Joo, tosi kivaa.”', 'Hän pyörittää silmiään ja kääntyy pois.', 'Haluaisitko tehdä jotakin muuta?', 'Miksi olet tänään noin kauhean iloinen?', 'Missä sinä asut?'], ['Omar sanoo: ”Ei minua pelota.”', 'Hänen kätensä puristavat kaidetta.', 'Mennäänkö yhdessä?', 'Etkö sinä vieläkään uskalla hypätä?', 'Onko sinulla nälkä?'], ['Sara sanoo: ”En ole vihainen.”', 'Hän on kädet puuskassa ja kulmat kurtussa.', 'Suututtiko minun leikkini sinua?', 'Miksi sinua naurattaa noin kovasti?', 'Onko sinulla vilu?'], ['Eetu sanoo: ”En ole väsynyt.”', 'Hän haukottelee ja hieroo silmiään.', 'Pidetäänkö pieni tauko?', 'Juostaanko kilpaa tuonne mäelle?', 'Miksi olet noin vihainen?']],

  // G2-658: [situation, the sentence, how, others are drawn from the four ways]
  AANI: [['Kaveri on pellon toisella puolella.', 'Tule tänne.', 'kovaa'], ['Vauva nukkuu vieressä.', 'Tule tänne.', 'hiljaa'], ['Bussi lähtee juuri nyt.', 'Tule tänne.', 'nopeasti'], ['Pikkuveli ei ymmärtänyt ohjetta.', 'Pane ensin kengät.', 'hitaasti'], ['Olette elokuvissa.', 'Tuo on päähenkilö.', 'hiljaa'], ['Tuuli humisee rannalla.', 'Missä vene on?', 'kovaa'], ['Peli loppuu viiden sekunnin päästä.', 'Heitä pallo.', 'nopeasti'], ['Kaveri kirjoittaa muistiin, mitä sanot.', 'Kello on puoli kolme.', 'hitaasti']],
  TAVAT: ['kovaa', 'hiljaa', 'nopeasti', 'hitaasti'],
  // the strongest word answers the question: [question, words of the sentence, index of the strong word]
  PAINO: [['Kenen kirja se oli?', ['Se', 'oli', 'minun', 'kirjani.'], 2], ['Oliko se kirja vai kynä?', ['Se', 'oli', 'minun', 'kirjani.'], 3], ['Kuka söi pullan?', ['Koira', 'söi', 'pullan', 'eilen.'], 0], ['Milloin koira söi pullan?', ['Koira', 'söi', 'pullan', 'eilen.'], 3], ['Mitä koira söi?', ['Koira', 'söi', 'pullan', 'eilen.'], 2], ['Kuka tulee junalla?', ['Vaari', 'tulee', 'junalla', 'huomenna.'], 0], ['Millä vaari tulee?', ['Vaari', 'tulee', 'junalla', 'huomenna.'], 2], ['Milloin vaari tulee?', ['Vaari', 'tulee', 'junalla', 'huomenna.'], 3]],
  LAUSUN: ['Kuka siellä on?', 'Nyt se alkaa.', 'Minä löysin sen.', 'Ovi on auki.', 'Se liikkuu.'],

  // G2-012: [picture, sound that fits, two others]
  AANET: [['kello', 'tikitys', 'haukku', 'ropina'], ['koira', 'haukku', 'tikitys', 'soitto'], ['juna', 'kolina', 'naukuminen', 'nauru'], ['kissa', 'naukuminen', 'kolina', 'tikitys'], ['rumpu', 'kumina', 'suhina', 'naukuminen'], ['ambulanssi', 'sireeni', 'nauru', 'suhina'], ['puhelin', 'soitto', 'loiske', 'haukku'], ['mehiläinen', 'surina', 'sireeni', 'kolina']],
  LUPA: [['Kysyn luvan, ennen kuin kuvaan kaveria.', true], ['Jaan kuvan kaverista salaa.', false], ['Poistan kuvan, jos kaveri pyytää.', true], ['Kuvaan omia leluja ja piirroksia.', true], ['Kuvaan ihmisiä pukuhuoneessa.', false], ['Teen kuvat itse tai kysyn luvan käyttää.', true], ['Näytän videon muille, vaikka kaveri kieltää.', false]],
  KUVAKOKO: [['Näkyy koko metsä ja pieni teltta.', 'kaukaa'], ['Näkyy vain koiran märkä nenä.', 'läheltä'], ['Näkyy koko kylä mäen päältä.', 'kaukaa'], ['Näkyy leppäkertun jokainen täplä.', 'läheltä'], ['Näkyy järvi ja vastaranta.', 'kaukaa'], ['Näkyvät vain silmät ja otsatukka.', 'läheltä']],
  IDEA: ['Kadonnut avain', 'Lumiukon matka', 'Reppu, joka puhui', 'Kissan salaisuus', 'Outo ääni ullakolla'],

  // G2-013
  FILMISANA: [['päähenkilö', 'se, josta elokuva kertoo'], ['tapahtumapaikka', 'missä kaikki tapahtuu'], ['musiikki', 'saa olon jännittäväksi tai iloiseksi'], ['loppu', 'miten kaikki ratkeaa'], ['ongelma', 'mikä menee pieleen']],
  // [opinion with a reason, opinion without]
  MIELIPIDE: [['Se oli hauska, koska koira puhui.', 'Se oli hauska, tosi tosi hauska.'], ['Pidin lopusta, koska kaikki löytyivät.', 'Pidin lopusta ihan hirveän paljon.'], ['Jännitin, koska jää rasahti.', 'Jännitin, ja sitten jännitin vielä lisää.'], ['Se oli tylsä, koska arvasin lopun.', 'Se oli kyllä tylsä, ja se siitä.'], ['Musiikki oli hyvää, koska se rauhoitti.', 'Musiikki oli hyvää, sanoivat kaikki.']],
  // [what you notice, book or film]
  VERTAA: [['Kuvittelen itse, miltä henkilö näyttää.', 'kirja'], ['Kuulen musiikin ja äänet.', 'elokuva'], ['Voin lukea saman sivun heti uudestaan.', 'kirja'], ['Näyttelijä näyttää tunteen kasvoillaan.', 'elokuva'], ['Päätän itse, kuinka nopeasti etenen.', 'kirja'], ['Kaikki näkevät saman kuvan yhtä aikaa.', 'elokuva'], ['Teksti kertoo, mitä henkilö ajattelee.', 'kirja'], ['Kamera näyttää paikan ylhäältä.', 'elokuva']],
  ILMEET: ['iloinen', 'yllättynyt', 'surullinen', 'jännittynyt', 'vihainen'],

  // G2-014: a board of 16 squares: [name, picture, square that jumps on by two, square where you wait]
  PELI: [{ t: 'Retkipolku', p: 'reppu', a: 4, b: 9 }, { t: 'Lumipolku', p: 'lumiukko', a: 5, b: 11 }, { t: 'Merimatka', p: 'purjevene', a: 6, b: 10 }, { t: 'Avaruuslento', p: 'raketti', a: 3, b: 12 }, { t: 'Kissan kierros', p: 'kissa', a: 7, b: 13 }],
  SAANNOT: ['Pane nappula lähtöön.', 'Heitä noppaa.', 'Siirrä nappulaa niin monta ruutua kuin noppa näyttää.', 'Tee, mitä ruutu sanoo.', 'Anna vuoro seuraavalle.', 'Ensimmäisenä maalissa on voittaja.'],
  // [clear rule, unclear rule]
  SELVA: [['Nuorin aloittaa.', 'Joku aloittaa, jos se on hänestä kivaa.'], ['Heitä noppaa kerran.', 'Heitä noppaa aina välillä.'], ['Odota yksi kierros.', 'Odota vähän.'], ['Peliin tarvitaan 2–4 pelaajaa ja yksi noppa.', 'Peliin tarvitaan kaikenlaista.'], ['Palaa kaksi ruutua taaksepäin.', 'Palaa jonnekin.'], ['Maaliin pitää osua tasan.', 'Maaliin voi mennä, miten nyt sattuu menemään.']],
  UUSI: ['Miten pitkälle pääsee kuutosella?', 'Mitä tapahtuu, jos kaksi on samassa ruudussa?', 'Miten voi saada toisen heiton?', 'Mitä tekee, joka joutuu lähtöruutuun?', 'Miten peli voidaan voittaa yhdessä?'],

  // G2-730: an animal to talk about: [name, picture, text, card heads with key words, wrong key words, opening]
  KORTTI: [
    { t: 'Saukko', p: 'saukko', x: ['Saukko asuu veden lähellä.', 'Sillä on lyhyet jalat ja tiheä turkki.', 'Varpaiden välissä on räpylät.', 'Saukko syö enimmäkseen kalaa.', 'Myös sammakot kelpaavat.', 'Kun saukko sukeltaa, sen korvat sulkeutuvat.', 'Saukko on Suomessa rauhoitettu.'], k: [['ulkonäkö', 'tiheä turkki, räpylät'], ['ruoka', 'kala, sammakko'], ['erikoista', 'korvat sulkeutuvat']], a: 'Tiedättekö, kuka sulkee korvansa veden alla?' },
    { t: 'Huuhkaja', p: 'pöllö', x: ['Huuhkaja on Euroopan suurin pöllö.', 'Sen silmien yllä on tupsut.', 'Siivet ovat leveät.', 'Huuhkaja saalistaa öisin.', 'Se syö jyrsijöitä, jäniksiä ja lintuja.', 'Naaras munii kahdesta neljään munaa.', 'Pesä on usein maassa tai kalliolla.'], k: [['ulkonäkö', 'tupsut, leveät siivet'], ['ruoka', 'jyrsijät, linnut'], ['erikoista', 'Euroopan suurin pöllö']], a: 'Kuka on Euroopan suurin pöllö?' },
    { t: 'Metsäjänis', p: 'jänis', x: ['Metsäjänis elää metsässä.', 'Kesällä sen turkki on ruskea.', 'Talvella turkki on valkoinen.', 'Vain korvien kärjet jäävät mustiksi.', 'Jänis syö kesällä ruohoa.', 'Talvella se syö pajun oksia.', 'Poikaset näkevät heti syntyessään.'], k: [['ulkonäkö', 'talvella valkoinen, mustat korvankärjet'], ['ruoka', 'ruoho, oksat'], ['erikoista', 'poikaset näkevät heti']], a: 'Kuka vaihtaa turkin värin talveksi?' },
    { t: 'Majava', p: 'majava', x: ['Majava asuu veden lähellä.', 'Sillä on ruskea turkki ja litteä häntä.', 'Etuhampaat ovat suuret.', 'Majava syö puun kuorta.', 'Kesällä se syö vesikasveja.', 'Se rakentaa padon oksista.', 'Pato nostaa veden pintaa.'], k: [['ulkonäkö', 'litteä häntä, suuret hampaat'], ['ruoka', 'puun kuori, vesikasvit'], ['erikoista', 'rakentaa padon']], a: 'Kuka kaataa puun hampaillaan?' },
    { t: 'Laulujoutsen', p: 'laulujoutsen', x: ['Laulujoutsen on suuri lintu.', 'Höyhenpuku on valkoinen.', 'Kaula on pitkä.', 'Joutsen syö vesikasveja.', 'Talveksi se lentää etelämmäs.', 'Se tarvitsee sulaa vettä.', 'Laulujoutsen on Suomen kansallislintu.'], k: [['ulkonäkö', 'valkoinen, pitkä kaula'], ['ruoka', 'vesikasvit'], ['erikoista', 'Suomen kansallislintu']], a: 'Mikä on Suomen kansallislintu?' },
  ],
  ESITYS: [['Katson kuulijoita.', true], ['Luen kaiken paperista hiljaa.', false], ['Puhun kuuluvalla äänellä.', true], ['Pidän pienen tauon.', true], ['Käännän selkäni kuulijoille.', false], ['Kysyn lopuksi, onko kysyttävää.', true]],

  // G2-879
  KIRJANTEKO: [['kansi', 'näkyy ensin; siinä on kirjan nimi'], ['kirjoittaja', 'on keksinyt ja kirjoittanut tekstin'], ['kuvittaja', 'on piirtänyt kuvat'], ['takakansi', 'kertoo lyhyesti, mistä kirja kertoo'], ['sivunumero', 'auttaa löytämään oikean kohdan'], ['sisällysluettelo', 'kertoo, millä sivulla kukin teksti on']],
  // [ready to publish, not yet]
  VALMIS: [['Kissa istui katolla ja katseli kuuta.', 'kissa istui katola ja katseli kuuta'], ['Mummo kertoi hauskan sadun.', 'Mummokertoi hauskan sadun'], ['Lähdimme retkelle aamulla.', 'lähdimme retkele aamulla.'], ['Meri kimalsi auringossa.', 'Meri kimalsi aurinkossa'], ['Minä löysin oudon avaimen.', 'minä löysin oudonavaimen.'], ['Lunta satoi koko yön.', 'Luntasatoi koko yön']],
  JULKAISU: [['luokan kirja', 'Teksti pysyy tallessa.'], ['luokan seinä', 'Kaikki näkevät sen heti.'], ['lukuhetki', 'Kuulijat voivat kysyä.']],
  PALAUTE: [['Pidin siitä, miten kuvailit myrskyä.', 'Ihan kiva.'], ['Mitä avaimelle tapahtui lopuksi?', 'Miksi tämä on näin lyhyt?'], ['Kuva sopii hyvin tekstiin.', 'Minun tekstini on parempi kuin sinun.'], ['Nauroin, kun lammas puhui.', 'Se oli vähän tyhmä kohta.'], ['Haluaisin kuulla lisää lohikäärmeestä.', 'En jaksanut kuunnella tätä loppuun asti.']],
  TEKIJAT: [['Aino', 'Kuun kissa'], ['Eetu', 'Suuri kala'], ['Leo', 'Kadonnut kello'], ['Omar', 'Hiekkalinna'], ['Sara', 'Lumiyö'], ['Venla', 'Vihreä ovi'], ['Ilo', 'Merirosvon kartta']],
};
require('./fi-lit-2-lisat.js')('kieli', module.exports);   // more rows, so that the five copies differ
