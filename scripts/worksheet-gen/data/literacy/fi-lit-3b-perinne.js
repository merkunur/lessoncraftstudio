/**
 * fi-lit-3b-perinne.js: Finnish 3. luokka, unit 10 (Kalevala, loitsu, sananlaskut, arvoitukset, kansanlaulu, runon kieli). Batch fi-lit-3b, 2026-12-24.
 * The tales are told anew after the runot named (Kalevala 1849, Project Gutenberg 7000); the spell lines are printed as they stand there.
 * Proverbs and sayings with their meanings: Kielitoimiston sanakirja. Song: Kanteletar 1840 (Project Gutenberg 7078). The poems are our own.
 */
'use strict';

/** t title, p picture, r runo, os four parts of the tale, jono the order, kys questions [q, right, [wrong]], sa keywords for the retelling */
const TARINA = [
  { t: 'Sampo syntyy', r: '10. runo', miksi: 1,
    os: ['Pohjolassa asui mahtava emäntä Louhi. Hän halusi sammon, ihmeellisen myllyn, jollaista kukaan ei ollut nähnyt. Seppä Ilmarinen lupasi yrittää.',
      'Ilmarinen heitti ahjoon joutsenen sulan, maitoa, ohranjyvän ja kesäistä lampaanvillaa. Tuulet puhalsivat tulta kolme päivää.',
      'Ahjosta nousi kaunis jousi, sitten vene, hieho ja aura. Mikään niistä ei ollut hyvä, joten seppä rikkoi ne ja jatkoi työtä.',
      'Viimein tulesta kasvoi sampo. Yksi laita jauhoi jauhoja, toinen suolaa ja kolmas rahaa. Louhi vei sammon kivimäkeen yhdeksän lukon taakse.'],
    jono: ['Louhi haluaa ihmeellisen myllyn.', 'Ilmarinen panee ahjoon neljä ainetta.', 'Ahjosta tulee esineitä, jotka eivät kelpaa.', 'Sampo valmistuu ja alkaa jauhaa.', 'Louhi piilottaa sammon lukkojen taakse.'],
    kys: [['Kuka takoi sammon?', 'Ilmarinen', ['Louhi', 'Väinämöinen']], ['Mitä sampo jauhoi?', 'jauhoja, suolaa ja rahaa', ['hunajaa, voita ja jauhoja', 'kultaa, hopeaa ja suolaa']], ['Miksi seppä rikkoi veneen?', 'Se ei ollut hyvä.', ['Se oli liian pieni.', 'Louhi käski rikkoa sen.']], ['Minne Louhi vei sammon?', 'kivimäkeen', ['meren rannalle', 'sepän pajaan']]] },
  { t: 'Hauen leukaluusta soitin', r: '40. runo',
    os: ['Väinämöinen, Ilmarinen ja Lemminkäinen purjehtivat kohti Pohjolaa. He aikoivat hakea sammon. Yhtäkkiä vene pysähtyi keskellä vettä.',
      'Vene ei ollut kivellä eikä karilla. Se oli tarttunut jättiläishauen hartioihin! Väinämöinen sai kalan ylös miekallaan.',
      'Hauki keitettiin ja syötiin yhdessä. Rannalle jäi suuri leukaluu. Mitä siitä voisi tehdä, mietti Väinämöinen.',
      'Hän teki leukaluusta kanteleen. Hauen hampaista tuli naulat kielille. Kun Väinämöinen soitti, metsän eläimet, linnut ja kalat tulivat kuuntelemaan.'],
    jono: ['Kolme miestä purjehtii kohti Pohjolaa.', 'Vene tarttuu suureen haukeen.', 'Hauki keitetään ja syödään.', 'Leukaluusta syntyy kantele.', 'Eläimet kokoontuvat kuulemaan soittoa.'],
    kys: [['Miksi vene pysähtyi?', 'Se osui haukeen.', ['Se osui kiveen.', 'Tuuli lakkasi.']], ['Mistä kantele tehtiin?', 'hauen leukaluusta', ['veneen laudasta', 'hirven sarvesta']], ['Mistä tehtiin naulat kielille?', 'hauen hampaista', ['raudasta', 'männyn kävyistä']], ['Ketkä tulivat kuuntelemaan?', 'eläimet', ['sotilaat', 'tähdet']]] },
  { t: 'Uni Pohjolassa', r: '42. runo',
    os: ['Kolme ystävää saapui Pohjolaan. He pyysivät puolta sammosta. Louhi suuttui ja kutsui paikalle koko väkensä.',
      'Silloin Väinämöinen otti kanteleen ja alkoi soittaa. Soitto oli niin suloinen, että kaikki vaipuivat uneen, Louhikin.',
      'Sampo oli kivimäessä yhdeksän lukon takana. Ilmarinen voiteli lukot ja saranat voilla, etteivät ne narisisi.',
      'Ovet aukesivat hiljaa. Sampo oli juurtunut maahan, joten Lemminkäinen kynti juuret irti vahvan härän avulla. Sitten sampo kannettiin veneeseen.'],
    jono: ['Louhi suuttuu vieraille.', 'Väinämöinen soittaa kaikki uneen.', 'Ilmarinen voitelee lukot voilla.', 'Lemminkäinen kyntää juuret irti.', 'Sampo kannetaan veneeseen.'],
    kys: [['Millä Väinämöinen sai väen nukkumaan?', 'soitolla', ['unijuomalla', 'sadulla']], ['Miksi lukot voideltiin?', 'Ne eivät saaneet narista.', ['Ne olivat ruostuneet pois.', 'Ne haluttiin kiiltäviksi.']], ['Kuka irrotti sammon juuret?', 'Lemminkäinen', ['Ilmarinen', 'Louhi']], ['Missä sampo oli?', 'kivimäessä', ['veneessä', 'järven pohjassa']]] },
  { t: 'Sammon palaset', r: '43. runo',
    os: ['Sampo oli veneessä, ja matka kotiin alkoi. Pohjolassa Louhi heräsi ja huomasi, että kivimäki oli tyhjä.',
      'Louhi muuttui valtavaksi kokoksi eli kotkaksi ja lensi veneen perään. Se tarttui sampoon yhdellä sormellaan.',
      'Sampo putosi mereen ja särkyi. Isot palat upposivat pohjaan. Siksi meressä riittää aarteita.',
      'Pienet palat ajautuivat rannalle. Väinämöinen ilahtui ja vei ne niemen päähän. Hän uskoi, että niistä kasvaa ohraa, ruista ja onnea koko maalle.'],
    jono: ['Louhi huomaa, että sampo on poissa.', 'Louhi lentää kokkona veneen perään.', 'Sampo putoaa mereen ja särkyy.', 'Pienet palat ajautuvat rannalle.', 'Väinämöinen vie palat niemen päähän.'],
    kys: [['Mikä Louhista tuli?', 'kotka', ['hylje', 'tuuli']], ['Mitä sammolle tapahtui?', 'Se putosi mereen.', ['Se paloi poroksi.', 'Se jäi kivimäkeen.']], ['Minne pienet palat joutuivat?', 'rannalle', ['Pohjolaan', 'pilviin']], ['Mitä Väinämöinen uskoi palojen tuovan?', 'viljaa ja onnea', ['tuulta ja sadetta', 'kultaa ja hopeaa']]] },
  { t: 'Itkevän koivun kantele', r: '44. runo',
    os: ['Väinämöisen hauenluinen kantele oli pudonnut mereen. Hän haravoi pohjaa pitkään, mutta soitinta ei löytynyt.',
      'Surullisena hän käveli kotiin päin. Metsän reunassa hän kuuli itkua. Siellä itki koivu, jonka lehdet talvi aina vei.',
      '”Kohta sinä itket ilosta”, sanoi Väinämöinen. Hän veisti koivusta uuden kanteleen koko pitkän kesäpäivän.',
      'Kieliksi hän pyysi nuorelta neidolta hiuksia. Neito antoi niitä mielellään. Kun kantele soi, koivukin iloitsi, ja vuoret kaikuivat.'],
    jono: ['Vanha kantele katoaa mereen.', 'Väinämöinen kuulee koivun itkevän.', 'Hän veistää koivusta uuden soittimen.', 'Neito antaa hiuksiaan kieliksi.', 'Koivu iloitsee, kun kantele soi.'],
    kys: [['Miksi Väinämöinen oli surullinen?', 'Hänen kanteleensa katosi.', ['Hänen veneensä upposi.', 'Hän oli eksynyt metsään.']], ['Kuka itki metsän reunassa?', 'koivu', ['neito', 'susi']], ['Mistä kielet tehtiin?', 'neidon hiuksista', ['lampaan villasta', 'koivun oksista']], ['Kauanko kanteleen veistäminen kesti?', 'yhden kesäpäivän', ['yhden viikon', 'koko talven']]] },
];
/** who is who: name, who, what the person does in the tales */
const KUKA = [['Väinämöinen', 'vanha viisas mies, joka soittaa kanteletta'], ['Ilmarinen', 'seppä, joka takoo sammon'], ['Louhi', 'Pohjolan emäntä, joka haluaa sammon itselleen'], ['Lemminkäinen', 'matkalle lähtevä nuori seikkailija'], ['Elias Lönnrot', 'mies, joka kokosi runoista kirjan']];
const TIETO = 'Kalevala on kirja, joka kertoo vanhoja tarinoita runoina. Ihmiset lauloivat runoja ulkomuistista. Moni laulaja asui Karjalassa. Elias Lönnrot kirjoitti runot muistiin ja kokosi niistä kirjan. Se ilmestyi vuonna 1835. Kalevalan päivää vietetään 28. helmikuuta.';

