/**
 * fi-lit-3b-valimerkit.js: Finnish 3. luokka, unit 9 (välimerkit). Batch fi-lit-3b, Daily Teaching System, 2026-12-24.
 * Rules after Kielitoimiston ohjepankki: Pilkku; Pilkku rinnasteisten lauseenjäsenten ja luettelon osien välissä; Lainausmerkit ja suora lainaus.
 */
'use strict';

/** what is said, the mark; the frame around a cry says that somebody shouts */
const LOPPU = [
  ['Kirjasto aukeaa kello kymmenen', '.'], ['Lumiukko suli pihalle viikonlopun aikana', '.'], ['Laitoin eväät reppuun jo eilen illalla', '.'], ['Naapurin koira osaa avata portin', '.'], ['Meidän luokassa on kolme akvaariota', '.'], ['Bussi lähti pysäkiltä minuutin myöhässä', '.'], ['Isoäiti neuloo minulle vihreitä lapasia', '.'],
  ['Monelta uimahalli aukeaa', '?'], ['Oletko nähnyt sinistä pipoani', '?'], ['Kuka jätti ikkunan auki', '?'], ['Mahtuuko tähän vielä yksi', '?'], ['Miksi kissa istuu katolla', '?'], ['Kumpi teistä aloittaa pelin', '?'], ['Mihin aikaan juna lähtee', '?'],
  ['Hurraa, me voitimme', '!'], ['Varo, katolta putoaa lunta', '!'], ['Apua, vene vuotaa', '!'], ['Hyi, maito on hapanta', '!'], ['Seis, kengät jäivät eteiseen', '!'], ['Jippii, loma alkoi tänään', '!'], ['Vau, mikä sateenkaari', '!'],
];

/** short stories; the page prints them without capital letters at the start of a sentence and without end marks */
const TARINAT = [
  ['Aamulla koko piha oli valkoinen.', 'Juoksin ulos ilman pipoa.', 'Kuka oli jo ehtinyt tehdä lumiukon?', 'Se nosti minulle hattua!'],
  ['Reppuni tuntui oudon painavalta.', 'Avasin sen hitaasti.', 'Mikä siellä painoi?', 'Kissamme nukkui matematiikan kirjan päällä!'],
  ['Mummolan ullakolla on vanha kello.', 'Se ei ole käynyt vuosiin.', 'Miksi se silti löi juuri kolme kertaa?', 'Me juoksimme portaat alas!'],
  ['Laitoin pannukakun uuniin.', 'Se alkoi paisua.', 'Kuinka suureksi se voi kasvaa?', 'Se työnsi uunin luukun auki!'],
  ['Löysimme rannalta lasipullon.', 'Sen sisällä oli paperi.', 'Kenelle viesti oli kirjoitettu?', 'Löysin siitä oman nimeni!'],
];
const PITKAT = [
  ['Koulun kellarissa asuu hiiri.', 'Se on pieni ja nopea.', 'Se kerää kadonneita kyniä.', 'Oletko sinäkin hukannut kynän?', 'Se on tehnyt niistä jo kokonaisen talon!'],
  ['Lauantaina lähdimme sienimetsään.', 'Kori oli pian täynnä.', 'Missä suunnassa auto oli?', 'Me kuulimme tutun äänen.', 'Naapurin koira oli tullut hakemaan meitä!'],
  ['Uimahallissa oli tänään hiljaista.', 'Harjoittelin sukeltamista.', 'Mikä altaan pohjalla kiilsi?', 'Sukelsin uudelleen.', 'Se oli avain, jota olin etsinyt koko viikon!'],
  ['Meillä on keittiössä uusi robotti.', 'Sen pitäisi vain imuroida.', 'Miksi lattialla on nyt taikinaa?', 'Robotti piippasi iloisesti.', 'Se oli leiponut meille pullaa!'],
  ['Yöllä heräsin kolinaan.', 'Hiivin varovasti ikkunaan.', 'Kuka siellä kulki taskulampun kanssa?', 'Lamppu heilui puolelta toiselle.', 'Siili oli saanut valon piikkeihinsä!'],
];

