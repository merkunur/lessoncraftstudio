/**
 * The two moments without a sheet of the Finnish substitute lessons ympäristöoppi and yhteiskunta of 1. luokka (2026-12-26, batch
 * fi-units-world-1): four sheets in 45 minutes are too many for seven-year-olds. The lesson opens with a game or a talk of ten minutes, one for
 * every week and none twice, and ends with a calm moment; the sheets of these two moments stay in the pack as spare ones (lisäarkit). Nothing
 * here asks what a family has, eats, earns or believes; nothing is tasted, nobody goes out or climbs, nobody has to speak or be touched. A
 * stranger can hold it with what stands in the classroom.
 * oral(grade, subject, week or time of year, key) → the text of `together`, or null.
 */
'use strict';
const OPEN = {
  science: {
    1: 'Pysähdy ja katso: Kävelkää pulpettien välissä hiljaa. Kun sanot ”katu”, kaikki pysähtyvät ja kääntävät päätä kumpaankin suuntaan. Kun sanot ”selvä”, matka jatkuu. Lopuksi yksi oppilas saa antaa merkit.',
    2: 'Mistä ääni tulee? Oppilaat sulkevat silmänsä. Kävele hiljaa luokan toiseen päähän ja naputa kerran. Kaikki osoittavat ääntä kohti ja avaavat silmät. Neljän kerran jälkeen kysy: ”Miksi korvia tarvitaan kadulla?”',
    3: 'Metsäretki paikallaan: Seisokaa. Kerro retkestä, ja luokka tekee liikkeet: astutaan kannon yli, kumarrutaan oksan ali, väistetään kuralätäkköä. Pysähtykää kuuntelemaan. Kuka kuulee tikan? Kaikki naputtavat pulpettia sormella.',
    4: 'Puu tuulessa: Jokainen on puu. Jalat ovat juuret eivätkä irtoa lattiasta. Sano ”tyyni”, ”tuulenpuuska” tai ”myrsky”, ja oksat liikkuvat sen mukaan. Kysy lopuksi: ”Mikä puussa taipui eniten, mikä vähiten?”',
    5: 'Kuka minä olen? ”Olen pieni ja ruskea. Hyppään oksalta toiselle ja piilotan käpyjä.” Luokka odottaa kolmannen vihjeen ja vastaa sitten kuorossa. Tee sama hirvestä ja siilistä. Sen jälkeen oppilaat keksivät arvoituksen parin kanssa.',
    6: 'Etelään! Puolet luokasta seisoo ikkunan luona, puolet oven luona. Sano linnun nimi. Muuttolintu lentää käsillään toiselle puolelle, talvilintu jää paikoilleen. Kokeile: kurki, pääskynen, talitiainen, harakka. Vaihtakaa sitten osia.',
    7: 'Kapteeni käskee: ”Kapteeni käskee: koskekaa polveen!” Käskyä totellaan vain, jos se alkaa kapteenilla. Käytä sanoja kyynärpää, nilkka, otsa, leuka ja kantapää. Kukaan ei putoa pois. Lopuksi oppilas pääsee kapteeniksi.',
    8: 'Hidastettu kuva: Näytä hitaasti, miten heität palloa, ja luokka tekee perässä. Missä kohdissa käsi taipui? Kokeilkaa samaa suorin käsin. Jatkakaa kävelyllä ja portaiden nousulla. Oppilaat nimeävät nivelet, joita tarvittiin.',
    9: 'Aistitesti: Kätke selkäsi taakse avaimet, paperi ja kynä. Tee niillä vuorotellen ääni. Arvaus näytetään vasta, kun lasket kolmeen. Kysy joka kerran: ”Mikä aisti auttoi? Saisiko sen selville jollakin muulla?”',
    10: 'Aamu pimeässä: Sammuta valot hetkeksi. Kysy: ”Mitä näette vielä? Mitä ette erota?” Sytytä valot ja kysy uudestaan. Miettikää, millainen vaate näkyi pimeässä parhaiten. Älä kysy, kenellä on heijastin.',
    11: 'Varjot seinällä: Jos luokassa on taskulamppu tai projektori, tehkää seinälle käsillä lintu ja koira. Muuten yksi oppilas on ihminen ja toinen on hänen varjonsa, joka matkii jokaista liikettä. Vaihtakaa osia minuutin päästä.',
    12: 'Päivä vai yö? Sano asia, ja luokka nousee seisomaan, jos se kuuluu päivään, ja kyykistyy, jos se kuuluu yöhön: koulun kello, tähdet, pöllö lentää, aamupuuro. Lopuksi sano: yövuoro. Miksi se on mutkikas?',
    13: 'Ilmeet: Näytä ilme: iloinen, yllättynyt, väsynyt tai hermostunut. Luokka tekee saman ilmeen ja ehdottaa sanaa. Yhteen ilmeeseen sopii usein monta sanaa. Kenenkään ei tarvitse kertoa, miltä itsestä tuntuu.',
    14: 'Ilmapallo vatsassa: Istukaa selkä suorana, kädet vatsan päällä. Hengittäkää sisään, ja pallo kasvaa. Puhaltakaa hitaasti ulos, ja pallo tyhjenee. Toistakaa kaksi kertaa. Ravistelkaa sitten kädet ja jalat. Mitä kehossa muuttui?',
    15: 'Hyvä apu: Kerro pieni pulma: vetoketju on jumissa, kynä katosi, kenkä on hukassa. Luokka keksii joka pulmaan kaksi neuvoa ja sen, keneltä koulussa voi kysyä. Kirjoita taululle vain auttajat.',
    16: 'Ruokakori: ”Panen koriin porkkanan.” Seuraava sanoo saman ja lisää yhden ruoan. Kun korissa on kuusi ruokaa, aloittakaa uusi kori toiselta puolelta luokkaa. Jos joku unohtaa, muut auttavat elekielellä.',
    17: 'Pellolta leiväksi: Näytelkää yhdessä: siemen itää, vilja huojuu, mylly pyörii, taikina nousee, leipä paistuu. Tee se ensin hitaasti, sitten nopeasti ja lopuksi takaperin. Kenen työtä missäkin vaiheessa tarvittiin?',
    18: 'Maku vai tuoksu? Luettele asioita: savu, sitruuna, märkä villasukka, kaneli, saippua. Maistavat näyttävät kieltä, haistavat nenää. Osaan sopii kumpikin. Oppilaat keksivät lisää. Mitään ei maisteta oikeasti.',
    19: 'Lumihiutaleet: Jokainen on hiutale ja leijuu käsillään alas niin hitaasti kuin osaa. Sitten tulee räntää, sitten raekuuro. Miten liike muuttuu? Kysy lopuksi: ”Millaista lunta lumiukkoon tarvitaan?”',
    20: 'Säätiedotus: Ole meteorologi ja kerro luokan sää: ”Ikkunan luona sataa lunta, ovella puhaltaa.” Oppilaat näyttävät sään liikkeillä. Sen jälkeen kaksi vapaaehtoista kertoo oman ennusteensa kartan tai taulun edessä.',
    21: 'Pukeudutaan pakkaseen: Tehkää pukeminen ilman vaatteita: sukat, välikerros, haalari, pipo, kengät, lapaset. Sano välillä väärä järjestys: ”Ensin kengät, sitten sukat!” Luokka huutaa ”seis” ja korjaa.',
    22: 'Hiipijä: Yksi oppilas seisoo selin luokkaan ja kuuntelee. Osoita jotakuta, joka hiipii kolme askelta. Kuuntelija arvaa, oliko askel kevyt kuin ketun vai raskas kuin karhun. Vaihtakaa kuuntelijaa neljä kertaa.',
    23: 'Mitä tämä voisi olla? Näytä viivoitinta. Nyt se ei ole viivoitin, vaan jotakin muuta: huilu, mela, silta. Oppilaat esittävät ideansa ilman sanoja, ja muut arvaavat. Näin keksijätkin miettivät.',
    24: 'Kova, pehmeä, sileä, karhea: Sano sana, ja jokainen etsii paikaltaan jotakin sellaista ja koskettaa sitä. Vaihda sanaa nopeasti. Löytyykö esine, joka on yhtä aikaa kova ja sileä? Entä pehmeä ja karhea?',
    25: 'Ihmiskone: Yksi oppilas alkaa tehdä liikettä ja ääntä. Seuraava liittyy koneeseen omalla osallaan, ja kone kasvaa. Kun nostat käden, kone hidastuu ja pysähtyy. Mitä kone valmisti? Luokka päättää.',
    26: 'Kelluu vai uppoaa? Sano esine: tukki, avain, uimapatja, kivi. Kelluja nostaa kädet pinnalle, uppoava laskeutuu kyykkyyn. Pyydä joka kerran yhdeltä perustelu. Lopuksi oppilaat ehdottavat esineitä, joista eivät ole varmoja.',
    27: 'Pisarasta mereen: Kaikki naputtavat pulpettia yhdellä sormella: sade alkaa. Lisätkää sormia, kunnes koski kohisee, ja hidastakaa sitten tyyneksi järveksi. Tehkää matka toisen kerran niin, että oppilas johtaa sitä.',
    28: 'Eläintarhurin arvoitus: ”Sillä on höyhenet ja räpylät, ja se ui lammessa.” Luokka arvaa vasta, kun olet lopettanut. Keksi samalla tavalla vihjeet siasta ja lepakosta. Sen jälkeen oppilaat miettivät pareittain omia arvoituksia, kolme vihjettä jokaiseen.',
    29: 'Emo etsii poikasta: Kuiskaa kahdelle oppilaalle sama maatilan eläin. Toinen on emo, toinen poikanen. Muut sulkevat silmänsä, kun he ääntelevät vuorotellen eri puolilla luokkaa. Mikä eläin se oli? Kumpi oli emo?',
    30: 'Siemen herää: Kyykistykää pieniksi siemeniksi. Kerro: maa lämpenee, sataa, juuri kasvaa, verso nousee, lehdet avautuvat. Jokainen kasvaa omaa vauhtiaan. Mitä siemen tarvitsi, ennen kuin se kurkisti mullasta?',
    31: 'Kevään äänet: Jaa luokka neljään ryhmään: lintu, puro, mehiläinen ja tuuli. Kun osoitat ryhmää, se päästää äänensä. Johda konserttia ensin yksi ryhmä kerrallaan, sitten kaikki yhdessä. Kuka haluaa kapellimestariksi?',
    32: 'Toukasta perhoseksi: Näytelkää se sormilla pulpetilla: muna ei liiku, toukka ryömii ja syö, kotelo lepää, perhonen lentää. Sekoita sitten järjestys ja kysy: ”Mikä meni pieleen?” Luokka kertoo oikean järjestyksen.',
    33: 'Sammakon loikka: Sano väittämä eläimistä. Jos se on totta, kaikki hypähtävät kerran paikallaan: ”Tipu kuoriutuu munasta.” ”Lehmän poikanen on vasikka.” ”Kissalla on siivet.” Lopuksi oppilaat keksivät omia väittämiä.',
    34: 'Vasen ja oikea: Seisokaa taulua kohti. ”Vasen käsi ylös. Astu askel oikealle. Käänny ikkunaan päin.” Tee käskyistä vähitellen pidempiä. Mistä kukin muistaa, kumpi on vasen? Kerätkää taululle kaksi hyvää niksiä.',
    35: 'Kätketty aarre: Yksi oppilas kääntyy selin, ja toinen kätkee pyyhekumin näkyviin. Etsijää ohjataan vain sanoilla: kaksi askelta eteenpäin, yksi vasemmalle. Ohjaajaa vaihdetaan jokaisen aarteen jälkeen.',
    36: 'Lintu lentää yli: Kuvitelkaa, että lennätte koulun yllä. Mitä näkyy ylhäältä: katto, piha, puut, tie? Millaisena näkyy keinu tai ihminen? Piirrä taululle, mitä oppilaat sanovat, ja arvatkaa yhdessä, mikä merkki on mikä.',
    37: 'Roska vai aarre? Näytä tyhjä paperi, kynänteroittimen lastu ja vanha viivoitin. Mitä tästä voisi vielä tehdä? Kerätkää jokaiselle kaksi ideaa. Mikä kuuluu keräykseen? Kysy, missä sen astia koulussa on.',
    38: 'Vuosi yhdessä minuutissa: Luettele kuukaudet elokuusta kesäkuuhun, ja luokka näyttää joka kuusta yhden liikkeen: lehdet putoavat, lunta sataa, jää sulaa. Mikä liike kuuluu kesäkuuhun? Siitä tulee tunnin viimeinen, iso liike.',
    early: 'Mikä muuttui? Pane viisi luokan tavaraa pöydälle riviin. Luokka katsoo niitä hetken ja sulkee silmät. Vaihda kahden tavaran paikkaa. Mitä tapahtui? Neljännellä kerralla oppilas tekee vaihdon.',
    middle: 'Kumpi on painavampi? Nosta yhteen käteen kirja ja toiseen pyyhekumi. Ennen kuin kerrot, luokka näyttää omilla käsillään vaa’an. Jatka sanoilla: höyhen ja kivi, hevonen ja hiiri. Oppilaat keksivät vaikean parin.',
    late: 'Kolme samanlaista: Sano ”lokki, varis, harakka”. Mitä yhteistä niillä on? Jatka: mänty, kuusi, kataja; järvi, joki, meri. Sen jälkeen parit keksivät oman kolmikon. Kaikki perustelut, joissa on järkeä, kelpaavat.',
  },
  social: {
    1: 'Nimet liikkeelle: Sano nimesi ja tee samalla liike. Luokka toistaa kummankin. Kierros jatkuu pulpetista toiseen. Joka ei halua sanoa nimeään, tekee vain liikkeen, ja sinä sanot nimen listasta.',
    2: 'Paikanvaihto: Istukaa piirissä tai seiskää pulpettien vieressä. ”Paikkaa vaihtaa jokainen, joka pitää piirtämisestä.” Jatka: juoksemisesta, lukemisesta, rakentamisesta. Mukana saa olla myös katselemalla. Mitä moni teki samalla hetkellä?',
    3: 'Hiljainen merkki: Keksikää luokan kanssa merkki, jolla kaikki hiljenevät. Kokeilkaa: hälinää kymmenen sekuntia, sitten merkki. Kauanko hiljenemiseen meni? Yrittäkää kolme kertaa ja verratkaa. Käytä samaa merkkiä koko tunnin.',
    4: 'Peili: Oppilaat seisovat pareittain vastakkain. Toinen liikkuu hitaasti, toinen on hänen peilinsä. Vaihtakaa, kun taputat. Lopuksi kysy: ”Mitä parin piti tehdä, jotta peili pysyi mukana?”',
    5: 'Mitä tekisit? Lue pulma: joku pudottaa kynänsä, joku jää yksin pihalle, kaksi haluaa saman pallon. Parit miettivät hetken, ja kaksi kertoo ehdotuksensa. Hyviä ratkaisuja on usein monta. Älä käytä luokan omia tapauksia.',
    6: 'Näkymätön lankakerä: Heitä kerä jollekulle ja sano hänelle jotain ystävällistä, vaikka ”Hyvää huomenta”. Hän heittää kerän eteenpäin. Pitäkää langasta kiinni, kunnes jokainen on saanut kerän. Kelatkaa se sitten yhdessä kokoon.',
    7: 'Ensin, sitten, lopuksi: Tee kolme asiaa puhumatta: avaa kirja, sulje se ja pane se hyllyyn. Luokka kertoo järjestyksen kolmella virkkeellä. Kaksi oppilasta keksii seuraavat sarjat. Mitä tapahtuu, jos järjestystä vaihdetaan?',
    8: 'Kasvamme isoiksi: Näytelkää, miten vauva liikkuu, miten kaksivuotias kävelee ja miten koululainen hyppää. Miten kävelee aikuinen, jolla on kiire? Mitä te osaatte, mitä vauva ei osaa? Kerätkää kuusi asiaa. Kotiasioita ei kysytä.',
    9: 'Hyppynaru ennen ja nyt: Luettele leikkejä: naruhyppely, piiloleikki, videopeli, hippa. Jos leikittiin jo sata vuotta sitten, osoitetaan taaksepäin. Jos vain nykyään, osoitetaan eteen. Moneen kelpaa kumpikin suunta.',
    10: 'Vanha vai uusi? Etsikää luokasta kolme tavaraa, jotka näyttävät vanhoilta. Mistä sen huomaa: kulumista, väristä, muodosta? Oppilaat perustelevat arvauksensa. Mikä luokan tavaroista olisi ihmetyttänyt koululaista sata vuotta sitten?',
    11: 'Kirjekuori kulkee: Kuiskaa lyhyt viesti: ”Mummo keittää puuroa tuvassa.” Se kulkee kuiskaten pulpetista toiseen. Viimeinen sanoo sen ääneen. Muuttuiko viesti? Tehkää sama niin, että viesti on kirjoitettu lapulle. Kumpi oli luotettavampi?',
    12: 'Arvaa työ: Esitä ilman sanoja, miten sata vuotta sitten työskenneltiin: lypsä lehmää, kanna vettä, veistä puulusikkaa. Luokka arvaa. Miten sama työ hoituu tänään? Vapaaehtoinen esittää seuraavan.',
    13: 'Mitä paketissa on? Pidä käsissäsi näkymätöntä pakettia. Se on iso, kevyt ja pehmeä. Mikä se voisi olla? Luokka kysyy, sinä vastaat kyllä tai ei. Seuraava paketti kiertää kädestä käteen, ja sen paino muuttuu matkalla.',
    14: 'Lipunnosto: Yksi oppilas on salko, toinen nostaa näkymättömän lipun hitaasti ylös. Muut seisovat ja laskevat kymmeneen. Minkä värinen lippu on? Piirrä sen ääriviivat taululle, ja luokka neuvoo, mihin sininen tulee.',
    15: 'Lahja ilman rahaa: ”Annan sinulle laulun.” Vieressä istuva kiittää ja antaa seuraavalle toisen lahjan, joka ei maksa mitään: halin karhulle, avun, hyvän vitsin. Ota kahdeksan lahjaa. Mikä niistä ilahdutti eniten?',
    16: 'Kaksi kynttilää: Istukaa hiljaa. Kuvitelkaa, että pulpetilla on kaksi kynttilää. Sytyttäkää ne varovasti, katsokaa liekkiä ja puhaltakaa se lopuksi hitaasti sammuksiin. Missä oppilaat ovat nähneet kynttilöitä palamassa? Vastaaminen on vapaaehtoista.',
    17: 'Valoketju: Sammuta valot, jos se sopii luokalle. Jokaisen käsi on lamppu. Ensimmäinen avaa kätensä, sitten vieressä oleva, kunnes koko luokka loistaa. Sammuttakaa valot samassa järjestyksessä. Pitääkö ketju, jos sen tekee nopeammin?',
    18: 'Vuosi kääntyy: Luokan neljä nurkkaa ovat vuodenajat. Oppilas menee siihen, josta pitää eniten, ja kertoo vieressä seisovalle, mitä silloin tekee. Yksi nurkka kerrallaan kertoo kaikille yhden asian. Osallistua voi myös omalta paikaltaan osoittamalla.',
    19: 'Radio päälle: Olet radio. Kun oppilas kääntää nappia, vaihdat ohjelmaa: säätiedotus, laulu, uutinen, satu. Kun nappi kääntyy kiinni, olet hiljaa. Kaksi oppilasta saa olla radiona. Mitä radiosta puuttuu, mitä videossa on?',
    20: 'Totta vai satua? ”Koulussa on ovi.” ”Ovi pyysi minulta karkkia.” Luokka nyökkää, jos virke voi olla totta, ja pudistaa päätä, jos ei. Viiden virkkeen jälkeen oppilaat keksivät omia: yhden toden ja yhden taruolennosta kertovan.',
    21: 'Kauppias: Pulpetilla on kolme tavaraa ja kolme hintalappua taululla: 1 €, 2 € ja 5 €. Luokka sopii, mikä maksaa mitäkin, ja perustelee. Yksi oppilas ostaa ja maksaa sormillaan. Mitä voi ostaa, jos on kolme euroa?',
    22: 'Haluan, haluan! Oppilas saa kuvitella kymmenen euroa. Sano tavaroita ja hintoja: jäätelö 2 €, kirja 9 €, pallo 6 €. Mitä mahtuu? Mitä jää pois? Eri ratkaisut ovat hyviä. Kukaan ei kerro omista rahoistaan.',
    23: 'Ilman ruutua: Nostakaa peukku, jos asian voi tehdä ilman ruutua: rakentaa majan, lukea, kirjoittaa kortin ystävälle, piirtää. Mikä onnistuu kummallakin tavalla? Jokainen kertoo vieressä istuvalle yhden hauskan asian, johon ei tarvita ruutua.',
    24: 'Pulkka alas mäkeä: Istukaa peräkkäin tai omilla tuoleillanne. ”Nyt lähtee!” Nojatkaa vasemmalle, oikealle, taakse. Töyssy! Hidastakaa ja pysähtykää. Kuka auttaa pulkan takaisin ylös? Laskekaa toisen kerran niin, että oppilas ohjaa.',
    25: 'Miksi-ketju: ”Laitoin saappaat jalkaan.” Luokka kysyy: ”Miksi?” ”Koska ulkona sataa.” ”Miksi?” Jatka niin pitkään kuin osaat, ja anna sitten oppilaan vastata. Mihin kysymykseen kukaan ei enää keksinyt vastausta?',
    26: 'Samaa ja eri: Kaksi vapaaehtoista tulee eteen. Etsikää heistä kolme asiaa, jotka ovat samoja: kumpikin on koululainen, kumpikin osaa nauraa. Mikä on kummankin lempieläin? Vaihtakaa paria kahdesti. Vaatteita ja ulkonäköä ei arvostella.',
    27: 'Ihmettelyhetki: ”Mistä tietää, että on onnellinen?” Olkaa ensin minuutti hiljaa. Sen jälkeen ne, jotka haluavat, kertovat ajatuksensa. Kukaan ei korjaa toista. Toista lopuksi kolme erilaista ajatusta omin sanoin.',
    28: 'Reilu jako: Pane pöydälle seitsemän kynää ja kutsu kolme oppilasta. Miten kynät jaetaan? Kokeilkaa kahta tapaa. Mitä tehdään sille, joka jää yli? Kysy luokalta: ”Milloin tasan ei ole reilua?” Kaikki perustelut kuunnellaan.',
    29: 'Tarina käsillä: Kerro lyhyesti lapsesta, joka kadotti lapasen ja löysi sen. Luokka keksii joka kohtaan liikkeen: etsii, kuuntelee, kumartuu, riemuitsee. Kertokaa tarina uudestaan niin, että vain kädet puhuvat.',
    30: 'Hyvä kysymys: Ajattele jotakin esinettä. Luokka saa esittää kymmenen kysymystä, joihin vastaat kyllä tai ei. Mikä kysymys auttoi eniten? Sen jälkeen oppilas ajattelee esinettä. Kuka huomaa, mitä kannattaa kysyä ensin?',
    31: 'Orkesteri: Jokainen valitsee soittimen ja soittaa sitä ilmassa: viulu, rumpu, trumpetti, kantele. Näytä käsillä kovempaa ja hiljempaa. Kun nyrkki sulkeutuu, kaikki loppuu. Vapaaehtoinen johtaa seuraavan kappaleen.',
    32: 'Terveiset maailmalta: Opetelkaa tervehtimään: hei, moi, päivää, hyvää huomenta. Osaako joku tervehdyksen toisella kielellä ja haluaa opettaa sen? Ketään ei pyydetä nimeltä. Kiertäkää luokassa ja tervehtikää viittä koulukaveria kädellä heilauttaen.',
    33: 'Juhla arvoituksena: Esitä ilman sanoja, mitä juhlissa tehdään: puhallat ilmapalloa, tanssit, katat pöytää. Luokka arvaa liikkeen, ei juhlaa. Oppilaat keksivät lisää. Kenenkään ei tarvitse sanoa, mitä kotona juhlitaan.',
    34: 'Vappukulkue: Marssikaa pulpettien välissä. Käsissä on näkymätön ilmapallo tai huiska. Kun taputat kahdesti, kulkue kääntyy; kun taputat kerran, se jähmettyy. Kuka kantaa seuraavaksi kulkueen kärjessä viiriä?',
    35: 'Kiitoskierros: ”Kiitos sinulle, joka avasit ikkunan.” Mitä muuta koulussa tehdään, jotta kaikilla on hyvä olla: joku keittää ruokaa, joku siivoaa. Keksikää kuusi tekoa ja sanokaa kiitos niille yhteen ääneen.',
    36: 'Ilmansuunnat: Sovitaan, että taulu on pohjoisessa. Missä on silloin etelä? Kaikki kääntyvät. Sano ”itä”, ”länsi”, ”pohjoinen”, ja luokka näyttää kädellä. Piirrä kirjaimet P, I, E ja L taululle, jos joku tarvitsee tukea.',
    37: 'Kesän merkit: Sano sana, ja luokka näyttää, kuuluuko se kesään vai talveen: uimaranta, pilkkiminen, mansikka, villapaita, juhannuskokko. Oppilaat jatkavat. Löytyykö asia, joka sopii kumpaankin?',
    38: 'Kevätjuhlan harjoitus: Harjoitelkaa kävelemään lavalle, kumartamaan ja kävelemään takaisin. Ensin arkaillen, sitten hassusti, lopuksi ylpeästi. Mikä laulu luokalla on valmiina? Laulakaa siitä säkeistö, jos oppilaat haluavat opettaa sen sinulle.',
    early: 'Kuka puuttuu? Viisi vapaaehtoista seisoo edessä. Muut katsovat heitä ja sulkevat silmät. Yksi viidestä siirtyy selkäsi taakse. Kuka puuttuu? Tehkää sama kolme kertaa. Kysy: ”Mistä muistit sen?”',
    middle: 'Sano toisin: ”Anna se tänne!” Miten saman voisi sanoa ystävällisesti? Luokka ehdottaa kahta tapaa. Jatka: ”Siirry!” ja ”Lopeta tuo naputus!” Parit kokeilevat ensin tylyä ja sitten ystävällistä ääntä. Mikä muuttui?',
    late: 'Rakennetaan kaupunki: Kuka esittää taloa, kuka puuta, kuka siltaa? Kahdeksan oppilasta asettuu kaupungiksi luokan eteen. Yksi kulkee sen läpi ja kertoo reitin: talon ohi, sillan yli. Vaihtakaa kulkijaa ja paikkoja.',
  },
};
// the calm end of the lesson; a text comes back after some weeks: [from which week, text]
const CLOSE = {
  science: [
    [1, 'Hiljainen minuutti: Kaikki sulkevat silmänsä ja laskevat sormillaan kuulemiaan ääniä. Verratkaa sitten. Mikä ääni tuli kaukaa, mikä läheltä? Tehkää sama uudestaan. Kuuluiko nyt enemmän?'],
    [1, 'Mitä jäi mieleen? Kolme oppilasta näyttää arkin, johon on tyytyväinen, ja sanoo siitä yhden asian. Muut nostavat peukun, jos muistavat saman. Kynät palaavat koteloihin sillä aikaa, kun hyräilette tuttua laulua.'],
    [4, 'Putoava höyhen: Käsi on höyhen, joka irtosi linnun siivestä. Se leijuu mutkitellen pulpetille ja jää siihen lepäämään. Kun viimeinenkin höyhen on laskeutunut, kuiskaa: ”Nyt on aivan hiljaista.”'],
    [2, 'Keho lepää: Pää käsivarsien päälle. Sano matalalla äänellä: ”Varpaat lepäävät. Polvet lepäävät. Hartiat lepäävät.” Anna hiljaisuuden kestää puoli minuuttia. Venytelkää lopuksi kuin kissat.'],
    [10, 'Tähtitaivas: Himmennä valot. Sano oppilaan nimi, niin hän nostaa kätensä ja tuikkii sormillaan. Kun kaikki tähdet palavat, laskekaa yhdessä kolmesta nollaan, ja taivas sammuu.'],
    [1, 'Kaksi tavaraa: Näytä sakset ja kynä. Mitä samaa niissä on? Mikä on erilaista? Luokka keksii kummastakin kolme asiaa. Oppilas valitsee seuraavan parin luokan tavaroista.'],
    [3, 'Piirrän sen muistista: Katsokaa yhtä luokan tavaraa kymmenen sekuntia. Peitä se. Oppilaat piirtävät sen arkin kääntöpuolelle ja vertaavat sitten. Mitä silmä huomasi, mitä se unohti?'],
    [20, 'Talviuni: Jokainen on karhu, joka käpertyy pesäänsä. Kulje hiljaa ohi ja kuiskaa ”kevät” yhdelle kerrallaan. Herännyt karhu venyttelee ja siivoaa paikkansa mahdollisimman äänettömästi.'],
    [5, 'Kysymys omalle opettajalle: Mikä jäi tänään mietityttämään? Kuunnelkaa neljä kysymystä ja valitkaa yksi. Kirjoita se lapulle opettajan pöydälle. Sinun ei tarvitse tietää vastausta.'],
    [28, 'Kimalainen: Sormi on kimalainen, joka lentää kukasta kukkaan. Kaikki surisevat hiljaa. Kun suljet kämmenesi, kimalaiset laskeutuvat ja luokka hiljenee. Kuka laskeutui viimeisenä?'],
    [22, 'Aurinko nousee: Kädet pulpetilla, silmät kiinni. Nostakaa käsiä hitaasti niin kuin aurinko nousisi järven takaa. Ylhäällä avataan silmät. Laskekaa se samaan tahtiin. Sanokaa lopuksi toisillenne: ”Hyvää työtä.”'],
  ],
  social: [
    [1, 'Kiitos parille: Käänny vieressä istuvan puoleen ja kiitä häntä jostakin, mitä teitte tunnilla yhdessä. Aloita itse kiittämällä luokkaa. Kaksi oppilasta voi sanoa kiitoksensa kaikkien kuullen.'],
    [2, 'Sadekuuro: Hierokaa kämmeniä, napsuttakaa sormia, taputtakaa reisiä ja lopuksi tömistäkää. Sade kulkee samaa tietä takaisin, kunnes tulee hiljaista. Sinä näytät, luokka seuraa.'],
    [3, 'Tunti takaperin: Mitä teimme juuri äsken? Entä sitä ennen? Kulkekaa taaksepäin siihen asti, kun tulitte luokkaan. Kirjoita taululle jokaisesta vaiheesta yksi sana. Mikä niistä oli mukavin?'],
    [4, 'Oma halaus: Jokainen kietoo kädet ympärilleen, puristaa ja päästää irti. Hengittäkää yhdessä ulos. Kysy: ”Kuka auttoi tänään jotakuta?” Kuuntele kaksi vastausta. Muut saavat ajatella omansa.'],
    [5, 'Toive luokalle: ”Toivon, että me…” Halukkaat sanovat toiveensa. Kirjoita kaksi niistä lapulle opettajalle ja lue ne ääneen, jotta kaikki kuulevat, mitä siinä lukee.'],
    [1, 'Yhden sormen aplodit: Taputtakaa yhdellä sormella, sitten kahdella, kolmella ja koko kädellä. Palatkaa samaa tietä yhteen sormeen. Siivotkaa sitten pulpetit puhumatta. Peukku nousee, kun on valmista.'],
    [6, 'Laulu katoaa: Valitkaa laulu, jonka kaikki osaavat. Laulakaa ensimmäinen säe, hyräilkää toinen ja liikuttakaa kolmannessa vain huulia. Pääsittekö loppuun yhtä aikaa? Kokeilkaa vielä kerran.'],
    [7, 'Miten tunti meni? Näyttäkää kädellä: ylhäällä, puolivälissä vai alhaalla. Jokainen vastaus on hyvä. Kaksi halukasta kertoo, mikä onnistui ja minkä voisi tehdä toisin.'],
    [8, 'Satu jatkuu: Himmennä valot ja kerro alku sadusta, jonka luokka tuntee. Pysähdy kesken. Oppilas jatkaa yhdellä virkkeellä, sitten toinen. Lopettakaa yhteen ääneen: ”Sen pituinen se.”'],
    [9, 'Bussimatka: Silmät kiinni. Kerro matkasta: bussi kääntyy, tie tärisee, ikkunasta näkyy järvi. Viimeisellä pysäkillä kaikki nousevat pois. Mihin sinun bussisi tuli? Kolme oppilasta kertoo.'],
    [12, 'Hyvä juttu kiertää: Sano, missä luokka onnistui tänään. Halukas kertoo jotakin hyvää toisen työstä ja antaa puheenvuoron eteenpäin. Neljä riittää. Pitäkää huolta siitä, ettei ketään nolata.'],
  ],
};
// the text that rested longest, a new one first; so no closing comes back within a few weeks
const plan = (list) => { const last = list.map(() => -99), at = {};
  const take = (w, all) => { let b = -1; list.forEach(([from], i) => { if ((all || from <= w) && (b < 0 || last[i] < last[b])) b = i; }); return b; };
  for (let w = 1; w <= 38; w++) { const i = take(w); last[i] = w; at[w] = list[i][1]; }
  for (const [p, w] of [['early', 5], ['middle', 18], ['late', 34]]) at[p] = at[w];
  return at; };
const PLAN = { science: plan(CLOSE.science), social: plan(CLOSE.social) };
module.exports = (grade, subject, at, key) => (grade !== '1' || !OPEN[subject] ? null : key === 'morning' ? OPEN[subject][at] || null : key === 'closing' ? PLAN[subject][at] || null : null);
module.exports.OPEN = OPEN; module.exports.CLOSE = CLOSE;