/** lines of a spell as they stand in the Kalevala; so = the words that begin alike, line by line; va = old words */
const LOITSU = [
  { t: 'Pakkaselle', r: '30. runo', saa: 'Pakkasta pyydettiin olemaan paleltamatta ihmistä.', x: ['Elä kylmä kynsiäni,', 'vaai varpahuisiani', 'eläkä koske korviani,', 'elä päätäni palele!'], so: ['kylmä – kynsiäni', 'vaai – varpahuisiani', 'koske – korviani', 'päätäni – palele'], va: [['elä', 'älä'], ['vaai', 'vaadi']], tois: 'elä' },
  { t: 'Mehiläiselle', r: '15. runo', saa: 'Mehiläistä pyydettiin tuomaan mettä, jolla haavat paranevat.', x: ['Mehiläinen, meiän lintu,', 'metsän kukkien kuningas!', 'Lähe nyt mettä noutamahan,', 'simoa tavottamahan'], so: ['Mehiläinen – meiän', 'kukkien – kuningas', 'nyt – noutamahan'], va: [['meiän', 'meidän'], ['lähe', 'lähde']], kaks: 1 },
  { t: 'Sateelle', r: '2. runo', saa: 'Sadetta pyydettiin pellolle, jotta vilja kasvaisi.', x: ['Vihmo vettä taivosesta,', 'mettä pilvistä pirota', 'orahille nouseville,', 'touoille tohiseville!'], so: ['Vihmo – vettä', 'pilvistä – pirota', 'touoille – tohiseville'], va: [['vihmo', 'sada hiljaa'], ['taivosesta', 'taivaalta']] },
  { t: 'Mehiläisen siiville', r: '15. runo', saa: 'Mehiläistä pyydettiin kantamaan kukista lääkettä.', x: ['Kasta siipesi simassa,', 'sulkasi sulassa meessä,', 'tuo simoa siivessäsi,', 'kanna mettä kaapussasi'], so: ['siipesi – simassa', 'sulkasi – sulassa', 'simoa – siivessäsi', 'kanna – kaapussasi'], va: [['meessä', 'medessä'], ['simassa', 'hunajassa']] },
  { t: 'Verelle', r: '9. runo', saa: 'Veren käskettiin lakata vuotamasta, kun jollakin oli haava.', x: ['Veri, seiso kuni seinä,', 'asu, hurme, kuni aita,', 'kuin miekka meressä seiso,', 'saraheinä sammalessa'], so: ['seiso – seinä', 'asu – aita', 'miekka – meressä', 'saraheinä – sammalessa'], va: [['kuni', 'kuin'], ['hurme', 'veri']] },
];
const LOITSUPULMA = ['joka vie hikan pois', 'joka löytää kadonneen lapasen', 'joka tuo hyvän luistelukelin', 'joka saa pikkuhiljaa unen tulemaan', 'joka karkottaa hyttyset'];
const LOITSUSANAT = [['hikka', 'hopeinen', 'hypi', 'huku', 'heinikkoon'], ['lapanen', 'löydy', 'lennä', 'lumesta', 'luokseni'], ['jää', 'järven', 'jäädy', 'joutuin', 'juhlaan'], ['uni', 'ujo', 'uivele', 'untuvainen', 'uuteen'], ['hyttynen', 'häivy', 'hiljaa', 'hurise', 'hämärään']];
const LOITSUALUT = [['Lennä, lennä', 'lumihiutale'], ['Tule, tuuli', 'tänne'], ['Paista, päivä', 'pihalleni'], ['Hiljaa, hiljaa', 'hiipii'], ['Käy, käy', 'kettu']];