/** lists: every comma stands between things of the same kind, none before ja, sekä, tai */
const LUETTELO = [
  'Repussa on vihko, penaali, eväät ja vesipullo.', 'Metsässä näimme jäniksen, oravan, tikan ja kaksi hirveä.', 'Voit ottaa puuroa, muroja, leipää tai jogurttia.', 'Orkesterissa soivat viulu, huilu, kitara sekä rummut.', 'Retkelle lähtivät Aino, Leo, Samira ja Onni.', 'Kaupasta puuttuivat maito, juusto, kurkku ja ruisleipä.', 'Pihalla voi hyppiä, juosta, keinua tai pelata palloa.', 'Maalasin aidan sinisellä, vihreällä, punaisella ja oranssilla.', 'Torilla myytiin mansikoita, herneitä, porkkanoita sekä uusia perunoita.', 'Viikonloppuna siivosimme, leivoimme, ulkoilimme ja nukuimme pitkään.', 'Tarvitset saksia, liimaa, lankaa ja kaksi nappia.', 'Kirja oli jännittävä, hauska, pitkä ja surullinen.',
];
/** six lists for each copy of level 1: the number of commas is not the same */
const LASKEPILKUT = [
  ['Viikonloppuna leivoimme, ulkoilimme ja nukuimme pitkään.', 'Pakastimessa on herneitä, marjoja, leipää ja jäätelöä.', 'Tarvitset saksia, liimaa, lankaa, paperia ja kaksi nappia.', 'Retkelle lähtivät Aino, Leo, Samira ja Onni.', 'Maalasin aidan sinisellä, vihreällä, punaisella, keltaisella ja oranssilla.', 'Näytelmässä esiintyvät kettu, pöllö ja kuningatar.'],
  ['Kioskilta saa mehua, hedelmiä, pillejä, lehtiä ja postikortteja.', 'Taikuri veti hatusta huivin, pallon ja kanin.', 'Rannalta löytyi kiviä, simpukoita, köyttä sekä vanha saapas.', 'Joululomalla luistelin, leivoin ja nukuin.', 'Voimme matkustaa junalla, bussilla, laivalla, autolla tai lentokoneella.', 'Kirjoitin kirjeen, taitoin sen, suljin kuoren ja liimasin merkin.'],
  ['Lukujärjestyksessä on liikuntaa, matematiikkaa, musiikkia sekä kuvataidetta.', 'Kissa on pörröinen, utelias ja nopea.', 'Kakkuun tarvitaan munia, sokeria, jauhoja, voita ja leivinjauhetta.', 'Pyykkinarulla roikkuivat paita, pyyhe ja lakana.', 'Torilla myytiin mansikoita, herneitä, porkkanoita sekä uusia perunoita.', 'Metsässä näimme jäniksen, oravan, tikan, ketun ja kaksi hirveä.'],
  ['Eteisessä oli saappaita, luistimia ja yksi suksi.', 'Puistossa kasvaa koivuja, vaahteroita, lehmuksia, pihlajia ja tammia.', 'Lumiukolle etsittiin nenä, silmät, hattu ja harja.', 'Akvaariossa uivat Kulta, Sulo, Raita, Täplä ja Pilkku.', 'Voit ottaa puuroa, leipää tai jogurttia.', 'Lauantaina voimme pelata, piirtää, lukea tai leipoa.'],
  ['Repussa on vihko, penaali, eväät ja vesipullo.', 'Huoneessani on sänky, pöytä, lamppu, hylly sekä iso matto.', 'Orkesterissa soivat viulu, huilu sekä rummut.', 'Kirja oli jännittävä, hauska, pitkä ja surullinen.', 'Kaupasta puuttuivat maito, juusto, kurkku, banaanit ja ruisleipä.', 'Pihalla voi hyppiä, keinua tai pelata palloa.'],
];
/** commas that stand wrong or are missing: what is printed, what is right */
const VIRHEET = [
  ['Pöydällä oli muki, kynä, ja lamppu.', 'Pöydällä oli muki, kynä ja lamppu.'], ['Leivoimme sämpylöitä pullia ja piirakan.', 'Leivoimme sämpylöitä, pullia ja piirakan.'], ['Lähdetkö uimaan, luistelemaan, vai hiihtämään?', 'Lähdetkö uimaan, luistelemaan vai hiihtämään?'], ['Näimme joutsenen, sorsan lokin ja kurjen.', 'Näimme joutsenen, sorsan, lokin ja kurjen.'], ['Hillaa, puolukkaa mustikkaa ja karpaloa kasvaa suolla.', 'Hillaa, puolukkaa, mustikkaa ja karpaloa kasvaa suolla.'], ['Takki, on lämmin, kevyt ja punainen.', 'Takki on lämmin, kevyt ja punainen.'], ['Bändissä soittavat Eero, Mei, sekä Amir.', 'Bändissä soittavat Eero, Mei sekä Amir.'],
];
const PAIKAT = ['kirpputorille', 'eläintarhaan', 'vanhalle ullakolle', 'satamaan', 'torille'];

