/**
 * The two moments without a sheet of the Finnish substitute lessons ympäristöoppi and yhteiskunta of 2. luokka (2026-12-27, batch
 * fi-units-world-2). The lesson opens with a game, a riddle or a talk of ten minutes, one for every week and none twice, and ends with a calm
 * moment; the sheets of these two moments stay in the pack as spare ones (lisäarkit). None of these texts stands in the packs of 1. luokka.
 * Nothing here asks what a family has, eats, earns or believes; nothing is tasted, nobody goes out or climbs, nobody has to speak, close the eyes
 * or be touched. A stranger can hold it with what stands in the classroom.
 * oral(grade, subject, week or time of year, key) → the text of `together`, or null.
 */
'use strict';
const OPEN = {
  science: {
    1: 'Metsän kello: Sano kellonaika. Aamulla linnut virittävät äänensä, päivällä muurahaiset kantavat, illalla lepakko liitää, yöllä pöllö kääntää päätään. Luokka esittää jokaisen hetken liikkeellä. Kuka metsässä valvoo eri aikaan kuin me?',
    2: 'Kolme vihjettä: ”Olen sininen. Kasvan matalassa varvussa. Värjään sormesi.” Vastaus sanotaan vasta kolmannen vihjeen jälkeen. Parit tekevät saman tavan mukaan arvoituksen jostakin metsän kasvista tai eläimestä. Neljä paria esittää omansa.',
    3: 'Ravintoketju tuoleilla: Kolme oppilasta seisoo rivissä. Ensimmäinen sanoo kasvin, toinen eläimen, joka syö sitä, kolmas eläimen, joka syö edellisen. Luokka hyväksyy tai korjaa. Vaihtakaa kolmikkoa neljä kertaa. Kuinka pitkä ketju onnistui?',
    4: 'Onko totta? Kerro suosta kolme asiaa, joista yksi on keksitty: ”Suolla kasvaa karpaloita. Kurki huutaa suolla. Suolla asuu pingviinejä.” Mikä oli väärin? Oppilaat miettivät pareittain samanlaisen kolmikon metsästä.',
    5: 'Sydämen rytmi: Napauta pulpettiin tasaista sykettä, ja luokka liittyy mukaan. Nyt noustaan portaita: tahti kiihtyy. Nyt levätään: tahti hidastuu. Oppilas kertoo seuraavan paikan. Mikä sai sydämen lyömään nopeammin?',
    6: 'Aamun järjestys: Kirjoita taululle viisi sanaa: herään, peseydyn, pukeudun, syön, lähden. Luokka esittää ne ilman ääntä, ja sinä arvaat. Vaihtakaa sitten kahden paikkaa. Mitä hassua tapahtui, kun kengät tulivat ennen sukkia?',
    7: 'Sano se toisin: Pane sormi suun eteen. Nyt ei puhuta. Miten kerrot naapurille, että on kylmä, että ikkuna on auki, että haluat lukea? Kokeilkaa kolmea viestiä. Mitä silmät lukivat, kun korvat lepäsivät?',
    8: 'Pesuohjelma: Pese näkymättömästi kätesi: vesi, saippua, kämmenet, sormien välit, peukalot, huuhtelu, kuivaus. Luokka tekee perässä. Tee toisella kerralla yksi virhe. Kuka huomasi, mikä unohtui? Kauanko pesun pitäisi kestää?',
    9: 'Merkki puhuu: Piirrä ilmaan sormella kolmio tai ympyrä. Kun se on kolmio, varotaan ja hiivitään. Kun se on ympyrä, pysähdytään. Vaihda nopeasti. Oppilas keksii kolmannen merkin ja kertoo, mitä silloin tehdään.',
    10: 'Väärä neuvo: Sano neuvo, jossa on vika: ”Kun bussi tulee, juokse sitä vastaan.” Luokka nostaa kätensä ristiin ja korjaa neuvon. Jatka: ”Jos haistat savua, mene katsomaan, mistä se tulee.” Oppilaat korjaavat kokonaisella virkkeellä.',
    11: 'Kuka auttaa? Sano pulma, luokka sanoo auttajan: kattila palaa, polvi vuotaa verta, koira on karannut, bussilippu on hukassa. Joskus riittää koulun aikuinen, joskus soitetaan hätänumeroon. Mikä numero se on? Kirjoita se taululle.',
    12: 'Musiikkia ilmassa: Hyräile nopea sävel, sitten hidas, sitten surullinen. Oppilaat piirtävät sormella ilmaan viivan, joka sopii siihen. Millainen viiva kuului mihinkin? Jokainen viiva on oikein. Lopuksi hyräillään yhdessä jotakin rauhallista.',
    13: 'Mitä hyvää siinä oli? Kerro pieni kömmähdys: ”Torni kaatui juuri, kun se oli valmis.” Luokka keksii, mitä siitä voi oppia. Seuraava: ”Eksyin kirjastossa.” Kenenkään ei tarvitse kertoa omasta päivästään.',
    14: 'Rauhallinen kone: Hengitys on hissi. Sisään, ja hissi nousee vatsasta hartioihin. Ulos, ja se laskee alas. Pysähtykää jokaisessa kerroksessa. Neljä matkaa riittää. Miten huone kuulosti alussa, miten nyt?',
    15: 'Päivä maapallolla: Puolet luokasta seisoo ikkunan puolella, siellä on päivä. Toisella puolella on yö. Päivällä luetaan, yöllä nukutaan. Kun taputat, maapallo on pyörähtänyt puoli kierrosta, ja puolet vaihtavat paikkaa. Montako vuorokautta ehditte?',
    16: 'Kuun matka: Yksi oppilas on Maa ja pysyy paikallaan. Toinen on Kuu, joka kulkee hitaasti hänen ympärillään kasvot koko ajan Maahan päin. Näkeekö Maa koskaan Kuun selän? Kokeilkaa, ja vaihtakaa kulkijaa.',
    17: 'Pakkasen puheet: Millaisia ääniä talvessa on? Lumi narskuu, jää paukkuu, räystäs tippuu. Tehkää äänet käsillä ja suulla. Sano lämpötila: kova pakkanen tai suojasää. Luokka valitsee siihen sopivan äänen.',
    18: 'Kolme olomuotoa: Olemme vettä. Jäässä seisotaan tiiviisti paikallaan. Vetenä kuljetaan verkkaisesti pulpettien välissä. Höyrynä jokainen hajaantuu omaan suuntaansa. Sano lämpötila ja anna luokan päättää, mitä sille tapahtuu.',
    19: 'Pisaran tarina: ”Olin pilvessä. Sitten putosin.” Jokainen jatkaa yhdellä virkkeellä. Pisara voi päätyä järveen, juureen, putkeen tai lätäkköön. Kun se on taas pilvessä, tarina on valmis. Montako mutkaa matkaan tuli?',
    20: 'Paperi leijuu: Pudota sileä paperi ja rutattu paperi yhtä aikaa. Kumpi on perillä ensin? Luokka arvaa ennen jokaista koetta. Kokeile sitten taitettua. Mikä paperia jarrutti, vaikka sitä ei näy?',
    21: 'Tuulensuunta: Kaikki ovat ruohoa. Kun puhallat ovelta, ruoho taipuu poispäin ovesta. Vaihda paikkaa. Oppilas on tuuli, ja muut näyttävät varsillaan, mistä hän puhaltaa. Entä jos tuulee yhtä aikaa kahdesta suunnasta?',
    22: 'Vahva vai heikko työntö? Työnnä seinää, pulpettia ja kynää. Mikä liikkui, mikä ei? Luokka tekee samat työnnöt ilmassa ja näyttää kasvoillaan, kuinka raskasta se on. Miten raskas laatikko siirtyisi helpommin? Kerätkää neljä keinoa.',
    23: 'Hassut keksinnöt: Lasinen vasara, villainen veneen pohja, paperinen saapas. Mitä niille tapahtuisi? Luokka selittää, miksi materiaali on huono, ja ehdottaa parempaa. Parit keksivät yhden hassun esineen lisää.',
    24: 'Silta sormista: Pari rakentaa käsillään sillan, jonka alta kynä mahtuu kulkemaan. Miten sillasta tulee vakaampi? Miten korkeampi? Katsokaa kolmea siltaa ja sanokaa jokaisesta, mikä siinä on kekseliästä.',
    25: 'Puran sen ajatuksissa: Näytä kelloa, saksia tai tuolia. Mitä osia siinä on? Jokainen nimeää yhden osan ja sen työn. Mitä tapahtuisi, jos juuri se osa puuttuisi? Mitään ei irroteta oikeasti.',
    26: 'Mistä se tuli? Sano ruoka, ja luokka kulkee sen matkan takaperin: leipä, jauho, jyvä, pelto. Tehkää sama juustolle ja mehulle. Joka askeleella oppilaat näyttävät yhden työn. Missä kohdassa kone auttoi?',
    27: 'Salainen vihannes: Ajattele vihannesta. Luokka saa kymmenen kysymystä, joihin vastaat kyllä tai ei: ”Kasvaako se maan alla?” Kirjaa kysymykset viivoina taululle. Voittaako luokka vai vihannes? Oppilas ajattelee seuraavan.',
    28: 'Lautasen värit: Sano väri, ja luokka luettelee kasviksia ja marjoja, jotka ovat sen värisiä. Mikä väri saa eniten? Mitä vihreää syntyi viidessätoista sekunnissa? Ruoista ei sanota hyvää eikä pahaa.',
    29: 'Uusi elämä: Näytä tyhjää kenkälaatikkoa tai kuvittele sellainen. Mikä se voisi olla: linnunpönttö, auto, arkisto? Jokainen keksii yhden käytön ja näyttää sen elein. Kerätkää taululle luokan viisi yllättävintä ideaa.',
    30: 'Kuka sammuttaa? Kuvaile kouluaamu, jossa jokin on unohtunut päälle: hana valuu, valo palaa tyhjässä luokassa, ikkuna on auki pakkasella. Luokka napsauttaa sormia joka kerran, kun jotakin kuluu turhaan. Montako kohtaa löytyi?',
    31: 'Kevään merkit: Yksi sanoo kevään merkin, seuraava toistaa sen ja lisää omansa: räystäs tippuu, krookus nousee, polkupyörä kulkee. Kuinka pitkäksi lista kasvaa ennen kuin se katkeaa? Aloittakaa toinen lista kevään äänistä.',
    32: 'Jalkojen laskentaa: Kävele kuin eläin, jolla on kaksi jalkaa, neljä jalkaa tai kuusi. Kuusijalkaiseen tarvitaan kolme oppilasta peräkkäin. Miten jalat liikkuvat yhtä aikaa? Kuka luonnossa liikkuu ilman yhtään jalkaa?',
    33: 'Kukan ja kimalaisen keskustelu: Yksi oppilas on kukka, toinen kimalainen. Mitä he pyytävät toisiltaan? Kukka tarjoaa mettä, kimalainen lupaa kuljetuksen. Kolme paria esittää omansa. Kumpi hyötyi enemmän, vai hyötyivätkö molemmat?',
    34: 'Siemenen keinot: Yksi leijuu, toinen tarttuu hihaan, kolmas putoaa kopsahtaen, neljäs kelluu. Näytä keino, ja luokka tekee samoin. Mikä siemen se voisi olla? Oppilaat keksivät siemenen, jota ei ole vielä olemassa.',
    35: 'Robotti kartalla: Piirrä taululle ruudukko, viisi kertaa viisi, ja siihen aarre. Luokka ohjaa merkkiä: ”Kaksi ruutua pohjoiseen, yksi itään.” Piirrä yksi este, joka pitää kiertää. Kuka löytää lyhimmän reitin?',
    36: 'Koulun tuttu reitti: Kerro matka luokasta ruokalaan sanomatta, minne olet menossa: ”Käännyn vasemmalle, ohitan naulakon.” Luokka kulkee mukana ajatuksissaan ja arvaa perillä. Jos et tunne koulua, oppilas neuvoo sinua.',
    37: 'Retkireppu: Aurinkoinen päivä vai sadepäivä? Sano sää, ja luokka pakkaa näkymättömän repun: hattu, vesipullo, sadetakki, laastari. Jokainen perustelee tavaransa. Mitä kannattaa ottaa joka säällä?',
    38: 'Luonnon kirja: Jokainen on nähnyt tämän vuoden aikana jotakin hienoa luonnossa, vaikka ikkunasta. Anna minuutti aikaa muistella. Halukkaat kertovat yhden virkkeen. Kirjoita taululle vain ensimmäiset sanat. Siitä tulee kirjan sisällysluettelo.',
    early: 'Tutkijan silmä: Valitse luokasta esine sanomatta sitä. Kuvaile: ”Se on kova, sileä ja pienempi kuin kenkä.” Luokka etsii katseellaan. Mikä sana auttoi eniten? Sen jälkeen oppilas valitsee ja kuvailee.',
    middle: 'Joko vai: Sano kaksi vaihtoehtoa: kuuma vai kylmä, nopea vai hidas, kova vai pehmeä. Sano sitten asia, vaikka jääpuikko. Oppilaat osoittavat vasemmalle tai oikealle. Mikä jäi keskelle, eikä sopinut kumpaankaan?',
    late: 'Sanaketju luonnosta: ”Koivu.” Seuraava sana alkaa edellisen viimeisellä kirjaimella: ”Uppotukki.” Kaikki luontoon kuuluva kelpaa. Kun ketju pysähtyy, luokka auttaa. Montako sanaa saatte viidessä minuutissa?',
  },
  social: {
    1: 'Kaikki yhtä aikaa: Laskekaa yhdestä kahteenkymmeneen niin, että joku sanoo aina seuraavan luvun. Jos kaksi puhuu päällekkäin, aloitetaan alusta. Järjestystä ei sovita. Kuinka pitkälle pääsitte? Mikä auttoi kuuntelemaan?',
    2: 'Luokan ennätys: Montako sekuntia kestää, että kaikki seisovat aakkosjärjestyksessä etunimen mukaan? Kukaan ei tönäise, kaikki auttavat. Ottakaa aika ja yrittäkää toisen kerran. Mikä muuttui, kun olitte jo sopineet, miten tehdään?',
    3: 'Outo sääntö: Kolmen minuutin ajan luokassa on voimassa sääntö: ennen kuin puhuu, taputtaa kerran. Jutelkaa sillä tavalla säästä. Oliko sääntö hyvä? Milloin siitä olisi hyötyä? Kumotkaa se yhteisellä päätöksellä.',
    4: 'Äänestys jaloilla: Kumpi on parempi, uiminen vai hiihto? Jokainen kävelee vasemmalle tai oikealle seinälle. Laskekaa molemmat. Kysy yhdeltä kummaltakin puolelta: ”Miksi?” Sen jälkeen saa vaihtaa puolta, jos mieli muuttui.',
    5: 'Kaupungin ääniä: Jokainen miettii yhden työn, jota kaupungissa tehdään, ja sen äänen: harja lakaisee, bussi pysähtyy, kello kilahtaa. Kun osoitat, ääni alkaa. Rakentakaa kokonainen aamu. Mikä hiljeni ensimmäisenä?',
    6: 'Aika kulkee: Olemme kellon viisareita. Sekuntiviisari kävelee nopeasti, minuuttiviisari hiipii, tuntiviisari tuskin liikkuu. Vaihda viisaria taputtamalla. Mitä ehtii tapahtua minuutissa? Entä tunnissa? Entä sadassa vuodessa?',
    7: 'Mitä pojalla oli taskussa? Kerro, että vanhassa kuvassa on poika, jonka tasku pullottaa. Mitä siellä voisi olla? Kerätkää kahdeksan arvausta. Mitkä niistä olivat mahdollisia sata vuotta sitten? Yliviivatkaa mahdottomat yhdessä.',
    8: 'Kolme esinettä jonossa: Piirrä taululle kynttilä, taskulamppu ja kattovalo. Luokka kertoo järjestyksen vanhimmasta uusimpaan. Tehkää sama: kirje, puhelin, viesti. Oppilaat keksivät kolmannen jonon, ja muut järjestävät sen.',
    9: 'Pyykkipäivä: Näytelkää, miten pyykki pestiin ennen konetta: kannetaan vettä, hangataan, huuhdotaan, väännetään, ripustetaan. Montako työvaihetta tuli? Näyttäkää sitten sama nykyään: nappia painetaan kerran. Mihin säästyneen ajan voi käyttää?',
    10: 'Vanhan ajan tunti: Kaikki seisovat pulpetin vieressä. Sano sana, ja luokka toistaa sen yhteen ääneen: kello, taulu, harmoni, kartta. Sitten vastataan yksi kerrallaan nousemalla seisomaan. Mitä tästä tavasta säilyttäisit, mitä et?',
    11: 'Vaihtokauppa: Jokainen piirtää lapulle yhden tavaran. Kolmen minuutin ajan saa kysyä: ”Vaihdatko?” Kumpikin saa sanoa ei. Kuka vaihtoi, kuka piti omansa? Miksi raha tekisi kaupasta helpompaa?',
    12: 'Uutinen menneisyydestä: Lue kuin uutistenlukija: ”Tänään kylään saapui ensimmäinen puhelin.” Mitä ihmiset kysyivät? Oppilaat ovat kyläläisiä, sinä olet toimittaja. Tehkää toinen haastattelu ensimmäisestä polkupyörästä.',
    13: 'Säännöllinen vai yllätys? Sano tapahtuma: ensilumi, lukujärjestyksen matikka, sateenkaari, välitunti. Jos sen tietää etukäteen, luokka nyökkää. Jos ei, kädet lentävät ylös. Mitkä vuoden asioista palaavat joka vuosi?',
    14: 'Kartta ilman kynää: Kuvitelkaa, että Suomen kartta on piirretty selkäänne. Pää on pohjoinen, varpaat etelä, ja itä on oikean käden puolella. Koskekaa Lappia, koskekaa etelärannikkoa. Kummalta puolelta aurinko nousee? (Oikealta, idästä.) Kokeilkaa viittä paikkaa nopeassa tahdissa.',
    15: 'Hyvät uutiset: Kirjoita taululle otsikko Tänään onnistui. Jokainen miettii koulupäivästä jotakin pientä: löysin kynän, jono kulki nopeasti. Viisi halukasta sanoo omansa. Lukekaa lopuksi uutiset yhteen ääneen.',
    16: 'Rakennan talon: Kerro rakennuksesta osa kerrallaan: pyöreä torni, kaksi pitkää ikkunaa, leveät portaat. Oppilaat piirtävät sormella pulpettiin. Miltä talo näytti? Oppilas kuvailee seuraavan, ja sinä piirrät taululle.',
    17: 'Kaava jatkuu: Taputa, napsauta, taputa, napsauta. Luokka jatkaa. Lisää kolmas liike. Oppilas keksii uuden kaavan, joka toistuu. Missä luokassa näkyy kuvio, joka toistuu samalla tavalla? Etsikää neljä.',
    18: 'Tervehdys monella kielellä: Hei, hello, hola, hallo, ciao. Sanokaa jokainen yhdessä ja vilkuttakaa. Kävelkää sitten pulpettien välissä ja tervehtikää ohikulkijoita sillä, joka jäi mieleen. Uusia saa ehdottaa. Ketään ei pyydetä puhumaan omaa kieltään.',
    19: 'Kello seis: Katsokaa seinäkelloa. Arvioikaa silmät alhaalla, milloin minuutti on kulunut, ja nostakaa silloin peukku. Kuka osui lähimmäksi? Tuntuiko minuutti pitkältä vai lyhyeltä? Kokeilkaa samaa kävellen.',
    20: 'Kysymyksiä kenkälaatikosta: Osoita jotakin tavallista, vaikka ovea. Kahden minuutin aikana siitä saa vain kysyä, ei vastata: Kuka teki sen? Mitä se on nähnyt? Mikä oli paras kysymys, johon kukaan ei tiedä vastausta?',
    21: 'Molempia yhtä aikaa: Voiko olla väsynyt ja iloinen? Pieni ja vahva? Hiljainen ja hauska? Luokka nousee, jos se on mahdollista. Keksikää jokaisesta satuhahmo, joka on juuri sellainen. Löytyikö mahdoton pari?',
    22: 'Ystävällisyyden jäljet: Kerro lyhyt tarina: joku nosti pudonneen lapasen aidan päälle. Kuka siitä hyötyi? Tiesikö hän, kuka auttoi? Parit keksivät toisen teon, jota kukaan ei huomaa heti. Kolme paria kertoo.',
    23: 'Kettu ja kurki: Kettu tarjoaa ruoan matalalta lautaselta, kurki korkeasta ruukusta. Kumpikin jää nälkäiseksi. Näytelkää se kahdella vapaaehtoisella. Miten he voisivat syödä yhdessä? Luokka antaa neuvoja, ja loppu näytellään uudestaan.',
    24: 'Eri mieltä kauniisti: ”Olen eri mieltä, koska …” Sanokaa se yhdessä kolmella äänellä: hiljaa, iloisesti, vakavasti. Väitä sitten: ”Kissa on parempi kuin koira.” Kolme oppilasta vastaa sinulle tuolla alulla. Yksi saa sanoa: ”Olen samaa mieltä.”',
    25: 'Mitä säilyttäisin? Kuvitelkaa aikakapseli, joka avataan viidenkymmenen vuoden päästä. Mitä siihen pannaan, jotta tulevat koululaiset ymmärtäisivät meidän luokkaamme? Kuusi tavaraa mahtuu. Kerätkää ehdotukset ja valitkaa yhdessä.',
    26: 'Kuuntelen loppuun: Toinen parista puhuu puoli minuuttia hyvästä kirjasta, leikistä tai säästä. Kaveri kuuntelee eikä keskeytä. Sitten hän kertoo, mitä kuuli. Vaihtakaa osia. Oliko vaikeampaa puhua vai olla hiljaa?',
    27: 'Hinta oikein: Nosta luokan tavara: vihko, pallo, liimapuikko. Paljonko se voisi maksaa uutena? Oppilaat näyttävät eurot sormilla. Mistä oikean hinnan saisi selville? Miksi sama tavara voi maksaa eri kaupoissa eri verran?',
    28: 'Tavara vai palvelu? Sano asia. Jos sen voi panna kassiin, luokka nostaa kuvitteellisen kassin. Jos joku tekee sen, kaikki kumartavat: parturi, omena, bussimatka, kirja. Kuka keksii asian, jossa on kumpaakin?',
    29: 'Myyn sinulle kiven: Keksi mainos aivan tavalliselle kivelle: ”Pysyy paikallaan! Ei tarvitse ruokaa!” Mikä siitä on totta, mikä pelkkää kehua? Parit mainostavat pyyhekumia tai varjoa. Luokka äänestää hauskinta.',
    30: 'Säästöpurkki: Piirrä taululle purkki. Joka taputuksella sinne tulee yksi euro. Montako taputusta tarvitaan, jotta kymmenen euron pallo onnistuu? Välillä joku ostaa jotakin pientä, ja rahaa lähtee. Kauanko tavoite nyt kestää?',
    31: 'Kaupan jono: Kolme on asiakkaita, yksi on myyjä, muut ovat jonossa. Miten jonossa seistään, jotta kaikilla on hyvä olla? Näytelkää ensin huono jono, sitten hyvä. Mitkä kolme asiaa muuttuivat?',
    32: 'Matkalaukku: Lähdemme naapurimaahan. Jokainen sanoo yhden tavaran ja kertoo, mihin sitä tarvitaan matkalla. Laivalla, junassa vai autossa? Kulkekaa ilman ääntä jokaisella kulkuneuvolla. Mikä niistä vie meren yli?',
    33: 'Kahden kielen peli: Sano sana suomeksi, ja luokka arvaa, mikä näistä on sama asia ruotsiksi: hus, bok, sol. Talo, kirja vai aurinko? Mikä oli helppo, mikä yllätti? Sanokaa sanat vielä yhdessä.',
    34: 'Naapurit kartalla: Neljä oppilasta on Suomi, Ruotsi, Norja ja Viro. Muut neuvovat, kuka seisoo missäkin, kun taulun seinä on pohjoinen. Onko jonkun välissä meri? Tarkistakaa kartasta, jos luokassa on sellainen.',
    35: 'Mikä kuuluu maisemaan? Kerro maisemasta: järvi, laituri, mökki, kaislikko, silta. Kun jokin on ihmisen tekemä, luokka taputtaa. Kun se on luonnon tekemä, ollaan hiljaa. Oppilas kertoo seuraavan maiseman.',
    36: 'Lipun värit: Piirrä taululle tyhjä suorakulmio. Mikä lippu siitä tulee? Luokka neuvoo: risti, sen paikka, värit. Tehkää ensin Suomen lippu ja sitten naapurimaan. Mitä samaa Pohjoismaiden lipuissa on?',
    37: 'Aamu toisaalla: Kun meillä on aamu, toisella puolella maapalloa on ilta. Puolet luokasta herää, puolet menee nukkumaan. Vaihtakaa, kun taputat. Mitä kaikki maailman lapset luultavasti tekevät päivän aikana? Kerätkää viisi asiaa.',
    38: 'Viesti tuleville kakkosille: Mitä kakkosluokalle tulevan on hyvä tietää? Jokainen miettii neuvon. Viisi halukasta sanoo omansa, ja sinä kirjoitat ne isolle paperille. Jättäkää paperi omalle opettajalle. Mikä neuvo naurattaa?',
    early: 'Sama ja eri: Kaksi oppilasta tulee taulun eteen. Luokka etsii kolme asiaa, joista he pitävät molemmat, kysymällä vain kyllä- ja ei-kysymyksiä. Ulkonäöstä ei puhuta. Kaksi uutta oppilasta jatkaa.',
    middle: 'Yhteinen piirros: Vedä taululle viiva. Oppilas lisää siihen yhden viivan, seuraava taas yhden. Kukaan ei kerro, mitä suunnittelee. Kymmenen viivan jälkeen antakaa kuvalle nimi. Kenen kuva se on?',
    late: 'Kiertävä päätös: Teille annetaan ylimääräinen vartti. Mitä luokka tekisi? Kerätkää neljä ideaa, yhdistäkää kaksi ja äänestäkää lopuista. Mitä tapahtuu idealle, joka hävisi? Etsikää sille toinen hetki.',
  },
};
// calm endings: [from week, text]
const CLOSE = {
  science: [
    [1, 'Kolme sanaa: Kirjoita taululle tunnin aihe. Jokainen miettii siitä kolme sanaa. Viisi oppilasta lukee omansa rauhallisella äänellä. Mikä sana kuului useimmin? Se jää taululle opettajalle.'],
    [1, 'Kynä nukkuu: Laske kynä pulpetille niin hiljaa, ettei kukaan kuule. Sitten vihko. Sitten kädet. Kuunnelkaa kymmenen sekuntia koulun ääniä. Kuka erotti äänen, joka tuli käytävältä?'],
    [2, 'Väsynyt oksa: Kädet ovat oksia, joille laskeutuu lintuja. Oksat painuvat hitaasti alas. Linnut lähtevät lentoon, ja oksat nousevat taas. Kolme kertaa riittää. Miltä hartiat tuntuvat, sen jokainen tietää itse.'],
    [3, 'Yksi asia ihmetyttää: Jokainen saa lapun tai arkin reunan. Kirjoita siihen kysymys luonnosta. Kerää laput ja lue niistä kolme ilman nimiä. Vastauksia ei tarvita tänään. Jätä pino omalle opettajalle.'],
    [4, 'Jälki hiekassa: Piirrä sormella parin pulpettiin eläimen jäljet. Pari katsoo reittiä ja arvaa, oliko kulkija iso vai pieni. Vaihtakaa. Lopuksi jäljet pyyhitään kämmenellä, ja pöytä on taas tyhjä.'],
    [6, 'Hidas maapallo: Pyöritä kättäsi niin hitaasti, että liike tuskin näkyy. Maapallokin pyörii, vaikka emme huomaa sitä. Kun käsi on kiertänyt kokonaisen kierroksen, laske se syliin.'],
    [9, 'Virheestä viisaaksi: Kuka korjasi tänään jotakin arkissaan? Näyttäkää peukkua korjauksille. Yksi halukas kertoo, mitä hän ensin luuli ja mikä sai hänet vaihtamaan. Kiittäkää häntä taputtamalla kahdella sormella.'],
    [12, 'Lämmin kämmen: Hierokaa kämmeniä vastakkain, kunnes ne lämpenevät. Laskekaa ne poskille tai pöydälle. Hengittäkää kaksi kertaa. Nouskaa sitten vuorotellen, rivi kerrallaan, ja järjestäkää paikka valmiiksi.'],
    [15, 'Sataa ja lakkaa: Sormet ropisevat pulpettiin. Kun laskeudut kyykkyyn, sade heikkenee. Kun nouset, se yltyy. Kyykisty kokonaan, ja on poutaa. Oppilas saa olla sää toisella kerralla.'],
    [18, 'Tietäjän tuoli: Pane tuoli taulun eteen. Kolme halukasta istuutuu siihen vuorotellen ja kertoo asian, jonka oppi tänään. Muut kiittävät: ”Hyvä tietää!” Lopuksi tuolille istuu hiljaisuus, eikä kukaan puhu.'],
    [27, 'Pilvi kulkee: Katsokaa ikkunasta taivasta. Liikkuvatko pilvet? Mihin suuntaan? Jos taivas on tasainen, kuvitelkaa sinne yksi pilvi ja saattakaa se katseella toiselle puolelle. Sen jälkeen sanotaan heipat.'],
  ],
  social: [
    [1, 'Hiljainen viesti: Piirrä sormella ilmaan kirjain. Luokka kirjoittaa samaa ilmaan ja lukee sanan, kun se on valmis: K, I, I, T, O, S. Oppilas kirjoittaa seuraavan lyhyen sanan.'],
    [1, 'Luokka valokuvassa: Asettukaa kuvaan, jossa kaikki ovat rauhassa. Kukaan ei liiku viiteen sekuntiin. Naps! Mitä kuvassa näkyisi, jos joku löytäisi sen sadan vuoden päästä? Kolme vastausta riittää.'],
    [2, 'Tarkka siivous: Valitse mielessäsi luokasta yksi asia, joka ei ole paikallaan, mutta älä sano sitä. Oppilaat siivoavat kaksi minuuttia. Osuiko joku siihen? Kerro lopuksi, mikä se oli.'],
    [3, 'Numerot hiljaa: Näytä sormilla luku, ja luokka näyttää yhtä paljon mutta eri sormilla. Nopeuta ja hidasta. Kun näytät nyrkin, kaikki laskevat kätensä ja istuvat hetken aivan paikallaan.'],
    [4, 'Mistä päätimme? Kerratkaa tunti kahdella kysymyksellä: Mitä mietimme yhdessä? Missä oltiin eri mieltä? Kirjoita vastaukset lapulle omalle opettajalle. Eri mieltä oleminen kuuluu asiaan.'],
    [6, 'Lähettiläs: Yksi oppilas saattaa viestin luokan perältä eteen sanomatta mitään: hän taputtaa kevyesti seuraavan pulpettia. Viimeinen nostaa käden. Onnistuiko se ilman yhtään ääntä? Kokeilkaa toista reittiä.'],
    [8, 'Kiitos tavaralle: Mikä esine auttoi sinua tänään? Kynä, tuoli, viivoitin? Pane se huolellisesti paikalleen ja kiitä sitä mielessäsi. Kaksi oppilasta kertoo valintansa ja sen, miksi juuri se.'],
    [10, 'Vanha kello raksuttaa: Heiluttakaa sormea tik ja tak samaan tahtiin. Kello käy yhä hitaammin, kunnes sen jousi on lopussa. Odottakaa hiljaa, kunnes vedät sen näkymättömällä avaimella uudelleen.'],
    [13, 'Kiertävä hymy: Aloita kierros hymyilemällä jollekulle. Hän antaa hymyn eteenpäin, ja se kulkee luokan läpi. Saa myös nyökätä tai vilkuttaa. Kun se palaa sinulle, tunti on lopussa.'],
    [16, 'Ensi kerralla: Mitä samasta aiheesta voisi tutkia lisää? Pari miettii yhden idean. Kuuntele kolme. Kirjoittakaa paras taululle alkuun: ”Entä jos …” Oma opettaja jatkaa siitä.'],
    [22, 'Kaupunki sammuu: Jokainen on ikkuna, jossa palaa valo. Kosketa pulpettia, ja se ikkuna sammuu: pää laskeutuu käsien päälle. Kun kaupunki on pimeä, odottakaa. Aamu tulee yhdestä taputuksesta.'],
  ],
};
// the text that rested longest, a new one first; so no closing comes back within a few weeks
const plan = (list) => { const last = list.map(() => -99), at = {};
  const take = (w, all) => { let b = -1; list.forEach(([from], i) => { if ((all || from <= w) && (b < 0 || last[i] < last[b])) b = i; }); return b; };
  for (let w = 1; w <= 38; w++) { const i = take(w); last[i] = w; at[w] = list[i][1]; }
  for (const [p, w] of [['early', 5], ['middle', 18], ['late', 34]]) at[p] = at[w];
  return at; };
const PLAN = { science: plan(CLOSE.science), social: plan(CLOSE.social) };
module.exports = (grade, subject, at, key) => (grade !== '2' || !OPEN[subject] ? null : key === 'morning' ? OPEN[subject][at] || null : key === 'closing' ? PLAN[subject][at] || null : null);
module.exports.OPEN = OPEN; module.exports.CLOSE = CLOSE;