/** proverb, its meaning, two wrong meanings, a situation it fits */
const SANANLASKU = [
  ['Ei oppi ojaan kaada.', 'Oppimisesta on aina hyötyä.', ['Oppiminen on vaarallista.', 'Ulkona ei voi oppia.'], 'Ukki aloittaa ranskan kielen kurssin 75-vuotiaana.'],
  ['Hiljaa hyvä tulee.', 'Rauhassa tehden onnistuu parhaiten.', ['Hyvä ihminen ei puhu paljon.', 'Kaikki hyvä on hidasta ja tylsää.'], 'Leea ompelee pehmolelua monta viikkoa. Siitä tulee hieno.'],
  ['Rohkea rokan syö.', 'Se, joka uskaltaa yrittää, voi onnistua.', ['Rohkeat syövät enemmän kuin muut.', 'Keittoa ei saa jättää lautaselle.'], 'Oskari kysyy, saako hän kokeilla nosturia. Hän saa!'],
  ['Moni kakku päältä kaunis.', 'Hieno ulkokuori voi pettää.', ['Kakku pitää aina koristella.', 'Kaunis kakku maistuu parhaalta.'], 'Kiiltävä uusi taskulamppu hajoaa ensimmäisenä iltana.'],
  ['Parempi myöhään kuin ei milloinkaan.', 'Asia kannattaa tehdä, vaikka se viivästyi.', ['Aina kannattaa tulla myöhässä.', 'Illalla kaikki sujuu paremmin.'], 'Mira palauttaa kirjan, joka on ollut lainassa vuoden.'],
  ['Työ tekijäänsä neuvoo.', 'Työn oppii, kun sitä tekee.', ['Työssä tarvitaan aina ohjekirja.', 'Muiden pitää neuvoa tekijää.'], 'Kun Samu on tehnyt kymmenen lettua, ne onnistuvat jo.'],
  ['Mitä useampi kokki, sen huonompi soppa.', 'Liian monta tekijää sotkee työn.', ['Hyvä keitto vaatii monta kokkia.', 'Kokit eivät pidä keitosta.'], 'Viisi lasta rakentaa yhtä lintulautaa eri ohjeilla.'],
  ['Joka kuuseen kurkottaa, se katajaan kapsahtaa.', 'Liian suuria tavoitteleva voi pettyä.', ['Kuuseen ei saa koskaan kiivetä.', 'Kataja on kuusta korkeampi puu.'], 'Joku aikoo oppia kaikki taikatemput yhdessä illassa.'],
  ['Kun kissa on poissa, hiiret hyppivät pöydällä.', 'Ilman valvontaa sääntöjä rikotaan.', ['Hiiret ovat hyviä hyppääjiä.', 'Kissa kannattaa päästää ulos.'], 'Heti kun opettaja lähtee luokasta, alkaa hirveä meteli.'],
];
/** saying, meaning, two wrong (word for word), a sentence that uses it */
const SANONTA = [
  ['ottaa jalat alleen', 'lähteä pakoon', ['istua jalkojen päällä', 'ostaa uudet kengät'], 'Kun ampiainen ilmestyi, Joona ___.', 'otti jalat alleen'],
  ['nukkua kuin tukki', 'nukkua sikeästi', ['nukkua metsässä', 'nukkua kovalla alustalla'], 'Uintipäivän jälkeen Inka ___.', 'nukkui kuin tukki'],
  ['olla kuin kala vedessä', 'olla kuin kotonaan', ['olla läpimärkä', 'olla aivan hiljaa'], 'Näyttämöllä Emil ___.', 'on kuin kala vedessä'],
  ['vetää herne nenään', 'suuttua pienestä', ['pelleillä ruokapöydässä', 'saada nuha'], 'Kun Veera hävisi pelin, hän ___.', 'veti herneen nenään'],
  ['panna hihat heilumaan', 'ryhtyä ripeästi töihin', ['tanssia villisti', 'heiluttaa hyvästiksi'], 'Kello on jo paljon. Nyt ___!', 'pannaan hihat heilumaan'],
  ['heittää pyyhe kehään', 'antaa periksi', ['siivota kylpyhuone', 'mennä uimaan'], 'Palapeli on vaikea, mutta emme ___.', 'heitä pyyhettä kehään'],
  ['nostaa kissa pöydälle', 'ottaa vaikea asia puheeksi', ['ruokkia lemmikki', 'päästää kissa makuupaikalle'], 'Riita ei lopu itsestään. Meidän pitää ___.', 'nostaa kissa pöydälle'],
  ['leijailla pilvissä', 'olla haaveissaan', ['lentää lentokoneella', 'katsella taivasta'], 'Aamos ei kuule kysymystä. Hän ___.', 'leijailee pilvissä'],
  ['helppo nakki', 'helppo tehtävä', ['maukas makkara', 'pieni välipala'], 'Osasin kaikki sanat. Koe oli ___!', 'helppo nakki'],
];
/** what a drawer would draw, taking the words literally */
const KUVAPARI = ['perhosia vatsassa', 'sormi suussa', 'pää pilvissä', 'kieli solmussa', 'silmät selässä'];