/** main clause, the word, the clause that follows */
const LAUSE = [
  ['Huomasin', 'että', 'avain oli vielä ovessa'], ['Opettaja kertoi', 'että', 'retki siirtyy perjantaihin'], ['Tiedän', 'että', 'kissa pelkää imuria'],
  ['Jäimme sisälle', 'koska', 'ulkona myrskysi'], ['Juna myöhästyi', 'koska', 'raiteilla oli lunta'], ['Kaivoin esiin sateenvarjon', 'koska', 'taivas tummeni'],
  ['Voit lainata pyörääni', 'jos', 'palautat sen illalla'], ['Kastelen kukat', 'jos', 'multa on kuivaa'], ['Tulemme mukaan', 'jos', 'löydämme luistimet'],
  ['Sytytän lampun', 'kun', 'ilta hämärtyy'], ['Koira haukahti', 'kun', 'ovikello soi'], ['Aloitamme pelin', 'kun', 'kaikki ovat paikalla'],
  ['Puhuin hiljaa', 'jotta', 'vauva ei heräisi'], ['Kirjoitin osoitteen muistiin', 'jotta', 'löytäisin perille'],
  ['Lähdin lenkille', 'vaikka', 'satoi räntää'], ['Kirja jäi kesken', 'vaikka', 'se oli hyvä'],
];
/** four beginnings and four ends: every end fits one beginning only */
const PARIT = [
  [['Aada toivoo', 'että syntymäpäivänä sataa lunta'], ['Laitan villasukat jalkaan', 'koska lattia on kylmä'], ['Puhelin piippaa', 'kun akku on tyhjenemässä'], ['Saat jälkiruokaa', 'jos lautasesi on tyhjä']],
  [['Vahtimestari muistutti', 'että ovi menee lukkoon neljältä'], ['Peruna kannattaa kuoria', 'koska kuori on multainen'], ['Jää alkaa sulaa', 'kun kevätaurinko lämmittää'], ['Otan torkut sohvalla', 'jos silmäni painuvat kiinni']],
  [['Lääkäri sanoi', 'että polvi paranee viikossa'], ['Kuljemme varpaisillamme', 'koska vauva nukkuu'], ['Perunat ovat kypsiä', 'kun haarukka uppoaa niihin'], ['Voimme pelata shakkia', 'jos kaikki nappulat löytyvät']],
  [['Lehdessä kerrottiin', 'että torille rakennetaan luistinrata'], ['Pesen käteni', 'koska maalasin sormiväreillä'], ['Muuttolinnut lähtevät', 'kun syksy tulee'], ['Pannukakku onnistuu', 'jos muistat lisätä munat']],
  [['Huomaan', 'että paitani on väärin päin'], ['Pidän korvista kiinni', 'koska rummut ovat kovaäänisiä'], ['Teatterissa tulee hiljaista', 'kun valot sammuvat'], ['Kompassi auttaa', 'jos eksyt metsässä']],
];
/** the clause first, then the main clause */
const EDESSA = [
  ['Kun sade lakkaa', 'lähdemme ulos'], ['Jos löydät hanskani', 'soita minulle'], ['Vaikka oli myöhä', 'kukaan ei ollut väsynyt'], ['Koska bussi ei tullut', 'kävelimme kotiin'], ['Kun kello soi', 'piha hiljenee'], ['Jos tuulee kovasti', 'emme mene järvelle'], ['Vaikka vesi oli kylmää', 'Onni hyppäsi laiturilta'], ['Koska lunta oli paljon', 'teimme linnan'],
];
/** texts of the hard level: the commas are taken out on the page. Every comma stands between clauses */
const PILKKUTEKSTI = [
  'Olin varma, että olin hukannut kirjastokorttini. Etsin sitä kaikkialta, koska halusin lainata uuden kirjan. Kun avasin edellisen, kortti putosi syliini. Se oli toiminut kirjanmerkkinä, vaikka en muistanut sitä lainkaan.',
  'Kun heräsin, ulkona oli outoa valoa. Pian ymmärsin, että yöllä oli satanut ensilumi. Puin nopeasti, jotta ehtisin ensimmäisenä pihalle. Naapurin Vilja oli silti nopeampi, koska hän oli nukkunut haalari päällä.',
  'Isoisä sanoo, että hänen veneensä osaa itse kotiin. Me nauramme, kun hän kertoo siitä. Viime kesänä nousi sumu, vaikka aamu oli kirkas. Jos vene ei olisi kääntynyt itsestään, olisimme ajaneet karille.',
  'Koska luokan hamsteri oli kadonnut, kukaan ei keskittynyt lukemiseen. Lattialle ripoteltiin jauhoja, jotta jäljet näkyisivät. Kun välitunti loppui, jauhoissa oli pieniä tassunjälkiä. Ne kertoivat, että hamsteri asui nyt karttakaapissa.',
  'Tiesin, että kakku ei ollut valmis. Avasin silti uunin, koska tuoksu oli niin hyvä. Kakku lässähti, kun kylmä ilma pääsi uuniin. Jos teet joskus sokerikakkua, malta odottaa loppuun asti.',
];