/** riddles that play with a word of two meanings */
const ARVOITUS = [
  ['Mikä kuusi ei kasva metsässä?', 'luku kuusi'], ['Millä kielellä ei voi puhua?', 'kitaran kielellä'], ['Mikä kurkku ei sovi salaattiin?', 'kipeä kurkku'], ['Mikä tuli ei polta?', 'se, joka tuli ovesta sisään'], ['Mitä lakkaa ei voi syödä?', 'kynsilakkaa'], ['Mikä vuori ei kohoa korkealle?', 'takin vuori'], ['Mikä selkä ei koskaan väsy?', 'järven selkä'], ['Mikä korva ei kuule mitään?', 'kattilan korva'], ['Mikä jalka ei kävele?', 'pöydän jalka'], ['Mitkä hampaat eivät tarvitse hammasharjaa?', 'sahan hampaat'],
];
/** two meanings of one word: [word, meaning, meaning] */
const KAKSOIS = [['kuusi', 'puu', 'luku'], ['kieli', 'osa suuta', 'suomi tai ruotsi'], ['kurkku', 'vihannes', 'osa kaulaa'], ['lakka', 'suolla kasvava marja', 'kiiltävä pinta'], ['selkä', 'osa vartaloa', 'järven avoin osa'], ['vuori', 'korkea mäki', 'takin sisäkangas'], ['tuli', 'nuotion liekki', 'saapui'], ['keksi', 'pieni leivonnainen', 'sai idean'], ['voi', 'leivän päälle siveltävä', 'pystyy tekemään']];
/** an animal hides inside the word */
const PIILO = [['mustikka', 'tikka'], ['kapina', 'apina'], ['lakana', 'kana'], ['lasikaappi', 'sika'], ['ruokala', 'kala'], ['kyynel', 'kyy'], ['haitari', 'hai'], ['kilohinta', 'lohi'], ['vesikauha', 'sika']];
const PALIN = ['saippuakauppias', 'innostunut sonni', 'ajaja', 'sadas', 'syys', 'aha', 'isi', 'ette', 'emme', 'niin'];
const EIPALIN = ['kukko', 'peippo', 'ananas', 'sininen', 'toissa', 'rannalla', 'talo', 'uusi', 'suuri', 'nainen'];
const HOKEMA = ['Mustan kissan paksut posket.', 'Vesihiisi sihisi hississä.', 'Yksikseskös yskiskelet, itsekseskös itkeskelet?', 'Appilan pappilan apupapin papupata pankolla kiehuu ja kuohuu.', 'Kokko, kokoa kokoon koko kokko!'];

/**
 * three songs of the Kanteletar (1840), as printed there (Project Gutenberg 7078); no author is known.
 *   LAULU    «Kultani kukkuu kaukana»: song 7 of the newer songs in the foreword; three stanzas, the lines end in riimi
 *   KETJU    first book, song 214; the same lines in Wikiaineisto and in E. Fieandt's Ilvola (Project Gutenberg 75830)
 *   AKKA     first book, song 236, the first four stanzas; the same in Ilvola
 * s = the stanzas; sa = the old words; so = answers whose words begin alike
 */
const LAULU = { t: 'Kultani kukkuu kaukana', s: [
  ['Kultani kukkuu, kaukana kukkuu,', 'Saiman rannalla ruikuttaa;', 'ei ole ruuhta rannalla,', 'joka minun kultani kannattaa.'],
  ['Kotka se lenteli taivahan alla,', 'sorsa se souteli aalloilla;', 'kulta on Saiman rannalla,', 'lähteä ei tohi tuulelta.'],
  ['Tuuli on tuima ja ankarat aallot,', 'ruuhet on rannalla pienoiset;', 'ruuhet on rannalla pienoiset;', 'kultani sormet on hienoiset.']] };
const KETJU = { t: 'Ken söi kesävoin?', s: [['Ken söi kesävoin? –', 'Kissa söi kesävoin.', 'Missä kissa? – Aitan alla.', 'Missä aitta? – Maahan kaatui.', 'Missä maa? – Vetehen vieri.', 'Missä vesi? – Härkä särpi.', 'Missä härkä? – Niityllä.', 'Missä niitty? – Viikate vilahti.', 'Missä viikate? – Kannon päässä.', 'Missä kanto? – Toukka kaivoi.', 'Missä toukka? – Kukko nokki.', 'Missä kukko? – Kuusosessa.', 'Missä kuusi? – Kirves kaatoi.', 'Missä kirves? – Seinän alla.', 'Millä sieltä saatanehe?', 'Haapaisilla halkosilla,', 'korennoilla koivuisilla.']],
  sa: [['ken', 'kuka'], ['vetehen', 'veteen'], ['särpi', 'joi ryystäen'], ['korento', 'pitkä kantotanko']], so: ['Aitan alla', 'Vetehen vieri', 'Viikate vilahti'], nro: 214 };
const AKKA = { t: 'Meni akka metsään', s: [['Meni akka metsään,', 'pukki tuli vastaan:', '”Mene pukki kotiin!” –', 'Ei pukki mennytkään.'], ['Meni akka metsään,', 'tukki tuli vastaan:', '”Lyöpä tukki pukkii! –', 'Pukki ei mene kotiin.”', 'Eipä tukki lyönytkään.'], ['Meni akka metsään,', 'tuli tuli vastaan:', '”Polta tuli tukki! –', 'Tukki ei lyö pukkii,', 'pukki ei mene kotiin.” –', 'Ei tuli polttanutkaan.'], ['Meni akka metsään,', 'vesi tuli vastaan:', '”Sammuta vesi tuli! –', 'Tuli ei polta tukkii,', 'tukki ei lyö pukkii,', 'pukki ei mene kotiin.” –', 'Ei vesi sammuttanutkaan.']],
  sa: [['akka', 'vanha nainen'], ['pukki', 'urosvuohi'], ['tukki', 'kaadetun puun runko'], ['pukkii', 'pukkia'], ['tukkii', 'tukkia']], nro: 236 };