/** small conversations: who, the verb, what is said (with its own end mark) */
const KESKUSTELU = [
  { a: 'Välitunnilla', p: 'jalkapallo', r: [['Ida', 'huusi', 'Tule tänne!'], ['Otto', 'kysyi', 'Mitä nyt tapahtui?'], ['Ida', 'sanoi', 'Pallo lensi katolle.'], ['Otto', 'ehdotti', 'Haetaan talonmies.']] },
  { a: 'Metsäpolulla', p: 'mustikka', r: [['Nea', 'kysyi', 'Kuuletko tuon äänen?'], ['Elias', 'kuiskasi', 'Se on varmaan karhu.'], ['Nea', 'nauroi', 'Se on sinun vatsasi!'], ['Elias', 'myönsi', 'Minulla on nälkä.']] },
  { a: 'Kaupassa', p: 'banaani', r: [['Amira', 'kysyi', 'Mitä listassa lukee?'], ['Isä', 'vastasi', 'En saa siitä selvää.'], ['Amira', 'huudahti', 'Sehän on minun piirustukseni!'], ['Isä', 'huokaisi', 'Ostetaan sitten banaaneja.']], vaihto: 'Verbit vastasi ja huokaisi voivat vaihtaa paikkaa.' },
  { a: 'Saunan ovella', p: 'pyyhekumi', r: [['Leevi', 'huusi', 'Löyly on liian kuuma!'], ['Mummo', 'kysyi', 'Istutko sinä ylälauteella?'], ['Leevi', 'vastasi', 'Istun tietenkin.'], ['Mummo', 'neuvoi', 'Tule alemmas.']] },
  { a: 'Kirjastossa', p: 'kirja', r: [['Sanni', 'kuiskasi', 'Tämä kirja on jännittävä.'], ['Oliver', 'kysyi', 'Kuka siinä seikkailee?'], ['Sanni', 'vastasi', 'Yksi hyvin utelias kissa.'], ['Oliver', 'pyysi', 'Lue minullekin!']] },
];
/** a conversation without its marks: the child writes one line right */
const PURA = [['Tule sisään kuiskasi hiiri', '”Tule sisään”, kuiskasi hiiri.'], ['Missä olet ollut kysyi täti', '”Missä olet ollut?” kysyi täti.'], ['Hattu on minun sanoi lumiukko', '”Hattu on minun”, sanoi lumiukko.'], ['Milloin sinä tulit kysyi peikko', '”Milloin sinä tulit?” kysyi peikko.'], ['Nyt lähdetään sanoi kapteeni', '”Nyt lähdetään”, sanoi kapteeni.']];
const PARI = ['kahden etanan kilpajuoksusta', 'papukaijan ja postinkantajan tapaamisesta', 'lapsen ja oman peilikuvan riidasta', 'leipurin ja pullaa pyytävän harakan kaupoista', 'kahden sukan matkasta pesukoneessa'];