const LAULUSANAT = [['kulta', 'rakas ihminen'], ['ruuhi', 'pieni, tasapohjainen vene'], ['ruikuttaa', 'valittaa'], ['tuima', 'kova, ankara'], ['ei tohi', 'ei uskalla'], ['taivahan', 'taivaan'], ['hienoiset', 'hennot'], ['Saima', 'Saimaa, suuri järvi']];

/** our own poems: riimi pairs, a line that comes back, one vertaus with kuin */
const RUNO = [
  { t: 'Ensilumi', p: 'lumihiutale', x: ['Hiljaa, hiljaa lunta sataa,', 'peittää pihaa, peittää rataa.', 'Hiljaa, hiljaa sataa lunta,', 'koko kylä näkee unta.', '', 'Auto on kuin iso pulla,', 'nyt saa talvi meille tulla!', 'Hiljaa, hiljaa lunta sataa,', 'vanha bussi tietä mataa.'], r: [['sataa', 'rataa', 'mataa'], ['lunta', 'unta'], ['pulla', 'tulla']], tois: 'Hiljaa, hiljaa', v: 'Auto on kuin iso pulla', mis: ['auto', 'pulla'], miksi: 'Molemmat ovat pyöreitä ja pehmeän näköisiä.', vv: ['Molemmat ovat kuumia.', 'Molemmat liikkuvat nopeasti eteenpäin tiellä.'] },
  { t: 'Kevätpuro', p: 'puro', x: ['Puro kuplii, puro soi,', 'mitä kaikkea se toi:', 'kaarnaveneen, kävyn, lehden,', 'mutkikasta matkaa tehden.', '', 'Vesi on kuin varsa nuori,', 'eikä estä sitä vuori.', 'Puro kuplii, puro soi,', 'yöllä vielä ilakoi.'], r: [['soi', 'toi', 'ilakoi'], ['lehden', 'tehden'], ['nuori', 'vuori']], tois: 'Puro kuplii, puro soi', v: 'Vesi on kuin varsa nuori', mis: ['vesi', 'varsa'], miksi: 'Molemmat hyppivät vauhdikkaasti eteenpäin.', vv: ['Molemmat syövät heinää.', 'Molemmat ovat väriltään sinisiä.'] },
  { t: 'Sadepäivä', p: 'sateenvarjo', x: ['Ropi ropi, ropi rop,', 'sade hyppii: hop, hop, hop!', 'Kumisaappaat, sadetakki,', 'päässä vanha kalalakki.', '', 'Lätäkkö on kuin peili suuri,', 'taivas putosi siihen juuri.', 'Ropi ropi, ropi rop,', 'minä hyppään: hop, hop, hop!'], r: [['rop', 'hop'], ['sadetakki', 'kalalakki'], ['suuri', 'juuri']], tois: 'Ropi ropi, ropi rop', v: 'Lätäkkö on kuin peili suuri', mis: ['lätäkkö', 'peili'], miksi: 'Molemmat heijastavat kuvan.', vv: ['Molemmat roikkuvat seinällä.', 'Molemmat ovat aivan kuivia.'] },
  { t: 'Yökissa', p: 'kissa', x: ['Yö on tumma, yö on hiljaa,', 'kissa kulkee pitkin viljaa.', 'Silmät ovat kuin lamput kaksi,', 'pelto muuttuu kirkkaammaksi.', '', 'Yö on tumma, yö on hiljaa,', 'tuuli silittelee viljaa.', 'Aamulla jo kukko kiekuu,', 'kissa riippumatossa liekuu.'], r: [['hiljaa', 'viljaa'], ['kaksi', 'kirkkaammaksi'], ['kiekuu', 'liekuu']], tois: 'Yö on tumma, yö on hiljaa', v: 'Silmät ovat kuin lamput kaksi', mis: ['silmät', 'lamput'], miksi: 'Molemmat loistavat pimeässä.', vv: ['Molemmat ovat hiljaa.', 'Molemmat kasvavat pellolla.'] },
  { t: 'Junassa', p: 'juna', x: ['Juna kulkee, juna kiitää,', 'varis vieressä vielä liitää.', 'Juna on kuin pitkä mato,', 'ohi vilahtaa jo lato.', '', 'Juna kulkee, juna soittaa,', 'tahtoo koko pimeän voittaa.', 'Asemalla valo palaa,', 'joku odottaa meitä salaa.'], r: [['kiitää', 'liitää'], ['mato', 'lato'], ['soittaa', 'voittaa'], ['palaa', 'salaa']], tois: 'Juna kulkee', v: 'Juna on kuin pitkä mato', mis: ['juna', 'mato'], miksi: 'Molemmat ovat pitkiä ja kapeita.', vv: ['Molemmat asuvat maan alla kolossa.', 'Molemmat ovat hyvin hitaita.'] },
];
const VERTAUS = [['hiljainen kuin', 'hiiri'], ['kevyt kuin', 'höyhen'], ['ahkera kuin', 'muurahainen'], ['kirkas kuin', 'tähti'], ['liukas kuin', 'saippua'], ['hidas kuin', 'etana'], ['kova kuin', 'kivi'], ['ovela kuin', 'kettu'], ['pehmeä kuin', 'untuva']];
const RIIMIT = [['kala', 'pala, ala, sala'], ['tuuli', 'huuli, kuuli, luuli'], ['yö', 'työ, vyö, syö, lyö'], ['kassi', 'tassi, passi, massi'], ['hiiri', 'piiri, viiri'], ['sukka', 'kukka, tukka, hukka'], ['kuu', 'puu, suu, luu'], ['talo', 'valo, salo, palo'], ['maa', 'saa, jaa'], ['kivi', 'rivi'], ['pallo', 'kallo']];