/** speakers that are no names: they get a small letter inside a sentence */
const YLEIS = ['Mummo', 'Vahti', 'Opettaja', 'Ukki', 'Kuljettaja', 'Valmentaja', 'Isä', 'Lääkäri', 'Myyjä', 'Veli', 'Tarkastaja', 'Kapteeni', 'Kummitäti', 'Poliisi', 'Naapuri', 'Kokki'];
/** who, verb, what is said. The page builds the two ways of writing it */
const JOHTO = [
  ['Ida', 'sanoi', 'Minä tulen.'], ['Joel', 'kysyi', 'Tuletko sinä?'], ['Mummo', 'vastasi', 'Pullat ovat uunissa.'], ['Vahti', 'huusi', 'Portti sulkeutuu!'], ['Leena', 'kuiskasi', 'Täällä on joku.'], ['Opettaja', 'kysyi', 'Kuka haluaa aloittaa?'], ['Ukki', 'neuvoi', 'Solmi kengännauhat.'], ['Aada', 'huudahti', 'Minä löysin sen!'], ['Kuljettaja', 'ilmoitti', 'Seuraava pysäkki on Tori.'], ['Niko', 'ihmetteli', 'Miksi valo palaa?'], ['Sara', 'ehdotti', 'Tehdään yhdessä maja.'], ['Valmentaja', 'kehui', 'Te pelasitte hienosti.'],
];
/** three wrong ways the page shows beside the right one are built by rule */
const SANOI = [['kuiskasi', 'hyvin hiljaa'], ['huusi', 'kovalla äänellä'], ['kysyi', 'halusi tietää jotakin'], ['mutisi', 'epäselvästi itsekseen'], ['kehui', 'kertoi, että jokin oli hyvää'], ['valitti', 'kertoi, että jokin harmitti'], ['ehdotti', 'antoi idean muille'], ['myönsi', 'sanoi, että niin tosiaan oli']];
/** a plain sentence to turn into speech: «Leo sanoi, että …» is not yet a line of speech */
const TILANNE = ['Kaksi ystävää löytää lumesta avaimen.', 'Lapsi ja aikuinen odottavat myöhässä olevaa bussia.', 'Kissa ja koira katsovat samaa makkaraa.', 'Kaksi pelaajaa on eri mieltä säännöistä.', 'Joku soittaa ovikelloa keskellä leipomista.'];

/** koska / mutta / joten: first part, second part, word. No pair takes another of the three words */
const SIDE = [
  ['Otin sateenvarjon', 'taivas oli synkkä', 'koska'], ['Nauroin ääneen', 'tarina oli niin hassu', 'koska'], ['Myöhästyimme', 'bussi oli rikki', 'koska'], ['Käytän kypärää', 'se suojaa päätä', 'koska'], ['Kasvit nuutuivat', 'kukaan ei kastellut niitä', 'koska'],
  ['Talo on pieni', 'piha on valtava', 'mutta'], ['Minä pidän herneistä', 'Eemeli pitää pavuista', 'mutta'], ['Eilen paistoi aurinko', 'tänään sataa', 'mutta'], ['Kissa on musta', 'koira on valkoinen', 'mutta'], ['Alku oli helppo', 'loppu oli vaikea', 'mutta'],
  ['Hissi oli rikki', 'jouduimme kiipeämään portaita', 'joten'], ['Käteni palelivat', 'laitoin hanskat', 'joten'], ['Maitopurkki oli tyhjä', 'vein sen kierrätykseen', 'joten'], ['Kello oli jo paljon', 'menimme nukkumaan', 'joten'], ['Lunta satoi koko yön', 'pihalla riitti kolattavaa', 'joten'],
];
/** cause and effect: two ways to join them */
const SYY = [
  ['Avain katosi', 'jäimme ulos'], ['Pakkanen kiristyi', 'järvi jäätyi'], ['Olin kipeä', 'jäin kotiin'], ['Pyörästä puhkesi rengas', 'kävelin kouluun'], ['Peli oli jännittävä', 'yleisö nousi seisomaan'], ['Ulkona oli pimeää', 'otin taskulampun'], ['Keittiössä oli remontti', 'söimme eväitä'],
];
/** two sentences with mutta, the same thing with vaikka */
const VAIKKA = [
  ['Satoi, mutta lähdimme retkelle.', 'Vaikka satoi, lähdimme retkelle.'], ['Oli myöhä, mutta kukaan ei nukkunut.', 'Vaikka oli myöhä, kukaan ei nukkunut.'], ['Koe oli vaikea, mutta osasin kaiken.', 'Vaikka koe oli vaikea, osasin kaiken.'], ['Matka oli pitkä, mutta jaksoimme hyvin.', 'Vaikka matka oli pitkä, jaksoimme hyvin.'], ['Kissa on vanha, mutta se leikkii yhä.', 'Vaikka kissa on vanha, se leikkii yhä.'], ['Hyppy pelotti, mutta minä uskalsin.', 'Vaikka hyppy pelotti, minä uskalsin.'], ['Puuro on tavallista, mutta pidän siitä.', 'Vaikka puuro on tavallista, pidän siitä.'],
];
const ALUT = [['Olen iloinen, koska', 'Haluaisin lentää, mutta', 'Uni ei tullut, joten'], ['Lumi on hienoa, koska', 'Leivoin kakun, mutta', 'Rannalla tuuli, joten'], ['Nousin aikaisin, koska', 'Peli oli kiva, mutta', 'Avain oli hukassa, joten'], ['Säästän rahaa, koska', 'Lupasin auttaa, mutta', 'Vatsani kurisi, joten'], ['Kuiskasin, koska', 'Kiipesin puuhun, mutta', 'Ovi oli auki, joten']];