/* more of the same kinds, so that the five copies of a level share nothing */
SANANLASKU.push(
  ['Oma tupa, oma lupa.', 'Omassa kodissaan saa päättää itse.', ['Jokaisella pitää olla oma huone.', 'Tupaan ei saa kutsua vieraita ilman lupalappua.'], 'Kun täti sai oman asunnon, hän maalasi seinät oransseiksi.'],
  ['Vahinko ei tule kello kaulassa.', 'Onnettomuutta ei voi arvata etukäteen.', ['Kelloa ei saa ripustaa kaulaan.', 'Vahinkoja sattuu vain öisin.'], 'Milo kaatoi maitolasin, juuri kun kaikki oli valmista.'],
  ['Vierivä kivi ei sammaloidu.', 'Ahkerasti liikkuva pysyy virkeänä.', ['Kivien päälle kasvaa aina sammalta.', 'Paikallaan pysyminen on viisainta.'], 'Naapurin Kerttu on 80-vuotias ja pyöräilee joka päivä.'],
  ['Lopussa kiitos seisoo.', 'Työstä kiitetään, kun se on valmis.', ['Kiittäessä pitää aina seistä.', 'Kaikki loppuu joskus.'], 'Vasta kun viimeinenkin tuoli oli paikallaan, rehtori kehui järjestäjiä.'],
  ['Hyvin suunniteltu on puoliksi tehty.', 'Huolellinen suunnitelma helpottaa työtä.', ['Puolet työstä voi jättää tekemättä.', 'Suunnitella pitää kaksi kertaa.'], 'Sofia piirsi ensin majan kuvan. Rakentaminen sujui nopeasti.'],
  ['Puhuminen on hopeaa, vaikeneminen kultaa.', 'Joskus on viisainta olla hiljaa.', ['Puhumalla voi rikastua.', 'Kulta on kalliimpaa kuin hopea.'], 'Aaro tietää yllätysjuhlista, mutta ei paljasta mitään.'],
  ['Poissa silmistä, poissa mielestä.', 'Asian unohtaa, kun sitä ei näe.', ['Silmät kiinni on vaikea ajatella.', 'Kadonneita tavaroita ei kannata etsiä.'], 'Kun palapeli siirrettiin kaappiin, kukaan ei enää muistanut sitä.'],
  ['Kertaus on opintojen äiti.', 'Asia jää mieleen, kun sen käy läpi monta kertaa.', ['Äidin pitää auttaa läksyissä.', 'Sama asia opetetaan vain kerran.'], 'Vilma lukee kertotaulun joka ilta. Nyt hän osaa sen.'],
  ['Aamun torkku, illan virkku.', 'Se, joka nukkuu pitkään, valvoo myöhään.', ['Aamulla ollaan aina iloisia.', 'Kaikkien pitää nukkua päiväunet.'], 'Kasper nousi vasta kymmeneltä, eikä uni tule vielä yhdeltätoista.'],
  ['Ei savua ilman tulta.', 'Huhussa on usein jotakin totta.', ['Nuotio täytyy aina sammuttaa.', 'Savu on vaarallisempaa kuin tuli.'], 'Kaikki puhuivat uudesta uimahallista. Pian se rakennettiinkin.'],
  ['Parempi pyy pivossa kuin kymmenen oksalla.', 'Varma pieni hyöty on parempi kuin epävarma suuri.', ['Lintuja kannattaa katsella kotona.', 'Kymmenen on parempi luku kuin yksi.'], 'Nuutti ottaa varman mehulipun eikä osallistu arvontaan.'],
  ['Ahkeruus kovankin onnen voittaa.', 'Sinnikäs työ auttaa huonon onnen yli.', ['Onnekkaan ei tarvitse tehdä työtä.', 'Ahkera voittaa aina arpajaisissa.'], 'Lumi kaatoi majan kahdesti. Lapset korjasivat sen joka kerta.'],
);
SANONTA.push(
  ['olla pihalla kuin lumiukko', 'olla ymmärtämättä mitään', ['palella talvella', 'seistä ulkona'], 'En lukenut ohjetta, joten ___.', 'olin pihalla kuin lumiukko'],
  ['puhua läpiä päähänsä', 'puhua höpsöjä', ['puhua hattu päässä', 'huutaa seinän läpi'], 'Lehmät eivät osaa lentää. Taidat ___!', 'puhua läpiä päähäsi'],
  ['kiertää kuin kissa kuumaa puuroa', 'vältellä asian sanomista', ['jäähdyttää ruokaa ikkunalla', 'kävellä pöydän ympäri'], 'Kerro suoraan, mitä haluat, äläkä ___.', 'kierrä kuin kissa kuumaa puuroa'],
  ['panna pillit pussiin', 'lopettaa työ', ['kattaa juhlapöytä', 'ostaa mehua'], 'Kaikki on valmista. Nyt voimme ___.', 'panna pillit pussiin'],
  ['pitää peukkuja', 'toivoa toiselle onnea', ['lämmittää käsiä', 'pyytää kyytiä tien reunassa'], 'Huomenna on ottelusi. Lupaan ___!', 'pitää peukkuja'],
  ['mennä yli hilseen', 'olla liian vaikea ymmärtää', ['lentää pään yläpuolella', 'pestä hiukset'], 'Ohje oli kummallinen. Se ___.', 'meni yli hilseen'],
  ['sataa kuin saavista kaataen', 'sataa rankasti', ['kastella kukkia ämpäristä', 'kaataa vesi lattialle'], 'Ota sadetakki mukaan, sillä ulkona ___.', 'sataa kuin saavista kaataen'],
);
ARVOITUS.push(
  ['Mikä hiiri ei syö juustoa?', 'tietokoneen hiiri'], ['Mikä lehti ei kasva puussa?', 'sanomalehti'], ['Mikä tähti ei loista taivaalla?', 'meritähti'], ['Mikä kansi ei sovi kattilaan?', 'laivan kansi'], ['Mikä silmä ei näe?', 'neulan silmä'], ['Mikä kello ei kerro aikaa?', 'sinikello'], ['Mikä nenä ei haista mitään?', 'niemennenä'], ['Mikä suu ei syö?', 'joen suu'], ['Mikä pää ei ajattele?', 'narun pää'], ['Mikä lakki ei lämmitä korvia?', 'sienen lakki'], ['Missä verkossa ei ui kaloja?', 'tietoverkossa'], ['Mikä kuori ei sovi perunalle?', 'kirjekuori'], ['Mikä kuu ei näy taivaalla?', 'tammikuu'], ['Mikä karhu ei murise?', 'pehmokarhu'], ['Mistä lasista ei voi juoda?', 'ikkunalasista'],
);
KAKSOIS.push(['palaa', 'on tulessa', 'tulee takaisin'], ['hiiri', 'pieni jyrsijä', 'tietokoneen laite'], ['lehti', 'puun tai kukan osa', 'uutisia täynnä oleva luettava'], ['kansi', 'kirjan päällys', 'laivan ulkolattia'], ['tähti', 'valopiste yötaivaalla', 'kuuluisa esiintyjä'], ['verkko', 'kalastajan pyydys', 'internet'], ['kuori', 'kirjeen päällys', 'banaanin pinta']);
PIILO.push(['etikka', 'tikka'], ['kurkistaa', 'kurki'], ['fossiili', 'siili'], ['tahma', 'ahma'], ['pankissa', 'kissa'], ['hirviö', 'hirvi'], ['vankka', 'ankka'], ['tuntematon', 'mato'], ['erottaa', 'rotta'], ['kilinä', 'kili'], ['vasara', 'vasa'], ['kirpputori', 'kirppu'], ['haukkaus', 'haukka'], ['kanava', 'kana'], ['kahmalo', 'ahma'], ['remu', 'emu']);
PALIN.push('alla', 'anna', 'otto', 'utu', 'olo', 'ele', 'tööt', 'piip', 'oho', 'pop');
EIPALIN.push('kello', 'talvi', 'alku', 'ennen', 'tutti', 'sanoa', 'lapa', 'iso', 'eilen', 'onni');
VERTAUS.push(['puhdas kuin', 'pulmunen']);

module.exports = { TARINA, KUKA, TIETO, LOITSU, LOITSUPULMA, LOITSUSANAT, LOITSUALUT, SANANLASKU, SANONTA, KUVAPARI, ARVOITUS, KAKSOIS, PIILO, PALIN, EIPALIN, HOKEMA, LAULU, KETJU, AKKA, LAULUSANAT, RUNO, VERTAUS, RIIMIT };