/* more of the same kinds, so that the five copies of a level share no sentence */
LOPPU.push(
  ['Hiihtoloma alkaa ensi maanantaina', '.'], ['Serkkuni asuu saaressa', '.'], ['Mehiläinen istui auringonkukan päällä', '.'], ['Kirjoitin nimeni vihkon kanteen', '.'], ['Takkini on naulakossa oven vieressä', '.'], ['Harjoitukset alkavat tänään kello viisi', '.'], ['Ostimme torilta pussillisen herneitä', '.'], ['Lintulaudalla kävi kaksi talitiaista', '.'],
  ['Mistä tuo savu tulee', '?'], ['Saanko avata paketin nyt', '?'], ['Montako lusikkaa pöydältä puuttuu', '?'], ['Kenen lapaset ovat patterin päällä', '?'], ['Osaatko luistella takaperin', '?'], ['Minne laitoit sakset', '?'], ['Milloin lunta sataa lisää', '?'], ['Onko tämä paikka vapaa', '?'],
  ['Voi ei, lasi meni rikki', '!'], ['Pysähdy heti, auto tulee', '!'], ['Jee, tänään on elokuvailta', '!'], ['Auts, tuo sattui', '!'], ['Hys, vauva nukkuu', '!'], ['Onneksi olkoon, sinä onnistuit', '!'], ['Hui, hämähäkki tipahti olalleni', '!'], ['Älä koske, hella on kuuma', '!'],
);
LUETTELO.push(
  'Pakastimessa on herneitä, marjoja, leipää ja jäätelöä.', 'Akvaariossa uivat Kulta, Sulo, Raita ja Pilkku.', 'Joululomalla luistelin, luin, leivoin ja nukuin.', 'Voimme matkustaa junalla, bussilla, laivalla tai autolla.', 'Huoneessani on sänky, pöytä, lamppu sekä iso matto.', 'Kakkuun tarvitaan munia, sokeria, jauhoja ja leivinjauhetta.', 'Puistossa kasvaa koivuja, vaahteroita, lehmuksia ja tammia.', 'Taikuri veti hatusta huivin, pallon, kellon ja kanin.', 'Lauantaina voimme pelata, piirtää, lukea tai leipoa.', 'Lumiukolle etsittiin nenä, silmät, hattu ja harja.', 'Rannalta löytyi kiviä, simpukoita, köyttä sekä vanha saapas.', 'Pyykkinarulla roikkuivat paita, sukat, pyyhe ja lakana.', 'Kissa on harmaa, pörröinen, utelias ja nopea.', 'Näytelmässä esiintyvät kettu, pöllö, hiiri ja kuningatar.', 'Kioskilta saa mehua, hedelmiä, pillejä ja postikortteja.', 'Eteisessä oli saappaita, reppuja, luistimia ja yksi suksi.', 'Kirjoitin kirjeen, taitoin sen, suljin kuoren ja liimasin merkin.', 'Lukujärjestyksessä on liikuntaa, matematiikkaa, musiikkia sekä kuvataidetta.',
);
VIRHEET.push(
  ['Tarvitsen teippiä pahvia, narua ja sakset.', 'Tarvitsen teippiä, pahvia, narua ja sakset.'], ['Ruokana on keittoa, leipää, ja salaattia.', 'Ruokana on keittoa, leipää ja salaattia.'], ['Haluatko, mehua, maitoa vai vettä?', 'Haluatko mehua, maitoa vai vettä?'], ['Pihalla juoksivat koira kissa ja kaksi lasta.', 'Pihalla juoksivat koira, kissa ja kaksi lasta.'], ['Lomalla uin, kalastin luin ja leikin.', 'Lomalla uin, kalastin, luin ja leikin.'], ['Laatikossa on nauloja, ruuveja, sekä vasara.', 'Laatikossa on nauloja, ruuveja sekä vasara.'], ['Peikko on vihreä karvainen, hidas ja kiltti.', 'Peikko on vihreä, karvainen, hidas ja kiltti.'], ['Kuorossa laulavat, Ilona, Hassan, Venla ja Topi.', 'Kuorossa laulavat Ilona, Hassan, Venla ja Topi.'], ['Voit soittaa, kirjoittaa, tai tulla käymään.', 'Voit soittaa, kirjoittaa tai tulla käymään.'], ['Keräsimme käpyjä oksia, lehtiä ja kiviä.', 'Keräsimme käpyjä, oksia, lehtiä ja kiviä.'], ['Satamassa näkyi veneitä, laivoja lokkeja ja nosturi.', 'Satamassa näkyi veneitä, laivoja, lokkeja ja nosturi.'], ['Repusta löytyi, banaani, sukka ja kolme kynää.', 'Repusta löytyi banaani, sukka ja kolme kynää.'], ['Museossa oli kärryjä, kelkkoja, ja vanha auto.', 'Museossa oli kärryjä, kelkkoja ja vanha auto.'],
);
LAUSE.push(
  ['Uskon', 'että', 'huomenna paistaa aurinko'], ['Näen', 'että', 'olet leikannut hiuksesi'], ['Muistin yhtäkkiä', 'että', 'tänään on uintipäivä'], ['Ovessa lukee', 'että', 'kauppa on suljettu'], ['Toivon', 'että', 'saan kirjeen'], ['Kuulin', 'että', 'teille tulee koiranpentu'], ['Isä lupasi', 'että', 'paistamme lettuja'],
  ['Käytän villasukkia', 'koska', 'lattia on viileä'], ['Kissa hermostui', 'koska', 'imuri pauhasi'], ['Hymyilen', 'koska', 'sain hampaani irti'], ['Uimaranta oli tyhjä', 'koska', 'vesi oli hyistä'], ['Säästän rahaa', 'koska', 'haluan oman rummun'], ['Kakku lässähti', 'koska', 'avasin uunin liian aikaisin'], ['Kävelemme hitaasti', 'koska', 'tie on jäinen'],
  ['Soita minulle', 'jos', 'myöhästyt'], ['Voimme luistella', 'jos', 'jää on paksua'],
  ['Oravat piiloutuvat', 'kun', 'haukka lentää yli'], ['Kaikki hiljenevät', 'kun', 'opettaja nostaa käden'], ['Valot syttyvät', 'kun', 'astut huoneeseen'], ['Harjaan hampaat', 'kun', 'olen syönyt'], ['Tuoksu leviää taloon', 'kun', 'pulla paistuu'], ['Laivan torvi soi', 'kun', 'laiva lähtee'], ['Lehdet muuttuvat keltaisiksi', 'kun', 'syksy tulee'],
);
EDESSA.push(['Kun bussi pysähtyi', 'ovet avautuivat'], ['Jos juot kaakaota', 'kaada minullekin']);
JOHTO.push(
  ['Pilvi', 'kertoi', 'Muutamme keväällä.'], ['Lääkäri', 'kysyi', 'Mihin sinua sattuu?'], ['Myyjä', 'sanoi', 'Omenat ovat tarjouksessa.'], ['Veli', 'mutisi', 'En minä nuku.'], ['Tarkastaja', 'pyysi', 'Näyttäkää liput.'], ['Emil', 'huusi', 'Maali!'], ['Kapteeni', 'kysyi', 'Näkyykö majakka?'], ['Kummitäti', 'lupasi', 'Tulen katsomaan peliä.'], ['Hanna', 'valitti', 'Kenkä hiertää.'], ['Poliisi', 'neuvoi', 'Käytä heijastinta.'], ['Naapuri', 'kysyi', 'Kenen pallo tämä on?'], ['Mei', 'riemuitsi', 'Koulu on ohi!'], ['Kokki', 'ilmoitti', 'Ruoka on valmista.'],
);
SANOI.push(['kiljaisi', 'kimeällä äänellä'], ['lupasi', 'sanoi varmasti tekevänsä jotakin'], ['pyysi', 'halusi, että toinen tekisi jotakin'], ['varoitti', 'kertoi vaarasta'], ['kiitti', 'oli iloinen toisen avusta'], ['keskeytti', 'alkoi puhua toisen päälle'], ['toisti', 'sanoi saman asian uudelleen']);
SIDE.push(
  ['Kuiskasin', 'en halunnut herättää vauvaa', 'koska'], ['Jäin kotiin', 'minulla oli kuumetta', 'koska'], ['Pesin kädet', 'ne olivat aivan mudassa', 'koska'], ['Lintu lensi pois', 'se säikähti kissaa', 'koska'], ['Valitsin tämän kirjan', 'siinä on lohikäärme', 'koska'],
  ['Kakku näytti hienolta', 'se maistui suolalta', 'mutta'], ['Etsin avainta tunnin', 'en löytänyt sitä', 'mutta'], ['Isosisko on nopea', 'minä olen nopeampi', 'mutta'], ['Järvi on lähellä', 'meri on kaukana', 'mutta'], ['Puhelin soi', 'kukaan ei vastannut', 'mutta'],
  ['Pallo puhkesi', 'peli loppui kesken', 'joten'], ['Kaikki tuolit olivat varattuja', 'istuimme lattialla', 'joten'], ['Satoi kaatamalla', 'ottelu siirrettiin huomiseen', 'joten'], ['Yöllä oli pakkasta', 'lätäköt jäätyivät', 'joten'], ['Olin valvonut myöhään', 'haukottelin koko aamun', 'joten'],
);
SYY.push(['Lunta tuli paljon', 'rakensimme linnan'], ['Herätyskello ei soinut', 'nukuin pommiin'], ['Lettutaikina loppui', 'teimme sitä lisää']);
VAIKKA.push(['Kirja on paksu, mutta luin sen nopeasti.', 'Vaikka kirja on paksu, luin sen nopeasti.'], ['Vesi oli kylmää, mutta menimme uimaan.', 'Vaikka vesi oli kylmää, menimme uimaan.'], ['Koira on pieni, mutta se haukkuu kovaa.', 'Vaikka koira on pieni, se haukkuu kovaa.']);

module.exports = { YLEIS, LASKEPILKUT, LOPPU, TARINAT, PITKAT, LUETTELO, VIRHEET, PAIKAT, LAUSE, PARIT, EDESSA, PILKKUTEKSTI, KESKUSTELU, PURA, PARI, JOHTO, SANOI, TILANNE, SIDE, SYY, VAIKKA, ALUT };
