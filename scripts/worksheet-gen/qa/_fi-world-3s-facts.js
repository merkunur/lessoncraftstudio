/**
 * _fi-world-3s-facts.js: the answers of batch fi-world-3s, read one by one by the author, apart from the banks of the pages. FACTS: page > kind and heading >
 * item > right answer(s) by | and the wrong options that were read after ~ ; SEQ: the true order of a list to number; PLACE: where a thing lies in its drawing.
 * What a copy must give itself (charts, tables, maps with a grid) is worked out by _fi-world-3s-laske.js.
 */
'use strict';
const FACTS = {
  'G3-083': {
    'sort|Saako metsässä tehdä näin ilman lupaa? Rastita.': {
      'hiihtää metsän läpi': 'saa',
      'onkia laiturin vieressä matoilla': 'saa',
      'katkoa oksia elävästä puusta': 'ei saa',
      'poimia kissankelloja': 'saa',
      'siirtää linnunpesä': 'ei saa',
      'poimia mustikoita': 'saa',
      'tallata kasvavaa viljaa': 'ei saa',
      'tehdä nuotio kysymättä lupaa': 'ei saa',
      'ajaa mopolla polulla': 'ei saa',
      'kerätä sieniä': 'saa',
      'kävellä naapurin pihan läpi': 'ei saa',
      'yöpyä teltassa kaukana taloista': 'saa',
    },
    'tf|Oikein vai väärin? Rastita.': {
      'Kiven päälle saa tehdä nuotion ilman lupaa.': 'väärin',
      'Metsäpalovaroituksen aikana ei saa tehdä avotulta.': 'oikein',
      'Marjoja saa poimia myös toisen metsästä.': 'oikein',
      'Kansallispuistossa on omat sääntönsä.': 'oikein',
      'Metsän marjat kuuluvat metsän omistajalle.': 'väärin',
      'Linnun munia saa kerätä.': 'väärin',
      'Omat roskat viedään metsästä kotiin.': 'oikein',
      'Onkiminen on sallittua jokaiselle.': 'oikein',
      'Metsässä saa kaataa pienen puun.': 'väärin',
      'Teltan saa pystyttää naapurin pihalle.': 'väärin',
      'Koira on keväällä metsässä kytkettynä.': 'oikein',
      'Rauhoitettua kukkaa ei saa poimia.': 'oikein',
      'Teltta kuuluu kauas taloista.': 'oikein',
      'Oikaiseminen kylvetyn pellon yli on sallittua kesällä.': 'väärin',
      'Nuotioon ei tarvita lupaa, jos se on pieni.': 'väärin',
      'Metsästä saa ottaa sammalta ilman lupaa.': 'väärin',
      'Pyörällä saa ajaa metsäpolulla.': 'oikein',
      'Lintua saa häiritä, jos kuva onnistuu.': 'väärin',
      'Jokaisenoikeudet koskevat myös turisteja.': 'oikein',
    },
    'ask': {
      'Polku kulkee talon pihan ohi. Mitä teet?': 'kierrän pihan kaukaa~istun evästauolle pihan keinuun/oikaisen nopeasti pihan läpi',
      'On toukokuu, ja koirasi haluaisi juosta metsässä. Mitä teet?': 'pidän koiran hihnassa~annan koiran juosta vain polulla/päästän koiran irti, jos se on kiltti',
      'Haluat paistaa makkaraa metsässä. Et tiedä, kuka metsän omistaa. Mitä teet?': 'syön eväät ilman tulta~teen nuotion, jos kukaan ei näe/teen pienen nuotion kiven päälle',
      'Löydät linnunpesän, jossa on munia. Mitä teet?': 'lähden hiljaa pois~otan yhden munan muistoksi/siirrän pesän turvalliseen paikkaan',
      'Löydät hyvän mustikkapaikan. Kuka saa poimia siitä?': 'kuka tahansa~vain metsän omistaja/vain se, joka ehti ensin',
    },
  },
  'G3-048': {
    'tf|Oikein vai väärin? Rastita.': {
      'Lappuun kirjoitetaan päivä.': 'oikein',
      'Nokkonen kerätään käsineet kädessä.': 'oikein',
      'Lappuun riittää kasvin väri.': 'väärin',
      'Kuiva kasvi säilyy pitkään.': 'oikein',
      'Kasvi prässätään märässä paperissa.': 'väärin',
      'Kaikki paikan kasvit kerätään pois.': 'väärin',
      'Rauhoitettua kasvia ei saa kerätä.': 'oikein',
      'Kasvi on valmis samana iltana.': 'väärin',
      'Paperi imee kasvista vettä.': 'oikein',
      'Kasvi kiinnitetään vihkoon tuoreena ja märkänä.': 'väärin',
    },
    'ask': {
      'Paikassa kasvaa vain yksi harvinainen kukka. Mitä teet?': 'otan siitä valokuvan~kaivan sen kotipihaan/otan sen ennen muita',
      'Et ole varma kasvin nimestä. Mitä teet?': 'vertaan sitä kasvikirjan kuvaan~jätän koko lapun tekemättä/kirjoitan lappuun nimen, joka on tutuin',
      'Kasvi homehtui prässissä. Mitä teet ensi kerralla toisin?': 'vaihdan paperin useammin~kastelen kasvin ennen prässiä/panen kasvin muovipussiin',
      'Miksi kasvin päälle pannaan kirjoja?': 'Kasvi kuivuu litteäksi.~Kasvi kasvaa vielä lisää./Lehdet pysyvät pehmeinä.',
      'Miksi lappuun kirjoitetaan paikka?': 'Siitä näkee, missä laji kasvaa.~Lappu ei silloin irtoa vihosta./Siitä näkee, kuinka vanha kasvi on.',
    },
  },
  'G3-213': {
    'match|Mitkä tuntomerkit sopivat kasviin? Yhdistä.': {
      'sinivuokko #blasippa': 'sininen kevätkukka, lehdessä kolme liuskaa',
      'siankärsämö #pflanze-schafgarbe': 'lehdet kuin sulkia, pieniä vaaleita kukkia',
      'päivänkakkara #pflanze-margerite': 'valkoiset laitakukat, keltainen keskus',
      'heinäratamo #pflanze-spitzwegerich': 'pitkät kapeat lehdet, ruskea tähkä',
      'voikukka #pflanze-loewenzahn': 'keltainen kukka, lehdissä isot hampaat',
      'niittyleinikki #pflanze-hahnenfuss': 'viisi kiiltävää keltaista terälehteä',
      'puna-apila #pflanze-rotklee': 'punertava pallo, kolme lehdykkää',
      'kissankello #fi3sx-oblaaklokke': 'sininen kellon muotoinen kukka',
    },
    'tf|Oikein vai väärin? Rastita.': {
      'Puna-apilan kukinto näyttää kellolta.': 'väärin',
      'Voikukan kukka on keltainen.': 'oikein',
      'Päivänkakkaran keskus on sininen.': 'väärin',
      'Voikukan lehti on pyöreä ja sileä.': 'väärin',
      'Kissankellon kukka on sininen.': 'oikein',
      'Tuntematonta kasvia kannattaa maistaa.': 'väärin',
      'Jokainen keltainen kukka on voikukka.': 'väärin',
      'Apilan lehdessä on yleensä kolme lehdykkää.': 'oikein',
      'Niittyleinikillä on viisi terälehteä.': 'oikein',
      'Lehden muoto auttaa tunnistamaan kasvin.': 'oikein',
    },
    'cell|Kulje kaavaa pitkin. Mikä kasvi se on?': {
      'Kukka on sininen ja kellon muotoinen. – kasvin nimi': 'kissankello',
      'Kukka ei ole keltainen. Lehdessä ei ole kolmea lehdykkää, eikä kukka ole kellon muotoinen. – kasvin nimi': 'päivänkakkara',
      'Lehdessä on kolme lehdykkää. Kukinto on punertava. – kasvin nimi': 'puna-apila',
      'Kukka on keltainen. Lehdissä on isot hampaat. – kasvin nimi': 'voikukka',
      'Kukka on keltainen. Lehdissä ei ole isoja hampaita. – kasvin nimi': 'niittyleinikki',
      'Lehdessä on kolme lehdykkää. Kukinto on valkoinen. – kasvin nimi': 'valkoapila',
    },
    'ask': {
      'Miksi kasvia ei tunnisteta vain värin avulla?': 'Moni kukka on samanvärinen.~Kukan väriä ei näe kaukaa./Väri kertoo vain kasvin iän.',
      'Kasvi ei sovi mihinkään kaavan kohtaan. Mitä se kertoo?': 'Laji puuttuu kaavasta.~Kaava pitää lukea lopusta alkuun./Kasvi on sairas.',
      'Kukinto on jo kuihtunut. Mistä tunnistat puna-apilan?': 'kolmesta lehdykästä~kellon muotoisesta kukasta/keltaisesta keskuksesta',
      'Kaksi kasvia on keltaisia. Mitä tutkit seuraavaksi?': 'lehtien muotoa~sitä, kumman löysit ensin/sitä, kumpi on kauniimpi',
      'Miksi kaava kysyy vain yhtä asiaa kerrallaan?': 'Silloin on helppo valita kyllä tai ei.~Silloin kaava mahtuu yhdelle sivulle./Silloin kaikki kasvit saavat saman nimen.',
    },
  },
  'G3-713': {
    'art|Nuoli tarkoittaa: joutuu syödyksi. Kirjoita puuttuva nimi.': {
      'Nuoli tarkoittaa: joutuu syödyksi. Kirjoita puuttuva nimi.': 'huuhkaja|ilves|kettu|koivunlehti|metsäjänis|metsämyyrä|talitiainen|toukka',
    },
    'match|Mitä se syö? Yhdistä.': {
      'rupikonna #padda': 'matoja, etanoita ja kovakuoriaisia',
      'käpytikka #fi3sx-xkapytikka': 'käpyjen siemeniä ja toukkia kuoren alta',
      'ilves #gaupe': 'jäniksiä ja metsäkauriita',
      'orava #ekorre': 'kuusen siemeniä ja sieniä',
      'kastemato #insects and bugs/worm': 'maahan pudonneita lehtiä',
      'talitiainen #talgoxe': 'siemeniä lintulaudalta ja toukkia lehdiltä',
      'metsämyyrä #fi3s-ox3-sork': 'mustikanvarpuja ja marjoja',
      'metsäjänis #hare': 'koivun ja pajun oksia talvella',
    },
    'tf|Oikein vai väärin? Rastita.': {
      'Ravintoketju alkaa kasvista.': 'oikein',
      'Kettu syö sekä myyriä että marjoja.': 'oikein',
      'Metsässä jokainen laji syö vain yhtä lajia.': 'väärin',
      'Mustikka syö metsämyyriä.': 'väärin',
      'Jänis on kasvinsyöjä.': 'oikein',
      'Kastemato syö muita matoja.': 'väärin',
      'Moni peto syö useaa eri lajia.': 'oikein',
      'Pudonneet lehdet jäävät maahan ikuisesti.': 'väärin',
      'Ilves elää pelkillä marjoilla.': 'väärin',
      'Sienet hajottavat kuolleita lehtiä.': 'oikein',
      'Verkko kestää paremmin, kun lajeja on monta.': 'oikein',
      'Peto voi syödä sekä myyriä että lintuja.': 'oikein',
      'Ravintoketju alkaa pedosta.': 'väärin',
      'Sieni on kasvi ja käyttää auringon valoa.': 'väärin',
      'Hajottajat palauttavat ravinteet maahan.': 'oikein',
      'Yhden lajin katoaminen ei vaikuta muihin.': 'väärin',
    },
    'cell|Etsi vastaus taulukosta.': {
      'Ketkä kaksi syövät myyriä? – vastaus': 'kettu ja huuhkaja',
      'Kuka syö sekä kasveja että eläimiä? – vastaus': 'kettu',
      'Ketkä kolme syövät jäniksiä? – vastaus': 'kettu, huuhkaja ja ilves',
      'Kuka syö kauriita? – vastaus': 'ilves',
    },
    'ask': {
      'Mustikka ei tee marjoja kylmän kevään jälkeen. Kuka huomaa sen ensin?': 'metsämyyrä~ilves, joka metsästää jäniksiä/toukka koivussa',
      'Jänisten määrä pienenee paljon. Kenen on vaikeampi löytää ruokaa?': 'ilveksen~kastemadon/talitiaisen',
      'Kaikki sienet ja kastemadot katoavat. Mitä tapahtuu?': 'Kuolleita lehtiä kertyy maahan.~Maahan tulee enemmän ravinteita./Metsässä ei muutu mitään.',
      'Metsämyyriä on yhtenä vuonna hyvin paljon. Kuka hyötyy siitä?': 'huuhkaja~kastemato/mustikka',
    },
  },
  'G3-084': {
    'match|Milloin ja minkä värisenä sen löytää? Yhdistä.': {
      'kantarelli #kantarell': 'heinä–lokakuussa, keltainen sieni',
      'vadelma #fruits/raspberry': 'heinä–elokuussa, vaaleanpunainen',
      'puolukka #fi3s-ox2-lingon': 'syyskuussa kuivassa metsässä, punainen',
      'ahomansikka #fi3s-ox2-smultron': 'kesä–heinäkuussa, pieni ja punainen',
      'herkkutatti #karljohan': 'elo–syyskuussa, ruskea lakki',
      'mustikka #blabarsris': 'heinä–elokuussa, sininen',
      'karpalo #karpalo': 'myöhään syksyllä suolla, tummanpunainen',
      'lakka #fi3s-ox2-hjortron': 'heinäkuun lopulla, oranssinkeltainen',
    },
    'tf|Oikein vai väärin? Rastita.': {
      'Jos etana syö sientä, sieni sopii varmasti ihmisellekin.': 'väärin',
      'Mustikat kypsyvät toukokuussa.': 'väärin',
      'Raaka marja on makeampi kuin kypsä.': 'väärin',
      'Tuttu sienikirja auttaa tunnistamaan.': 'oikein',
      'Kantarellit kasvavat vain keväällä.': 'väärin',
      'Ilmava kori sopii sienille paremmin kuin muovipussi.': 'oikein',
      'Linnut syövät metsän marjoja talvellakin.': 'oikein',
      'Kaikki punaiset marjat voi syödä.': 'väärin',
      'Suolla kasvaa lakkoja.': 'oikein',
      'Puolukka kypsyy myöhemmin kuin mustikka.': 'oikein',
      'Iso sieni on varmasti syötävä.': 'väärin',
      'Marjanpoimija voi käyttää jokaisenoikeutta.': 'oikein',
      'Myrkyllistä sientä ei saa syötäväksi keittämällä.': 'oikein',
      'Lakka on suolla kasvava sieni.': 'väärin',
      'Sää ei vaikuta marjojen kypsymiseen.': 'väärin',
      'Kypsä puolukka on kokonaan punainen.': 'oikein',
      'Marjapaikka voi antaa satoa monta vuotta.': 'oikein',
      'Sieni kasvaa valon avulla niin kuin puu.': 'väärin',
    },
    'cell|Etsi vastaus taulukosta.': {
      'Mikä marja kypsyy ensimmäisenä? – vastaus': 'ahomansikka',
      'Milloin lakka on kypsä? – vastaus': 'heinäkuun lopulla',
      'Mitä voi löytää vielä lokakuussa? – vastaus': 'kantarelli',
      'Mikä marja kypsyy viimeisenä? – vastaus': 'puolukka',
    },
    'sort|Riittääkö metsästä muillekin, kun teet näin? Rastita.': {
      'kerätä vain sieniä, jotka tuntee varmasti': 'hyvä tapa',
      'kiskoa varvut juurineen irti': 'huono tapa',
      'peittää sienen paikan sammalella': 'hyvä tapa',
      'kerätä sieniä muovipussiin kahdeksi viikoksi': 'huono tapa',
      'jättää osan marjoista linnuille': 'hyvä tapa',
      'viedä eväsroskat kotiin': 'hyvä tapa',
      'jättää raa’at marjat kasvamaan': 'hyvä tapa',
      'potkia tuntemattomat sienet rikki': 'huono tapa',
      'ajaa autolla marjapaikalle metsän läpi': 'huono tapa',
      'ottaa vain sen, minkä jaksaa puhdistaa': 'hyvä tapa',
      'maistaa outoa marjaa': 'huono tapa',
      'poimia puolukat elokuun alussa vihreinä': 'huono tapa',
      'ravistaa kaikki marjat maahan': 'huono tapa',
    },
    'cell|Perhe poimi 6 litraa mustikoita. Laske, kuinka paljon jää pakastettavaksi.': {
      '2 litraa – jäi pakastettavaksi': '3 litraa',
    },
    'cell|Perhe poimi 8 litraa mustikoita. Laske, kuinka paljon jää pakastettavaksi.': {
      '3 litraa – jäi pakastettavaksi': '4 litraa',
    },
    'cell|Perhe poimi 5 litraa mustikoita. Laske, kuinka paljon jää pakastettavaksi.': {
      '1 litra – jäi pakastettavaksi': '2 litraa',
    },
    'cell|Perhe poimi 9 litraa mustikoita. Laske, kuinka paljon jää pakastettavaksi.': {
      '3 litraa – jäi pakastettavaksi': '4 litraa',
    },
    'cell|Perhe poimi 7 litraa mustikoita. Laske, kuinka paljon jää pakastettavaksi.': {
      '2 litraa – jäi pakastettavaksi': '3 litraa',
    },
  },
  'G3-049': {
    'match|Mitä siitä tulee? Yhdistä.': {
      'ohuet koivuviilut liimattuina': 'vaneria',
      'ohut kuusi': 'sellua ja paperia',
      'kuivat koivuhalot': 'lämpöä uuniin',
      'paksu mäntytukki': 'hirsitalo tai lautoja',
      'sahalta jäänyt puru': 'pellettejä lämmitykseen',
      'metsään jätetty lahopuu': 'koti hyönteisille ja sienille',
    },
    'tf|Oikein vai väärin? Rastita.': {
      'Metsää tarvitsevat vain eläimet.': 'väärin',
      'Puulla voi lämmittää talon.': 'oikein',
      'Paperia tehdään puusta.': 'oikein',
      'Vanhasta paperista voi tehdä uutta paperia.': 'oikein',
      'Kaadetun puun tilalle kasvaa uusi.': 'oikein',
      'Kirjan sivut tehdään muovista.': 'väärin',
      'Vaneri on muovia.': 'väärin',
      'Lahopuussa elää hyönteisiä.': 'oikein',
      'Kuusi kasvaa täyteen mittaan yhdessä kesässä.': 'väärin',
      'Lahopuu on turhaa roskaa metsässä.': 'väärin',
      'Lahopuu pitää viedä pois metsästä.': 'väärin',
      'Vain koivusta voi tehdä paperia.': 'väärin',
      'Kierrätetty paperi säästää puita.': 'oikein',
      'Hakkuussa voidaan jättää säästöpuita.': 'oikein',
      'Sellua tehdään öljystä.': 'väärin',
      'Yhdellä metsällä voi olla monta käyttäjää.': 'oikein',
      'Ohut puu ei kelpaa hirsitalon seinäksi.': 'oikein',
      'Uusi metsä on täysikasvuinen vuodessa.': 'väärin',
    },
    'cell|Kuka toivoo metsältä tätä? Kirjoita.': {
      'puita, joista saa rahaa – metsän käyttäjä': 'metsänomistaja',
      'paljon mustikoita ja tilaa kävellä – metsän käyttäjä': 'marjastaja',
      'vanhoja kuusia ja kolopuita – metsän käyttäjä': 'liito-orava',
      'polkuja ja kauniita maisemia – metsän käyttäjä': 'retkeilijä',
    },
  },
  'G3-598': {
    'match|Missä eläin on parhaiten piilossa? Yhdistä.': {
      'kampela #fi3sx-xkampela': 'hiekkainen merenpohja',
      'sammakko #fi3sx-xsammakko': 'vihreänruskea rantavesi',
      'heinäsirkka #fi3sx-xheinasirkka': 'vihreä ruoho',
      'huuhkaja #birds 2/owl': 'ruskean kirjava puun kuori',
      'metsäjänis talvella #fi3s-ox3-vithare': 'lumi',
      'koivumittari #fi3sx-xkoivumittari': 'vaalea koivun runko',
      'rusakko #hare': 'ruskea pelto',
      'ahven #abborre': 'raidat vesikasvien välissä',
    },
    'tf|Oikein vai väärin? Rastita.': {
      'Suojaväri pelastaa eläimen aina jokaiselta pedolta.': 'väärin',
      'Kirkkaanpunainen toukka on hyvin piilossa ruohossa.': 'väärin',
      'Kun eläin on paikallaan, sitä on vaikeampi huomata.': 'oikein',
      'Riekko on talvella valkoinen.': 'oikein',
      'Jänis valitsee aamulla turkkinsa värin.': 'väärin',
      'Myös peto hyötyy suojaväristä.': 'oikein',
      'Suojaväri auttaa välttämään petoja.': 'oikein',
      'Riekko on valkoinen myös kesällä.': 'väärin',
      'Valkoinen jänis näkyy hyvin sulassa maassa.': 'oikein',
      'Eläin on hyvin piilossa, kun se on eri värinen kuin tausta.': 'väärin',
      'Karhu on talvella valkoinen.': 'väärin',
      'Eläin näkyy huonoiten, kun se juoksee.': 'väärin',
      'Hyvä suojaväri riippuu taustasta.': 'oikein',
      'Suojaväri auttaa vain pieniä eläimiä.': 'väärin',
      'Kesällä riekko on ruskean kirjava.': 'oikein',
      'Pöllön kirjava höyhenpuku muistuttaa puun kuorta.': 'oikein',
    },
    'ask': {
      'Haukka lentää ohi. Mitä riekon kannattaa tehdä?': 'pysyä liikkumatta~juosta avoimelle paikalle/räpyttää siipiään',
      'Miksi ilveksen turkissa on täpliä?': 'Se erottuu huonommin metsän varjoissa.~Se näyttää silloin isommalta./Täplät pitävät sen lämpimänä.',
      'Sammakko on vihreänruskea. Missä se on parhaiten piilossa?': 'rantaruohossa~lumihangella/valkoisella hiekalla',
      'Lumi tulee vasta tammikuussa, mutta jänis on jo valkoinen. Mitä siitä seuraa?': 'Kettu näkee jäniksen helpommin.~Jänis muuttuu heti takaisin ruskeaksi./Jänis on nyt paremmin piilossa kuin ennen.',
      'Koivun runko on vaalea. Mikä perhonen jää helpommin linnun syötäväksi?': 'tumma perhonen~se, joka on vanhempi/vaalea perhonen',
      'Miksi riekon jalatkin ovat talvella valkoiset?': 'Tummat jalat paljastaisivat sen lumella.~Riekko on silloin vanhempi./Valkoiset jalat ovat kevyemmät kuin tummat.',
      'Tiikeri on raidallinen. Missä raidat auttavat?': 'korkeassa heinikossa~avoimella lumella/paljaalla hiekalla',
      'Kampela vaihtaa väriään. Mitä hyötyä siitä on?': 'Se sopii erilaiseen pohjaan.~Se saa ruokaa pinnalta./Se ui nopeammin.',
      'Sorsaemo on ruskean kirjava, ja koiras on värikäs. Kumpi hautoo munia?': 'emo, koska se on piilossa~ei kumpikaan/koiras, koska se näkyy kauas',
      'Kettu on talvella ruskea. Miksi se silti saa saalista lumella?': 'Se kuulee myyrän lumen alta ja hiipii.~Myyrät eivät liiku talvella./Se muuttuu yöllä valkoiseksi.',
    },
  },
  'G3-872': {
    'sort|Tarkistetaanko tämä kohta retken jälkeen? Ympyröi kyllä tai ei.': {
      'korvan taus': 'kyllä',
      'silmälasit': 'ei',
      'vyötärö': 'kyllä',
      'kynnen päällä': 'ei',
      'hampaat': 'ei',
      'nivunen': 'kyllä',
      'kainalo': 'kyllä',
      'repun vetoketju': 'ei',
      'kielen päällä': 'ei',
      'polvitaive': 'kyllä',
      'hiusraja': 'kyllä',
    },
    'ask': {
      'Löydät punkin polvitaipeesta retkellä. Mitä teet ensin?': 'kerron opettajalle~odotan kesän loppuun/raavin sen pois kynnellä',
      'Mistä pihdeillä otetaan kiinni?': 'aivan ihon läheltä~punkin jalasta/punkin takapäästä',
      'Milloin punkkitarkastus tehdään?': 'heti retken jälkeen~kerran kesässä/vasta, kun ihoa alkaa kutittaa',
      'Mitä puet pitkään heinikkoon?': 'pitkät housut ja sukat~shortsit ja sandaalit/uimapuvun ja hatun',
      'Puremasta on kaksi viikkoa, ja ihon punainen läiskä kasvaa. Mitä tehdään?': 'soitetaan terveysasemalle~hierotaan läiskää/peitetään läiskä laastarilla ja unohdetaan se',
    },
    'tf|Oikein vai väärin? Rastita.': {
      'Punkin voi jättää ihoon viikoksi.': 'väärin',
      'Punkkitarkastus tehdään illalla retken jälkeen.': 'oikein',
      'Jokaisesta puremasta tulee sairaaksi.': 'väärin',
      'Punkkeja on heinikossa ja pensaikossa.': 'oikein',
      'Punkkeja on eniten pakkasella.': 'väärin',
      'Punkin päälle laitetaan voita.': 'väärin',
      'Punkki on hyönteinen.': 'väärin',
      'Aikuinen auttaa punkin irrottamisessa.': 'oikein',
      'Pitkät housut suojaavat punkeilta.': 'oikein',
      'Punkki irrotetaan mahdollisimman pian.': 'oikein',
      'Puremakohta puhdistetaan.': 'oikein',
      'Punkki pitää puristaa litteäksi ihoa vasten.': 'väärin',
      'Laajeneva läiskä näytetään lääkärille tai hoitajalle.': 'oikein',
      'Punkki lentää kuin hyttynen.': 'väärin',
      'Suihku irrottaa kiinni purreen punkin.': 'väärin',
      'Vaaleista housuista punkin huomaa helposti.': 'oikein',
      'Punkkeja on myös järvien rannoilla.': 'oikein',
      'Punkki putoaa itse pois minuutissa.': 'väärin',
    },
  },
  'G3-021': {
    'match|Mikä sopii petoon? Yhdistä.': {
      'ahma #fi3s-ox3-jarv': 'näätäeläin, elää eniten Lapissa ja idässä',
      'karhu #fi3s-ox3-brunbjorn': 'nukkuu talven pesässä',
      'susi #animals/wolf': 'elää ja metsästää laumassa',
      'maakotka #fi3s-ox3-kungsorn': 'lentää ja pesii puussa tai kalliolla',
      'ilves #gaupe': 'kissaeläin, tupsut korvissa',
    },
    'tf|Oikein vai väärin? Rastita.': {
      'Suurpeto väistää ihmistä.': 'oikein',
      'Petoja saa ruokkia pihalla.': 'väärin',
      'Susi on koiran sukulainen.': 'oikein',
      'Ahma liikkuu hyvin lumessa.': 'oikein',
      'Ilves on koiraeläin.': 'väärin',
      'Ahma on Suomen suurin karhu.': 'väärin',
      'Karhu ei syö pelkkää lihaa.': 'oikein',
      'Susi nukkuu koko talven pesässä.': 'väärin',
      'Ilves metsästää yksin.': 'oikein',
      'Karhu metsästää laumassa niin kuin susi.': 'väärin',
      'Karhuja on Suomessa eniten kaupungeissa.': 'väärin',
      'Peto voi syödä kuolleen eläimen tähteitä.': 'oikein',
      'Maakotka syö vain kalaa.': 'väärin',
      'Ahma on yhtä iso kuin karhu.': 'väärin',
      'Karhu voi syödä muurahaisia.': 'oikein',
      'Suurpetojen määrä muuttuu vuodesta toiseen.': 'oikein',
      'Ilveksen jäljissä ei yleensä näy kynsiä.': 'oikein',
      'Susi syö enimmäkseen marjoja.': 'väärin',
    },
    'fill|Mikä peto minä olen?': {
      'Syön syksyllä paljon marjoja ja nukun talven.': 'karhu',
      'Elän laumassa. Ulvomalla kutsun muita.': 'susi',
      'Minulla on tupsut korvissa. Hiivin yksin jäniksen perään.': 'ilves',
      'Leveät tassuni kantavat lumella. Syön usein muiden tähteitä.': 'ahma',
    },
    'cell|Laske taulukosta.': {
      'Mitä petoa on eniten? – vastaus': 'ilvestä',
      'Montako karhua on enemmän kuin ahmoja? – vastaus': '1 700',
      'Mitä petoa on vähiten? – vastaus': 'ahmaa',
      'Montako sutta on enemmän kuin ahmoja? – vastaus': '160',
      'Mitä petoa on toiseksi eniten? – vastaus': 'karhua',
      'Montako ilvestä on enemmän kuin karhuja? – vastaus': '1 300',
      'Kumpaa on enemmän, sutta vai ahmaa? – vastaus': 'sutta',
      'Montako ilvestä ja ahmaa on yhteensä? – vastaus': '3 800',
      'Mitä petoa on yli 3 000? – vastaus': 'ilvestä',
      'Montako karhua ja ahmaa on yhteensä? – vastaus': '2 500',
    },
  },
  'G3-050': {
    'cell|Lue kaaviota.': {
      'Kumpana vuonna norppia oli enemmän? – vastaus': 'vuonna 2025',
      'Montako norppaa oli vuonna 2024? – vastaus': '495',
      'Montako norppaa oli vuonna 2025? – vastaus': '530',
      'Kumpana vuonna norppia oli yli 500? – vastaus': 'vuonna 2025',
      'Kumpana vuonna norppia oli vähemmän? – vastaus': 'vuonna 2024',
      'Montako norppaa oli vuonna 2020? – vastaus': '425',
      'Minä vuonna norppia oli yli 500? – vastaus': 'vuonna 2025',
      'Minä vuonna norppia oli vähiten? – vastaus': 'vuonna 2020',
      'Minä vuonna norppia oli eniten? – vastaus': 'vuonna 2025',
    },
    'tf|Oikein vai väärin? Rastita.': {
      'Norppa syö vesikasveja.': 'väärin',
      'Kuutti syntyy kesällä rannalle.': 'väärin',
      'Norpan poikanen on kuutti.': 'oikein',
      'Saimaannorppia elää vain Saimaalla.': 'oikein',
      'Norppa syö pieniä kaloja.': 'oikein',
      'Saimaannorppia elää myös Ruotsissa.': 'väärin',
      'Kuutti syntyy lumipesään.': 'oikein',
      'Norppa on iso kala.': 'väärin',
      'Norppien määrä on pienentynyt.': 'väärin',
      'Norppa kaivaa pesän rantahiekkaan.': 'väärin',
      'Norppa on nisäkäs.': 'oikein',
      'Pesän lähelle kannattaa ajaa moottorikelkalla.': 'väärin',
      'Norppa hengittää kiduksilla.': 'väärin',
      'Apukinos tehdään jäälle.': 'oikein',
      'Kuutin turkki on aluksi vaalea.': 'oikein',
      'Norppia on nyt enemmän kuin vuonna 2020.': 'oikein',
      'Saimaa on osa Itämerta.': 'väärin',
      'Vastasyntynyt kuutti kalastaa jo itse.': 'väärin',
      'Norppia on jo niin paljon, ettei suojelua tarvita.': 'väärin',
      'Lauhoina talvina ihmiset auttavat kolaamalla lunta.': 'oikein',
      'Tutkijat laskevat pesiä lumesta ja jäältä.': 'oikein',
      'Laji on uhanalainen, vaikka määrä kasvaa.': 'oikein',
    },
    'match|Mikä auttaa? Yhdistä.': {
      'Melu säikäyttää emon pesältä.': 'Pesäpaikka kierretään kaukaa.',
      'Kukaan ei tiedä, montako norppaa on.': 'Tutkijat laskevat pesät joka kevät.',
      'Lunta on liian vähän.': 'Ihmiset kolaavat apukinoksia.',
      'Moni ei tunne norppaa eikä sen elämää.': 'Norpasta kerrotaan koulussa.',
      'Kuutti jää kiinni kalaverkkoon.': 'Keväällä kalastetaan ilman verkkoja.',
    },
    'cell|Laske kaaviosta.': {
      'Montako norppaa enemmän oli vuonna 2025 kuin vuonna 2020? – vastaus': '105',
      'Montako norppaa enemmän oli vuonna 2025 kuin vuonna 2024? – vastaus': '35',
      'Montako norppaa enemmän oli vuonna 2024 kuin vuonna 2020? – vastaus': '70',
      'Montako norppaa lisää vuonna 2024 olisi tarvittu, jotta niitä olisi ollut 500? – vastaus': '5',
      'Montako norppaa lisää vuonna 2020 olisi tarvittu, jotta niitä olisi ollut 500? – vastaus': '75',
    },
  },
  'G3-022': {
    'tf|Oikein vai väärin? Rastita.': {
      'Joutsenia on nyt vähemmän kuin ennen.': 'väärin',
      'Nyt joutsenia pesii Suomessa yli 10 000 paria.': 'oikein',
      'Ihmiset alkoivat suojella joutsenia.': 'oikein',
      'Yrjö Kokko kirjoitti joutsenista kirjan.': 'oikein',
      'Merikotkien ruoassa oli myrkkyjä.': 'oikein',
      'Kotkille annettiin talvella kalaa järvestä.': 'väärin',
      'Myrkyt tekivät munista kovempia.': 'väärin',
      'Kotkille vietiin puhdasta ruokaa.': 'oikein',
      'Kirja kertoi, miten joutsenia metsästetään.': 'väärin',
      'Laulujoutsenia metsästettiin ennen.': 'oikein',
      'Joutsen katosi, koska järvet loppuivat.': 'väärin',
      'Munien kuoret olivat liian ohuita.': 'oikein',
      'Kotkat lensivät pois melun takia.': 'väärin',
      'Kotkat saivat myrkyt sadevedestä.': 'väärin',
      'Joutsenia ei ole enää Suomessa.': 'väärin',
      'Merikotkia elää taas saaristossa.': 'oikein',
    },
    'ask': {
      'Milloin Kokon kirja ilmestyi?': 'vuonna 1950~vuonna 1850/vuonna 2010',
      'Missä merikotka pesii?': 'korkeassa puussa~kaislikossa vedessä/kiven alla rannalla',
      'Mikä on Suomen kansallislintu?': 'laulujoutsen~merikotka/talitiainen',
      'Miten leveä merikotka on siivet auki?': 'yli kaksi metriä~puoli metriä/viisi metriä',
      'Missä joutsenia näkee keväällä?': 'sulapaikoissa~puiden latvoissa/tiheässä metsässä',
      'Minkä värinen on aikuisen merikotkan pyrstö?': 'valkoinen~musta/ruskea',
      'Miksi pelkkä laki ei auttanut joutsenta heti?': 'Kaikki eivät totelleet lakia.~Laki koski vain kesää./Lakia ei ollut vielä.',
      'Mikä auttoi molempia lintuja?': 'Ihmiset muuttivat tapojaan.~Linnut muuttivat pois./Talvet tulivat lämpimiksi.',
      'Miksi munat menivät rikki kotkan alla?': 'Kuori oli liian ohut.~Kotka oli liian vanha./Pesä oli liian kova.',
      'Mitä tapahtui ensin?': 'Joutsenet melkein katosivat.~Joutsenia oli yli 10 000 paria./Kokko kirjoitti kirjan.',
    },
    'match|Mikä apu sopii ongelmaan? Yhdistä.': {
      'Kaloissa oli myrkkyjä.': 'Haitallisia aineita kiellettiin.',
      'Joutsenia ammuttiin.': 'Metsästys kiellettiin.',
      'Kotkalla ei ollut talvella puhdasta ruokaa.': 'Ihmiset veivät lihaa ruokintapaikalle.',
      'Ihmiset eivät tunteneet joutsenia.': 'Kirja kertoi niiden elämästä.',
      'Kotkia häirittiin keväällä.': 'Pesän lähelle ei saa mennä.',
    },
  },
  'G3-928': {
    'sort|Kumpaan lause sopii? Rastita.': {
      'viestii hännällä ja korvilla': 'molemmat',
      'haistaa todella hyvin': 'molemmat',
      'väistää ihmistä': 'susi',
      'käy hihnassa lenkillä': 'koira',
      'asuu ihmisen kanssa': 'koira',
      'etsii ruokansa itse metsästä': 'susi',
      'on koiraeläin': 'molemmat',
      'on nisäkäs': 'molemmat',
      'saalistaa hirviä laumassa': 'susi',
      'synnyttää pentuja': 'molemmat',
      'on villi eläin': 'susi',
      'auttaa ihmistä, esimerkiksi oppaana': 'koira',
      'syö ruokaa kupista': 'koira',
    },
    'tf|Oikein vai väärin? Rastita.': {
      'Koira on kissaeläin.': 'väärin',
      'Koirat voivat olla hyvin erikokoisia.': 'oikein',
      'Suomenpystykorva on koirarotu.': 'oikein',
      'Ihminen kesytti koiran noin sata vuotta sitten.': 'väärin',
      'Koira polveutuu sudesta.': 'oikein',
      'Susi on kesy eläin.': 'väärin',
      'Kaikki koirarodut ovat yhtä suuria.': 'väärin',
      'Susi haukkuu enemmän kuin koira.': 'väärin',
      'Susi ulvoo, kun se kutsuu laumaa.': 'oikein',
      'Susi elää perheensä kanssa laumassa.': 'oikein',
      'Suden pennut syntyvät sokeina.': 'oikein',
      'Heiluva häntä ei aina tarkoita, että koira on iloinen.': 'oikein',
      'Susi syntyy kesynä.': 'väärin',
      'Kaikki koirarodut ovat yhtä vanhoja kuin susi.': 'väärin',
      'Vierasta koiraa saa silittää vain luvan kanssa.': 'oikein',
      'Koiran vieressä kannattaa juosta ja huutaa.': 'väärin',
    },
    'ask': {
      'Mitä koiranpentu opettelee kotona?': 'elämään ihmisten kanssa~metsästämään hirviä laumassa/nukkumaan pesässä koko talven',
      'Koira ja susi osaavat elää ryhmässä. Mitä hyötyä siitä on sudelle?': 'Lauma saa kiinni ison saaliin.~Lauma nukkuu koko talven./Laumassa kukaan ei tarvitse ruokaa.',
      'Miksi metsästä löytynyttä sudenpentua ei saa viedä kotiin?': 'Susi on villi, eikä siitä tule lemmikkiä.~Pentu nukkuu talviunta eikä leiki./Se muuttuisi kesyksi koiraksi vasta aikuisena.',
      'Miksi koirarodut näyttävät niin erilaisilta?': 'Ihminen on valinnut, mitkä koirat saavat pentuja.~Jokainen rotu on eri eläinlaji./Koirat syövät erilaista ruokaa.',
      'Kuka etsii ruokansa aina itse?': 'susi~opaskoira/paimenkoira',
      'Miksi vieras koira kannattaa antaa haistaa ensin?': 'Se tutustuu hajun avulla.~Se nukahtaa helpommin./Se oppii uuden nimen.',
      'Miksi pentu puree leikkiessä?': 'Se tutkii suullaan.~Se on aina vihainen./Siitä kasvaa susi.',
      'Mitä teet, kun irtokoira juoksee luoksesi?': 'seison paikallani ja olen hiljaa~huudan ja heilutan käsiäni/juoksen karkuun',
      'Mitä suden ulvonta kertoo muille susille?': 'missä lauma on~että kesä on alkanut/minkä ikäinen susi on',
      'Miksi koiralla on oma lepopaikka?': 'Siellä se saa olla rauhassa.~Siellä se saa rangaistuksen./Siellä se vartioi kotia yöllä.',
    },
  },
  'G3-924': {
    'sort|Mitä eläin tekee talvella? Rastita.': {
      'karhu': 'lepää',
      'västäräkki': 'muuttaa',
      'hirvi': 'on liikkeellä',
      'pääsky': 'muuttaa',
      'lepakko': 'lepää',
      'talitiainen': 'on liikkeellä',
      'metsäjänis': 'on liikkeellä',
      'siili': 'lepää',
      'laulujoutsen': 'muuttaa',
      'kurki': 'muuttaa',
      'sammakko': 'lepää',
      'orava': 'on liikkeellä',
    },
    'tf|Oikein vai väärin? Rastita.': {
      'Hirvi nukkuu talviunta.': 'väärin',
      'Siili tarvitsee syksyllä paljon ruokaa.': 'oikein',
      'Orava kerää varastoja.': 'oikein',
      'Muuttolintu lähtee, kun ruoka loppuu.': 'oikein',
      'Sammakko lentää talveksi etelään.': 'väärin',
      'Karhun poikaset syntyvät talvella pesässä.': 'oikein',
      'Hirvi syö talvella männyn oksia.': 'oikein',
      'Karhu syö pesässä koko talven.': 'väärin',
      'Siili metsästää lumessa.': 'väärin',
      'Harakka nukkuu koko talven pesässä.': 'väärin',
      'Lepakko nukkuu talven pää alaspäin.': 'oikein',
      'Osa kurjista kulkee matkan auroina.': 'oikein',
      'Karhun syke on talvella nopeampi kuin kesällä.': 'väärin',
      'Talitiainen vaipuu talveksi horrokseen.': 'väärin',
      'Sammakon lämpö riippuu veden lämmöstä.': 'oikein',
      'Horroksessa eläin kasvaa nopeasti.': 'väärin',
      'Horros säästää energiaa.': 'oikein',
      'Muuttolintu lähtee, koska se pelkää pimeää.': 'väärin',
    },
    'fill|Kirjoita oikea sana.': {
      'Talitiainen syö siemeniä lintulaudalla koko talven. Se on …': 'paikkalintu',
      'Karhu nukkuu pesässä mutta voi herätä. Se on …': 'talviunessa',
      'Harakka pysyy samoilla pihoilla talvellakin. Se on …': 'paikkalintu',
      'Sammakko on järven pohjassa liikkumatta ja yhtä kylmä kuin vesi. Se on …': 'kohmeessa',
      'Lepakko roikkuu luolassa pää alaspäin, ja sen syke on hidas. Se on …': 'horroksessa',
      'Kurki lentää syksyllä etelään. Se on …': 'muuttolintu',
      'Pääsky lentää talveksi Afrikkaan. Se on …': 'muuttolintu',
      'Siilin syke hidastuu, ja sen ruumis kylmenee. Se on …': 'horroksessa',
    },
  },
  'G3-085': {
    'match|Mikä sopii eläimelle? Yhdistä.': {
      'lammas #farm animals/sheep': 'saa olla laumassa, ja sen villa keritään',
      'kana #farm animals/hen': 'saa kylpeä hiekassa ja istua orrella',
      'kissa #animals/cat': 'saa kiipeillä korkealle ja vaania leluja',
      'poro #zoo animals/reindeer': 'saa vaeltaa ja kaivaa jäkälää lumen alta',
      'koira #animals/dog': 'pääsee lenkille ja saa olla ihmisen seurassa',
      'sika #farm animals/pig': 'saa tonkia maata kärsällään',
      'hevonen #farm animals/horse': 'pääsee ulos juoksemaan muiden hevosten kanssa',
      'lehmä #farm animals/cow': 'pääsee laitumelle ja saa märehtiä',
    },
    'sort|Onko tämä eläimelle hyväksi? Ympyröi kyllä tai ei.': {
      'hoito, kun eläin on sairas': 'kyllä',
      'pimeä huone päivälläkin': 'ei',
      'puhdas vesi joka päivä': 'kyllä',
      'liian ahdas häkki': 'ei',
      'oman lajin seura': 'kyllä',
      'tila liikkua': 'kyllä',
      'kuiva paikka levätä': 'kyllä',
      'vesikuppi, joka on tyhjä': 'ei',
      'suklaa koiran herkkuna': 'ei',
      'jatkuva kova melu': 'ei',
    },
    'fill|Mikä eläin minä olen: kana, lehmä, koira vai poro?': {
      'Vahdin kotia ja tulen vastaan ovelle.': 'koira',
      'Tarvitsen lenkin ja jonkun, joka leikkii kanssani.': 'koira',
      'Haluan maata ruohikolla ja märehtiä.': 'lehmä',
      'Tarvitsen orren, jolla nukun yön.': 'kana',
      'Annan maitoa ja syön kesällä laitumella.': 'lehmä',
      'Vaellan laumassa tunturissa.': 'poro',
      'Kaivan talvella ruokani lumen alta sorkilla.': 'poro',
      'Kuopsutan maata ja kylven hiekassa.': 'kana',
    },
    'tf|Oikein vai väärin? Rastita.': {
      'Koira viihtyy yksin monta päivää.': 'väärin',
      'Eläin voi tylsistyä.': 'oikein',
      'Eläimelle riittää, että se saa ruokaa.': 'väärin',
      'Kissat ja koirat tarvitsevat eri hoitoa.': 'oikein',
      'Eläimen omistajan pitää viedä sairas eläin hoitoon.': 'oikein',
      'Poro viihtyy talvella lämpimässä navetassa.': 'väärin',
      'Eläin ei tunne kipua.': 'väärin',
      'Lehmä makaa ja märehtii monta tuntia päivässä.': 'oikein',
      'Kana viihtyy muiden kanojen seurassa.': 'oikein',
      'Kana nukkuu mieluiten lattialla.': 'väärin',
      'Iso eläin pärjää ilman vettä viikon.': 'väärin',
      'Hoitaja huomaa ajoissa, jos eläin ontuu.': 'oikein',
      'Eläimen käytös kertoo, miten se voi.': 'oikein',
      'Kaikki eläimet tarvitsevat samaa ruokaa.': 'väärin',
      'Virikkeet tekevät päivästä mukavamman.': 'oikein',
      'Lemmikin saa jättää mökille talveksi.': 'väärin',
      'Lauman eläin viihtyy parhaiten yksin.': 'väärin',
      'Suomessa on laki eläinten hyvinvoinnista.': 'oikein',
    },
  },
  'G3-215': {
    'match|Mitä luu tekee? Yhdistä.': {
      'leukaluu': 'liikkuu, kun pureskelet',
      'lantio': 'yhdistää jalat selkään',
      'kylkiluut': 'suojaavat sydäntä ja keuhkoja',
      'selkäranka': 'pitää selän pystyssä ja taipuu',
      'kallo': 'suojaa aivoja',
      'reisiluu': 'on kehon pisin luu',
      'sormien luut': 'auttavat tarttumaan kynään',
      'lapaluu': 'liikkuu selässä, kun nostat käden',
    },
    'tf|Oikein vai väärin? Rastita.': {
      'Polvi on lihas.': 'väärin',
      'Nivelessä luut voivat liikkua.': 'oikein',
      'Ihmisellä on kymmenen luuta.': 'väärin',
      'Luut eivät kasva enää kouluiässä.': 'väärin',
      'Liikunta vahvistaa luita.': 'oikein',
      'Lihakset ovat kiinni luissa.': 'oikein',
      'Luut kasvavat lapsena.': 'oikein',
      'Murtunut luu ei parane koskaan.': 'väärin',
      'Luun sisällä syntyy verisoluja.': 'oikein',
      'Lihas työntää luuta.': 'väärin',
      'Luuranko kasvaa vasta aikuiselle.': 'väärin',
      'Lihas on yhtä kova kuin luu.': 'väärin',
      'Kipsi pitää murtuneen luun paikallaan.': 'oikein',
      'Kasvoissa on lihaksia, joilla hymyillään.': 'oikein',
      'Lihas toimii ilman verta.': 'väärin',
      'Myös sydän on lihas.': 'oikein',
    },
    'cell|Tunnustele omaa kehoasi ja kirjoita.': {
      'Missä kolmessa kohdassa käsivartesi taipuu? – tulos': 'olkapää, kyynärpää ja ranne',
      'Montako niveltä on etusormessa? – tulos': 'kolme',
      'Kumpi on pidempi, reisi vai sääri? – tulos': 'reisi',
      'Montako niveltä on peukalossa? – tulos': 'kaksi',
      'Missä kolmessa kohdassa jalkasi taipuu ennen varpaita? – tulos': 'lonkka, polvi ja nilkka',
    },
    'ask': {
      'Hymyilet. Missä lihakset silloin toimivat?': 'kasvoissa~käsivarressa/pohkeessa',
      'Koukistat kyynärpäätä. Mikä lihas supistuu?': 'hauis~ojentaja/pohjelihas',
      'Käsi on koukussa. Millainen ojentaja on silloin?': 'rento ja pitkä~lyhyt ja kova/yhtä lyhyt kuin hauis',
      'Nouset varpaille. Mikä lihas supistuu?': 'pohjelihas~hauis/ojentaja',
      'Ojennat käden suoraksi. Mikä lihas supistuu?': 'ojentaja~hauis/vatsalihas',
      'Miksi voimistelija lämmittelee ennen hyppyjä?': 'Lihakset toimivat silloin paremmin.~Luut pehmenevät ja taipuvat./Sydän saa levätä.',
      'Miksi lihaksia tarvitaan kaksi samaan niveleen?': 'Lihas osaa vain vetää.~Toinen kasvattaa luuta./Toinen toimii vain yöllä.',
      'Mikä kiinnittää lihaksen luuhun?': 'jänne~hermo/iho',
      'Miksi lihas väsyy pitkässä juoksussa?': 'Se tekee paljon työtä.~Se irtoaa luusta./Se kasvaa liian nopeasti.',
      'Polven luiden päissä on pehmeää rustoa. Mitä hyötyä siitä on?': 'Se vaimentaa iskuja.~Se liikuttaa säärtä./Se tekee luusta raskaamman.',
    },
  },
  'G3-216': {
    'tf|Oikein vai väärin? Rastita.': {
      'Pulssin voi tuntea ranteesta.': 'oikein',
      'Veri kuljettaa happea lihaksiin.': 'oikein',
      'Sydän on lihas.': 'oikein',
      'Sydän pysähtyy, kun nukut.': 'väärin',
      'Levossa sydän lyö hitaammin.': 'oikein',
      'Syke nousee, kun juoksee.': 'oikein',
      'Sydän on vatsassa.': 'väärin',
      'Sydän on tehty luusta.': 'väärin',
      'Syke on kaikilla täsmälleen sama.': 'väärin',
      'Syke laskee, kun juoksee kovaa.': 'väärin',
      'Nopea syke juostessa on vaarallista.': 'väärin',
      'Veri liikkuu vain silloin, kun juoksee.': 'väärin',
      'Verisuonet kulkevat joka puolelle kehoa.': 'oikein',
      'Sydän lyö myös yöllä.': 'oikein',
      'Peukalolla mittaaminen on tarkin tapa.': 'väärin',
      'Säännöllinen liikunta vahvistaa sydäntä.': 'oikein',
    },
  },
  'G3-023': {
    'tf|Oikein vai väärin? Rastita.': {
      'Uloshengityksessä poistuu hiilidioksidia.': 'oikein',
      'Keuhkot ovat vatsassa.': 'väärin',
      'Kala hengittää keuhkoilla niin kuin ihminen.': 'väärin',
      'Hengitämme myös nukkuessa.': 'oikein',
      'Yöllä ihminen ei tarvitse ilmaa.': 'väärin',
      'Ihminen voi olla hengittämättä tunnin.': 'väärin',
      'Juostessa hengitys nopeutuu.': 'oikein',
      'Ihmisellä on kaksi keuhkoa.': 'oikein',
      'Nenä lämmittää ilmaa.': 'oikein',
      'Keuhkot ovat täynnä vettä.': 'väärin',
      'Hengitämme kerralla vain yhdellä keuhkolla.': 'väärin',
      'Keuhkoissa on miljoonia pieniä keuhkorakkuloita.': 'oikein',
      'Laulaja tarvitsee paljon ilmaa.': 'oikein',
      'Palaessa syntyvä savu on keuhkoille haitallista.': 'oikein',
      'Uloshengitysilmassa ei ole enää lainkaan happea.': 'väärin',
      'Astma tarttuu, kun kättelee.': 'väärin',
    },
    'gap|Täydennä teksti.': {
      'Kun hengitän sisään, rintakehä ___.': 'laajenee',
      'Kun hengitän ulos, rintakehä ___.': 'pienenee',
      'Pitkä uloshengitys ___.': 'rauhoittaa',
      'Nenä ___ ja puhdistaa ilmaa.': 'lämmittää',
      'Uloshengitys vie pois ___.': 'hiilidioksidia',
      'Yskä ___ limaa.': 'poistaa',
      'Kun lepään, hengitän ___.': 'hitaasti',
      'Kun juoksen, hengitän ___.': 'nopeammin',
      'Ulos hengitän ___.': 'hiilidioksidia',
      'Nenän ___ pysäyttävät pölyä.': 'karvat',
      'Nenä myös ___ ilmaa.': 'lämmittää',
      'Pallea on ___, joka auttaa hengittämään.': 'lihas',
      'Kylkiluut suojaavat ___.': 'keuhkoja',
      'Kun hengitän sisään, ne ___.': 'nousevat',
      'Kun hengitän ulos, ne ___.': 'laskevat',
    },
    'ask': {
      'Miksi nenän kautta kannattaa hengittää pakkasella?': 'Ilma lämpenee ennen keuhkoja.~Nenässä ilma jäähtyy./Suusta ilma ei pääse keuhkoihin.',
      'Mikä on parasta keuhkoille?': 'puhdas ilma ja liikunta~savuinen huone/viikko ilman ulkoilua',
      'Lihas tekee paljon työtä. Mitä keuhkot tekevät silloin?': 'ottavat enemmän ilmaa~lepäävät ja odottavat hetken/pienenevät puoleen',
      'Mihin pallea vaikuttaa?': 'Se vetää ilmaa keuhkoihin.~Se jauhaa ruoan pieneksi./Se pitää päätä pystyssä.',
      'Luokan ilma on tunkkaista. Mikä auttaa?': 'ikkunan avaaminen~nopeampi hengittäminen/verhojen sulkeminen',
    },
  },
  'G3-217': {
    'tf|Oikein vai väärin? Rastita.': {
      'Kaikki ruoasta ei jää kehoon.': 'oikein',
      'Ruoka on perillä minuutissa.': 'väärin',
      'Veri vie ravinnon joka puolelle kehoa.': 'oikein',
      'Pureskelu auttaa vatsaa.': 'oikein',
      'Vesi on tärkeää vatsan toiminnalle.': 'oikein',
      'Ruoka menee keuhkoihin.': 'väärin',
      'Ohutsuoli on hyvin pitkä.': 'oikein',
      'Ruoka sulaa kokonaan suussa.': 'väärin',
      'Paksusuoli on ensimmäinen osa matkaa.': 'väärin',
      'Mahalaukku pumppaa verta.': 'väärin',
      'Ohutsuoli on kapeampi mutta pidempi kuin paksusuoli.': 'oikein',
      'Kasvikset ja täysjyvä auttavat suolistoa.': 'oikein',
      'Mahalaukku lakkaa toimimasta, kun ihminen istuu.': 'väärin',
      'Kaikki bakteerit suolistossa ovat vaarallisia.': 'väärin',
      'Suolistossa elää hyödyllisiä bakteereja.': 'oikein',
      'Vesi jää mahalaukkuun viikoksi.': 'väärin',
    },
    'cell|Missä se tapahtuu? Kirjoita osan nimi: mahalaukku, ohutsuoli, paksusuoli, ruokatorvi tai suu.': {
      'Hampaat ja sylki pehmentävät ruoan. – osa': 'suu',
      'Ravinto siirtyy vereen. – osa': 'ohutsuoli',
      'Lihakset työntävät ruoan alas. – osa': 'ruokatorvi',
      'Kehoon palaa vettä. – osa': 'paksusuoli',
      'Ruoka sekoittuu mahanesteeseen. – osa': 'mahalaukku',
    },
    'ask': {
      'Voiko ruokaa niellä pää alaspäin?': 'Voi, koska lihakset työntävät sitä.~Ei, koska ruoka putoaa omalla painollaan./Voi, mutta vain jos ruoka on vettä.',
      'Miksi leipä maistuu makeammalta, kun sitä pureskelee pitkään?': 'Sylki hajottaa sitä.~Kieli väsyy ja erehtyy./Leipä lämpenee suussa.',
      'Missä ravinto siirtyy vereen?': 'ohutsuolessa~ruokatorvessa/suussa',
      'Mitä tapahtuu, jos ruokaa ei pureskele kunnolla?': 'Vatsalla on enemmän työtä, koska palat ovat isoja.~Hampaat kasvavat nopeammin./Ravinto katoaa ruoasta kokonaan.',
    },
  },
  'G3-604': {
    'sort|Auttaako tämä nukahtamaan? Ympyröi kyllä tai ei.': {
      'jutella päivästä aikuisen kanssa': 'kyllä',
      'soittaa kovaa musiikkia': 'ei',
      'pelata jännittävää peliä sängyssä': 'ei',
      'pitää puhelinta tyynyn alla': 'ei',
      'juoda kolajuomaa illalla': 'ei',
      'mennä nukkumaan joka ilta samaan aikaan': 'kyllä',
      'katsoa pelottavaa elokuvaa': 'ei',
      'himmentää valot': 'kyllä',
      'laittaa puhelin pois tunti ennen nukkumista': 'kyllä',
      'lukea rauhallista kirjaa': 'kyllä',
    },
    'ask': {
      'Mikä näistä on myös liikuntaa?': 'pihaleikki kavereiden kanssa~elokuva urheilusta/urheilulehden lukeminen',
      'Mitä aivot tekevät unen aikana?': 'järjestävät päivällä opittua~oppivat uutta kieltä/ovat kokonaan sammuksissa',
      'Mitä kirkas ruutu tekee illalla?': 'pitää hereillä~lämmittää sängyn/nukuttaa nopeasti',
      'Montako tuntia unta alakoululainen tarvitsee?': 'noin 9–11~noin 15–16/noin 5–6',
      'Kuinka paljon lapsen kannattaa liikkua päivässä?': 'ainakin tunnin~ainakin viisi minuuttia/koko päivän ilman taukoa',
    },
  },
  'G3-803': {
    'sort|Tekeekö se hyvää mielelle ja keholle? Ympyröi kyllä tai ei.': {
      'jättää lounas syömättä': 'ei',
      'syödä aamupala': 'kyllä',
      'valvoa puoli yötä': 'ei',
      'pyöräillä kouluun': 'kyllä',
      'kertoa huolesta aikuiselle': 'kyllä',
      'pitää iso huoli yksin': 'ei',
      'haukkua itseään': 'ei',
      'istua ruudun ääressä koko lauantai': 'ei',
      'nukkua riittävästi': 'kyllä',
      'leikkiä kaverin kanssa': 'kyllä',
      'piirtää tai soittaa': 'kyllä',
    },
    'match|Mihin se auttaa? Yhdistä.': {
      'liikunta': 'Lihakset ja sydän vahvistuvat.|Saan virtaa, ja mieli piristyy.',
      'uni ja lepo': 'Aivot palautuvat, ja jaksan oppia.|En ärsyynny niin helposti.',
      'luovuus': 'Keksin ja teen jotain omaa.|Uppoudun piirtämään, ja huolet unohtuvat hetkeksi.',
      'kaverit': 'En ole yksin, ja voin nauraa jonkun kanssa.|Joku kuuntelee minua, ja minä kuuntelen häntä.',
      'ruoka': 'Jaksan keskittyä iltapäivän tunneilla.|Vatsa ei kurni, ja saan energiaa.',
    },
    'tf|Oikein vai väärin? Rastita.': {
      'Huolesta puhuminen on kantelua.': 'väärin',
      'Eri ihmiset virkistyvät eri asioista.': 'oikein',
      'Iloa voi saada myös auttamalla toista.': 'oikein',
      'Vain urheilijat tarvitsevat unta.': 'väärin',
      'Mieleen ei voi vaikuttaa mitenkään.': 'väärin',
      'Huonona päivänä pieni teko voi auttaa.': 'oikein',
      'Mieli ja keho vaikuttavat toisiinsa.': 'oikein',
      'Jokaisen pitää olla aina iloinen.': 'väärin',
    },
  },
  'G3-609': {
    'match|Miltä tunne tuntuu kehossa? Yhdistä.': {
      'viha': 'Kasvoni kuumenevat, ja kädet menevät nyrkkiin.',
      'jännitys': 'Vatsassa on perhosia, ja kädet hikoavat.',
      'ylpeys': 'Selkä suoristuu, ja haluan näyttää työni.',
      'yllätys': 'Silmät suurenevat, ja suu aukeaa.',
      'suru': 'Kurkussa on pala, ja itkettää.',
      'pelko': 'Sydän hakkaa, ja haluan piiloon.',
      'häpeä': 'Punastun ja katson lattiaan.',
      'ilo': 'Hymyilen, ja tekee mieli hyppiä.',
    },
    'sort|Auttaako tämä rauhoittumaan? Ympyröi kyllä tai ei.': {
      'kertoa aikuiselle, miltä tuntuu': 'kyllä',
      'mennä hetkeksi rauhalliseen paikkaan': 'kyllä',
      'heittää tuoli': 'ei',
      'puristaa tyynyä': 'kyllä',
      'lyödä kaveria': 'ei',
      'laskea kymmeneen': 'kyllä',
      'hengittää hitaasti ulos': 'kyllä',
      'huutaa rumia sanoja': 'ei',
      'väittää, ettei mikään tunnu miltään': 'ei',
      'rikkoa toisen piirustus': 'ei',
    },
    'cell|Mikä tunne voi tulla? Kirjoita.': {
      'Koiramme on eksynyt. – tunne': 'suru tai pelko',
      'Pikkusisko repi läksyni. – tunne': 'viha',
      'Kompastuin, ja kaikki katsoivat. – tunne': 'häpeä',
      'Paras kaverini muuttaa pois. – tunne': 'suru',
      'Kuulen yöllä outoa rapinaa. – tunne': 'pelko',
      'Voitimme yhdessä pelin. – tunne': 'ilo',
    },
    'tf|Oikein vai väärin? Rastita.': {
      'Itkeminen on kiellettyä.': 'väärin',
      'Vihaisena saa lyödä.': 'väärin',
      'Kaikki tunteet ovat sallittuja.': 'oikein',
      'Suuri tunne pitää piilottaa muilta.': 'väärin',
      'Saman asian voi kokea eri tavoilla.': 'oikein',
      'Aikuisillakin on suuria tunteita.': 'oikein',
      'Aikuiset eivät pelkää.': 'väärin',
      'Suuri tunne menee ohi.': 'oikein',
    },
    'ask': {
      'Mikä lause on minäviesti?': 'Minua harmittaa, kun odotan kauan.~Sinun takiasi koko päivä on pilalla./Sinä olet aina myöhässä.',
      'Sanoit vihaisena pahasti. Mitä teet, kun olet rauhoittunut?': 'pyydän anteeksi~odotan, että hän unohtaa sen/sanon, että se oli hänen syynsä',
      'Milloin riidasta kannattaa puhua?': 'kun molemmat ovat rauhoittuneet~kun molemmat huutavat/vasta aikuisena',
      'Miksi pitkä uloshengitys auttaa?': 'Se rauhoittaa sydäntä.~Se lopettaa ajattelun./Se tekee nälkäiseksi.',
      'Kaveri on raivoissaan. Mitä teet ensin?': 'annan hänelle tilaa ja aikaa~huudan kovempaa kuin hän/nauran, jotta hän piristyy',
    },
  },
  'G3-087': {
    'match|Mikä on kenenkin poikanen? Yhdistä.': {
      'kana #farm animals/hen': 'tipu',
      'sika #farm animals/pig': 'porsas',
      'lammas #farm animals/sheep': 'karitsa',
      'hevonen #animals/horse': 'varsa',
      'poro #zoo animals/reindeer': 'vasa',
      'vuohi #farm animals/goat': 'kili',
      'koira #animals/dog': 'pentu',
      'lehmä #farm animals/cow': 'vasikka',
    },
    'tf|Oikein vai väärin? Rastita.': {
      'Vauva hengittää kohdussa ilmaa keuhkoillaan.': 'väärin',
      'Uusi elämä alkaa solusta.': 'oikein',
      'Koiranpennut kasvavat emon kohdussa.': 'oikein',
      'Kaksoset kasvavat yhtä aikaa samassa kohdussa.': 'oikein',
      'Tipu kasvaa kanan kohdussa.': 'väärin',
      'Vasikka kasvaa emon kohdussa.': 'oikein',
      'Lehmä munii.': 'väärin',
      'Kissanpennut kuoriutuvat munista.': 'väärin',
      'Kaikki eläimet kasvavat emon kohdussa yhtä kauan.': 'väärin',
      'Tipu kuoriutuu munasta.': 'oikein',
    },
    'gap|Täydennä teksti.': {
      'Vauva kasvaa äidin ___ noin yhdeksän kuukautta.': 'kohdussa',
      'Vauva kasvaa äidin kohdussa noin yhdeksän ___.': 'kuukautta',
      'Syntymän jälkeen se juo ___.': 'maitoa',
      'Vauva kasvaa äidin ___.': 'kohdussa',
      '___ tuo sille ravintoa ja happea.': 'Napanuora',
      'Napanuora tuo sille ravintoa ja ___.': 'happea',
      'Vastasyntynyt vauva ___ suuren osan päivästä.': 'nukkuu',
      'Se tarvitsee ravintoa ja ___.': 'lämpöä',
      'Kun se itkee, se kaipaa usein ___.': 'syliä',
      'Kohdussa vauvan ympärillä on ___, joka suojaa sitä.': 'vettä',
      'Vauva imee ___ ja kuulee ääniä.': 'peukaloa',
      'Vauva imee peukaloa ja kuulee ___.': 'ääniä',
      'Vauva saa ravintoa ja happea ___ kautta.': 'napanuoran',
      'Noin yhdeksän ___ kuluttua se on valmis syntymään.': 'kuukauden',
      'Noin yhdeksän kuukauden kuluttua se on ___ syntymään.': 'valmis',
    },
    'cell|Vertaa.': {
      'Montako kuukautta kauemmin norsun poikanen kasvaa kohdussa kuin ihmisen vauva? – vastaus': '13 kuukautta',
      'Minkä eläimen poikanen kasvaa lyhimmän ajan? – vastaus': 'kanin',
      'Montako kuukautta kauemmin hevosen varsa kasvaa kohdussa kuin lampaan karitsa? – vastaus': '6 kuukautta',
      'Minkä eläimen poikanen kasvaa pisimmän ajan? – vastaus': 'norsun',
      'Montako kuukautta kauemmin ihmisen vauva kasvaa kohdussa kuin koiran pentu? – vastaus': '7 kuukautta',
      'Minkä eläimen poikanen kasvaa viisi kuukautta? – vastaus': 'lampaan',
      'Montako kuukautta kauemmin norsun poikanen kasvaa kohdussa kuin hevosen varsa? – vastaus': '11 kuukautta',
      'Minkä eläimen poikanen kasvaa kaksi kuukautta? – vastaus': 'koiran',
      'Montako kuukautta kauemmin lampaan karitsa kasvaa kohdussa kuin kanin poikanen? – vastaus': '4 kuukautta',
      'Minkä eläimen poikanen kasvaa vähän kauemmin kuin ihmisen vauva? – vastaus': 'hevosen',
    },
  },
  'G3-887': {
    'match|Miten autat? Yhdistä.': {
      'nenästä tulee verta #fi3s-oy5-plaienez': 'istun etukumarassa ja puristan sieraimia',
      'palovamma kädessä #fi3s-oy5-plaiemain': 'laitan heti viileän veden alle',
      'haava polvessa #fi3s-oy5-plaiegenou': 'huuhtelen vedellä ja laitan laastarin',
      'kuhmu otsassa #fi3s-oy5-plaiebosse': 'painan päälle jotain kylmää',
      'tikku sormessa #fi3s-ox3-stickafinger': 'aikuinen ottaa sen pois puhtailla pinseteillä',
      'mehiläinen pisti jalkaan #insects and bugs/bee': 'painan pistoa kylmällä ja kerron aikuiselle',
      'hiekkaa silmässä #fi3s-om-oyekatarr': 'huuhtelen vedellä enkä hiero',
    },
    'tf|Oikein vai väärin? Rastita.': {
      'Laastari suojaa haavaa lialta.': 'oikein',
      'Rauhallinen puhe auttaa loukkaantunutta.': 'oikein',
      'Nenäverenvuodossa pää taivutetaan taakse.': 'väärin',
      'Hätänumero on 112.': 'oikein',
      'Kädet pestään ennen haavan hoitoa.': 'oikein',
      'Aikuinen haetaan paikalle.': 'oikein',
      'Hätäkeskukseen soitetaan kaverin kanssa pilan vuoksi.': 'väärin',
      'Likainen haava jätetään pesemättä.': 'väärin',
      'Palovammaan laitetaan voita.': 'väärin',
      'Kuhmua hierotaan kovaa.': 'väärin',
      'Viileä vesi lievittää palovamman kipua.': 'oikein',
      'Hätäpuhelua ei suljeta, ennen kuin saa luvan.': 'oikein',
      'Myös lapsi saa soittaa hätänumeroon.': 'oikein',
      'Hätänumeroon tarvitaan rahaa puhelimeen.': 'väärin',
      'Rakkula kannattaa puhkaista neulalla.': 'väärin',
      'Loukkaantunut ei saa jäädä yksin.': 'oikein',
      'Verta voi koskea paljain käsin, jos on kiire.': 'väärin',
      'Tajutonta autetaan antamalla vettä.': 'väärin',
    },
    'ask': {
      'Milloin soitat 112?': 'kun ihminen ei herää~kun kaverilla on pieni naarmu/kun oma polkupyörä on kadonnut',
      'Kaveri poltti sormensa kuumaan hellaan. Mitä teet ensin?': 'vien sormen viileän veden alle~laitan sormeen rasvaa/peitän sormen heti laastarilla',
      'Mitä kerrot ensin hätäkeskukselle?': 'mitä on tapahtunut ja missä~kenen syy se oli/kuka on opettajani',
      'Kaveri löi päänsä ja alkaa oksentaa. Mitä teet?': 'haen heti aikuisen~annan hänen jatkaa peliä/käsken hänen kävellä yksin kotiin',
      'Haava on likainen. Mitä teet?': 'huuhtelen sen vedellä~peitän lian laastarilla/pyyhin sen hihaan',
    },
  },
  'G3-953': {
    'sort|Voiko tämä olla vaarallista maistaa? Ympyröi kyllä tai ei.': {
      'kärpässieni': 'kyllä',
      'ruisleipä': 'ei',
      'viemärinavaaja': 'kyllä',
      'konetiskiaine': 'kyllä',
      'maito': 'ei',
      'omena': 'ei',
      'toisen ihmisen lääke': 'kyllä',
      'lamppuöljy': 'kyllä',
      'kielon marja': 'kyllä',
      'hanavesi': 'ei',
      'kypsä mustikka': 'ei',
    },
    'tf|Oikein vai väärin? Rastita.': {
      'Kielon marjat ovat syötäviä.': 'väärin',
      'Kärpässieni on myrkyllinen.': 'oikein',
      'Hyvänhajuista ainetta saa maistaa.': 'väärin',
      'Tyhjään limsapulloon voi kaataa pesuainetta.': 'väärin',
      'Jos kaveri maistoi pesuainetta, siitä ei tarvitse kertoa.': 'väärin',
      'Pesuaine pidetään omassa pakkauksessaan.': 'oikein',
      'Lääkkeet säilytetään lukitussa kaapissa.': 'oikein',
      'Lääkettä voi ottaa enemmän, jos on kova kipu.': 'väärin',
      'Tuntematonta marjaa ei maisteta.': 'oikein',
      'Aikuiselle kerrotaan heti.': 'oikein',
      'Aine on vaaraton, jos siinä ei ole merkkiä.': 'väärin',
      'Pakkaus kannattaa ottaa puhelimen viereen.': 'oikein',
      'Myrkytyksessä pitää yrittää oksentaa.': 'väärin',
      'Kaikki sienet voi syödä, kun ne keittää.': 'väärin',
      'Myrkytystietokeskus vastaa myös yöllä.': 'oikein',
      'Kyyn purema vaatii hoitoa.': 'oikein',
      'Pesuaineita ei sekoiteta keskenään.': 'oikein',
      'Kyytä kannattaa jahdata kepillä.': 'väärin',
    },
    'match|Mitä varoitusmerkki kertoo? Yhdistä.': {
      'liekki #fi3s-on1-g-vlam': 'syttyy helposti',
      'kala ja puu #fi3sx-xkalajapuu': 'vaarallista vesistölle',
      'nestettä valuu kädelle #fi3s-on1-g-bijtend': 'syövyttää ihoa',
      'pääkallo #fi3s-on1-g-doodshoofd': 'myrkyllistä',
    },
    'ask': {
      'Mihin numeroon soitat, kun joku on maistanut kielon marjaa ja voi vielä hyvin?': '0800 147 111~116 111/118',
      'Kyy puri kaveria nilkkaan. Mitä teet?': 'soitan 112 ja pyydän häntä olemaan paikallaan~pyydän häntä juoksemaan kotiin/sidon jalan tiukasti ja imen myrkyn pois suulla',
      'Löydät mökin hyllystä pullon, jossa ei ole etikettiä. Mitä teet?': 'jätän pullon ja kerron aikuiselle~haistan varovasti, mitä siinä on/kaadan sen viemäriin',
      'Pikkuveljen kädessä on tyhjä pilleripurkki. Mitä teet?': 'kerron heti aikuiselle~annan hänelle makeisen/odotan, tuleeko vatsakipu',
    },
  },
  'G3-815': {
    'sort|Haluaako kaveri jatkaa? Rastita.': {
      'Kaveri sanoo: ”Lopeta!”': 'ei halua',
      'Kaveri hymyilee ja ojentaa kätensä.': 'haluaa',
      'Kaveri kääntyy pois ja on hiljaa.': 'ei halua',
      'Kaveri jähmettyy paikalleen.': 'ei halua',
      'Kaveri alkaa itkeä.': 'ei halua',
      'Kaveri antaa luvan lainata pipoa.': 'haluaa',
      'Kaveri tulee itse viereen istumaan.': 'haluaa',
      'Kaveri vetää kätensä pois.': 'ei halua',
      'Kaveri nauraa ja kutittaa takaisin.': 'haluaa',
      'Kaveri sanoo: ”Joo, halataan!”': 'haluaa',
    },
    'tf|Oikein vai väärin? Rastita.': {
      'Aikuisellekin saa sanoa ei, jos kosketus tuntuu pahalta.': 'oikein',
      'Kaverin puhelinta saa lukea luvatta.': 'väärin',
      'Kun kerran suostuu, pitää suostua aina.': 'väärin',
      'Kiltin lapsen pitää antaa halata.': 'väärin',
      'Jos toinen on hiljaa, hän suostuu.': 'väärin',
      'Mielen saa muuttaa kesken leikin.': 'oikein',
      'Rajoista ei saa puhua kenellekään.': 'väärin',
      'Halata saa, kun toinen haluaa.': 'oikein',
      'Hiljainen ei on myös ei.': 'oikein',
      'Uimapuvun alue on yksityinen.': 'oikein',
    },
    'match|Mitä voit sanoa? Yhdistä.': {
      'Joku tulee jonossa aivan kiinni.': '”Ota askel taaksepäin, kiitos.”',
      'Sinusta otetaan kuva.': '”Poista kuva. En antanut lupaa.”',
      'Joku tulee vessaan kysymättä.': '”Koputa ja odota vuoroasi.”',
      'Täti haluaa suukon.': '”En halua suukkoa. Voin vilkuttaa.”',
      'Kaveri ottaa eväitäsi.': '”Ne ovat minun. Kysy ensin.”',
      'Kaveri hyppää selkääsi.': '”Lopeta heti. Se sattuu.”',
      'Joku kutittaa liikaa.': '”Lopeta, se ei ole enää kivaa.”',
      'Kaveri lukee viestejäsi.': '”Puhelimeni on yksityinen. Anna se takaisin.”',
    },
    'ask': {
      'Leikkikaveri vaihtoi mieltään. Mitä se tarkoittaa?': 'Leikki loppuu tai muuttuu.~Hän rikkoi lupauksensa./Leikki jatkuu silti.',
      'Sanot ei, mutta toinen jatkaa. Mitä teet?': 'lähden pois ja kerron aikuiselle~annan hänen jatkaa/päätän olla sanomatta enää mitään',
      'Lääkäri tutkii vatsaasi. Mikä kuuluu hyvään tutkimukseen?': 'Lääkäri kertoo, mitä tekee.~Lääkäri kieltää kysymykset./Lääkäri pyytää pitämään sen salassa.',
      'Et tiedä, haluaako kaveri halata. Mitä teet?': 'kysyn ja odotan vastausta~halaan nopeasti/pyydän muita kysymään',
    },
  },
  'G3-728': {
    'sort|Millainen salaisuus se on? Rastita.': {
      'Suunnittelemme opettajalle yllätysjuhlat.': 'hyvä',
      'Leivoimme mummille salaa kakun.': 'hyvä',
      'Tuntematon pyytää minusta kuvia.': 'paha',
      'Askartelin siskolle joulukortin.': 'hyvä',
      'Aikuinen koskee minuun ja kieltää kertomasta.': 'paha',
      'Isompi oppilas ottaa minulta rahaa ja kieltää kertomasta.': 'paha',
      'Isän syntymäpäivälahja on piilossa kaapissa.': 'hyvä',
      'Piilotin kaverin pulpettiin iloisen viestin.': 'hyvä',
      'Joku uhkaa minua, jos kerron.': 'paha',
      'Kaveri kertoo, että häntä lyödään kotona, ja pyytää minua olemaan hiljaa.': 'paha',
      'Joku antaa karkkia, jotta olisin hiljaa.': 'paha',
    },
    'sort|Saako tämän pitää salassa? Rastita.': {
      'Joku antaa karkkia, jotta olisin hiljaa.': 'pitää kertoa',
      'Kaveri kertoo, että häntä lyödään kotona, ja pyytää minua olemaan hiljaa.': 'pitää kertoa',
      'Askartelin siskolle joulukortin.': 'saa',
      'Isompi oppilas ottaa minulta rahaa ja kieltää kertomasta.': 'pitää kertoa',
      'Piilotin kaverin pulpettiin iloisen viestin.': 'saa',
      'Aikuinen koskee minuun ja kieltää kertomasta.': 'pitää kertoa',
      'Joku uhkaa minua, jos kerron.': 'pitää kertoa',
      'Tuntematon pyytää minusta kuvia.': 'pitää kertoa',
      'Isän syntymäpäivälahja on piilossa kaapissa.': 'saa',
      'Leivoimme mummille salaa kakun.': 'saa',
      'Suunnittelemme opettajalle yllätysjuhlat.': 'saa',
    },
    'tf|Oikein vai väärin? Rastita.': {
      'Lupaus on tärkeämpi kuin turvallisuus.': 'väärin',
      'Pahasta salaisuudesta saa aina kertoa aikuiselle.': 'oikein',
      'Jos aikuinen ei kuuntele, kerron toiselle.': 'oikein',
      'Lahja tekee pahasta salaisuudesta hyvän.': 'väärin',
      'Paha salaisuus on lapsen oma syy.': 'väärin',
      'Uhkauksesta pitää olla hiljaa.': 'väärin',
      'Kaverin huolesta kannattaa puhua aikuiselle.': 'oikein',
      'Lasten ja nuorten puhelimessa ei tarvitse sanoa nimeään.': 'oikein',
      'Kertominen on kantelua.': 'väärin',
      'Hyvä salaisuus paljastuu pian.': 'oikein',
      'Lapsen pitää ratkaista aikuisten ongelmat.': 'väärin',
      'Aikuisen tehtävä on suojella lasta.': 'oikein',
      'Avun pyytäminen on rohkeaa.': 'oikein',
      'Apua saa pyytää vain kerran.': 'väärin',
      'Vaikea asia voi olla helpompi kirjoittaa kuin sanoa.': 'oikein',
      'Pahasta salaisuudesta puhutaan vain kaverille.': 'väärin',
    },
    'ask': {
      'Mikä kertoo, että salaisuus on hyvä?': 'Se paljastuu pian ja ilahduttaa.~Siitä ei saa koskaan puhua./Siitä saa aina rahaa tai karkkia.',
      'Kaveri kertoo sinulle pahan salaisuuden. Mitä teet?': 'kerron siitä luotettavalle aikuiselle~kerron siitä koko luokalle/pidän lupauksen, vaikka pelottaa',
      'Joku sanoo: ”Kukaan ei usko sinua.” Mitä se on?': 'pelottelua, jotta olisit hiljaa~hyvä neuvo/totta, koska aikuinen sanoi niin',
      'Kerroit aikuiselle, mutta hän ei uskonut. Mitä teet?': 'kerron toiselle aikuiselle~luovutan/syytän itseäni',
      'Pikkuveli pyytää: ”Älä kerro äidille lahjasta.” Millainen salaisuus se on?': 'hyvä~paha/vaarallinen',
    },
  },
  'G3-876': {
    'sort|Onko se pyyntö vai painostusta? Rastita.': {
      '”Kaikki muutkin tekevät sen!”': 'painostus',
      '”Jos et tule, et ole enää kaverini.”': 'painostus',
      '”Mitä sinä haluaisit tehdä?”': 'pyyntö',
      '”Jos et hyppää, nauramme sinulle.”': 'painostus',
      '”Tuletko mukaan? Ei ole pakko.”': 'pyyntö',
      '”Oletko vauva, kun et uskalla?”': 'painostus',
      '”Voit myös katsoa ensin, jos jännittää.”': 'pyyntö',
      '”Haluatko tulla pelaamaan?”': 'pyyntö',
      '”Tee se nyt, kukaan ei saa tietää.”': 'painostus',
      '”Lainaisitko kynää? Sano vain, jos et voi.”': 'pyyntö',
    },
    'tf|Oikein vai väärin? Rastita.': {
      'Ei-sanan saa sanoa ilman selitystä.': 'oikein',
      'Tupakka ja nuuska ovat haitallisia kaikille.': 'oikein',
      'Kun sanon ei, olen ilkeä.': 'väärin',
      'Hyvä kaveri kunnioittaa vastausta.': 'oikein',
      'Kaverin pitää suostua, jos pyydän.': 'väärin',
      'Painostus on leikki, jos muut nauravat.': 'väärin',
      'Aikuiselta voi pyytää apua.': 'oikein',
      'Rohkea tekee, mitä muut käskevät.': 'väärin',
      'Lähteminen pois on hyvä keino.': 'oikein',
      'Alkoholi sopii lapsille, jos sitä on vähän.': 'väärin',
    },
    'match|Mikä vastaus sopii? Yhdistä.': {
      '”Kaikki muutkin tekevät sen.”': '”Minä päätän omista asioistani.”',
      '”Etkö uskalla?”': '”Uskallan sanoa ei.”',
      '”Mitä vanhempasi muka siitä tietävät?”': '”Kerron kotona kaiken.”',
      '”Mennään heikolle jäälle!”': '”En tule. Leikitään mieluummin pihalla.”',
      '”Yksi kerta ei haittaa.”': '”Minulle sekin on liikaa.”',
      '”Kukaan ei saa tietää.”': '”Jos se pitää salata, en tee sitä.”',
      '”Ota karkki, kukaan ei näe.”': '”En ota. Se olisi varastamista.”',
      '”Et ole enää kaverini.”': '”Hyvä kaveri ei uhkaile.”',
    },
    'ask': {
      'Sanoit ei, mutta kaveri kysyy yhä uudelleen. Mitä teet?': 'lähden pois~huudan hänelle kaikkien kuullen/suostun, jotta hän lopettaa',
      'Miksi lyhyt vastaus toimii usein parhaiten?': 'Siitä on vaikea väitellä.~Se on ilkeä./Sitä ei kukaan ehdi kuulla.',
      'Mistä huomaat, että kyse ei ole enää pyynnöstä?': 'Vastaus ”ei” ei kelpaa.~Kaveri antaa aikaa miettiä./Kaveri kysyy ystävällisesti.',
      'Näet, että kaveria painostetaan. Mitä teet?': 'menen hänen viereensä ja tuen häntä~kuvaan tilanteen/odotan kauempana',
      'Suostuit, vaikka et olisi halunnut. Mitä teet nyt?': 'kerron siitä aikuiselle~häpeän ja olen hiljaa/teen niin uudestaan',
    },
  },
  'G3-969': {
    'sort|Riitaa vai kiusaamista? Rastita.': {
      'Ryhmä jättää yhden aina leikin ulkopuolelle.': 'kiusaamista',
      'Samaa oppilasta haukutaan joka välitunti.': 'kiusaamista',
      'Isompi ottaa saman lapsen pipon joka aamu.': 'kiusaamista',
      'Sisarukset haluavat saman paikan sohvalta.': 'riitaa',
      'Ryhmä nauraa aina, kun yksi oppilas puhuu.': 'kiusaamista',
      'Kaverit ovat eri mieltä joukkueista ja sopivat sitten.': 'riitaa',
      'Kaksi oppilasta kinastelee, kumpi aloittaa.': 'riitaa',
      'Yhdestä jaetaan ilkeitä kuvia viikosta toiseen.': 'kiusaamista',
      'Kaksi kaveria väittelee pelin säännöistä.': 'riitaa',
    },
    'tf|Oikein vai väärin? Rastita.': {
      'Jokaisella on oikeus turvalliseen kouluun.': 'oikein',
      'Koulun pitää puuttua kiusaamiseen.': 'oikein',
      'Kiusaamisesta kerrotaan aikuiselle.': 'oikein',
      'Kiusaaminen kuuluu lapsuuteen.': 'väärin',
      'Sivusta katsova voi auttaa.': 'oikein',
      'Myös netissä voi kiusata.': 'oikein',
      'Kertominen on kantelua.': 'väärin',
      'Yhden jättäminen ulkopuolelle ei satuta.': 'väärin',
      'Kiusaaminen on kiusatun oma vika.': 'väärin',
      'Netissä saa kirjoittaa mitä vain.': 'väärin',
    },
    'sort|Auttaako tämä kiusattua? Ympyröi kyllä tai ei.': {
      'nauran mukana': 'ei',
      'kiusaan kiusaajaa takaisin': 'ei',
      'kuvaan ja jaan videon': 'ei',
      'menen kiusatun viereen': 'kyllä',
      'sanon, että se on hänen oma vikansa': 'ei',
      'pyydän kiusatun leikkiin': 'kyllä',
      'kävelen ohi enkä kerro': 'ei',
      'sanon: ”Lopeta!”': 'kyllä',
      'kysyn kiusatulta, miten hän voi': 'kyllä',
      'kerron opettajalle, mitä näin': 'kyllä',
    },
    'ask': {
      'Kiusaaja sanoo: ”Se oli vitsi.” Milloin jokin on vitsi?': 'kun kaikki nauravat, myös se, jolle sanotaan~kun kertoja nauraa itse/kun moni katsoo vierestä, eikä kukaan sano mitään',
      'Kerroit kerran, mutta kiusaaminen jatkuu. Mitä teet?': 'kerron uudelleen, myös toiselle aikuiselle~odotan kesälomaan asti, jos se vaikka loppuisi/päätän kestää sen',
      'Mikä erottaa kiusaamisen yhdestä riidasta?': 'Se toistuu, ja toinen on alakynnessä.~Se tapahtuu vain koulussa./Siinä huudetaan kovempaa.',
      'Miksi viesti kannattaa tallentaa?': 'Aikuinen näkee, mitä tapahtui.~Sen voi lähettää muille./Siihen voi kostaa myöhemmin yhdessä.',
    },
  },
  'G3-882': {
    'sort|Voiko tämän kertoa netissä kaikille? Rastita.': {
      'mikä peli on hauska': 'voi',
      'nimimerkki, jossa ei ole nimeäni': 'voi',
      'kuva, jossa näkyy koulun nimi': 'ei',
      'mitä musiikkia kuuntelen': 'voi',
      'kotiosoitteeni': 'ei',
      'lempieläimeni': 'voi',
      'milloin olen yksin kotona': 'ei',
      'lempiruokani': 'voi',
      'aikuisen pankkikortin numero': 'ei',
      'puhelinnumeroni': 'ei',
      'salasanani': 'ei',
    },
    'tf|Oikein vai väärin? Rastita.': {
      'Pitkä salasana on parempi kuin lyhyt.': 'oikein',
      'Netissä voi esiintyä toisena ihmisenä.': 'oikein',
      'Kaikki netissä on totta.': 'väärin',
      'Oma nimi on hyvä salasana.': 'väärin',
      'Jaettua kuvaa on vaikea saada pois netistä.': 'oikein',
      'Kuvaan tarvitaan lupa.': 'oikein',
      'Tuntemattoman voi tavata yksin, jos hän on mukava.': 'väärin',
      'Salasanan voi kertoa kaikille kavereille.': 'väärin',
      'Outo viesti näytetään aikuiselle.': 'oikein',
      'Ikärajasta ei tarvitse välittää.': 'väärin',
      'Paljon tykkäyksiä todistaa asian todeksi.': 'väärin',
      'Kuva voi olla muokattu.': 'oikein',
      'Hyvässä uutisessa kerrotaan, kuka sen on kirjoittanut.': 'oikein',
      'Mainos kertoo tuotteesta koko totuuden.': 'väärin',
      'Poistettu viesti katoaa varmasti kaikilta.': 'väärin',
      'Sivulta voi poistua milloin tahansa.': 'oikein',
    },
    'ask': {
      'Näet videon, joka pelottaa. Mitä teet?': 'suljen sen ja kerron aikuiselle~katson sen loppuun, vaikka pelottaa/lähetän sen kaverille',
      'Tuntematon pyytää pelissä kuvaasi. Mitä teet?': 'en lähetä ja kerron aikuiselle~lähetän vanhan kuvan/pyydän ensin hänen kuvansa',
      'Pelin ikäraja on 12. Olet 9. Mitä teet?': 'kysyn huoltajalta ja valitsen toisen pelin~pelaan kaverin tunnuksilla/valehtelen ikäni',
      'Kaveri pyytää salasanaasi. Mitä teet?': 'pidän salasanan omana tietonani~kerron sen, jos hän kertoo omansa/kirjoitan sen luokan taululle',
      'Haluat julkaista kuvan kaveristasi. Mitä teet ensin?': 'kysyn kaverilta luvan~julkaisen sen ja kerron myöhemmin/kysyn muilta, onko kuva hauska',
    },
    'tick|Mikä salasana on paras? Rastita ja perustele.': {
      'lumi-pöllö-kaakao-77 #': 'paras',
      'kivi-kettu-pulla-39 #': 'paras',
      'sateinen-banaani-kuu-58 #': 'paras',
      'tuuli-saapas-lohi-24 #': 'paras',
      'hattu-meri-porkkana-61 #': 'paras',
    },
  },
  'G3-916': {
    'match|Mitä siitä seuraa? Yhdistä.': {
      'Pilvi peittää Auringon.': 'Varjot katoavat pihalta.',
      'Maa pyörii akselinsa ympäri.': 'Tulee päivä ja yö.',
      'Maa kiertää Auringon.': 'Kuluu yksi vuosi.',
      'Kuu kiertää Maan.': 'Kuluu noin kuukausi.',
      'Suomi on kallellaan Aurinkoa kohti.': 'Suomessa on kesä.',
      'Aurinko valaisee Kuuta.': 'Näemme Kuun taivaalla.',
      'Kuu tulee Auringon eteen.': 'Päivällä hämärtyy hetkeksi.',
    },
    'tf|Oikein vai väärin? Rastita.': {
      'Kun Suomessa on yö, jossain muualla on päivä.': 'oikein',
      'Yöllä Aurinko sammuu.': 'väärin',
      'Kuu on isompi kuin Maa.': 'väärin',
      'Maa kiertää Aurinkoa.': 'oikein',
      'Aurinko kiertää Maata.': 'väärin',
      'Aurinko on paljon isompi kuin Maa.': 'oikein',
      'Aurinko on tähti.': 'oikein',
      'Kuu loistaa omaa valoaan.': 'väärin',
      'Kuu heijastaa Auringon valoa.': 'oikein',
      'Maa seisoo paikallaan.': 'väärin',
      'Planeetat kiertävät Kuuta.': 'väärin',
      'Pilvet sammuttavat Auringon.': 'väärin',
      'Malli auttaa näkemään, mitä ei voi nähdä kerralla.': 'oikein',
      'Maa kiertää Auringon yhdessä päivässä.': 'väärin',
      'Kuussa on käynyt ihmisiä.': 'oikein',
      'Tähtiä on taivaalla myös päivällä.': 'oikein',
    },
    'sort|Kuinka kauan se kestää? Rastita.': {
      'Maa pyörii kerran ympäri.': 'vuorokausi',
      'Kesä, syksy, talvi ja kevät ovat menneet ohi.': 'vuosi',
      'Kuu näyttää taas yhtä kapealta sirpiltä kuin viimeksi.': 'kuukausi',
      'Täysikuun jälkeen odotat seuraavaa täysikuuta.': 'kuukausi',
      'On ollut yksi päivä ja yksi yö.': 'vuorokausi',
      'Joulusta tulee seuraava joulu.': 'vuosi',
      'Kuu kiertää Maan kerran.': 'kuukausi',
      'Aurinko nousee, laskee ja nousee taas.': 'vuorokausi',
      'Sinulla on taas syntymäpäivä.': 'vuosi',
      'Maa kiertää Auringon kerran.': 'vuosi',
    },
    'gap|Täydennä teksti.': {
      'Maa pyörii ___ ympäri.': 'akselinsa',
      'Kun Suomi on ___ päin, meillä on päivä.': 'Aurinkoon',
      'Kun Suomi on Aurinkoon päin, meillä on ___.': 'päivä',
      'Kun Suomi kääntyy pois ___, tulee yö.': 'Auringosta',
      'Kun Suomi kääntyy pois Auringosta, tulee ___.': 'yö',
      'Aamulla Maa on taas pyörinyt niin, että näemme ___.': 'valon',
      '___ kiertää Maata.': 'Kuu',
      'Se ei loista itse, vaan ___ valoa.': 'heijastaa',
      'Matka kestää noin ___.': 'kuukauden',
      'Yksi kierros kestää ___.': 'vuoden',
      'Samalla Maa ___ ja päivät vaihtuvat öiksi.': 'pyörii',
      'Samalla Maa pyörii ja ___ vaihtuvat öiksi.': 'päivät',
      'Aurinko on ___, ja Maa on planeetta.': 'tähti',
      'Aurinko on tähti, ja Maa on ___.': 'planeetta',
      'Kuu kiertää ___.': 'Maata',
    },
    'ask': {
      'Missä asennossa Suomi on keskipäivällä?': 'Aurinkoon päin~Kuun takana/poispäin Auringosta',
      'Montako kertaa Maa pyörii ympäri viikossa?': 'seitsemän~kolmekymmentä/yhden',
      'Olet yhdeksänvuotias. Montako kertaa Maa on kiertänyt Auringon elämäsi aikana?': 'yhdeksän~noin sata/yhden',
      'Miksi mallissa Maa on pieni pallo?': 'Oikea Maa ei mahdu paperille.~Maa on pienempi kuin jalkapallo./Maa pienenee joka vuosi.',
      'Noin montako kertaa Kuu kiertää Maan vuodessa?': 'noin kaksitoista~noin 365/noin kolme',
    },
  },
  'G3-082': {
    'tf|Oikein vai väärin? Rastita.': {
      'Talvella Aurinko on kylmempi.': 'väärin',
      'Kesällä Suomi on kallellaan Aurinkoa kohti.': 'oikein',
      'Maa kiertää Auringon vuodessa.': 'oikein',
      'Kesällä Maa on paljon lähempänä Aurinkoa.': 'väärin',
      'Joulukuussa päivät ovat Suomessa lyhyitä.': 'oikein',
      'Maan akseli on kallellaan.': 'oikein',
      'Vuodenajat johtuvat pilvistä.': 'väärin',
      'Kesäkuussa Suomessa on vuoden lyhin päivä.': 'väärin',
      'Vuodenaika on sama kaikkialla maailmassa.': 'väärin',
      'Kesällä Aurinko nousee korkealle.': 'oikein',
    },
    'cell|Laske.': {
      'Montako tuntia pidempi valoisa aika on kesäkuussa kuin joulukuussa? – vastaus': '13 tuntia',
      'Montako tuntia pimeää on joulukuun vuorokaudessa? – vastaus': '18 tuntia',
      'Montako tuntia pimeää on kesäkuun vuorokaudessa? – vastaus': '5 tuntia',
      'Montako tuntia pidempi valoisa aika on maaliskuussa kuin joulukuussa? – vastaus': '6 tuntia',
      'Montako tuntia lyhyempi valoisa aika on syyskuussa kuin kesäkuussa? – vastaus': '7 tuntia',
    },
  },
  'G3-220': {
    'tf|Oikein vai väärin? Rastita.': {
      'Avaruusasema seisoo Kuun pinnalla.': 'väärin',
      'Kuussa ei ole ilmaa.': 'oikein',
      'Astronautti tarvitsee Kuussa avaruuspuvun.': 'oikein',
      'Kuussa asuu nyt ihmisiä.': 'väärin',
      'Ihminen on käynyt Auringossa.': 'väärin',
      'Kaikki satelliitit ovat ihmisiä kuljettavia aluksia.': 'väärin',
      'Avaruusasemalla tehdään kokeita.': 'oikein',
      'Satelliitti kiertää Maata.': 'oikein',
      'Astronautit hengittävät Kuussa ilman pukua.': 'väärin',
      'Avaruusasemalla ihmiset leijuvat.': 'oikein',
    },
    'match|Mitä tapahtui sinä vuonna? Yhdistä. Vihjeet: Ensin lähti satelliitti, sitten ihminen. Kuuhun mentiin 60-luvun lopussa. Avaruusasemalle muutettiin vuosituhannen vaihteessa. Suomen satelliitti on tapahtumista uusin.': {
      '1957': 'Ensimmäinen satelliitti lähtee avaruuteen.',
      '1961': 'Juri Gagarin lentää avaruuteen.',
      '1969': 'Ihminen kävelee Kuussa.',
      '2000': 'Ihmisiä muuttaa avaruusasemalle.',
      '2017': 'Suomen ensimmäinen satelliitti lähtee.',
    },
    'cell|Laske vuosien väli.': {
      '1957–1961 – vuosia': '4',
      '1969–2017 – vuosia': '48',
      '1961–1969 – vuosia': '8',
      '1957–2000 – vuosia': '43',
      '1969–2000 – vuosia': '31',
      '1961–2017 – vuosia': '56',
      '2000–2017 – vuosia': '17',
      '1961–2000 – vuosia': '39',
      '1957–1969 – vuosia': '12',
      '1963–2017 – vuosia': '54',
    },
    'cell|Laske aikajanan avulla.': {
      'Montako vuotta kului ensimmäisestä satelliitista Gagarinin lentoon? – vastaus': '4 vuotta',
      'Montako vuotta kului ensimmäisestä kuukävelystä Suomen satelliittiin? – vastaus': '48 vuotta',
      'Montako vuotta kului Gagarinin lennosta ensimmäiseen kuukävelyyn? – vastaus': '8 vuotta',
      'Montako vuotta kului ensimmäisestä satelliitista avaruusaseman asuttamiseen? – vastaus': '43 vuotta',
      'Montako vuotta kului ensimmäisestä kuukävelystä avaruusaseman asuttamiseen? – vastaus': '31 vuotta',
      'Montako vuotta kului Gagarinin lennosta Suomen satelliittiin? – vastaus': '56 vuotta',
      'Montako vuotta kului avaruusaseman asuttamisesta Suomen satelliittiin? – vastaus': '17 vuotta',
      'Montako vuotta kului Gagarinin lennosta avaruusaseman asuttamiseen? – vastaus': '39 vuotta',
      'Montako vuotta kului ensimmäisestä satelliitista ensimmäiseen kuukävelyyn? – vastaus': '12 vuotta',
      'Montako vuotta kului Tereškovan lennosta Suomen satelliittiin? – vastaus': '54 vuotta',
    },
  },
  'G3-432': {
    'tf|Oikein vai väärin? Rastita.': {
      'Varjo on pisin keskellä päivää.': 'väärin',
      'Etelä on pohjoista vastapäätä.': 'oikein',
      'Itä ja länsi ovat sama suunta.': 'väärin',
      'Sammal kasvaa aina vain puun pohjoispuolella.': 'väärin',
      'Kompassi osoittaa aurinkoa kohti.': 'väärin',
      'Aurinko laskee itään.': 'väärin',
      'Aurinko nousee idässä.': 'oikein',
      'Kompassi toimii myös yöllä.': 'oikein',
      'Varjo osoittaa poispäin auringosta.': 'oikein',
      'Kartassa pohjoinen on yleensä ylhäällä.': 'oikein',
    },
    'fill|Täydennä lauseet.': {
      'Aamulla aurinko paistaa': 'idästä',
      'Noin kello 13 aurinko paistaa': 'etelästä',
      'Illalla aurinko paistaa': 'lännestä',
      'Neulan punainen pää osoittaa kohti': 'pohjoista',
    },
    'cell|Missä suunnassa aurinko on silloin?': {
      'kello 13 – aurinko on': 'etelässä',
      'kello 19 – aurinko on': 'lännessä',
      'kello 8 – aurinko on': 'idässä',
      'kello 7 – aurinko on': 'idässä',
      'kello 18 – aurinko on': 'lännessä',
      'kello 20 – aurinko on': 'lännessä',
    },
  },
  'G3-919': {
    'sort|Mikä aine on? Rastita.': {
      'vesi #fi3s-oy1-eau': 'neste',
      'kuplat limonadissa #fi3s-ox3-bubbelvatten': 'kaasu',
      'maito #fi3s-op-mjolk': 'neste',
      'kivi #fi3s-oy1-caillou': 'kiinteä',
      'ilma ilmapallossa #fi3s-ox3-ballong': 'kaasu',
      'suklaa #fi3s-ox2-chokladfast': 'kiinteä',
      'jääpala #isbit-hand': 'kiinteä',
      'ruokaöljy #fi3s-ox3-matolja': 'neste',
      'naula #fi3s-ox3-spik': 'kiinteä',
      'mehu #fi3s-ox3-saft': 'neste',
      'hiekkajyvä': 'kiinteä',
      'kolikko': 'kiinteä',
      'ilma pyöränrenkaassa': 'kaasu',
      'happi': 'kaasu',
      'sade': 'neste',
      'helium ilmapallossa': 'kaasu',
      'sulanut voi': 'neste',
      'lasi': 'kiinteä',
      'vesihöyry': 'kaasu',
      'kynttilä, joka ei pala': 'kiinteä',
      'shampoo': 'neste',
      'bensiini': 'neste',
      'puupalikka': 'kiinteä',
      'hunaja': 'neste',
      'riisinjyvä': 'kiinteä',
      'tuuli': 'kaasu',
      'sulanut jäätelö': 'neste',
      'ilma saippuakuplan sisällä': 'kaasu',
      'hiilidioksidi': 'kaasu',
      'hikipisara': 'neste',
      'hengitysilma': 'kaasu',
      'jäätynyt lätäkkö': 'kiinteä',
      'siirappi': 'neste',
      'saippuavesi': 'neste',
      'teräslusikka': 'kiinteä',
      'kuiva spagetti': 'kiinteä',
    },
    'tf|Oikein vai väärin? Rastita.': {
      'Öljy on neste.': 'oikein',
      'Kivi ottaa astian muodon.': 'väärin',
      'Maito on kaasua.': 'väärin',
      'Jää on neste.': 'väärin',
      'Jää on kiinteää vettä.': 'oikein',
      'Kaasu voi levitä koko huoneeseen.': 'oikein',
      'Neste ottaa astian muodon.': 'oikein',
      'Kaikki kaasut näkyvät.': 'väärin',
      'Ilma on kaasua.': 'oikein',
      'Ilmaa ei ole tyhjässä lasissa.': 'väärin',
    },
    'fill|Kirjoita: kiinteä, neste tai kaasu.': {
      'Aine ottaa pullon muodon, ja sen pinta on vaakasuora.': 'neste',
      'Aine on renkaan sisällä ja pitää sen täynnä.': 'kaasu',
      'Aine valuu lasista ja leviää pöydälle.': 'neste',
      'Aine pysyy samanmuotoisena, vaikka siirrät sen astiaan.': 'kiinteä',
      'Aine täyttää koko huoneen, eikä sitä näe.': 'kaasu',
      'Aineen voi katkaista, mutta se ei valu.': 'kiinteä',
    },
    'ask': {
      'Mitä yhteistä on kivellä ja jäällä?': 'Molemmat pitävät muotonsa.~Molemmat sulavat lämpimässä kädessä./Molemmat valuvat hitaasti.',
      'Pyörän rengas on täynnä. Mitä sisällä on?': 'kaasua, jota ei näe~ei yhtään mitään, se on tyhjä/kiinteää kumia',
      'Miten todistat, että hunaja on neste?': 'Se valuu ja ottaa astian muodon.~Se on keltaista ja makeaa./Sitä on purkissa.',
      'Kaadat vettä kapeasta lasista leveään. Mikä muuttuu?': 'veden muoto~aine toiseksi/veden määrä',
      'Jäätelö sulaa lautaselle. Mitä sille tapahtuu?': 'Kiinteä muuttuu nesteeksi.~Kiinteä muuttuu heti kaasuksi./Neste muuttuu kaasuksi.',
    },
  },
  'G3-719': {
    'match|Mitä tapahtuu? Yhdistä.': {
      'Lätäkkö on yöllä pakkasessa.': 'Se jäätyy.',
      'Märkä pyyhe on narulla.': 'Vesi haihtuu ilmaan.',
      'Vesihöyry osuu kylmään ikkunaan.': 'Se tiivistyy pisaroiksi.',
      'Jääpala on lämpimässä.': 'Se sulaa.',
      'Vesi on pakastimessa.': 'Siitä tulee jäätä.',
      'Hiukset ovat märät uinnin jälkeen.': 'Vesi haihtuu niistä.',
      'Lumiukko on auringossa.': 'Lumi sulaa.',
      'Silmälasit huurtuvat, kun tulet sisään.': 'Vesihöyry tiivistyy laseihin.',
    },
    'tf|Oikein vai väärin? Rastita.': {
      'Pyykki kuivuu parhaiten jääkaapissa.': 'väärin',
      'Vesi jäätyy, kun on 0 °C tai kylmempää.': 'oikein',
      'Pilvessä ei ole lainkaan vettä.': 'väärin',
      'Jää sulaa pakastimessa.': 'väärin',
      'Tuuli kuivattaa pyykkiä nopeammin.': 'oikein',
      'Jää ja vesi ovat samaa ainetta.': 'oikein',
      'Lämpö sulattaa jään.': 'oikein',
      'Haihtunut vesi on ilmassa.': 'oikein',
      'Vesi jäätyy kesällä pöydällä.': 'väärin',
      'Haihtunut vesi lakkaa olemasta.': 'väärin',
      'Jää kelluu vedessä.': 'oikein',
      'Suolavesi jäätyy helpommin kuin makea vesi.': 'väärin',
      'Haihtuminen vaatii kiehuvaa vettä.': 'väärin',
      'Aamukaste on tiivistynyttä vettä.': 'oikein',
      'Myös kylmässä pyykki kuivuu hitaasti.': 'oikein',
      'Jää on raskaampaa kuin vesi ja uppoaa.': 'väärin',
      'Vesihöyry on jäätä.': 'väärin',
      'Kynttilävahakin voi sulaa ja jähmettyä.': 'oikein',
    },
    'fill|Kirjoita: haihtuu, jäätyy, sulaa tai tiivistyy.': {
      'Märät hiukset kuivuvat. Vesi …': 'haihtuu',
      'Lätäkkö katoaa aurinkoisena päivänä. Vesi …': 'haihtuu',
      'Peili huurtuu, kun käyt suihkussa. Vesihöyry …': 'tiivistyy',
      'Järven pinta kovettuu talvella. Vesi …': 'jäätyy',
      'Kylmän lasin pintaan tulee pisaroita. Vesihöyry …': 'tiivistyy',
      'Lumiukko muuttuu lätäköksi. Lumi …': 'sulaa',
    },
    'ask': {
      'Mihin lätäkön vesi menee?': 'ilmaan vesihöyryksi~kokonaan pois maailmasta/taivaalle jääksi',
      'Mikä muuttuu, kun vesi jäätyy?': 'olomuoto~aine toiseksi aineeksi/maku suolaiseksi',
      'Mikä muutos on sulamisen vastakohta?': 'jäätyminen~haihtuminen/kiehuminen',
      'Miksi tiet hiekoitetaan, kun ilta kylmenee?': 'Märkä tie jäätyy.~Hiekka sulattaa asfaltin./Märkä tie haihtuu.',
      'Tulet pakkasesta sisään, ja silmälasit huurtuvat. Miksi?': 'Vesihöyry tiivistyy kylmään lasiin.~Lasi alkaa sulaa sisällä./Pakkanen tulee ovesta mukana.',
    },
  },
  'G3-024': {
    'match|Mitä vedessä tapahtuu? Yhdistä.': {
      'ruokasooda ja etikka #fi3s-ox3-mix-bikarb': 'kuplii',
      'ruokaöljy #fi3sx-xmix-oljy': 'nousee pinnalle',
      'suola #fi3s-ox3-mix-salt': 'liukenee: sitä ei enää näe',
      'hiekka #fi3s-ox3-mix-sand': 'vajoaa pohjalle',
      'sokeri #fi3s-ox3-mix-salt': 'liukenee: sitä ei enää näe',
      'pippuri #fi3sx-xmix-pippuri': 'jää enimmäkseen pinnalle',
    },
    'sort|Liukeneeko aine veteen? Ennusta, kokeile ja rastita.': {
      'pippuri': 'ei liukene',
      'ruokasooda': 'liukenee',
      'riisi': 'ei liukene',
      'sokeri': 'liukenee',
      'hiekka': 'ei liukene',
      'suola': 'liukenee',
      'mehutiiviste': 'liukenee',
      'kivi': 'ei liukene',
      'ruokaöljy': 'ei liukene',
    },
    'fill|Mikä aine se on?': {
      'Etikka sai aineen kuplimaan. Aine on …': 'ruokasooda',
      'Lautaselle jäi valkoisia kiteitä, kun vesi oli haihtunut. Aine on …': 'suola',
      'Jyvät makaavat lasin pohjalla. Aine on …': 'hiekka',
      'Sekoitimme, mutta neste nousi taas pintaan. Aine on …': 'ruokaöljy',
      'Aine liukeni, eikä etikka saanut vettä kuplimaan. Aine on …': 'suola',
      'Jyvät jäivät suodattimeen. Aine on …': 'hiekka',
      'Pinnalla on keltaisia pisaroita. Aine on …': 'ruokaöljy',
      'Valkoinen jauhe vaahtosi, kun siihen tippui etikkaa. Aine on …': 'ruokasooda',
      'Vesi muuttui sameaksi, ja hetken päästä jyvät olivat pohjalla. Aine on …': 'hiekka',
      'Neste jäi veden päälle kerrokseksi. Aine on …': 'ruokaöljy',
      'Kun lisäsimme etikkaa, vesi kuohui. Aine on …': 'ruokasooda',
      'Jyvät hävisivät näkyvistä, ja vesi on taas kirkasta. Aine on …': 'suola',
    },
    'tf|Oikein vai väärin? Rastita.': {
      'Öljy vajoaa pohjalle.': 'väärin',
      'Liuennut suola on yhä vedessä.': 'oikein',
      'Hiekka liukenee, jos sekoittaa kauan.': 'väärin',
      'Tuntemattoman aineen saa maistaa.': 'väärin',
      'Lämmin vesi liuottaa sokerin nopeammin.': 'oikein',
      'Öljy ja vesi eivät sekoitu.': 'oikein',
      'Hiekka ei liukene veteen.': 'oikein',
      'Liuennut sokeri on kadonnut maailmasta.': 'väärin',
      'Hyvässä kokeessa vettä on joka lasissa yhtä paljon.': 'oikein',
      'Kaikki valkoiset jauheet liukenevat veteen.': 'väärin',
      'Kaakaojauhe voi jäädä paakuiksi kylmään maitoon.': 'oikein',
      'Yksi mittaus riittää todisteeksi.': 'väärin',
      'Kirkas vesi on varmasti puhdasta.': 'väärin',
      'Pieni pisara öljyä liukenee veteen.': 'väärin',
      'Veteen voi liuottaa loputtomasti suolaa.': 'väärin',
      'Kuplat kertovat, että syntyy kaasua.': 'oikein',
      'Koe tehdään samalla tavalla kaikissa laseissa.': 'oikein',
      'Merivedessä on liuennutta suolaa.': 'oikein',
    },
  },
  'G3-025': {
    'match|Mikä keino erottaa seoksen? Yhdistä.': {
      'herneitä ja jauhoja': 'siivilä: jauhe putoaa, pallot jäävät',
      'klemmareita ja hiekkaa': 'magneetti: vain toinen aine on rautaa',
      'hiekkaa ja vettä': 'paperisuodatin: vain neste menee läpi',
      'suolaa ja vettä': 'lautanen ikkunalla: neste haihtuu',
      'korkinpaloja ja kiviä': 'vesiastia: kevyt kelluu, raskas uppoaa',
    },
    'tf|Oikein vai väärin? Rastita.': {
      'Suodatin pidättää veteen liuenneen suolan.': 'väärin',
      'Magneetti vetää rautaa puoleensa.': 'oikein',
      'Suodattimen läpi menee vesi.': 'oikein',
      'Haihtunut vesi jättää suolan lautaselle.': 'oikein',
      'Magneetti nostaa hiekkaa.': 'väärin',
      'Kevyt korkki kelluu.': 'oikein',
      'Sekoitettuja aineita ei voi erottaa.': 'väärin',
      'Klemmari liukenee veteen.': 'väärin',
      'Pastan voi erottaa vedestä siivilällä.': 'oikein',
      'Kivi kelluu, jos vettä on paljon.': 'väärin',
      'Järjestyksellä on väliä, kun seoksessa on monta ainetta.': 'oikein',
      'Alumiinitölkki tarttuu magneettiin.': 'väärin',
      'Suodatettua vettä voi juoda huoletta.': 'väärin',
      'Haihduttaminen erottaa korkin ja kiven.': 'väärin',
      'Jätevedestä erotetaan ensin isot roskat.': 'oikein',
      'Romuttamolla erotetaan rautaa magneetilla.': 'oikein',
    },
    'ask': {
      'Herneet ja jauhot ovat sekaisin. Millä erotat ne?': 'siivilällä~lämmittämällä/magneetilla',
      'Riisi ja rautanaulat ovat sekaisin. Millä erotat ne nopeimmin?': 'magneetilla~haihduttamalla/suodatinpaperilla',
      'Kaakaossa on paakkuja. Miten saat ne pois?': 'kaadan sen siivilän läpi~odotan, että ne haihtuvat/vedän ne pois magneetilla',
      'Sahanpurua ja hiekkaa on sekaisin. Mikä auttaa?': 'vesi, koska puru kelluu~magneetti, koska hiekka on rautaa/odottaminen yön yli',
      'Miksi suola ei jää suodattimeen?': 'Se on liuennut veteen.~Se on liian raskasta./Se on magneettista.',
    },
    'cell|Mihin ominaisuuteen keino perustuu? Täydennä.': {
      'vesiastia – toimii, koska …': 'toinen aine kelluu ja toinen vajoaa',
      'haihduttaminen – toimii, koska …': 'vesi menee ilmaan, mutta aine jää',
      'magneetti – toimii, koska …': 'rauta tarttuu magneettiin',
      'suodatin – toimii, koska …': 'jyvät eivät mahdu paperin rei’istä',
    },
  },
  'G3-886': {
    'sort|Saako tämän laittaa viemäriin? Rastita.': {
      'laastari': 'ei saa',
      'lääke': 'ei saa',
      'hampaidenpesuvesi': 'saa',
      'tiskivesi': 'saa',
      'kosteuspyyhe': 'ei saa',
      'purukumi': 'ei saa',
      'käsienpesuvesi': 'saa',
      'paistorasva': 'ei saa',
      'maali': 'ei saa',
      'vanupuikko': 'ei saa',
      'vessapaperi': 'saa',
    },
    'tf|Oikein vai väärin? Rastita.': {
      'Lääkkeet viedään apteekkiin.': 'oikein',
      'Jätevesi puhdistetaan, ennen kuin se päästetään vesistöön.': 'oikein',
      'Vanhan lääkkeen voi vetää alas pöntöstä.': 'väärin',
      'Maalin voi huuhtoa lavuaariin.': 'väärin',
      'Pönttö ei ole roskakori.': 'oikein',
      'Vessapaperi hajoaa vedessä.': 'oikein',
      'Rasva jähmettyy putkeen.': 'oikein',
      'Puhdistamo poistaa vedestä kaikki aineet.': 'väärin',
      'Puhdistusliina hajoaa kuin vessapaperi.': 'väärin',
      'Tukkeutunut putki aukeaa itsestään yön aikana.': 'väärin',
    },
    'match|Mihin jäte viedään? Yhdistä.': {
      'käytetty laastari #fi3s-ox3-plaster': 'sekajätteeseen',
      'maalijäte #fi3s-ox3-fargburk': 'vaarallisen jätteen keräykseen',
      'vanhat lääkkeet #hospital/medicine': 'apteekkiin',
      'vähän paistorasvaa paperissa #fi3sx-xrasvapaperi': 'biojätteeseen',
      'vanupuikko #fi3s-ox3-tops': 'sekajätteeseen',
      'tyhjä tuubi #fi3sx-xhammastahnatuubi': 'muovinkeräykseen',
    },
    'ask': {
      'Kuka huomaa ensin, että putki on tukossa?': 'talon asukkaat~apteekki/kalat järvessä',
      'Mitä tapahtuu lämpimälle rasvalle kylmässä putkessa?': 'Se kovettuu.~Se haihtuu./Se liukenee veteen.',
      'Miksi puhdistusliina on putkelle ongelma?': 'Se on kestävää kuitua.~Se on putkeen liian kevyt./Se sulaa vedessä heti.',
      'Miksi lääkkeitä ei saa vetää pöntöstä?': 'Aineita pääsee järveen tai mereen.~Ne jäätyvät putkeen./Pönttö menee rikki.',
    },
  },
  'G3-423': {
    'sort|Voiko tämä palaa? Ympyröi kyllä tai ei.': {
      'kangas': 'kyllä',
      'kivi': 'ei',
      'vesi': 'ei',
      'hiekka': 'ei',
      'bensiini': 'kyllä',
      'savi': 'ei',
      'lasi': 'ei',
      'kuiva heinä': 'kyllä',
      'paperi': 'kyllä',
      'kynttilävaha': 'kyllä',
      'puu': 'kyllä',
    },
    'cell|Tuli sammuu. Mikä poistetaan: palava aine, happi vai lämpö?': {
      'Raivataan kuivat oksat pois tulen tieltä. – poistetaan': 'palava aine',
      'Vedän sammutuspeitteen liekkien päälle. – poistetaan': 'happi',
      'Nuotioon ei lisätä enää puita. – poistetaan': 'palava aine',
      'Laitan kannen kattilan päälle. – poistetaan': 'happi',
      'Kaadan nuotion päälle vettä. – poistetaan': 'lämpö',
    },
    'tf|Oikein vai väärin? Rastita.': {
      'Kuiva heinä syttyy helposti.': 'oikein',
      'Hiekka on hyvä polttoaine.': 'väärin',
      'Lapsi saa sytyttää tulen yksin.': 'väärin',
      'Kansi antaa tulelle lisää happea.': 'väärin',
      'Tuli palaa myös ilman ilmaa.': 'väärin',
      'Tuulessa tuli voi levitä nopeasti.': 'oikein',
      'Tuli tarvitsee happea.': 'oikein',
      'Tuli sammuu, jos yksi ehto puuttuu.': 'oikein',
      'Märkä puu syttyy nopeammin kuin kuiva.': 'väärin',
      'Ilmassa on happea.': 'oikein',
      'Hehkuva hiilloskin on vielä kuuma.': 'oikein',
      'Kynttilä sammuu, koska lasi on kylmä.': 'väärin',
      'Tuli palaa ilman ilmaa.': 'väärin',
      'Purkissa ei ole aluksi lainkaan ilmaa.': 'väärin',
      'Purkin sisälle ei pääse uutta happea.': 'oikein',
      'Sammutuspeite toimii kuin kansi.': 'oikein',
    },
    'cell|Laske.': {
      'Montako sekuntia kauemmin kynttilä paloi jättipurkissa kuin pienessä? – vastaus': '29',
      'Montako sekuntia kauemmin kynttilä paloi isossa kuin pienessä purkissa? – vastaus': '12',
      'Montako sekuntia kauemmin kynttilä paloi jättipurkissa kuin isossa? – vastaus': '18',
      'Montako sekuntia kynttilät paloivat pienessä ja isossa purkissa yhteensä? – vastaus': '35',
      'Montako sekuntia kynttilät paloivat isossa ja jättipurkissa yhteensä? – vastaus': '72',
    },
  },
  'G3-424': {
    'match|Mitä aikuinen tekee? Yhdistä.': {
      'Koko huone on savun vallassa.': 'kaikki ulos ja soitto 112',
      'Palovaroitin piippaa lyhyesti minuutin välein.': 'uusi paristo',
      'Pannussa palaa rasva.': 'kansi tai sammutuspeite',
      'Nuotio jää hehkumaan.': 'paljon vettä ja sekoitus',
      'Leivänpaahtimesta tulee savua.': 'ensin pistoke irti seinästä',
    },
    'tf|Oikein vai väärin? Rastita.': {
      'Hissi on nopein tie ulos tulipalossa.': 'väärin',
      'Lapsi hakee ensin lelunsa turvaan.': 'väärin',
      'Sammutuspeite estää hapen pääsyn.': 'oikein',
      'Palavaan rasvaan kaadetaan vettä.': 'väärin',
      'Tulipalossa piiloudutaan sängyn alle.': 'väärin',
      'Savu on vaarallista hengittää.': 'oikein',
      'Hehkuvat hiilet jätetään metsään.': 'väärin',
      'Nuotio sammutetaan, ennen kuin lähdetään.': 'oikein',
      'Hätänumero on 112.': 'oikein',
      'Lapsi varoittaa muita ja menee ulos.': 'oikein',
    },
    'ask': {
      'Palovaroitin soi yöllä. Mitä teet ensin?': 'herätän muut ja lähden ulos~jatkan nukkumista/otan varoittimesta pariston pois',
      'Kynttilä kaatuu ja verho syttyy, kun olet yksin. Mitä teet?': 'menen ulos ja soitan 112~suljen silmät ja odotan/yritän polkea verhon sammuksiin',
      'Nuotiosta on jäljellä vain harmaata tuhkaa. Mitä teet ennen lähtöä?': 'kaadan päälle vettä ja sekoitan~jätän sen siihen/peitän sen kuivilla lehdillä',
      'Paistinpannu syttyy. Miksi vesi on väärin?': 'Kuuma rasva räiskyy, ja tuli leviää.~Pannu menee ruosteeseen./Vesi on liian kallista.',
      'Olet päässyt ulos. Muistat, että puhelin jäi sisään. Mitä teet?': 'jään ulos ja kerron pelastajille~juoksen hakemaan sen/kiipeän sisään ikkunasta',
      'Miksi pistoke irrotetaan savuavasta laitteesta?': 'Sähkö voi pitää palon käynnissä.~Laite saa levätä./Pistoke menee muuten rikki.',
      'Mikä laite kertoo palosta, kun kaikki nukkuvat?': 'palovaroitin~lämpömittari/ovikello',
      'Mikä tulen ehto katoaa, kun kansi laitetaan pannun päälle?': 'happi~lämpö heti kokonaan/palava rasva',
      'Soitat numeroon 112. Mitä kerrot ensin?': 'missä palaa ja mitä tapahtuu~kuka sytytti tulen/mitä arvokasta talossa on sisällä',
    },
  },
  'G3-607': {
    'sort|Teetkö näin, kun kotona palaa? Ympyröi kyllä tai ei.': {
      'Käytän portaita.': 'kyllä',
      'Jätän ovet auki.': 'ei',
      'Avaan kuuman oven.': 'ei',
      'Menen sovittuun kokoontumispaikkaan.': 'kyllä',
      'Menen hissillä.': 'ei',
      'Soitan 112 ulkoa.': 'kyllä',
      'Piiloudun vaatekaappiin.': 'ei',
      'Palaan hakemaan lelun.': 'ei',
      'Varoitan muita.': 'kyllä',
      'Suljen oven perässäni.': 'kyllä',
    },
    'sort|Mitä teet? Rastita.': {
      'Omassa keittiössä palaa.': 'menen ulos',
      'Oma sohva savuaa.': 'menen ulos',
      'Oman makuuhuoneen verho on tulessa.': 'menen ulos',
      'Kerrostalon porraskäytävä on täynnä savua.': 'jään sisälle',
      'Omakotitalon eteisessä palaa.': 'menen ulos',
      'Naapuritalossa palaa, ja kotona on kaikki hyvin.': 'jään sisälle',
      'Kerrostalon kellarissa palaa, ja portaissa on savua.': 'jään sisälle',
      'Rappukäytävästä tulee savun hajua, ja kotona on kaikki hyvin.': 'jään sisälle',
    },
    'tf|Oikein vai väärin? Rastita.': {
      'Palovaroitinta ei tarvita, jos on koira.': 'väärin',
      'Parvekkeelta voi huutaa apua.': 'oikein',
      'Ikkunasta hypätään heti ulos.': 'väärin',
      'Hissi on tulipalossa turvallinen.': 'väärin',
      'Kokoontumispaikka sovitaan vasta palon aikana.': 'väärin',
      'Reittejä kannattaa olla kaksi.': 'oikein',
      'Suljettu ovi ei päästä savua heti läpi.': 'oikein',
      'Savuiseen porraskäytävään kannattaa juosta.': 'väärin',
      'Kerrostalossa portaat ovat palossa turvallisempi reitti kuin hissi.': 'oikein',
      'Poistumista voi harjoitella.': 'oikein',
      'Ulkoa voi palata hakemaan takin.': 'väärin',
      'Kuuman oven saa avata, jos on nopea.': 'väärin',
      'Hätäkeskus tarvitsee heti osoitteen.': 'oikein',
      'Pelastajat etsivät ikkunasta vilkuttajia.': 'oikein',
      'Pyörä porraskäytävässä voi olla poistumisen esteenä.': 'oikein',
      'Lapsi ei saa soittaa 112.': 'väärin',
    },
  },
  'G3-723': {
    'sort|Syttyykö lamppu? Ympyröi kyllä tai ei.': {
      'Katkaisin on suljettu. #fi3s-sx3-kretsstangd': 'kyllä',
      'Johto on irti. #fi3s-sx3-kretsglapp': 'ei',
      'Katkaisin on auki. #fi3s-sx3-kretsoppen': 'ei',
      'Välissä on klemmari. #fi3s-sx3-kretsgem': 'kyllä',
      'Välissä on pyyhekumi. #fi3s-sx3-kretssudd': 'ei',
      'Johdot kulkevat koko matkan. #fi3s-sx3-kretsok': 'kyllä',
    },
    'sort|Johtaako tämä sähköä? Ympyröi kyllä tai ei.': {
      'pyyhekumi': 'ei',
      'puuviivain': 'ei',
      'alumiinifolio': 'kyllä',
      'muovipilli': 'ei',
      'rautanaula': 'kyllä',
      'teräslusikka': 'kyllä',
      'avain': 'kyllä',
      'lasikuula': 'ei',
      'ilmapallo': 'ei',
      'kolikko': 'kyllä',
    },
    'ask': {
      'Miksi johto on päällystetty?': 'Muovi ei johda sähköä.~Muovi nopeuttaa sähköä./Muovi pitää johdon lämpimänä.',
      'Irrotat yhden johdon. Mitä tapahtuu?': 'Lamppu sammuu heti.~Lamppu palaa puolella teholla./Paristo tyhjenee heti.',
      'Lamppu ei syty. Mitä tarkistat ensin?': 'ovatko johdot kunnolla kiinni~onko johto oikean värinen/onko lamppu lämmin',
      'Mitä katkaisin tekee?': 'avaa ja sulkee piirin~lataa pariston/tekee valosta kirkkaamman',
    },
  },
  'G3-724': {
    'sort|Onko tämä turvallista? Rastita.': {
      'vedän johdosta, kun irrotan pistokkeen': 'vaarallista',
      'käytän hiustenkuivaajaa kylvyssä': 'vaarallista',
      'työnnän esineen pistorasiaan': 'vaarallista',
      'lataan puhelimen pöydällä aikuisen kotona ollessa': 'turvallista',
      'kuivaan kädet, ennen kuin sytytän valon': 'turvallista',
      'lennätän leijaa avoimella pellolla': 'turvallista',
      'lataan puhelinta tyynyn alla': 'vaarallista',
      'kiipeän sähköpylvääseen': 'vaarallista',
      'kerron aikuiselle rikkinäisestä johdosta': 'turvallista',
      'otan kiinni pistokkeesta, kun irrotan johdon': 'turvallista',
      'lennätän leijaa sähkölinjan lähellä': 'vaarallista',
    },
    'tf|Oikein vai väärin? Rastita.': {
      'Sähkölinjan alla on hyvä kiivetä.': 'väärin',
      'Vesi ja sähkö voivat olla yhdessä vaarallisia.': 'oikein',
      'Pistorasiaa voi kokeilla sormella.': 'väärin',
      'Sähköä ei näe.': 'oikein',
      'Sähkölaitetta käytetään märin käsin.': 'väärin',
      'Lapsi teippaa rikkinäisen johdon itse.': 'väärin',
      'Ehjä johto on kokonaan muovin peitossa.': 'oikein',
      'Pistorasian sähkö on paljon vaarallisempaa kuin pieni paristo.': 'oikein',
      'Laturi kannattaa peittää tyynyllä.': 'väärin',
      'Rikkinäinen laite viedään korjaukseen.': 'oikein',
    },
    'match|Mitä teet? Yhdistä.': {
      'Lamppu on palanut.': 'Sähkö pois päältä. Aikuinen vaihtaa uuden.',
      'Johdon muovi on rikki.': 'En koske siihen. Kerron aikuiselle.',
      'Lattialla on vettä ja jatkojohto.': 'Pysyn kuivalla ja haen aikuisen.',
      'Leija jäi kiinni sähkölinjaan.': 'Jätän sen sinne. Soitamme apua.',
      'Leivänpaahtimeen jäi leipä.': 'Ensin pistoke irti seinästä.',
      'Laturi tuntuu kuumalta.': 'Lopetan lataamisen.',
    },
    'ask': {
      'Miksi laturia ei peitetä peitolla?': 'Se kuumenee ja voi syttyä.~Peitosta tulee sähköinen./Se lataa liian nopeasti.',
      'Miksi johdossa on muovikuori?': 'Se estää sähköä koskemasta ihoon.~Se jäähdyttää huonetta./Se tekee johdosta raskaamman.',
      'Sähköasentaja korjaa lamppua. Mitä hän tekee ensin?': 'katkaisee sähkön~kastelee kätensä/sytyttää valon',
      'Mikä näistä on pienin vaara lapselle?': 'taskulampun paristo~avoin pistorasia/katkennut sähkölinja',
    },
  },
  'G3-725': {
    'match|Mistä voimala saa energiansa? Yhdistä.': {
      'vesivoimala #wasserkraftwerk': 'alas virtaava vesi',
      'puuta polttava voimala #halko': 'metsästä saatu hake ja kuori',
      'tuulivoimala #windrad': 'liikkuva ilma',
      'aurinkopaneeli #solaranlage': 'Auringon valo',
      'ydinvoimala #fi3sx-xydinvoimala': 'uraani, jonka ytimet halkeavat ja kuumentavat vettä',
      'biokaasulaitos #fi3sx-xbiokaasu': 'biojätteestä syntyvä kaasu',
    },
    'tf|Oikein vai väärin? Rastita.': {
      'Aurinkopaneeli toimii yöllä yhtä hyvin.': 'väärin',
      'Vesivoimala tarvitsee virtaavaa vettä.': 'oikein',
      'Sähkö syntyy pistorasiassa.': 'väärin',
      'Tuulivoimala toimii parhaiten tyynellä.': 'väärin',
      'Suomessa tehdään sähköä monella tavalla.': 'oikein',
      'Sähköä voi säästää sammuttamalla valot.': 'oikein',
      'Aurinkopaneeli tekee sähköä valosta.': 'oikein',
      'Sähköä ei voi säästää kotona.': 'väärin',
      'Tuuli on uusiutuvaa energiaa.': 'oikein',
      'Kaikki Suomen sähkö tehdään auringosta.': 'väärin',
    },
    'cell|Lue kaaviota.': {
      'Millä tavalla tehtiin eniten sähköä? – vastaus': 'ydinvoimalla',
      'Montako osaa tuulivoimaa on enemmän kuin vesivoimaa? – vastaus': '13',
      'Millä tavalla tehtiin vähiten sähköä? – vastaus': 'auringolla',
      'Montako osaa ydinvoima ja tuulivoima ovat yhteensä? – vastaus': '67',
      'Mitkä kaksi tapaa ovat melkein yhtä suuria? – vastaus': 'polttaminen ja vesivoima',
      'Montako osaa ydinvoimaa on enemmän kuin tuulivoimaa? – vastaus': '11',
      'Millä tavalla tehtiin 15 osaa sähköstä? – vastaus': 'vesivoimalla',
      'Montako osaa ydinvoimaa on enemmän kuin vesivoimaa? – vastaus': '24',
    },
    'ask': {
      'On tyyni ja pimeä talviyö. Mistä sähköä saadaan silloin?': 'ydin- ja vesivoimasta~auringosta/suurista tuulivoimaloista',
      'Miksi samassa maassa on monta tapaa tehdä sähköä?': 'Yhden tavan heikkona hetkenä toinen auttaa.~Jokaisella kaupungilla on aivan erilaiset lamput./Laki kieltää käyttämästä samaa tapaa joka päivä.',
      'Mitä tarkoittaa uusiutuva?': 'Se ei lopu, kun sitä käyttää järkevästi.~Se on keksitty vasta tänä vuonna./Se tuodaan kaupasta.',
      'Milloin Suomessa kuluu eniten sähköä?': 'kylmänä talvipäivänä~kesäkuun yönä/lämpimänä syyspäivänä',
    },
  },
  'G3-089': {
    'art|Nuoli tarkoittaa: antaa energiaa. Kirjoita puuttuva sana.': {
      'Nuoli tarkoittaa: antaa energiaa. Kirjoita puuttuva sana.': 'lammas|lehmä|omena|porkkana|ruoho',
    },
    'tf|Oikein vai väärin? Rastita.': {
      'Lamppu antaa energiaa Auringolle.': 'väärin',
      'Vesi muuttuu voimalassa bensiiniksi.': 'väärin',
      'Turpiini pyörii, kun vesi virtaa.': 'oikein',
      'Voimala toimii parhaiten, kun joki on tyhjä.': 'väärin',
      'Moni ketju alkaa Auringosta.': 'oikein',
      'Ruoka antaa keholle energiaa.': 'oikein',
      'Sähköstä voi tulla valoa ja lämpöä.': 'oikein',
      'Energia katoaa, kun lamppu palaa.': 'väärin',
      'Sähkö kulkee putkessa veden mukana.': 'väärin',
      'Kemijoessa on vesivoimaloita.': 'oikein',
    },
    'ask': {
      'Mitä Aurinko antaa kasville?': 'energiaa kasvuun~uusia siemeniä/valmista ruokaa',
      'Miksi joessa virtaa keväällä paljon vettä?': 'Lumi sulaa.~Järvet jäätyvät./Lehdet putoavat.',
      'Miksi voimala rakennetaan kosken kohdalle?': 'Vesi putoaa siinä alaspäin.~Kosken ääni tekee sähköä./Vesi on siinä lämpimintä.',
      'Kesä on hyvin kuiva. Miten se vaikuttaa vesivoimalaan?': 'Sähköä syntyy vähemmän.~Lamput palavat kirkkaammin./Turpiini pyörii nopeammin.',
      'Mikä pyörittää generaattoria?': 'turpiini~lamppu/sähköjohto',
      'Mitä tapahtuu ketjulle, jos generaattori hajoaa?': 'Sähköä ei synny.~Joki kuivuu./Turpiini muuttuu lampuksi.',
      'Missä muodossa energia on kosken vedessä?': 'liikkeenä~ruokana/valona',
      'Mikä on ketjun ensimmäinen lenkki, kun syöt leipää?': 'Aurinko~leipuri/mylly',
      'Mitä lampussa syntyy valon lisäksi?': 'lämpöä~ilmaa/vettä',
      'Mikä on samaa tuuli- ja vesivoimalassa?': 'generaattori~pato/uoma',
    },
    'gap|Täydennä teksti.': {
      'Sade täyttää ___.': 'joen',
      'Virtaava vesi pyörittää ___.': 'turpiinia',
      'Generaattori tekee ___, ja lamppu syttyy.': 'sähköä',
      'Koskessa vesi on ___.': 'liikkeessä',
      '___ tekee sähköä, ja lampusta saadaan valoa.': 'Generaattori',
      'Generaattori tekee sähköä, ja lampusta saadaan ___.': 'valoa',
      'Turpiini pyörii ___ voimalla.': 'veden',
      'Sähkö kulkee ___ pitkin kotiin.': 'johtoja',
      'Uuni muuttaa sähkön ___.': 'lämmöksi',
      '___ haihduttaa vettä.': 'Aurinko',
      'Vesi palaa ___ jokeen.': 'sateena',
      'Joessa oleva ___ tekee sähköä.': 'voimala',
      'Sähkö tulee ___.': 'generaattorista',
      'Sitä pyörittää ___, joka liikkuu, kun vesi virtaa.': 'turpiini',
      'Sitä pyörittää turpiini, joka liikkuu, kun ___ virtaa.': 'vesi',
    },
  },
  'G3-585': {
    'sort|Tarttuuko tämä magneettiin? Rastita.': {
      'pyyhekumi': 'ei tartu',
      'teräsruuvi': 'tarttuu',
      'rautanaula': 'tarttuu',
      'alumiinifolio': 'ei tartu',
      'klemmari': 'tarttuu',
      'lyijykynän puu': 'ei tartu',
      '5 sentin kolikko': 'tarttuu',
      'lasikuula': 'ei tartu',
      '20 sentin kolikko': 'ei tartu',
    },
    'tf|Oikein vai väärin? Rastita.': {
      'Magneetti tarttuu puuhun.': 'väärin',
      'Vain osa metalleista tarttuu magneettiin.': 'oikein',
      'Magneetti ei toimi pakkasessa.': 'väärin',
      'Kulta tarttuu magneettiin.': 'väärin',
      'Iso muovilelu tarttuu paremmin kuin pieni.': 'väärin',
      'Magneetti voi vetää paperin läpi.': 'oikein',
      'Jääkaapin ovessa on terästä.': 'oikein',
      'Klemmari tarttuu magneettiin.': 'oikein',
      'Alumiinifolio tarttuu magneettiin.': 'väärin',
      'Magneetti vetää rautaa.': 'oikein',
    },
    'cell|Tee päätelmä taulukosta.': {
      'Onko totta, että kaikki metallit tarttuvat? – vastaus': 'ei',
    },
    'ask': {
      'Mikä esine tarttuu todennäköisesti?': 'teräksinen haarukka~alumiinikattila/hopeakoru',
      'Haluat tietää, kumpi magneetti on vahvempi. Mikä koe on luotettava?': 'Nostan molemmilla samanlaisia klemmareita.~Nostan toisella nauloja ja toisella puuta./Vertaan magneettien väriä.',
      'Miksi pahvilla ei voi suojata klemmaria magneetilta?': 'Magneetti vetää myös pahvin läpi.~Pahvi on tehty raudasta./Pahvi tekee klemmarista kevyen.',
      'Mitä yhteistä on kaikilla esineillä, jotka tarttuvat?': 'Niissä on rautaa.~Ne ovat harmaita./Ne ovat raskaita.',
      'Magneetti ei nosta kultasormusta. Mitä se kertoo?': 'Kullassa ei ole rautaa.~Magneetti on mennyt rikki./Sormus on liian pieni.',
    },
  },
  'G3-722': {
    'sort|Mitä magneetit tekevät? Rastita.': {
      'N ja S vastakkain #fi3sx-omag-ns': 'vetävät',
      'S ja S vastakkain #fi3sx-omag-ss': 'hylkivät',
      'S ja N vastakkain #fi3sx-omag-sn': 'vetävät',
      'N ja N vastakkain #fi3sx-omag-nn': 'hylkivät',
    },
    'tf|Oikein vai väärin? Rastita.': {
      'Magneetissa on vain yksi kohtio.': 'väärin',
      'Magneetissa on aina kaksi kohtiota.': 'oikein',
      'Kaapin ovi voi pysyä kiinni magneetilla.': 'oikein',
      'S tarkoittaa suurta magneettia.': 'väärin',
      'Kaksi magneettia voi työntää toisiaan ilman kosketusta.': 'oikein',
      'Katkaistu magneetti lakkaa toimimasta.': 'väärin',
      'Magneetti on vahvin päistään.': 'oikein',
      'Maapallo on kuin iso magneetti.': 'oikein',
      'Magneetin voima on suurin keskellä.': 'väärin',
      'Samanlaiset kohtiot tarttuvat yhteen.': 'väärin',
    },
    'gap|Täydennä teksti.': {
      'Magneetissa on kaksi ___, N ja S.': 'kohtiota',
      'Erilaiset kohtiot ___ toisiaan.': 'vetävät',
      'Samanlaiset kohtiot ___ toisiaan.': 'hylkivät',
      'N tarkoittaa ___ ja S eteläkohtiota.': 'pohjoiskohtiota',
      'N tarkoittaa pohjoiskohtiota ja S ___.': 'eteläkohtiota',
      'N ja S ___ toisiaan.': 'vetävät',
      'Kaksi N-kohtiota ___ toisiaan.': 'hylkii',
      'Kun käännän toisen magneetin, vastakkain ovat N ja ___.': 'S',
      'Silloin ne ___ yhteen.': 'tarttuvat',
      'Magneetin voima on suurin sen ___.': 'päissä',
      'Niitä kutsutaan ___.': 'kohtioiksi',
      'Kompassin neula on pieni ___.': 'magneetti',
      'Jos magneetti ___, kummassakin palassa on kaksi kohtiota.': 'katkeaa',
      'Jos magneetti katkeaa, kummassakin palassa on kaksi ___.': 'kohtiota',
      'Palojen erilaiset päät ___ toisiaan.': 'vetävät',
    },
    'cell|Magneetit tarttuvat jonoksi. Mitä puuttuu, N vai S?': {
      'N–S N–? N–? – puuttuu': 'S ja S',
      'N–S ?–S N–S – puuttuu': 'N',
      'S–N ?–N S–? – puuttuu': 'S ja N',
      '?–N ?–N S–N – puuttuu': 'S ja S',
      'N–? N–S ?–S – puuttuu': 'S ja N',
      'S–N S–? S–N – puuttuu': 'N',
      '?–S N–? N–S – puuttuu': 'N ja S',
      'N–S N–? N–S – puuttuu': 'S',
      'S–? S–N S–? – puuttuu': 'N ja N',
      'S–? S–N ?–N – puuttuu': 'N ja S',
      '?–S N–S ?–S – puuttuu': 'N ja N',
      'S–N S–N ?–N – puuttuu': 'S',
      '?–S N–S N–S – puuttuu': 'N',
      'N–S ?–S N–? – puuttuu': 'N ja S',
      'S–N ?–N ?–N – puuttuu': 'S ja S',
    },
    'ask': {
      'Kaksi rengasmagneettia on kepissä, ja ylempi leijuu. Miksi?': 'Vastakkain ovat samanlaiset kohtiot.~Alempi on rikki./Ylempi on tehty ilmaa kevyemmästä aineesta.',
      'Lelujunan vaunut eivät tartu toisiinsa. Mitä teet?': 'käännän toisen vaunun ympäri~kastelen molemmat magneetit vedellä/odotan hetken',
      'Magneetin väri on kulunut pois. Miten löydät N-kohtion?': 'kokeilen, kumpi pää hylkii toisen magneetin N-päätä~katson, kumpi pää on kylmempi/punnitsen päät',
      'Katkaiset magneetin keskeltä. Mitä saat?': 'kaksi pientä magneettia~kaksi tavallista rautapalaa/yhden N-palan ja yhden S-palan',
    },
  },
  'G3-583': {
    'sort|Onko kitka suuri vai pieni? Rastita.': {
      'märkä saippua kädessä': 'pieni',
      'luistovoideltu suksi ladulla': 'pieni',
      'pyörän rengas kuivalla asfaltilla': 'suuri',
      'nastakengät jäällä': 'suuri',
      'villasukat liukkaalla lattialla': 'pieni',
      'käsi kumimatolla': 'suuri',
      'kumisaappaat karhealla kivellä': 'suuri',
      'hiekkapaperi puuta vasten': 'suuri',
      'pulkka lumella': 'pieni',
      'luistimet jäällä': 'pieni',
    },
    'tf|Oikein vai väärin? Rastita.': {
      'Kynä piirtää, koska se hankaa paperia.': 'oikein',
      'Kitka auttaa jarruttamaan.': 'oikein',
      'Kädet lämpenevät, kun niitä hieroo yhteen.': 'oikein',
      'Kitkan voi sammuttaa katkaisimesta.': 'väärin',
      'Kuluneet renkaat pitävät huonommin.': 'oikein',
      'Ilman kitkaa jalat luistaisivat alta.': 'oikein',
      'Sileä kengänpohja pitää parhaiten jäällä.': 'väärin',
      'Pulkka luistaa parhaiten hiekalla.': 'väärin',
      'Öljy lisää kitkaa.': 'väärin',
      'Kitka saa esineet liukumaan paremmin.': 'väärin',
    },
    'sort|Mitä kitkalle tapahtuu? Rastita.': {
      'jäälle levitetään hiekkaa': 'kasvaa',
      'saranoihin laitetaan öljyä': 'pienenee',
      'lattialle kaatuu saippuavettä': 'pienenee',
      'luistinrata jäädytetään sileäksi': 'pienenee',
      'renkaisiin laitetaan nastat': 'kasvaa',
      'suksiin laitetaan luistovoidetta': 'pienenee',
      'suihkun lattialle laitetaan kumimatto': 'kasvaa',
      'jalkaan vaihdetaan karheapohjaiset kengät': 'kasvaa',
    },
    'ask': {
      'Miksi ovensaranaan tiputetaan öljyä?': 'Se vähentää kitkaa.~Se liimaa saranan kiinni./Se tekee ovesta raskaamman.',
      'On satanut. Miksi pyörällä pitää jarruttaa aikaisemmin?': 'Märkä tie pitää huonommin.~Märkä tie on jyrkempi./Pyörä on sateella kevyempi.',
      'Pulkkamäki on liukkaampi illalla kuin aamulla. Miksi?': 'Pulkat ovat painaneet lumen sileäksi.~Mäki on kasvanut päivän aikana korkeammaksi./Pulkat ovat keventyneet.',
      'Purkin kansi on tiukassa. Miksi kumihanska auttaa?': 'Kumi pitää paremmin kiinni.~Kumi lämmittää lasia./Kumi pienentää kantta.',
      'Miksi kenkien pohjat kuluvat?': 'Ne hankaavat maata joka askeleella.~Ne kutistuvat vedessä./Ne sulavat auringossa.',
      'Raskas laatikko pitää siirtää. Mikä vähentää kitkaa eniten?': 'pyörät sen alla~hiekka lattialla/kumimatto sen alla',
      'Kuminauha venyi vain vähän. Mitä se kertoo?': 'Alusta oli liukas.~Alusta oli karhea./Kenkä oli raskas.',
      'Mitä pidetään samana, kun alustoja vertaillaan?': 'kenkä ja kuminauha~alusta/vetäjän vaatteet',
      'Mitä kitka tekee liikkuvalle pallolle?': 'hidastaa sitä~kiihdyttää sitä/nostaa sen ilmaan',
    },
  },
  'G3-218': {
    'tf|Oikein vai väärin? Rastita.': {
      'Kuussa voi hypätä korkeammalle kuin Maassa.': 'oikein',
      'Painovoima vetää myös Australiassa ihmisiä kohti maata.': 'oikein',
      'Sisällä ei ole painovoimaa.': 'väärin',
      'Pallo putoaa ylöspäin, jos sen heittää kovaa.': 'väärin',
      'Painovoima vetää vain raskaita esineitä.': 'väärin',
      'Vesi virtaa alamäkeen painovoiman takia.': 'oikein',
      'Raskas kivi putoaa paljon nopeammin kuin kevyt.': 'väärin',
      'Ilma jarruttaa höyhentä.': 'oikein',
      'Painovoima vetää kaikkia esineitä kohti maata.': 'oikein',
      'Laskuvarjo putoaa nopeammin kuin kivi.': 'väärin',
      'Avaruusasemalla ei voi asua, koska siellä tavarat leijuvat.': 'väärin',
      'Ilma ei vaikuta putoamiseen.': 'väärin',
      'Omena putoaa puusta painovoiman takia.': 'oikein',
      'Paperi painaa saman verran sileänä ja rutattuna.': 'oikein',
      'Lintu käyttää voimaa pysyäkseen ilmassa.': 'oikein',
      'Painava kivi putoaa kymmenen kertaa nopeammin kuin kevyt.': 'väärin',
    },
    'cell|Kumpi putoaa ensin maahan? Ennusta, kokeile ja kirjoita.': {
      'iso kivi ja pieni kivi – tulos': 'yhtä aikaa',
      'sileä paperi ja rutattu paperi – tulos': 'rutattu paperi',
      'tennispallo ja metallikuula – tulos': 'yhtä aikaa',
      'lehti ja omena – tulos': 'omena',
      'höyhen ja kolikko – tulos': 'kolikko',
    },
    'ask': {
      'Pudotat kolikon ja kiven. Mitä kuulet?': 'lähes yhden kopsahduksen~et mitään/kaksi kopsahdusta kaukana toisistaan',
      'Mitä tapahtuisi ilman painovoimaa?': 'Kaikki leijuisi.~Kaikki olisi raskaampaa./Kaikki putoaisi nopeammin.',
      'Miksi rutattu paperi putoaa nopeammin kuin sileä?': 'Ilma jarruttaa sitä vähemmän.~Se on lämpimämpi./Se painaa enemmän.',
      'Mihin suuntaan painovoima vetää?': 'kohti Maan keskipistettä~aina etelään/kohti Aurinkoa',
    },
    'cell|Lue tuloksia.': {
      'Kumpi paperi oli hitaampi joka kerta? – vastaus': 'sileä paperi',
      'Kummalla paperilla ajat vaihtelivat enemmän? – vastaus': 'sileällä paperilla',
      'Kumpi paperi putosi joka kerta nopeammin? – vastaus': 'rutattu paperi',
      'Mikä oli nopein aika? – vastaus': '0,7 s',
      'Kumpaa paperia ilma jarrutti enemmän? – vastaus': 'sileää paperia',
      'Mikä oli hitain aika? – vastaus': '3,1 s',
      'Millä kerralla sileä paperi putosi hitaimmin? – vastaus': '2. kerralla',
      'Kuinka monella kerralla rutattu paperi putosi alle sekunnissa? – vastaus': 'kaikilla kolmella',
      'Millä kerralla sileä paperi putosi nopeimmin? – vastaus': '3. kerralla',
      'Montako mittausta tehtiin yhteensä? – vastaus': '6',
    },
  },
  'G3-219': {
    'cell|Lue kaaviota.': {
      'Montako kirjaa oli, kun auto rullasi pisimmälle? – vastaus': '3 kirjaa',
      'Montako kirjaa oli, kun auto rullasi 85 cm? – vastaus': '2 kirjaa',
      'Montako kirjaa oli, kun auto rullasi lyhimmän matkan? – vastaus': '1 kirja',
      'Montako kirjaa oli, kun auto rullasi 115 cm? – vastaus': '3 kirjaa',
      'Kummalla alustalla kitka on suurempi? – vastaus': 'matto',
      'Kumpi alusta jarruttaa enemmän? – vastaus': 'matto',
      'Kummalla alustalla auto rullaa pidemmälle? – vastaus': 'asfaltti',
      'Kumpi alusta hidastaa autoa enemmän? – vastaus': 'kumimatto',
    },
    'tf|Oikein vai väärin? Rastita.': {
      'Auto rullaa yhtä pitkälle matolla ja sileällä lattialla.': 'väärin',
      'Kolme mittausta on parempi kuin yksi.': 'oikein',
      'Korkea ramppi antaa enemmän vauhtia.': 'oikein',
      'Mittanauha kertoo matkan tarkasti.': 'oikein',
      'Auto rullaa pisimmälle, kun ramppi on aivan matala.': 'väärin',
      'Autoa saa välillä työntää.': 'väärin',
      'Kokeessa muutetaan yhtä asiaa.': 'oikein',
      'Jos tulos yllättää, sen saa muuttaa.': 'väärin',
      'Hyvässä kokeessa muutetaan kaikkea yhtä aikaa.': 'väärin',
      'Matto hidastaa autoa.': 'oikein',
    },
    'sort|Voiko tuloksia silloin verrata? Rastita.': {
      'toisella kerralla työnnetään': 'ei voi',
      'sama auto joka kerta': 'voi',
      'yksi rullaa matolla, toinen lattialla': 'ei voi',
      'mitataan silmämääräisesti': 'ei voi',
      'vaihdetaan auto kesken kokeen': 'ei voi',
      'valitaan vain paras tulos': 'ei voi',
      'sama lauta': 'voi',
      'sama lattia': 'voi',
      'mitataan samasta kohdasta': 'voi',
      'auto päästetään irti työntämättä': 'voi',
    },
  },
  'G3-422': {
    'pick|Kumpi puoli painuu alas keinulaudassa 1?': {
      'ei kumpikaan: tasapaino': '-|x',
      'oikea': '-|x',
      'vasen': '-|x',
    },
    'pick|Kumpi puoli painuu alas keinulaudassa 2?': {
      'vasen': '-|x',
      'oikea': '-|x',
      'ei kumpikaan: tasapaino': '-|x',
    },
    'tf|Oikein vai väärin? Rastita.': {
      'Vaaka näyttää esineen pituuden.': 'väärin',
      'Kaukana keskeltä oleva palikka vaikuttaa enemmän.': 'oikein',
      'Iso koira lähellä keskikohtaa voi olla tasapainossa pienen kanssa.': 'oikein',
      'Tasapainossa molemmat puolet vetävät yhtä paljon.': 'oikein',
      'Keskellä oleva palikka painaa toisen puolen alas.': 'väärin',
      'Painavampi puoli nousee ylös.': 'väärin',
      'Vaaka toimii kuin keinulauta.': 'oikein',
      'Puoli, jolla on enemmän palikoita, painuu aina alas.': 'väärin',
    },
  },
  'G3-421': {
    'match|Mikä kuvaus sopii? Yhdistä.': {
      'laskostettu paperi #fi3sx-opap-fold': 'jäykkä kuin aaltopahvin sisäosa|monta pystyssä olevaa taitosta kantaa yhdessä|taitosten harjat ottavat painon vastaan',
      'putki #fi3s-sx3-pap-rulle': 'jäykkä kuin heinänkorsi|jäykkä kuin pyörän runko|pyöreä muoto ei taivu mihinkään suuntaan',
      'sileä paperi #fi3s-sx3-pap-platt': 'ei jaksa kantaa edes itseään|lepattaa kuin lippu eikä kanna|ohut taso painuu keskeltä alas',
    },
    'tf|Oikein vai väärin? Rastita.': {
      'Aaltopahvin sisällä on laskoksia.': 'oikein',
      'Kokeessa voi käyttää erikokoisia kolikoita sekaisin.': 'väärin',
      'Vain paksu paperi voi olla vahva.': 'väärin',
      'Laskokset jäykistävät paperin.': 'oikein',
      'Kokeessa käytetään joka kerta samanlaista paperia.': 'oikein',
      'Muoto vaikuttaa siihen, kuinka vahva silta on.': 'oikein',
      'Sileä paperi kestää enemmän kuin putki.': 'väärin',
      'Märkä paperi on vahvempi kuin kuiva.': 'väärin',
      'Putki voi kestää enemmän kuin sileä paperi.': 'oikein',
      'Laskostettu paperi painaa enemmän kuin sileä.': 'väärin',
      'Mitä enemmän teippiä, sitä varmemmin silta kestää.': 'väärin',
      'Paperisilta kestää vain, jos se on kartonkia.': 'väärin',
      'Rakentaja kokeilee ensin pienoismallilla.': 'oikein',
      'Taitettu reuna kestää paremmin kuin suora.': 'oikein',
      'Leveä sileä paperi on vahvempi kuin kapea putki.': 'väärin',
      'Kaari ja putki ovat vahvoja muotoja.': 'oikein',
    },
    'match|Missä muoto auttaa? Yhdistä.': {
      'pyörän runko': 'onttoja metalliputkia',
      'aaltopahvi': 'laskoksia kahden paperin välissä',
      'kananmuna': 'kaareva kuori kestää puristusta',
      'silta': 'kaari vie painon reunoille',
      'sateenvarjo': 'ohut kangas ja jäykät ruodot',
    },
    'ask': {
      'Mihin kohtaan siltaa kolikot kannattaa laittaa joka kerta?': 'samaan kohtaan keskelle~sinne, mihin ne sattuvat putoamaan/vuorotellen eri päihin',
      'Mikä pitää pitää samana, kun vertaillaan muotoja?': 'paperin koko ja laatu~muoto/tuloksen suuruus',
      'Silta kesti yhtenä päivänä 24 ja toisena 9 kolikkoa. Mitä teet?': 'kokeilen vielä kerran~lasken luvut yhteen/valitsen suuremman luvun',
      'Miksi pahvilaatikko on vahvempi kuin sama määrä sileää paperia?': 'Välissä on laskoksia.~Laatikko on ruskea./Pahvi on tehty metallista.',
    },
  },
  'G3-864': {
    'tf|Oikein vai väärin? Rastita.': {
      'Kymmenen astetta pakkasta on lämpimämpää kuin nolla astetta.': 'väärin',
      'Yöllä on yhtä lämmintä kuin päivällä.': 'väärin',
      'Korkein pylväs näyttää suurimman luvun.': 'oikein',
      'Sää voi vaihtua monta kertaa päivässä.': 'oikein',
      'Lämpömittarin pitää olla varjossa, kun mitataan.': 'oikein',
      'Lämpömittari näyttää, paljonko sataa.': 'väärin',
      'Lämpimintä on aikaisin aamulla.': 'väärin',
      'Viisi astetta pakkasta on kylmempää kuin nolla astetta.': 'oikein',
      'Matalin pylväs näyttää lämpimimmän päivän.': 'väärin',
      'Sademäärä mitataan millimetreinä.': 'oikein',
    },
  },
  'G3-904': {
    'pick|Mitkä kaksi asiaa tarvitset ulkona? Rastita.': {
      'aurinkolasit #summer/sunglasses': '-',
      'sateenvarjo #weather/umbrella': '-|x',
      'pulkka #winter/sled': '-',
      'kumisaappaat #clothing/rain_boots': '-|x',
      'lapaset #winter/mittens': '-|x',
      'kaulaliina #clothing/scarf': 'x',
      'aurinkovoide #beach/sunscreen': '-|x',
      'vesipullo #trinkflasche': 'x',
      'sadetakki #regnjacka': 'x',
    },
    'ask': {
      'Miksi viljelijä lukee ennustetta?': 'Heinä pitää korjata kuivana.~Lehmät eivät saa olla ulkona sateella./Traktori ei saa kastua sateessa.',
      'Mitä oranssi varoitus kertoo?': 'Sää voi olla vaarallinen.~Sateenkaari näkyy illalla./Tulee hyvä retkipäivä.',
      'Miksi kalastaja lukee tuuliennustetta?': 'Kova tuuli nostaa korkeat aallot.~Kalat uivat tuulella aina rantaan./Tuuli vie kalat maalle.',
      'Mitä tarkoittaa, että sade on todennäköistä?': 'Luultavasti sataa.~Eilen satoi./Sade on jo alkanut.',
      'Kuka tekee Suomessa sääennusteita?': 'Ilmatieteen laitos~Luonnonvarakeskus/poliisi',
    },
  },
  'G3-865': {
    'sort|Mihin ilmastoon lause sopii? Rastita.': {
      'Puut kasvavat tiheässä, ja apinat kiipeilevät niissä.': 'sademetsä',
      'Kaktus tai taatelipalmu viihtyy siellä.': 'aavikko',
      'Maa on suurimman osan vuodesta lumen peitossa.': 'napaseutu',
      'Lehdet ovat puissa vihreinä koko vuoden.': 'sademetsä',
      'Vettä sataa tuskin koskaan.': 'aavikko',
      'Siellä kasvaa vain matalia kasveja ja sammalta.': 'napaseutu',
      'Kosteikko eli keidas on harvinainen paikka.': 'aavikko',
      'Kesällä aurinko ei laske moneen viikkoon.': 'napaseutu',
      'Vettä sataa lähes joka päivä.': 'sademetsä',
      'Meri on osan vuodesta jään peitossa.': 'napaseutu',
      'Koko vuoden on kuumaa ja kosteaa.': 'sademetsä',
      'Päivällä on kuuma ja yöllä viileää.': 'aavikko',
    },
    'match|Miten eläin tai kasvi on sopeutunut? Yhdistä.': {
      'jääkarhu': 'paksu rasvakerros ja turkki',
      'dromedaari': 'jaksaa monta päivää juomatta',
      'aavikkokettu': 'isot korvat viilentävät sitä',
      'kaktus': 'säilöö vettä paksuun varteen',
      'oranki': 'kiipeää pitkillä käsillä oksalta oksalle',
      'naali': 'turkki on talvella valkoinen ja kesällä ruskea',
    },
    'cell|Mikä ilmasto paikassa on? Kirjoita.': {
      'Kairo – ilmasto': 'aavikko',
      'Manaus – ilmasto': 'sademetsä',
      'Helsinki – ilmasto': 'neljä vuodenaikaa',
      'Longyearbyen – ilmasto': 'napaseutu',
    },
    'ask': {
      'Longyearbyenissä sataa vähän. Miksi siellä on silti valkoista?': 'Lumi sulaa vasta kesällä.~Lunta sataa siellä joka päivä./Maa on valkoista kiveä.',
      'Missä kaktus viihtyisi ulkona?': 'Kairossa~Helsingissä/Longyearbyenissä',
      'Mikä paikka on keskimäärin lämpimin?': 'Manaus~Helsinki/Kairo',
      'Missä sataa eniten?': 'Manausissa~Helsingissä/Kairossa',
      'Mitä eroa on säällä ja ilmastolla?': 'Ilmasto on monen vuosikymmenen keskiarvo.~Ilmasto kertoo vain sateesta./Ilmasto tarkoittaa tämän päivän säätä.',
    },
    'cell|Missä on tällainen ilmasto? Kirjoita paikka.': {
      'sademetsä – paikka': 'Manaus',
      'neljä vuodenaikaa – paikka': 'Helsinki',
      'napaseutu – paikka': 'Longyearbyen',
      'aavikko – paikka': 'Kairo',
    },
    'cell|Missä ollaan? Kirjoita paikka.': {
      'Kaupungin laidalta alkaa aavikko. – paikka': 'Kairo',
      'Lehdet puhkeavat keväällä ja putoavat syksyllä. – paikka': 'Helsinki',
      'Metsä on vihreä koko vuoden. – paikka': 'Manaus',
      'Maa on syvältä jäässä koko vuoden. – paikka': 'Longyearbyen',
    },
    'cell|Mikä ilmasto vihjeeseen sopii? Kirjoita.': {
      'Melkein joka päivä sataa kaatamalla. – ilmasto': 'sademetsä',
      'Sateenvarjoa ei juuri tarvita. – ilmasto': 'aavikko',
      'Kesällä uidaan, ja talvella hiihdetään. – ilmasto': 'neljä vuodenaikaa',
      'Talvella on pimeää myös päivällä. – ilmasto': 'napaseutu',
    },
    'cell|Missä mitattiin? Kirjoita paikka.': {
      '7 astetta, 650 mm sadetta vuodessa – paikka': 'Helsinki',
      '4 astetta pakkasta, 210 mm sadetta vuodessa – paikka': 'Longyearbyen',
      '27 astetta, 2 300 mm sadetta vuodessa – paikka': 'Manaus',
      '22 astetta, 25 mm sadetta vuodessa – paikka': 'Kairo',
    },
    'cell|Laske taulukosta.': {
      'Montako millimetriä enemmän Manausissa sataa kuin Helsingissä? – vastaus': '1 650 mm',
      'Montako millimetriä enemmän Helsingissä sataa kuin Kairossa? – vastaus': '625 mm',
      'Montako astetta lämpimämpää on Manausissa kuin Helsingissä? – vastaus': '20 astetta',
      'Montako astetta lämpimämpää on Kairossa kuin Longyearbyenissä? – vastaus': '26 astetta',
      'Montako millimetriä enemmän Helsingissä sataa kuin Longyearbyenissä? – vastaus': '440 mm',
    },
    'tf|Oikein vai väärin? Rastita.': {
      'Aavikolla voi olla yöllä kylmä.': 'oikein',
      'Kaikkialla maailmassa sataa yhtä paljon.': 'väärin',
      'Päiväntasaajalla aurinko paistaa korkealta.': 'oikein',
      'Suomessa on neljä vuodenaikaa.': 'oikein',
      'Napaseudulla sataa enemmän kuin sademetsässä.': 'väärin',
      'Aavikolla ei asu ketään.': 'väärin',
    },
  },
  'G1-874': {
    'match|Mikä maa se on? Yhdistä.': {
      'turve #fi3s-on1-gveen': 'kevyttä, pehmeää ja syntynyt suossa|vanhoja sammalia, joita on suossa paksu kerros',
      'savi #fi3s-on1-gklei': 'märkänä liukasta, kuivana kovaa ja halkeilee|tahmeaa, siitä voi muovailla ruukun',
      'hiekka #fi3s-on1-gzand': 'karkeita jyviä, valuu sormien välistä|päästää sadeveden nopeasti läpi',
      'multa #fi3s-oy1-terre': 'syntyy, kun kasvien jäänteet lahoavat|tummaa, siinä kasvit kasvavat hyvin',
      'moreeni #fi3sx-xmoreeni': 'mannerjään sekoittamaa, siinä on kaikenkokoisia kiviä|sekaisin savea, hiekkaa ja kiviä',
    },
    'tf|Oikein vai väärin? Rastita.': {
      'Hiekassa on enemmän ravinteita kuin mullassa.': 'väärin',
      'Maassa ei ole mitään elävää.': 'väärin',
      'Hiekasta voi tehdä lasia.': 'oikein',
      'Moreeni on Suomen yleisin maalaji.': 'oikein',
      'Kastematojen käytävistä ilma pääsee maahan.': 'oikein',
      'Savi valuu sormien välistä kuin vesi.': 'väärin',
      'Turve on kiven nimi.': 'väärin',
      'Kuollut kasvi ei häviä kokonaan, vaan siitä syntyy multaa.': 'oikein',
      'Turve ja hiekka ovat samaa ainetta.': 'väärin',
      'Turve syntyy suossa.': 'oikein',
      'Hiekasta syntyy paras makkara.': 'väärin',
      'Juuret kasvavat ylöspäin kohti valoa.': 'väärin',
      'Kuiva savi imee vettä yhtä nopeasti kuin hiekka.': 'väärin',
      'Lupella näkee pienetkin jyvät.': 'oikein',
      'Kasvi ottaa maasta vettä juurillaan.': 'oikein',
      'Pellolla ja suolla on eri maata.': 'oikein',
    },
    'ask': {
      'Suon alla on paksu kerros vanhoja sammalia. Mikä maa se on?': 'turve~hiekka/savi',
      'Kastemato viihtyy, ja porkkanat kasvavat. Mikä maa se on?': 'multa~hiekka/savi',
      'Siitä voi pyörittää sileän makkaran. Mikä maa se on?': 'savi~hiekka/turve',
      'Pelto kuivuu kovaksi kuin tiili ja halkeilee. Mikä maa se on?': 'savi~hiekka/turve',
      'Vesi valuu läpi nopeasti. Mikä maa se on?': 'hiekka~savi/turve',
      'Siinä on sekaisin savea, hiekkaa ja isoja kiviä. Mikä maa se on?': 'moreeni~multa/turve',
      'Kumpi kuivuu sateen jälkeen nopeammin?': 'hiekkakenttä~savipelto',
      'Kumpi maa on parempi ruukun tekoon?': 'savi~hiekka',
      'Kummassa on enemmän ravinteita?': 'mullassa~hiekassa',
      'Kumpi on kuivana kevyempää?': 'turve~hiekka',
      'Kummassa kastemato viihtyy?': 'mullassa~kuivassa hiekassa',
    },
  },
  'G3-164': {
    'sort|Millainen kivi on? Rastita.': {
      '#fi3sx-xkivi-3': 'raitainen',
      '#fi3sx-xkivi-4': 'raitainen',
      '#fi3sx-xkivi-1': 'täplikäs',
      '#fi3sx-xkivi-2': 'täplikäs',
      '#fi3sx-xkivi-6': 'raitainen',
      '#fi3sx-xkivi-5': 'täplikäs',
    },
    'tf|Oikein vai väärin? Rastita.': {
      'Siirtolohkare on iso kivi, jonka jää kuljetti.': 'oikein',
      'Kiille on graniitin punainen osa.': 'väärin',
      'Graniitti kestää hyvin sadetta ja pakkasta.': 'oikein',
      'Mannerjää hioi kallioita sileiksi.': 'oikein',
      'Graniitti on pehmeää kuin savi.': 'väärin',
      'Graniittia käytetään portaissa ja reunakivissä.': 'oikein',
      'Jää ei pysty liikuttamaan kiveä.': 'väärin',
      'Raitainen kivi on maalattu.': 'väärin',
      'Graniitissa on montaa väriä.': 'oikein',
      'Graniitti on ihmisen tekemä kivi.': 'väärin',
    },
    'cell|Mikä mineraali se on? Kirjoita.': {
      'musta ja kiiltävä – mineraali': 'kiille',
      'punainen, suurimmat palat – mineraali': 'maasälpä',
      'harmaa, kuin lasia – mineraali': 'kvartsi',
      'vaaleanpunainen, suurimmat palat – mineraali': 'maasälpä',
    },
    'tick|Rastita jokaiselle kivelle kaksi merkkiä.': {
      '#fi3sx-xkivi-6': 'sileä,raitainen',
      '#fi3sx-xkivi-4': 'sileä,raitainen',
      '#fi3sx-xkivi-1': 'rosoinen,täplikäs',
      '#fi3sx-xkivi-3': 'rosoinen,raitainen',
      '#fi3sx-xkivi-5': 'rosoinen,täplikäs',
      '#fi3sx-xkivi-2': 'sileä,täplikäs',
    },
  },
  'G3-888': {
    'match|Mikä kartta auttaa? Yhdistä.': {
      'maastokartta #fi3s-sx3-kartfjall': 'Mistä polku kulkee tunturille?',
      'merikartta #fi3s-sx3-kartsjo': 'Onko vesi tarpeeksi syvää veneelle?',
      'sääkartta #fi3s-sx3-kartvader': 'Sataako huomenna pohjoisessa?',
      'kaupungin opaskartta #fi3s-sx3-kartstad': 'Millä kadulla kirjasto on?',
      'bussien reittikartta #fi3s-sx3-karttub': 'Millä bussilla pääsen uimahalliin?',
      'tiekartta #fi3sx-xtiekartta': 'Mitä tietä pitkin ajamme mummolaan?',
    },
    'tf|Oikein vai väärin? Rastita.': {
      'Useimmissa kartoissa pohjoinen on ylhäällä.': 'oikein',
      'Yksi kartta voi näyttää kaiken.': 'väärin',
      'Vanhassa kartassa voi näkyä taloja, joita ei enää ole.': 'oikein',
      'Kartta voi olla paperilla tai näytöllä.': 'oikein',
      'Maastokartta kertoo, milloin bussi lähtee.': 'väärin',
      'Kaupungin opaskartasta näkee huomisen lämpötilan.': 'väärin',
      'Merikartasta näkee hiihtoladut.': 'väärin',
      'Kartta valitaan sen mukaan, mitä halutaan tietää.': 'oikein',
      'Sääkartasta löytyvät talojen numerot.': 'väärin',
      'Sääkartta pitää tehdä uudelleen joka päivä.': 'oikein',
    },
    'cell|Etsi lyhin reitti.': {
      'Minkä paikan kautta lyhin reitti kulkee lähtöpaikalta laavulle? – vastaus': 'lampi',
      'Kuinka pitkä lyhin reitti on lähtöpaikalta laavulle? – vastaus': '8 km',
      'Minkä paikan kautta lyhin reitti kulkee lähtöpaikalta näkötornille? – vastaus': 'lampi',
      'Kuinka pitkä lyhin reitti on lähtöpaikalta näkötornille? – vastaus': '7 km',
      'Minkä paikan kautta lyhin reitti kulkee lammelta autiotuvalle? – vastaus': 'laavu',
      'Kuinka pitkä lyhin reitti on lammelta autiotuvalle? – vastaus': '9 km',
      'Minkä kahden paikan kautta lyhin reitti kulkee lähtöpaikalta autiotuvalle? – vastaus': 'lampi ja laavu',
      'Kuinka pitkä lyhin reitti on lähtöpaikalta autiotuvalle? – vastaus': '12 km',
      'Minkä paikan kautta lyhin reitti kulkee laavulta lähtöpaikalle? – vastaus': 'lampi',
      'Kuinka pitkä lyhin reitti on laavulta lähtöpaikalle? – vastaus': '8 km',
    },
    'cell|Laske retkikartan avulla.': {
      'Kuljet reitin Lähtöpaikka – Lampi – Näkötorni – Laavu. – pituus': '9 km',
      'Kuljet reitin Lampi – Näkötorni – Laavu ja samaa tietä takaisin. – pituus': '12 km',
      'Kuljet reitin Lähtöpaikka – Lampi – Laavu – Autiotupa. – pituus': '12 km',
      'Kuljet reitin Lampi – Laavu – Autiotupa ja samaa tietä takaisin. – pituus': '18 km',
      'Kuljet reitin Lampi – Näkötorni – Laavu. – pituus': '6 km',
      'Kuljet reitin Näkötorni – Laavu – Autiotupa ja samaa tietä takaisin. – pituus': '12 km',
      'Kuljet reitin Lampi – Laavu – Autiotupa. – pituus': '9 km',
      'Kuljet reitin Lähtöpaikka – Lampi – Näkötorni – Laavu ja samaa tietä takaisin. – pituus': '18 km',
      'Kuljet reitin Näkötorni – Laavu – Autiotupa. – pituus': '6 km',
      'Kuljet reitin Lähtöpaikka – Lampi – Laavu – Autiotupa ja samaa tietä takaisin. – pituus': '24 km',
    },
  },
  'G3-729': {
    'tf|Oikein vai väärin? Rastita.': {
      'Karttamerkkien selitys kertoo, mitä merkit tarkoittavat.': 'oikein',
      'Vuoden 1900 kartalla ovat nykyiset moottoritiet.': 'väärin',
      'Merestä ei voi tehdä karttaa.': 'väärin',
      'Useimmissa kartoissa pohjoinen on ylhäällä.': 'oikein',
      'Kaikissa kartoissa on sama mittakaava.': 'väärin',
      'Kartalta näkee, mitä ihmiset juuri nyt tekevät.': 'väärin',
      'Kartta on pienempi kuin paikka, jota se esittää.': 'oikein',
      'Kartta on paikka ylhäältä katsottuna.': 'oikein',
      'Koko Suomen kartalta näkee, missä kohdassa pihaa keinu on.': 'väärin',
      'Kartalla voi näkyä sekä kaupunkeja että maita.': 'oikein',
    },
    'cell|Lue karttaa.': {
      'Kuinka pitkä taulu on? – vastaus': '2 metriä|3 metriä',
    },
    'cell|Tällä kartalla 1 senttimetri on 2 kilometriä. Laske todellinen matka.': {
      '8 cm – todellisuudessa': '16 km',
      '4 cm – todellisuudessa': '8 km',
      '6 cm – todellisuudessa': '12 km',
      '7 cm – todellisuudessa': '14 km',
      '2 cm – todellisuudessa': '4 km',
      '3 cm – todellisuudessa': '6 km',
      '9 cm – todellisuudessa': '18 km',
      '5 cm – todellisuudessa': '10 km',
    },
    'cell|Tällä kartalla 1 senttimetri on 5 kilometriä. Laske todellinen matka.': {
      '5 cm – todellisuudessa': '25 km',
      '7 cm – todellisuudessa': '35 km',
      '9 cm – todellisuudessa': '45 km',
      '4 cm – todellisuudessa': '20 km',
      '3 cm – todellisuudessa': '15 km',
      '2 cm – todellisuudessa': '10 km',
      '6 cm – todellisuudessa': '30 km',
      '8 cm – todellisuudessa': '40 km',
    },
    'cell|Tällä kartalla 1 senttimetri on 10 kilometriä. Laske todellinen matka.': {
      '2 cm – todellisuudessa': '20 km',
      '3 cm – todellisuudessa': '30 km',
      '8 cm – todellisuudessa': '80 km',
      '9 cm – todellisuudessa': '90 km',
      '5 cm – todellisuudessa': '50 km',
      '4 cm – todellisuudessa': '40 km',
      '7 cm – todellisuudessa': '70 km',
      '6 cm – todellisuudessa': '60 km',
    },
    'cell|Tällä kartalla 1 senttimetri on 3 kilometriä. Laske todellinen matka.': {
      '9 cm – todellisuudessa': '27 km',
      '5 cm – todellisuudessa': '15 km',
      '6 cm – todellisuudessa': '18 km',
      '3 cm – todellisuudessa': '9 km',
      '4 cm – todellisuudessa': '12 km',
      '7 cm – todellisuudessa': '21 km',
      '2 cm – todellisuudessa': '6 km',
      '8 cm – todellisuudessa': '24 km',
    },
    'cell|Tällä kartalla 1 senttimetri on 4 kilometriä. Laske todellinen matka.': {
      '7 cm – todellisuudessa': '28 km',
      '4 cm – todellisuudessa': '16 km',
      '3 cm – todellisuudessa': '12 km',
      '2 cm – todellisuudessa': '8 km',
      '8 cm – todellisuudessa': '32 km',
      '5 cm – todellisuudessa': '20 km',
      '9 cm – todellisuudessa': '36 km',
      '6 cm – todellisuudessa': '24 km',
    },
  },
  'G3-071': {
    'tf|Oikein vai väärin? Rastita.': {
      'Lappi on pinta-alaltaan suurin maakunta.': 'oikein',
      'Turku on Lapissa.': 'väärin',
      'Pohjois-Karjala on länsirannikolla.': 'väärin',
      'Helsinki on Uudellamaalla.': 'oikein',
      'Suomessa on 19 maakuntaa.': 'oikein',
      'Ahvenanmaa on järven keskellä.': 'väärin',
      'Ahvenanmaa on saaria.': 'oikein',
      'Lappi on Suomen eteläosassa.': 'väärin',
      'Kainuu on Lapin eteläpuolella.': 'oikein',
      'Maakuntia on enemmän kuin kuntia.': 'väärin',
    },
  },
  'G3-072': {
    'tf|Oikein vai väärin? Rastita.': {
      'Halti on Suomen korkein paikka.': 'oikein',
      'Saimaa on Suomen suurin järvi.': 'oikein',
      'Päijänne on joki.': 'väärin',
      'Espoo ja Vantaa ovat Helsingin naapureita.': 'oikein',
      'Halti on Helsingin lähellä.': 'väärin',
      'Inarijärvi on Suomen eteläosassa.': 'väärin',
      'Oulu on Turun eteläpuolella.': 'väärin',
      'Inarijärvi on Lapissa.': 'oikein',
      'Kemijoki laskee Itämereen.': 'oikein',
      'Tampere on meren rannalla.': 'väärin',
    },
  },
  'G3-042': {
    'match|Millainen maisema alueella on? Yhdistä.': {
      'rannikko ja saaristo': 'luotoja ja saaria, joiden välillä kulkee lautta|merta, kallioita ja tuhansia pieniä saaria',
      'Pohjanmaa': 'laakeaa maata, jossa näkee kauas peltojen yli|tasaista peltoa, latoja ja leveitä jokia',
      'Vaara-Suomi': 'korkeita metsäisiä mäkiä ja jyrkkiä rinteitä idässä|metsäisiä mäkiä itärajan lähellä, kuten Koli',
      'Lappi': 'paljaita tunturien lakia, joilla porot kulkevat|puuttomia, pyöreitä tuntureita ja laajoja soita',
      'Järvi-Suomi': 'paljon vesistöjä, joiden välissä on kapeita kannaksia|sokkeloisia vesistöjä, kuten Saimaa',
    },
    'tf|Oikein vai väärin? Rastita.': {
      'Pelto on ihmisen tekemä maisema.': 'oikein',
      'Pohjanmaalla on Suomen korkeimmat tunturit.': 'väärin',
      'Suomessa on paljon metsää.': 'oikein',
      'Saaristossa liikutaan usein veneellä.': 'oikein',
      'Suomessa on vuoria, jotka sylkevät tulta.': 'väärin',
      'Suomessa ei ole yhtään järveä.': 'väärin',
      'Tunturin laella ei kasva metsää.': 'oikein',
      'Mannerjää on muovannut Suomen maisemia.': 'oikein',
      'Tunturi on toinen nimi suolle.': 'väärin',
      'Kaupunki on luonnon tekemä maisema.': 'väärin',
    },
    'cell|Mikä alue se on?': {
      'korkeita metsäisiä mäkiä ja jyrkkiä rinteitä idässä – alue': 'Vaara-Suomi',
      'tasaista peltoa, latoja ja leveitä jokia – alue': 'Pohjanmaa',
      'paljon vesistöjä, joiden välissä on kapeita kannaksia – alue': 'Järvi-Suomi',
      'paljaita tunturien lakia, joilla porot kulkevat – alue': 'Lappi',
      'laakeaa maata, jossa näkee kauas peltojen yli – alue': 'Pohjanmaa',
      'sokkeloisia vesistöjä, kuten Saimaa – alue': 'Järvi-Suomi',
      'puuttomia, pyöreitä tuntureita ja laajoja soita – alue': 'Lappi',
      'merta, kallioita ja tuhansia pieniä saaria – alue': 'rannikko ja saaristo',
      'luotoja ja saaria, joiden välillä kulkee lautta – alue': 'rannikko ja saaristo',
      'metsäisiä mäkiä itärajan lähellä, kuten Koli – alue': 'Vaara-Suomi',
    },
    'sort|Kuka on tehnyt maiseman? Rastita.': {
      'kerrostaloalue': 'ihminen',
      'suo': 'luonto',
      'riihi ja kiviaita': 'ihminen',
      'tunturi': 'luonto',
      'ruispelto': 'ihminen',
      'vanha metsä, jota ei hakata': 'luonto',
      'satama': 'ihminen',
      'järvi': 'luonto',
      'rantakallio': 'luonto',
      'maantie': 'ihminen',
    },
    'ask': {
      'Miksi Pohjanmaalla on paljon peltoja?': 'Maa on tasaista ja sopii viljelyyn.~Siellä ei asu ketään./Siellä ei sada koskaan.',
      'Miksi Järvi-Suomessa tehtiin ennen matkoja veneellä?': 'Vesi oli paras tie.~Järvet olivat kuivia./Metsissä ei ollut puita.',
      'Miksi tunturin laella ei kasva mäntyjä?': 'Siellä on liian kylmää ja tuulista.~Porot kaatavat ne./Siellä on liian pimeää kesällä.',
      'Miksi Pohjanlahden rannalle tulee uutta maata?': 'Maa kohoaa hitaasti.~Aallot tuovat maata etelästä./Ihmiset siirtävät sinne kiviä.',
      'Mikä pyöristi tunturit?': 'mannerjää ja pitkä aika~ihmiset ja isot kaivinkoneet/meren suuret aallot',
    },
  },
  'G2-029': {
    'sort|Mikä on eläimelle tyypillisin paikka? Rastita.': {
      'hirvi #hirvi-syksy': 'metsässä',
      'silakka #silakka': 'meressä tai rannikolla',
      'riekko #fi3s-ox3-ripa': 'Lapin tunturissa',
      'ilves #gaupe': 'metsässä',
      'harmaahylje #fi3sx-xharmaahylje': 'meressä tai rannikolla',
      'poro #zoo animals/reindeer': 'Lapin tunturissa',
      'orava #ekorre': 'metsässä',
      'naali #fi3sx-ofjellrev': 'Lapin tunturissa',
      'haahka #fi3sx-xhaahka': 'meressä tai rannikolla',
    },
    'tf|Oikein vai väärin? Rastita.': {
      'Naalilla on talvella paksu turkki.': 'oikein',
      'Ahven hengittää keuhkoilla.': 'väärin',
      'Hauki syö vain kasveja.': 'väärin',
      'Majavalla on terävät etuhampaat.': 'oikein',
      'Hylje tulee pintaan hengittämään.': 'oikein',
      'Poro on täysin villi eläin.': 'väärin',
      'Naali nukkuu koko talven.': 'väärin',
      'Kaikki linnut jäävät Suomeen talveksi.': 'väärin',
      'Kurki lentää talveksi etelään.': 'oikein',
      'Saimaannorppa on uhanalainen.': 'oikein',
    },
    'cell|Missä eläin elää? Kirjoita.': {
      'Riekko on talvella valkoinen. Se elää puuttomalla paljakalla ja koivikossa. – elinympäristö': 'Lapin tuntureilla',
      'Majava kaataa puita ja rakentaa padon. – elinympäristö': 'metsäpurolla',
      'Hirvi syö nuoria mäntyjä ja lepää kuusikossa. – elinympäristö': 'metsässä',
      'Kurki tanssii laajalla suolla ja pesii siellä. – elinympäristö': 'suolla',
      'Tämä norppa kaivaa pesän rannan lumeen. Se elää vain yhdessä järvessä maailmassa. – elinympäristö': 'Saimaalla',
      'Haahka tekee pesän luodolle ja vuoraa sen untuvilla. Se hakee simpukoita pohjasta sukeltamalla. – elinympäristö': 'meren saaristossa',
    },
    'ask': {
      'Miksi kurki lentää talveksi etelään?': 'Suo jäätyy, eikä ruokaa löydy.~Muut linnut ajavat sen pois./Suolla on talvella liian kuuma.',
      'Miksi hirvellä on pitkät jalat?': 'Se pääsee syvässä lumessa.~Se näyttää silloin kauniimmalta./Se tarvitsee pitkiä jalkoja puuhun kiipeämiseen.',
      'Miksi majava kaataa puita?': 'Se syö kuorta ja rakentaa padon.~Se haluaa nähdä kauas./Se tekee tilaa tielle.',
      'Miksi saimaannorppa tarvitsee lunta?': 'Se tekee pesän lumikinokseen.~Se syö lunta talvella./Se varastoi ruokansa lumeen.',
      'Miksi riekko on talvella valkoinen?': 'Sitä on vaikea nähdä lumessa.~Se on talvella vanhempi kuin kesällä./Valkoinen väri lämmittää eniten.',
    },
  },
  'G3-240': {
    'tf|Oikein vai väärin? Rastita.': {
      'Moni suuri kaupunki on veden äärellä.': 'oikein',
      'Eteläisessä Suomessa asuu eniten ihmisiä.': 'oikein',
      'Jyväskylä on pohjoisempana kuin Oulu.': 'väärin',
      'Useimmat suomalaiset asuvat Lapissa.': 'väärin',
      'Lapissa on pitkiä matkoja kylästä toiseen.': 'oikein',
      'Suomessa on enemmän asukkaita kuin Ruotsissa.': 'väärin',
      'Ihmiset muuttavat usein työn tai opintojen perässä.': 'oikein',
      'Kaikissa kunnissa on yhtä monta asukasta.': 'väärin',
      'Kaupungissa ei ole lainkaan puistoja.': 'väärin',
      'Helsinki on Suomen suurin kaupunki.': 'oikein',
    },
    'cell|Lue taulukkoa ja vastaa.': {
      'Missä taulukon kaupungissa asuu vähiten ihmisiä? – vastaus': 'Turussa',
      'Mikä kaupunki on toiseksi suurin? – vastaus': 'Espoo',
      'Montako asukasta Tampereella on? – vastaus': '263 000',
      'Mikä kaupunki on suurin? – vastaus': 'Helsinki',
      'Missä kaupungissa on 253 000 asukasta? – vastaus': 'Vantaalla',
      'Mikä taulukon kaupunki on pohjoisin? – vastaus': 'Oulu',
    },
    'ask': {
      'Miksi Lapissa asuu vähän ihmisiä?': 'Talvi on pitkä ja työpaikkoja on vähemmän.~Lapissa ei ole juomavettä./Lappiin ei saa muuttaa.',
      'Miksi Oulu on Pohjois-Suomen suurin kaupunki?': 'Siellä on yliopisto ja satama.~Kaikki muut kaupungit ovat saarilla./Siellä ei ole lainkaan talvea.',
      'Miksi Turusta tuli kaupunki jo keskiajalla?': 'Joen suulla oli hyvä satama.~Siellä oli ensimmäinen lentokenttä./Siellä oli korkein tunturi.',
      'Miksi Tampereesta kasvoi suuri kaupunki?': 'Tammerkoski antoi voimaa tehtaille.~Siellä on aina lämmintä./Siellä on hyvä merisatama.',
      'Miksi moni nuori muuttaa kaupunkiin?': 'Siellä on opiskelupaikkoja.~Siellä ei tarvitse tehdä läksyjä./Siellä on pidempi kesäloma.',
      'Mitä kunnassa tarvitaan lisää, kun sinne muuttaa paljon lapsia?': 'kouluja~jokia/tuntureita',
      'Miksi Pirkanmaalla on enemmän ihmisiä kuin Kainuussa?': 'Siellä on enemmän työpaikkoja.~Siellä ei ole metsää./Siellä on lämmintä koko vuoden.',
      'Mikä houkuttelee ihmisiä rannikolle?': 'satamat ja työpaikat~pitkä talvi/tunturit ja porot',
      'Mitä kylälle tapahtuu, kun nuoret muuttavat pois?': 'Kylän väki vanhenee.~Kylä kasvaa./Kylään tarvitaan lisää kouluja.',
      'Miten Ahvenanmaalle pääsee?': 'laivalla tai lentokoneella~junalla/vain hiihtäen',
    },
    'cell|Laske taulukosta.': {
      'Montako tuhatta ihmistä enemmän Uudellamaalla asuu kuin Lapissa? – vastaus': '1 624 tuhatta',
      'Montako tuhatta ihmistä enemmän Pirkanmaalla asuu kuin Kainuussa? – vastaus': '480 tuhatta',
      'Montako tuhatta ihmistä enemmän Varsinais-Suomessa asuu kuin Etelä-Savossa? – vastaus': '370 tuhatta',
      'Montako tuhatta ihmistä enemmän Pohjois-Pohjanmaalla asuu kuin Pohjois-Karjalassa? – vastaus': '257 tuhatta',
      'Montako tuhatta ihmistä enemmän Keski-Suomessa asuu kuin Ahvenanmaalla? – vastaus': '243 tuhatta',
    },
  },
  'G3-073': {
    'tf|Oikein vai väärin? Rastita.': {
      'Suomi kuuluu Pohjoismaihin.': 'oikein',
      'Viroon matkustetaan usein laivalla.': 'oikein',
      'Islanti on saari.': 'oikein',
      'Tukholma on Norjan pääkaupunki.': 'väärin',
      'Eurooppa on maa.': 'väärin',
      'Ruotsi on Suomen itäpuolella.': 'väärin',
      'Suomella on maaraja Norjan kanssa.': 'oikein',
      'Viro on Suomen pohjoispuolella.': 'väärin',
      'Tallinna on Viron pääkaupunki.': 'oikein',
      'Suomella on maaraja Tanskan kanssa.': 'väärin',
      'Välimeri on Euroopan eteläpuolella.': 'oikein',
      'Euroopassa on yli 40 maata.': 'oikein',
      'Kaikissa Euroopan maissa puhutaan englantia äidinkielenä.': 'väärin',
      'Eurooppa on suurin maanosa.': 'väärin',
      'Euroopassa puhutaan montaa kieltä.': 'oikein',
      'Espanja on Suomen naapurimaa.': 'väärin',
    },
    'cell|Mikä on maan pääkaupunki?': {
      'Norja – pääkaupunki': 'Oslo',
      'Viro – pääkaupunki': 'Tallinna',
      'Ruotsi – pääkaupunki': 'Tukholma',
      'Liettua – pääkaupunki': 'Vilna',
      'Latvia – pääkaupunki': 'Riika',
      'Tanska – pääkaupunki': 'Kööpenhamina',
    },
  },
  'G3-224': {
    'match|Missä se elää? Yhdistä.': {
      'vesimittari #fi3s-oy5-gerris': 'seisoo veden pinnalla pitkillä jaloilla',
      'osmankäämi #fi3s-op-kaveldun': 'kasvaa pystyssä rantavedessä',
      'ahven #abborre': 'ui kasvien välissä, raidat piilottavat sen',
      'lumme #nackros-vit': 'juuret pohjassa, lehdet veden pinnalla',
      'vesikirppu #vattenloppa': 'leijuu vedessä, niin pieni kuin nuppineulan pää',
      'järvisimpukka #fi3sx-xjarvisimpukka': 'makaa pohjassa kuorensa sisällä',
      'kuikka #fi3sx-xkuikka': 'kelluu ja sukeltaa kalojen perään',
    },
    'tf|Oikein vai väärin? Rastita.': {
      'Kalat hengittävät kiduksilla.': 'oikein',
      'Hauki syö vain kasveja.': 'väärin',
      'Rapu on kala.': 'väärin',
      'Järven pohjalla ei ole mitään elävää.': 'väärin',
      'Rapu elää järven pohjalla.': 'oikein',
      'Sammakko munii veteen.': 'oikein',
      'Järvessä on makeaa vettä.': 'oikein',
      'Kuikka pyydystää kaloja sukeltamalla.': 'oikein',
      'Sudenkorento pistää ihmistä.': 'väärin',
      'Järvessä on yhtä suolaista vettä kuin valtameressä.': 'väärin',
      'Vesikirppu saalistaa ahvenia.': 'väärin',
      'Jään alla elää kaloja koko talven.': 'oikein',
      'Sudenkorennon toukka elää vedessä.': 'oikein',
      'Levä kasvaa parhaiten pimeässä.': 'väärin',
      'Särki hengittää keuhkoilla.': 'väärin',
      'Joutsen syö vesikasveja.': 'oikein',
      'Vesikirppu syö leviä.': 'oikein',
      'Kuikka rakentaa pesän korkealle puuhun.': 'väärin',
      'Ruovikko suojaa kalanpoikasia.': 'oikein',
      'Järven ravintoketju alkaa hauesta.': 'väärin',
    },
    'ask': {
      'Miksi vesimittari ei uppoa?': 'Se on kevyt, ja sen jalat ovat pitkät.~Se pitää kiinni ruo’osta./Se ui koko ajan nopeasti.',
      'Miksi hauki on vihreän- ja ruskeankirjava?': 'Se piiloutuu ruovikkoon.~Se lämpenee nopeammin auringossa./Se pelottelee sammakoita.',
      'Miksi sammakolla on räpylät?': 'Niillä se ui nopeasti.~Ne pitävät sen lämpimänä./Niillä se kaivaa maata.',
      'Miksi ulpukan lehdet kelluvat pinnalla?': 'Siellä ne saavat valoa.~Siellä ei ole hyönteisiä./Siellä vesi on kylmintä.',
      'Miten kuikka saa ruokansa?': 'Se pyydystää kaloja sukeltamalla.~Se nappaa myyriä pellolta./Se syö marjoja rannalta.',
      'Mikä katoaa ketjusta ensin, jos levä loppuu?': 'vesikirppu~hauki/kuikka',
      'Hauki on ketjun huipulla. Mitä se tarkoittaa?': 'Se syö muita kaloja, mutta sitä syö harva.~Hauki syö kasveja./Hauki ui aina veden pinnalla.',
      'Miksi samea vesi on kuikalle vaikeaa?': 'Se ei näe kaloja.~Se ei kellu./Sitä palelee.',
      'Mitä ruo’on juuret tekevät rannalle?': 'pitävät maata paikallaan~lämmittävät vettä/syövät levää',
      'Mitä kalat saavat jään alla vedestä?': 'happea~auringonvaloa/pohjan mutaa',
    },
  },
  'G3-412': {
    'match|Miten eläin hengittää? Yhdistä.': {
      'hauki #gadda': 'kiduksilla koko elämän',
      'nuijapää #grodyngel': 'ensin kiduksilla, myöhemmin keuhkoilla',
      'sudenkorento #trollslanda-ovan': 'pienistä aukoista ruumiin sivuilla',
      'aikuinen sammakko #fi3sx-xsammakko': 'keuhkoilla ja kostean ihon läpi',
      'sudenkorennon toukka #trollslandelarv': 'kiduksilla takaruumiissa',
      'harmaahylje #fi3sx-xharmaahylje': 'keuhkoilla, nousee pintaan',
      'ahven #abborre': 'kiduksilla koko elämän',
      'rapu #fi3sx-xrapu': 'kiduksilla kilven alla',
    },
    'tf|Oikein vai väärin? Rastita.': {
      'Sudenkorento elää aikuisena veden alla.': 'väärin',
      'Joutsen hengittää kiduksilla.': 'väärin',
      'Sammakon iho pysyy kosteana.': 'oikein',
      'Kala nousee maalle hengittämään.': 'väärin',
      'Moni hyönteinen elää toukkana vedessä.': 'oikein',
      'Ihminen hengittää keuhkoilla.': 'oikein',
      'Eläin ei muutu kasvaessaan koskaan.': 'väärin',
      'Kidukset ottavat hapen vedestä.': 'oikein',
      'Kidukset toimivat parhaiten kuivassa ilmassa.': 'väärin',
      'Valas hengittää keuhkoilla.': 'oikein',
    },
    'sort|Mille eläimelle lause sopii? Rastita.': {
      'Aikuisella on neljä siipeä.': 'sudenkorento',
      'Sillä on suomut ja evät.': 'hauki',
      'Sille kasvavat ensin takajalat, sitten etujalat.': 'sammakko',
      'Rannalle jää tyhjä toukkanahka.': 'sudenkorento',
      'Aikuinen hyppii maalla ja ui vedessä.': 'sammakko',
      'Poikanen näyttää pian pieneltä kalalta.': 'hauki',
      'Toukka kiipeää ruokoa pitkin ylös vedestä.': 'sudenkorento',
      'Pyrstö häviää, kun se kasvaa.': 'sammakko',
      'Se pysyy vedessä koko elämänsä.': 'hauki',
    },
    'cell|Täydennä taulukko.': {
      'hauki – Millä se hengittää?': 'kiduksilla',
      'nuijapää – Missä se elää?': 'vedessä',
      'nuijapää – Millä se hengittää?': 'kiduksilla',
      'aikuinen sammakko – Missä se elää?': 'vedessä ja maalla',
      'aikuinen sammakko – Millä se hengittää?': 'keuhkoilla ja iholla',
      'aikuinen sudenkorento – Missä se elää?': 'ilmassa',
      'harmaahylje – Millä se hengittää?': 'keuhkoilla',
      'hauki – Missä se elää?': 'vedessä',
      'sudenkorennon toukka – Millä se hengittää?': 'kiduksilla',
      'rapu – Millä se hengittää?': 'kiduksilla',
      'joutsen – Millä se hengittää?': 'keuhkoilla',
    },
    'ask': {
      'Hylje nousee vähän väliä pintaan. Miksi?': 'Se hengittää keuhkoilla.~Se jäähdyttää kiduksiaan./Se kuivattaa turkkinsa.',
      'Miksi sammakko viihtyy kosteassa?': 'Iho ei saa kuivua.~Kosteassa on aina lämmintä./Kuivalla maalla ei voi hyppiä.',
      'Oja kuivuu toukokuussa. Kuka selviää parhaiten?': 'aikuinen sammakko~nuijapää/särki',
      'Miksi kala ei selviä maalla?': 'Kidukset kuivuvat eivätkä saa happea.~Maalla on liian vähän ruokaa./Suomut ovat liian painavat.',
      'Kuka näistä muuttuu vähiten kasvaessaan?': 'hauki~sammakko/sudenkorento',
    },
  },
  'G3-225': {
    'match|Miten se elää? Yhdistä.': {
      'rakkolevä #blastang': 'kasvaa kivessä ja kelluu ilmarakkojen avulla',
      'haahka #fi3sx-xhaahka': 'lintu, joka hakee simpukoita sukeltamalla',
      'kampela #fi3sx-xkampela': 'litteä kala, makaa hiekkapohjalla',
      'silakka #silakka': 'ui suurissa parvissa ulapalla',
      'meduusa #fi3sx-xkorvameduusa': 'läpinäkyvä, liikkuu virran mukana',
      'harmaahylje #fi3sx-xharmaahylje': 'nisäkäs, joka lepää luodoilla',
      'sinisimpukka #blamussla': 'istuu kiinni kivessä ja suodattaa vettä',
    },
    'tf|Oikein vai väärin? Rastita.': {
      'Suomen rannikolla näkee usein meritähtiä.': 'väärin',
      'Itämeri ei jäädy koskaan.': 'väärin',
      'Itämeren vesi on vähäsuolaista.': 'oikein',
      'Suomen rannalla vesi nousee ja laskee joka päivä monta metriä.': 'väärin',
      'Moni kalanpoikanen piiloutuu rakkolevään.': 'oikein',
      'Haahka hakee simpukoita pohjasta sukeltamalla.': 'oikein',
      'Hylje on nisäkäs.': 'oikein',
      'Itämeressä elää myös järvikaloja.': 'oikein',
      'Rakkolevä on eläin.': 'väärin',
      'Itämeri on maailman suolaisin meri.': 'väärin',
    },
    'sort|Missä se elää Suomessa? Rastita.': {
      'harmaahylje': 'vain meressä',
      'kampela': 'vain meressä',
      'saimaannorppa': 'vain järvessä tai joessa',
      'järviruoko': 'molemmissa',
      'jokirapu': 'vain järvessä tai joessa',
      'silakka': 'vain meressä',
      'hauki': 'molemmissa',
      'sinisimpukka': 'vain meressä',
      'jokihelmisimpukka': 'vain järvessä tai joessa',
      'ahven': 'molemmissa',
    },
    'cell|Laske taulukosta.': {
      'Paljonko suolaa on 2 litrassa Itämeren vettä? – vastaus': 'noin 14 g',
      'Paljonko suolaa on 3 litrassa valtameren vettä? – vastaus': 'noin 105 g',
      'Paljonko suolaa on 3 litrassa Itämeren vettä? – vastaus': 'noin 21 g',
      'Paljonko suolaa on 2 litrassa valtameren vettä? – vastaus': 'noin 70 g',
      'Paljonko suolaa on 4 litrassa valtameren vettä? – vastaus': 'noin 140 g',
      'Paljonko suolaa on 4 litrassa Itämeren vettä? – vastaus': 'noin 28 g',
      'Paljonko suolaa on 5 litrassa valtameren vettä? – vastaus': 'noin 175 g',
    },
    'ask': {
      'Miksi sinisimpukka jää Itämeressä pieneksi?': 'Suolaa on vähän.~Vesi on liian lämmintä./Vesi on liian syvää.',
      'Miksi Itämeressä on vähemmän lajeja kuin valtameressä?': 'Vesi on monelle liian vähäsuolaista.~Laivat vievät kaiken tilan merestä./Meri on liian lämmin.',
      'Mistä Itämeri saa makeaa vettä?': 'joista ja sateesta~merilevistä/valtamerestä',
      'Mitä hyötyä sinisimpukasta on merelle?': 'Se suodattaa vettä.~Se ajaa hylkeet pois./Se tekee vedestä suolaisempaa.',
      'Rakkolevä häviää lahdesta. Mitä tapahtuu?': 'Kalanpoikaset menettävät piilopaikan.~Hylkeet saavat paljon enemmän ruokaa./Vesi muuttuu suolaisemmaksi.',
    },
  },
  'G3-165': {
    'sort|Auttaako teko merta? Rastita.': {
      'ruoantähteet heitetään laiturilta mereen': 'haittaa',
      'koiran kakat jätetään rantaan': 'haittaa',
      'laiva jättää jätevetensä satamaan': 'auttaa',
      'vien roskat rannalta roskikseen': 'auttaa',
      'veneen käymälä tyhjennetään mereen': 'haittaa',
      'käymäläjäte kompostoidaan kaukana rannasta': 'auttaa',
      'pellolle levitetään lannoitetta ennen kaatosadetta': 'haittaa',
      'matto pestään laiturilla meressä': 'haittaa',
      'grillin rasva kaadetaan veteen': 'haittaa',
      'pellon reunaan jätetään leveä ruohokaista': 'auttaa',
      'syön särkeä ja pientä silakkaa': 'auttaa',
      'matto pestään mattopesupaikalla': 'auttaa',
      'lautaselle otetaan vain se, mikä syödään': 'auttaa',
      'öljyinen vesi pumpataan veneestä mereen': 'haittaa',
      'jätevesi lasketaan mereen puhdistamatta': 'haittaa',
      'auto pestään meren rannassa': 'haittaa',
      'sadevesi ohjataan kosteikkoon': 'auttaa',
      'pyykkiin annostellaan pesuainetta ohjeen mukaan': 'auttaa',
      'kadun likainen lumi kaadetaan mereen': 'haittaa',
      'pellolle ajetaan lantaa enemmän kuin kasvit tarvitsevat': 'haittaa',
      'pelto on talvellakin kasvien peitossa': 'auttaa',
      'kylään rakennetaan jätevedenpuhdistamo': 'auttaa',
    },
    'ask': {
      'Miksi pohjan simpukat kuolevat?': 'Happi loppuu.~Valoa on liikaa./Vesi on liian kirkasta.',
      'Miksi pellon reunassa on ruohokaista?': 'Se pidättää ravinteita.~Se tekee pellosta kauniin./Siinä on hyvä ajaa autolla.',
      'Vesi näyttää rannassa vihreältä puurolta. Mitä teet?': 'En ui ja kerron aikuiselle.~Uin vain nopeasti./Uin, mutta en sukella.',
      'Koira juoksee rantaan, jossa on sinilevää. Mitä teet?': 'pidän sen poissa vedestä~annan sen juoda vähän/heitän sille kepin veteen',
      'Mitä jätevedenpuhdistamo tekee?': 'poistaa vedestä ravinteita~kasvattaa leviä/lisää veteen suolaa',
    },
  },
  'G3-226': {
    'sort|Tarvitaanko tätä haavimiseen? Ympyröi kyllä tai ei.': {
      'iso kalaverkko': 'ei',
      'kuulokkeet ja kova musiikki': 'ei',
      'kynä ja lomake': 'kyllä',
      'suurennuslasi': 'kyllä',
      'kumisaappaat': 'kyllä',
      'hyönteismyrkky': 'ei',
      'saippua': 'ei',
      'haavi': 'kyllä',
      'purkki ilman vettä eläimille': 'ei',
      'matala vesiastia': 'kyllä',
    },
    'ask': {
      'Miksi astia on valkoinen?': 'Pienet eläimet näkyvät siinä hyvin.~Eläimet pitävät eniten valkoisesta./Vesi pysyy siinä kylmänä.',
      'Miksi lomakkeeseen kirjoitetaan päivämäärä?': 'Eläimiä on eri aikoina eri määrä.~Muuten haavi ei toimi./Päivä kertoo veden syvyyden.',
      'Mitä eläimille tehdään lopuksi?': 'Ne palautetaan samaan paikkaan.~Ne jätetään nurmikolle./Ne viedään luokkaan lasipurkissa.',
      'Näet nuijapäitä. Mitä teet?': 'katselen niitä rannalta~haavin ne kaikki astiaan/vien ne kotiin',
      'Kaksi ryhmää laskee samassa rannassa ja saa eri luvut. Mitä tehdään?': 'lasketaan uudelleen yhdessä~pyyhitään molemmat pois/valitaan suurempi luku',
      'Löydätte eläimen, jota kukaan ei tunne. Mitä teette?': 'piirrämme sen ja etsimme nimen~emme kerro siitä/keksimme sille itse uuden nimen',
      'Miksi luokka laskee aina samassa paikassa?': 'Silloin tuloksia voi verrata.~Eläimet kesyyntyvät./Silloin lomaketta ei tarvita.',
      'Vesi on samentunut saappaista. Mitä teette?': 'odotamme, että se kirkastuu~arvaamme tuloksen/hämmennämme lisää',
      'Haavissa on vain mutaa. Mitä teette?': 'huuhtelemme ja yritämme uudelleen~heitämme haavin pois/kirjoitamme, että lampi on aivan tyhjä',
    },
  },
  'G3-127': {
    'tf|Oikein vai väärin? Rastita.': {
      'Siemen tarvitsee vettä itääkseen.': 'oikein',
      'Kasvi mitataan aina samasta kohdasta.': 'oikein',
      'Kasvi kasvaa pakkasessa nopeimmin.': 'väärin',
      'Juuri kasvaa ennen vartta.': 'oikein',
      'Lehdet tarvitsevat valoa.': 'oikein',
      'Mittauksen voi arvata.': 'väärin',
      'Papu on siemen.': 'oikein',
      'Juuri kasvaa ylöspäin kohti valoa.': 'väärin',
      'Kasvi kasvaa joka viikko täsmälleen yhtä paljon.': 'väärin',
      'Siemen itää parhaiten kuivassa.': 'väärin',
    },
    'ask': {
      'Miksi istutetaan monta papua eikä vain yhtä?': 'Yksi siemen voi jäädä itämättä.~Monta papua kasvaa yhdessä nopeammin./Yksi papu ei saa tarpeeksi valoa.',
      'Tutkitaan, vaikuttaako valo. Mitä muutetaan?': 'vain valon määrää~kaikkea paitsi valoa/valoa ja veden määrää',
      'Kasvi taipuu ikkunaan päin. Mitä teet, jos haluat sen suoraksi?': 'käännän ruukkua välillä~kastelen latvaa/leikkaan juuret',
      'Mistä kohdasta papu mitataan?': 'mullan pinnasta latvaan~joka kerta eri kohdasta/ruukun pohjasta lehteen',
    },
  },
  'G3-031': {
    'sort|Kaveri on vaarassa vedessä. Autatko näin? Ympyröi kyllä tai ei.': {
      'soitan 112': 'kyllä',
      'heitän pelastusrenkaan': 'kyllä',
      'ojennan pitkän kepin maaten': 'kyllä',
      'juoksen heikolle jäälle': 'ei',
      'huudan kovalla äänellä apua': 'kyllä',
      'hyppään perään veteen': 'ei',
      'pyydän aikuisen paikalle': 'kyllä',
      'menen kotiin kertomatta kenellekään': 'ei',
      'ojennan käteni seisten laiturin reunalla': 'ei',
      'odotan, että hän ui itse rantaan': 'ei',
    },
    'tf|Oikein vai väärin? Rastita.': {
      'Pelastusrenkaalla saa leikkiä.': 'väärin',
      'Virtapaikoissa jää on usein heikompaa.': 'oikein',
      'Jäälle voi mennä yksin, jos aurinko paistaa.': 'väärin',
      'Tammikuussa jäätä ei tarvitse tutkia.': 'väärin',
      'Märkä vaate vaihdetaan nopeasti kuivaan.': 'oikein',
      'Hyvä uimari ei tarvitse pelastusliivejä.': 'väärin',
      'Pelastusliivit puetaan, ennen kuin noustaan veneeseen.': 'oikein',
      'Hätänumero on 112.': 'oikein',
      'Hukkuvan huomaa kovasta huudosta.': 'väärin',
      'Uimaan mennään vain aikuisen kanssa.': 'oikein',
    },
    'ask': {
      'Mikä sopii laiturilla pitkäksi avuksi?': 'airo~puhelin/uimalasit',
      'Kenelläkään ei ole puhelinta. Mitä teet?': 'huudan ja haen aikuisen~odotan, että joku sattuu paikalle/uin itse hakemaan hänet',
      'Miksi et ojenna kättäsi seisten laiturin reunalla?': 'Voin itse pudota veteen.~Hän voi suuttua siitä minulle./Käteni voi kastua ikävästi.',
      'Ystävä on nyt rannalla ja palelee. Mikä auttaa?': 'kuivat ja lämpimät vaatteet~kylmä mehu/pitkä juoksulenkki rannalla ja takaisin',
      'Milloin saat lopettaa hätäpuhelun?': 'kun hätäkeskus antaa luvan~kun joku muu soittaa minulle/kun olen sanonut nimeni',
    },
  },
  'G3-428': {
    'tf|Oikein vai väärin? Rastita.': {
      'Soittokello varoittaa muita kulkijoita.': 'oikein',
      'Taskulamppu palaa tyhjillä paristoilla.': 'väärin',
      'Hammasratas liikkuu suoraan eteenpäin.': 'väärin',
      'Hammasrattaat pyörittävät toisiaan.': 'oikein',
      'Kellon ääni syntyy vivusta.': 'väärin',
      'Taskulampussa on virtapiiri.': 'oikein',
      'Kellon kupu on pehmeää kumia.': 'väärin',
      'Paristossa on plusnapa ja miinusnapa.': 'oikein',
      'Soittokellossa on paristo.': 'väärin',
      'Taskulamppu toimii ilman johtoa.': 'oikein',
    },
    'ask': {
      'Kumpi hammasratas pyörii nopeammin?': 'pieni~iso',
      'Mitä katkaisin tekee, kun valo sammutetaan?': 'Se avaa virtapiirin.~Se irrottaa lampun./Se tyhjentää pariston.',
      'Miksi paristokotelossa on merkit + ja –?': 'Paristot menevät silloin oikein päin.~Merkit kertovat, paljonko virtaa on jäljellä./Merkit lataavat paristoa.',
      'Miksi taskulampun jousi on metallia?': 'Metalli johtaa sähköä.~Metalli on aina kylmää./Metalli on painavaa.',
      'Mitä tapahtuu, jos hammasrattaat ruostuvat kiinni?': 'Vasara ei liiku.~Kello soi kovempaa./Kupu muuttuu pehmeäksi.',
      'Miksi soittokello kuuluu myös mutkan takaa?': 'Ääni leviää joka suuntaan.~Kello antaa myös valoa./Kupu kääntyy sinuun.',
      'Miksi soittokellon kupu on metallia?': 'Se värähtelee pitkään.~Se johtaa sähköä vasaraan./Se on kevyempi kuin muovi.',
      'Miksi vasara liikkuu nopeammin kuin peukalo?': 'Hammasrattaat nopeuttavat liikettä.~Peukalo painaa kaksi kertaa./Vasara on lähempänä kelloa.',
      'Mikä osa käynnistää soittokellon kuten katkaisin lampun?': 'vipu~kupu/vasara',
      'Mitä kuuluu, jos pidät kädellä kiinni kuvusta ja soitat?': 'vaimea kolahdus~kaiku/tavallista kovempi ääni',
    },
  },
  'G3-222': {
    'sort|Ohjaako ohjelma laitetta? Ympyröi kyllä tai ei.': {
      'pullonpalautusautomaatti': 'kyllä',
      'sakset': 'ei',
      'lyijykynä': 'ei',
      'lapio': 'ei',
      'liikennevalot': 'kyllä',
      'vasara': 'ei',
      'potkulauta': 'ei',
      'hissi': 'kyllä',
      'puulusikka': 'ei',
      'kaupan automaattiovi': 'kyllä',
      'pesukone': 'kyllä',
      'robottiruohonleikkuri': 'kyllä',
    },
    'tf|Oikein vai väärin? Rastita.': {
      'Ohjelma toimii myös ilman sähköä.': 'väärin',
      'Ohjelman ohjeilla on järjestys.': 'oikein',
      'Anturi mittaa esimerkiksi lämpöä.': 'oikein',
      'Ohjelmassa voi olla virhe.': 'oikein',
      'Robotilla on oikeat tunteet.': 'väärin',
      'Kone arvaa, mitä ihminen tarkoittaa.': 'väärin',
      'Tehtaan robotti toistaa samaa työtä.': 'oikein',
      'Ihminen keksii, mitä ohjelma tekee.': 'oikein',
      'Ohjelma tekee itse itsensä.': 'väärin',
      'Tavallisessa vasarassa on ohjelma.': 'väärin',
      'Laite tekee vain sen, mitä ohje sanoo.': 'oikein',
      'Ihminen päättää, mihin robottia käytetään.': 'oikein',
      'Ihminen saa muuttaa ohjelmaa myöhemmin.': 'oikein',
      'Virhe ohjelmassa korjautuu itsestään.': 'väärin',
      'Kaikki sähkölaitteet tarvitsevat ohjelman.': 'väärin',
      'Kone kyllästyy samaan työhön.': 'väärin',
      'Anturi näkee ja ajattelee kuin ihminen.': 'väärin',
      'Virhe ohjelmassa voi pysäyttää laitteen.': 'oikein',
      'Samanlainen anturi voi olla monessa laitteessa.': 'oikein',
      'Robotti keksii itse, mikä on oikein.': 'väärin',
    },
    'match|Mihin laite reagoi? Yhdistä.': {
      'automaattiovi': 'Joku liikkuu: ovi aukeaa.',
      'palovaroitin': 'Ilmassa on savua: kuuluu kova piippaus.',
      'robottiruohonleikkuri': 'Pensas on tiellä: se kääntyy.',
      'katuvalo': 'Tulee pimeä: valo syttyy.',
      'kiertoilmauuni': 'Lämpö laskee: vastus menee päälle.',
    },
  },
  'G3-209': {
    'sort|Mikä vaihe se on? Rastita.': {
      'kahvi valuu kannuun': 'tuloste',
      'laitat leivän paahtimeen': 'syöte',
      'rumpu pyörii ja pesee': 'käsittely',
      'automaatti laskee pantit yhteen': 'käsittely',
      'kaadat vettä kahvinkeittimeen': 'syöte',
      'saat palautuskuitin': 'tuloste',
      'laitat likaiset vaatteet pesukoneeseen': 'syöte',
      'automaatti puristaa pullon kasaan': 'käsittely',
      'laitat pullon automaattiin': 'syöte',
      'otat puhtaat vaatteet': 'tuloste',
      'vastus paahtaa leivän': 'käsittely',
      'paahdettu leipä ponnahtaa ylös': 'tuloste',
    },
    'tf|Oikein vai väärin? Rastita.': {
      'Näppäimistö antaa tietokoneelle syötteen.': 'oikein',
      'Viivakoodi kertoo automaatille, mikä pullo on.': 'oikein',
      'Automaatti toimii ohjelman mukaan.': 'oikein',
      'Käsittely tapahtuu ennen syötettä.': 'väärin',
      'Palautetuista pulloista tehdään uusia tuotteita.': 'oikein',
      'Kuitti on automaatin syöte.': 'väärin',
      'Tulostimen tuloste on paperi.': 'oikein',
      'Kaikista pulloista saa saman pantin.': 'väärin',
      'Automaatti tunnistaa pullon vain sen väristä.': 'väärin',
      'Automaatti toimii ilman sähköä.': 'väärin',
    },
    'cell|Ajattele tätä laitetta: leivänpaahdin. Valitse: pehmeä leipä – rapea leipä – vastus kuumentaa leivän.': {
      'syöte – kirjoita': 'pehmeä leipä',
      'käsittely – kirjoita': 'vastus kuumentaa leivän',
      'tuloste – kirjoita': 'rapea leipä',
    },
    'cell|Ajattele tätä laitetta: pesukone. Valitse: puhtaat vaatteet – vesi ja pesuaine pesevät – likaiset vaatteet.': {
      'syöte – kirjoita': 'likaiset vaatteet',
      'käsittely – kirjoita': 'vesi ja pesuaine pesevät',
      'tuloste – kirjoita': 'puhtaat vaatteet',
    },
    'cell|Ajattele tätä laitetta: mehulinko. Valitse: mehu – omenat – kone puristaa hedelmät.': {
      'syöte – kirjoita': 'omenat',
      'käsittely – kirjoita': 'kone puristaa hedelmät',
      'tuloste – kirjoita': 'mehu',
    },
    'cell|Ajattele tätä laitetta: kopiokone. Valitse: kone lukee paperin – yksi paperi – kaksi samanlaista paperia.': {
      'syöte – kirjoita': 'yksi paperi',
      'käsittely – kirjoita': 'kone lukee paperin',
      'tuloste – kirjoita': 'kaksi samanlaista paperia',
    },
    'cell|Ajattele tätä laitetta: popcornkone. Valitse: kuuma ilma poksauttaa jyvät – popcorn – maissinjyvät.': {
      'syöte – kirjoita': 'maissinjyvät',
      'käsittely – kirjoita': 'kuuma ilma poksauttaa jyvät',
      'tuloste – kirjoita': 'popcorn',
    },
    'ask': {
      'Automaatti ei ota pulloa vastaan. Mikä on tavallinen syy?': 'Viivakoodi puuttuu.~Pullo on tehty muovista./Pullo on tyhjä.',
      'Mitä palautetuille muovipulloille tapahtuu?': 'Niistä tehdään uutta materiaalia.~Ne haudataan maahan./Ne pestään ja täytetään uudelleen.',
      'Mikä on laskimen tuloste?': 'laskun vastaus~painetut numerot/paristo',
      'Säiliö on täynnä, ja automaatti pysähtyy. Miksi?': 'Pullot eivät enää mahdu.~Automaatti pitää taukoa./Pullojen viivakoodit katoavat.',
      'Miksi tyhjästä pullosta maksetaan pantti?': 'Silloin pullot palautetaan.~Kauppa haluaa lapsille taskurahaa./Tyhjä pullo on arvokkaampi kuin täysi.',
    },
  },
  'G3-027': {
    'tf|Oikein vai väärin? Rastita.': {
      'Hyvä suunnitelma onnistuu aina ensimmäisellä kerralla.': 'väärin',
      'Keksijä testaa mallin.': 'oikein',
      'Heijastin näkyy, kun valo osuu siihen.': 'oikein',
      'Turhat tavarat jätetään kotiin.': 'oikein',
      'Heijastin toimii ilman valoa.': 'väärin',
      'Reppua kannetaan yhdellä olkaimella.': 'väärin',
      'Märkä vihko kuivuu hyvin repussa.': 'väärin',
      'Painava reppu on hyvä selälle.': 'väärin',
      'Reppua kannetaan molemmilla olkapäillä.': 'oikein',
      'Painavat kirjat laitetaan lähelle selkää.': 'oikein',
    },
    'match|Mikä ratkaisu sopii? Yhdistä.': {
      'Reppu näyttää samalta kuin kaikilla muilla.': 'oma merkki, joka näkyy kaukaa',
      'Kirjat kastuvat sateella.': 'vedenpitävä kangas ja läppä',
      'Autot eivät näe minua pimeässä.': 'heijastimet joka puolelle',
      'Avaimet katoavat repun pohjalle.': 'pieni tasku, jossa on koukku',
      'Juomapullo vuotaa vihkojen päälle.': 'oma pullotasku ulkopuolella',
      'Olkaimet painavat olkapäitä.': 'leveät ja pehmustetut hihnat',
    },
    'ask': {
      'Malli hajoaa testissä. Mitä teet?': 'muutan yhtä asiaa ja testaan uudelleen~heitän kaiken pois/jätän testin tuloksen kertomatta muille',
      'Mihin kohtaan reppua heijastin kannattaa laittaa?': 'taakse ja sivuille~pohjan alle/sisätaskuun',
      'Miten saat repun kevyemmäksi?': 'otan mukaan vain päivän tavarat~kannan sitä kädessä/laitan kirjat toiseen lokeroon',
      'Mitä keksijä tekee ensin?': 'etsii ongelman~maalaa keksinnön/myy keksinnön',
      'Milloin suunnitelma on valmis?': 'kun malli toimii testissä~kun kaikki muutkin ovat lopettaneet/kun piirros on kaunis',
      'Mikä on hyvä vaatimus repulle?': 'Se kestää viisi kiloa kirjoja.~Se on parempi kuin kaikki muut reput./Se on tosi hieno.',
      'Miksi pyydät kaveria kokeilemaan mallia?': 'Hän huomaa asioita, joita en itse näe.~Hän saa pitää mallin itsellään./Malli muuttuu silloin kevyemmäksi.',
      'Miksi malli tehdään ensin pahvista?': 'Sitä on helppo muuttaa.~Pahvi kestää hyvin sadetta./Pahvi kestää monta kouluvuotta.',
      'Miten testaat, pitääkö kangas vettä?': 'kaadan sen päälle vettä~katson, minkä värinen se on/kysyn, paljonko se maksaa',
    },
  },
  'G3-227': {
    'sort|Vähentääkö tämä hävikkiä? Ympyröi kyllä tai ei.': {
      'otan leipää varmuuden vuoksi neljä palaa': 'ei',
      'luokka seuraa, paljonko biojätettä syntyy': 'kyllä',
      'otan lautasen aina ihan täyteen': 'ei',
      'keittiö tarjoilee ylijäämän seuraavana päivänä': 'kyllä',
      'otan ensin vähän ja haen lisää': 'kyllä',
      'kaadan maidon lasiin ja jätän sen': 'ei',
      'syön rauhassa': 'kyllä',
      'maistan uutta ruokaa pienen lusikallisen': 'kyllä',
      'otan ruokaa, josta tiedän, etten syö sitä': 'ei',
      'heitän omenan pois yhden puraisun jälkeen': 'ei',
    },
    'tf|Oikein vai väärin? Rastita.': {
      'Lautastähteet laitetaan biojätteeseen.': 'oikein',
      'Ruoan kasvattamiseen kuluu vettä.': 'oikein',
      'Hävikki vähenee, kun lautanen on kukkurallaan.': 'väärin',
      'Pieni annos voi riittää aluksi.': 'oikein',
      'Biojätteestä voidaan tehdä biokaasua.': 'oikein',
      'Banaaninkuori kuuluu sekajätteeseen.': 'väärin',
      'Lautastähteet laitetaan paperinkeräykseen.': 'väärin',
      'Ruoan tekemiseen ei kulu energiaa.': 'väärin',
      'Ruokahävikkiä syntyy myös kotona.': 'oikein',
      'Hävikistä ei ole haittaa kenellekään.': 'väärin',
    },
  },
  'G3-868': {
    'sort|Kumpi merkintä pakkauksessa on? Rastita.': {
      'pastapaketti': 'parasta ennen',
      'graavilohi': 'viimeinen käyttöpäivä',
      'riisi': 'parasta ennen',
      'jauheliha': 'viimeinen käyttöpäivä',
      'tuore broileri': 'viimeinen käyttöpäivä',
      'tuore kala': 'viimeinen käyttöpäivä',
      'säilykepurkki': 'parasta ennen',
      'näkkileipä': 'parasta ennen',
      'keksit': 'parasta ennen',
    },
    'tf|Oikein vai väärin? Rastita.': {
      'Vanhempi maito käytetään ennen uudempaa.': 'oikein',
      'Avattu maito säilytetään jääkaapissa.': 'oikein',
      'Homeisen leivän voi syödä, kun homeen raaputtaa pois.': 'väärin',
      'Kuiva pasta säilyy pitkään.': 'oikein',
      'Lämmin paikka pitää kalan tuoreena.': 'väärin',
      'Jauheliha säilyy viikon keittiön pöydällä.': 'väärin',
      'Molemmat päiväykset tarkoittavat samaa.': 'väärin',
      'Parasta ennen -päivän jälkeen ruoka on pilalla.': 'väärin',
      'Pakastin pidentää ruoan säilymistä.': 'oikein',
      'Viimeinen käyttöpäivä on tiukempi kuin parasta ennen.': 'oikein',
    },
    'ask': {
      'Miksi kalassa on viimeinen käyttöpäivä?': 'Se pilaantuu nopeasti.~Se on kallista./Se tulee järvestä.',
      'Keksien parasta ennen -päivä oli viikko sitten. Mitä teet?': 'katson, haistan ja maistan~heitän ne heti pois/jätän ne ikkunalle',
      'Leivässä on hometta. Mitä teet?': 'laitan leivän biojätteeseen~raaputan ja annan kaverille/syön sen nopeasti',
      'Jauhelihan viimeinen käyttöpäivä oli eilen. Mitä teet?': 'en syö sitä~haistan ja päätän sitten/paistan ja syön sen',
      'Jogurtin parasta ennen -päivä oli eilen. Se tuoksuu hyvältä. Mitä teet?': 'maistan ja syön sen~annan sen koiralle/heitän sen heti pois',
      'Paketissa on viimeinen käyttöpäivä. Milloin pakastat ruoan?': 'ennen kuin päivä on ohi~kun ruoka haisee/viikko päivän jälkeen',
      'Missä kohdassa kauppaa ovat ruoat, joissa on viimeinen käyttöpäivä?': 'kylmähyllyssä~hedelmien vieressä/kuivahyllyssä',
      'Miksi pasta säilyy kauemmin kuin kala?': 'Pasta on kuivaa.~Pasta on halvempaa./Pasta on viljaa.',
      'Avasit maidon viikko sitten. Mitä teet ensin?': 'haistan maitoa~juon lasillisen/kaadan sen viemäriin',
      'Miten kauppa voi vähentää ruokahävikkiä?': 'myymällä ruoan halvemmalla, kun päivä lähestyy~poistamalla päiväykset/tilaamalla enemmän ruokaa',
    },
  },
  'G3-431': {
    'sort|Kasvaako se Suomessa ulkona? Ympyröi kyllä tai ei.': {
      'porkkana': 'kyllä',
      'mansikka': 'kyllä',
      'ananas': 'ei',
      'riisi': 'ei',
      'appelsiini': 'ei',
      'kaura': 'kyllä',
      'peruna': 'kyllä',
      'puolukka': 'kyllä',
      'banaani': 'ei',
      'omena': 'kyllä',
      'kahvi': 'ei',
      'kaakao': 'ei',
    },
    'tf|Oikein vai väärin? Rastita.': {
      'Pakkauksessa lukee usein alkuperämaa.': 'oikein',
      'Suomalainen tomaatti kasvaa kasvihuoneessa.': 'oikein',
      'Kaurasta tehdään puuroa.': 'oikein',
      'Ananas on kasvanut Suomessa.': 'väärin',
      'Kaakao kasvaa Etelä-Suomessa kesällä.': 'väärin',
      'Juurekset säilyvät kellarissa talven yli.': 'oikein',
      'Banaani tulee Suomeen laivalla.': 'oikein',
      'Appelsiinipuu kasvaa suomalaisessa metsässä.': 'väärin',
      'Mansikat kypsyvät ulkona tammikuussa.': 'väärin',
      'Peruna on puun juuri.': 'väärin',
      'Riisi kasvaa Suomen pelloilla.': 'väärin',
      'Kaali säilyy viileässä varastossa.': 'oikein',
      'Järvikala voi olla lähiruokaa.': 'oikein',
      'Herneet kasvavat suomalaisella pellolla.': 'oikein',
      'Pakastettu marja sopii talvella puuroon.': 'oikein',
      'Marjoja voi poimia Suomessa joka kuukausi.': 'väärin',
      'Kahvi kasvaa Etelä-Suomessa.': 'väärin',
      'Pitkä matka ei kuluta energiaa.': 'väärin',
    },
    'ask': {
      'On helmikuu. Mikä suomalainen kasvis on säilynyt varastossa syksystä?': 'lanttu~kesäkurpitsa/mansikka',
      'Miksi kesämansikka maistuu hyvältä?': 'Se on kypsynyt pellolla.~Se on kasvatettu lämpimässä kasvihuoneessa./Se on ollut kylmässä kaksi viikkoa.',
      'Mistä näet, missä hedelmä on kasvanut?': 'pakkauksesta tai hyllyn kyltistä~hinnasta/kuoren maistamalla',
      'Miksi banaani tuodaan kaukaa?': 'Se tarvitsee lämpimän ilmaston.~Se säilyy vain matkalla./Suomessa ei syödä banaaneja.',
      'Mikä näistä voi tulla läheisestä metsästä?': 'mustikka~maapähkinä/mango',
      'Mikä on tehty suomalaisesta viljasta?': 'ruisleipä~pähkinävoi/riisipuuro',
      'Tuoreita mansikoita myydään joulukuussa. Mistä ne tulevat?': 'lämpimästä maasta tai kasvihuoneesta~lumen alta metsästä/suomalaiselta pellolta',
      'Miksi tomaatti kasvaa talvella valaistussa kasvihuoneessa?': 'Talvella on pimeää ja kylmää.~Lampuista tomaatti saa makeutta./Tomaatti ei kestä lainkaan päivänvaloa.',
      'Ostat perunoita naapurin tilalta. Mitä hyötyä siitä on?': 'Matka on lyhyt.~Peruna säilyy silloin pidempään./Perunat eivät koskaan pilaannu.',
    },
  },
  'G3-901': {
    'ask': {
      'Tarvitset sukset yhdeksi päiväksi.': 'lainaan tai vuokraan sukset~ostan sukset alennuksesta/ostan uudet sukset',
      'Luet kirjan yhden kerran.': 'lainaan sen kirjastosta~ostan sen omaksi hyllyyn/tilaan sen netistä halvalla',
      'Pikkusiskolle tarvitaan pyörä.': 'ostamme käytetyn ja huollamme sen~ostamme uuden halvan pyörän/ostamme uuden joka kesä',
      'Lähdet retkelle ja tarvitset juotavaa.': 'täytän oman pulloni~ostan kertakäyttömukeja/ostan kolme pientä pulloa',
      'Vihkossasi on vielä 20 tyhjää sivua.': 'käytän sivut loppuun~aloitan uuden vihkon/heitän vihkon pois',
      'Takin vetoketju on rikki.': 'vaihdatan vetoketjun~heitän takin roskiin/ostan uuden takin alennuksesta',
      'Mikä kysymys kannattaa tehdä ennen ostamista?': 'Tarvitsenko sitä?~Onko kaverilla sellainen?/Onko se uusin malli?',
      'Milloin uuden ostaminen on järkevää?': 'kun vanhaa ei voi enää korjata~kun kaupassa on alennus/kun väri kyllästyttää',
      'Miksi tarjous ”kolme kahden hinnalla” houkuttelee?': 'Ostamme enemmän kuin tarvitsemme.~Kolmas tavara on tehty kierrätetystä./Tavarat kestävät silloin pidempään.',
      'Mitä Joutsenmerkki kertoo lahjasta?': 'Se täyttää ympäristövaatimukset.~Se on halpa./Se on tehty Suomessa.',
      'Mikä pidentää pyörän ikää eniten?': 'säännöllinen huolto~kallis soittokello/uusi väri',
    },
    'tf|Oikein vai väärin? Rastita.': {
      'Joutsenmerkki kertoo, että tuote on halvin.': 'väärin',
      'Rikki mennyttä lelua ei aina tarvitse heittää pois.': 'oikein',
      'Kirjastosta voi lainata muutakin kuin kirjoja.': 'oikein',
      'Joutsenmerkki on ympäristömerkki.': 'oikein',
      'Mainos kertoo tuotteen huonot puolet.': 'väärin',
      'Tavaran valmistamiseen ei kulu energiaa.': 'väärin',
      'Kirpputorilta voi ostaa käytettyjä vaatteita.': 'oikein',
      'Kertakäyttöinen astia kestää kymmenen vuotta.': 'väärin',
      'Kestävää tavaraa ei tarvitse ostaa heti uudelleen.': 'oikein',
      'Uusi tavara on aina ympäristölle parempi kuin vanha.': 'väärin',
    },
  },
  'G3-202': {
    'tf|Oikein vai väärin? Rastita.': {
      'Paidan tekemiseen ei kulu lainkaan vettä.': 'väärin',
      'Puuvilla on kasvi.': 'oikein',
      'Paidan matkalla on mukana monta ammattilaista.': 'oikein',
      'Puuvillapellot kasvavat Suomessa.': 'väärin',
      'Lapussa lukee, mistä kuidusta paita on.': 'oikein',
      'Puuvillaa kerritään lampaasta.': 'väärin',
      'Ehjä vaate kelpaa toisellekin.': 'oikein',
      'Rikkinäinen paita ei ole heti jätettä.': 'oikein',
      'Vanhasta paidasta ei voi tehdä mitään uutta.': 'väärin',
      'Puuvilla on valmista kangasta, kun se poimitaan.': 'väärin',
    },
    'match|Mitä vaiheeseen kuluu? Yhdistä.': {
      'ompeleminen': 'ihmisten työtä ja sähköä koneille',
      'laivamatka': 'polttoainetta',
      'paidan pesu kotona': 'pesuainetta ja vettä',
      'puuvillan kasvattaminen': 'paljon vettä ja peltoa',
      'kankaan värjääminen': 'väriaineita ja lämmintä vettä',
    },
    'ask': {
      'Mitä paidan lappu kertoo?': 'kuidun ja pesuohjeen~kuka paidan osti/montako kertaa se on pesty',
      'Paita on jäänyt pieneksi mutta on ehjä. Mitä teet?': 'annan sen eteenpäin~heitän sen sekajätteeseen/leikkaan sen heti palasiksi',
      'Mikä säästää eniten luonnonvaroja?': 'käytän paitaa monta vuotta~ostan uuden joka kuukausi/pesen paidan ennen joka käyttöä',
      'Paidasta irtoaa nappi. Mikä on järkevintä?': 'ompelen napin takaisin~heitän paidan roskiin/ostan uuden paidan',
      'Paita on niin kulunut, ettei sitä voi käyttää. Minne se viedään?': 'tekstiilinkeräykseen~biojätteeseen/lasinkeräykseen',
      'Miksi vaihtopäivä säästää vettä?': 'Uusia vaatteita tarvitsee valmistaa vähemmän.~Vaihdettuja vaatteita ei pestä./Vaihtopäivä pidetään sisällä.',
      'Mikä vaihe tehdään ennen kutomista?': 'kehrääminen~leikkaaminen/ompeleminen',
      'Mikä kertoo paidan hyvästä laadusta?': 'tiheät ja tasaiset saumat~halpa hinta/iso kuva edessä',
      'Miksi paita kannattaa kuivata narulla?': 'Silloin ei kulu sähköä.~Silloin paita ei likaannu./Silloin paita ei tarvitse pesua.',
      'Missä puuvilla kasvaa?': 'lämpimissä maissa~kaikissa maissa/viileissä maissa',
    },
  },
  'G3-430': {
    'ask': {
      'Harjoitukset ovat 3 kilometrin päässä. On kesä ja pyörätie.': 'pyöräilen~menen taksilla joka kerta/minut viedään autolla',
      'Koko luokka lähtee museoon 15 kilometrin päähän.': 'mennään bussilla~mennään 25 autolla/mennään taksilla',
      'Matkustat Tampereelta Helsinkiin kaupungin keskustasta keskustaan.': 'menen junalla~kävelen/potkuttelen potkulaudalla',
      'Mummo asuu kylässä, jonne ei kulje bussia. Matka on 40 kilometriä.': 'mennään autolla~kävellään/mennään metrolla',
      'Koulu on 800 metrin päässä. Reitti on turvallinen.': 'kävelen~minut tuodaan autolla/odotan bussia puoli tuntia',
    },
    'tf|Oikein vai väärin? Rastita.': {
      'Sähköpyörä tuottaa pakokaasua ajaessa.': 'väärin',
      'Kimppakyydissä autoja tarvitaan vähemmän.': 'oikein',
      'Yksi ihminen yhdessä autossa vie vähiten tilaa.': 'väärin',
      'Kypärä suojaa päätä pyöräillessä.': 'oikein',
      'Bussi hakee matkustajan kotipihasta.': 'väärin',
      'Kävely ei tuota pakokaasuja.': 'oikein',
      'Auto on paras tapa kulkea lyhyt koulumatka.': 'väärin',
      'Moni juna Suomessa kulkee sähköllä.': 'oikein',
      'Juna vie vähemmän ihmisiä kuin auto.': 'väärin',
      'Bussiin mahtuu enemmän ihmisiä kuin autoon.': 'oikein',
    },
  },
  'G3-166': {
    'sort|Onko se säätä vai ilmastoa? Rastita.': {
      'Aavikolla sataa vuosikymmenestä toiseen vähän.': 'ilmastoa',
      'Huomenna on 20 astetta.': 'säätä',
      'Talvet ovat lyhyempiä kuin 50 vuotta sitten.': 'ilmastoa',
      'Lapissa on keskimäärin kylmempää kuin Helsingissä.': 'ilmastoa',
      'Suomessa on neljä vuodenaikaa.': 'ilmastoa',
      'Heinäkuu on yleensä vuoden lämpimin kuukausi.': 'ilmastoa',
      'Viime viikolla ukkosti.': 'säätä',
      'Tänään sataa räntää.': 'säätä',
      'Eilen tuuli kovaa.': 'säätä',
      'Aamulla oli sumua.': 'säätä',
      'Lapissa lunta on tavallisesti yli puoli vuotta.': 'ilmastoa',
      'Järvet jäätyvät yleensä myöhemmin kuin 1960-luvulla.': 'ilmastoa',
      'Rannikolla syksy on tavallisesti leudompi kuin sisämaassa.': 'ilmastoa',
      'Ukkonen katkaisi eilen sähköt.': 'säätä',
      'Välimerellä kesät ovat yleensä kuivia.': 'ilmastoa',
      'Iltapäivällä tulee sadekuuroja.': 'säätä',
      'Lauantaina tuli ensilumi.': 'säätä',
      'Joulukuut ovat lämmenneet vuosikymmenten aikana.': 'ilmastoa',
      'Sunnuntaina paistoi aurinko.': 'säätä',
      'Tällä viikolla on ollut hellettä.': 'säätä',
    },
    'match|Kuka tekee mitä? Yhdistä.': {
      'valtio': 'päättää veroista|sopii asioista muiden maiden kanssa|säätää lakeja|säätää luonnonsuojelulain|tukee uutta tutkimusta',
      'oppilas': 'korjaa pyöränsä|kävelee kouluun|lainaa leluja kaverilta|ottaa ruokaa sopivasti|sammuttaa valot huoneestaan',
      'kunta': 'auraa pyörätiet talvella|istuttaa puita kadun varrelle|järjestää bussiliikenteen kylään|rakentaa pyöräteitä|suunnittelee bussireittejä',
      'koulu': 'järjestää kävelyviikon|kierrättää paperin|opettaa lajittelemaan jätteet|tarjoaa kasvisruokaa|vähentää ruokahävikkiä',
    },
  },
  'G3-228': {
    'tf|Oikein vai väärin? Rastita.': {
      'Kun suunnitelma ei toimi, siitä ei saa puhua.': 'väärin',
      'Päivämäärät auttavat pysymään aikataulussa.': 'oikein',
      'Tehtävät jaetaan niin, että jokainen tietää oman osansa.': 'oikein',
      'Lapsi ei voi vaikuttaa mihinkään.': 'väärin',
      'Hyvä tavoite on: pelastetaan kaikki heti.': 'väärin',
      'Projektissa yksi oppilas tekee kaiken.': 'väärin',
      'Tavoitteen pitää olla selvä.': 'oikein',
      'Projektista voi oppia, vaikka kaikki ei onnistu.': 'oikein',
      'Tulosta ei tarvitse tarkistaa.': 'väärin',
      'Äänestyksessä jokaisella on yksi ääni.': 'oikein',
    },
    'ask': {
      'Miten päätätte aiheesta reilusti?': 'äänestämme~nopein saa päättää/yksi päättää salaa',
      'Mikä tavoite on selvä?': 'Vähennämme lautastähteitä 5 kiloa viikossa.~Parannamme koko maailmaa./Teemme jotakin kivaa.',
      'Yksi ryhmä ei ehdi valmiiksi. Mikä auttaa?': 'jaamme työn uudelleen~emme kerro kenellekään/syytämme ryhmää',
      'Miksi tilanne mitataan ennen aloitusta?': 'Muutoksen näkee vain vertaamalla.~Silloin projekti on heti valmis./Silloin tulos on varmasti hyvä.',
      'Kaksi ideaa saa yhtä monta ääntä. Mitä teette?': 'keskustelemme ja äänestämme uudelleen~lopetamme projektin/opettajan oma suosikki voittaa ilman ääniä',
      'Mikä näyttää tuloksen muille selvimmin?': 'pylväskaavio ennen ja jälkeen~piirros luokasta/pitkä puhe ilman lukuja',
      'Kunta vastaa ehdotukseen: ”Ei nyt.” Mitä teette?': 'kysymme, miksi~emme ehdota enää mitään/kirjoitamme vihaisen viestin',
      'Tähteitä oli ennen 12 kiloa ja nyt 7 kiloa. Mitä siitä näkee?': 'Teko on auttanut.~Kukaan ei syönyt mitään./Teko oli aivan turha.',
      'Miten kaikki saavat sanoa mielipiteensä?': 'Jokainen puhuu vuorollaan.~Kovaäänisin päättää kaikkien puolesta./Vain ryhmän vanhin puhuu.',
      'Miten kirje kunnalle alkaa?': 'kohteliaalla tervehdyksellä~vaatimuksella/vitsillä',
    },
  },
  'G3-731': {
    'tf|Oikein vai väärin? Rastita.': {
      'Tasaisella tiellä jarruja ei tarvita.': 'väärin',
      'Etuvalo on punainen.': 'väärin',
      'Kypärä vaihdetaan, jos se on saanut kovan iskun.': 'oikein',
      'Heijastin toimii paristolla.': 'väärin',
      'Kypärä laitetaan takaraivolle.': 'väärin',
      'Takavalo on punainen.': 'oikein',
      'Soittokello kuuluu pyörän varusteisiin.': 'oikein',
      'Heijastin loistaa, kun valo osuu siihen.': 'oikein',
      'Pimeässä riittää, että itse näkee.': 'väärin',
      'Renkaissa pitää olla tarpeeksi ilmaa.': 'oikein',
    },
    'match|Mihin sitä tarvitaan? Yhdistä.': {
      'ketju': 'Polkimien liike siirtyy takapyörään.',
      'soittokello': 'Varoitat jalankulkijaa äänellä.',
      'seisontatuki': 'Pyörä pysyy pystyssä, kun et aja.',
      'poljinheijastin': 'Pyöräilijän huomaa pimeässä, kun jalat liikkuvat.',
      'takavalo': 'Takana ajava näkee sinut pimeässä.',
      'kypärä': 'Pääsi on suojassa, jos kaadut.',
      'etuvalo': 'Näet tien, ja muut näkevät sinut edestä.',
      'jarrut': 'Pysähdyt ajoissa.',
    },
    'ask': {
      'Miten tarkistat kypärän hihnan?': 'Kaksi sormea mahtuu leuan alle.~Hihna jätetään auki./Koko nyrkki mahtuu alle.',
      'Takavalo ei syty, ja ulkona hämärtää. Mitä teet?': 'talutan pyörää ja korjautan valon~ajan keskellä tietä/ajan nopeammin',
      'Kuulet jarruista kirskuntaa, ja ne pitävät huonosti. Mitä teet?': 'en aja, ennen kuin aikuinen korjaa ne~ajan varovasti ja vältän jyrkkiä alamäkiä/jarrutan kengällä',
      'Ketju putoaa kesken matkan. Mitä teet?': 'pysähdyn ja pyydän apua~poljen kovempaa/potkin vauhtia ja jatkan matkaa',
      'Miksi rengas pumpataan täyteen?': 'Pyörä kulkee kevyesti ja kääntyy hyvin.~Pyörä painaa silloin vähemmän./Täysi rengas ei voi puhjeta.',
      'Mitä tarkistat ennen jokaista ajoa?': 'jarrut ja renkaat~pyörän merkin ja hinnan/tarrat ja lokasuojan värin',
      'Miksi ketju öljytään?': 'Se kulkee kevyesti eikä ruostu.~Jarrut pitävät silloin paremmin./Valot palavat silloin kirkkaammin.',
      'Milloin satula on lapselle sopivalla korkeudella?': 'kun jalat yltävät maahan~kun polvet osuvat ohjaustankoon/kun vain varpaat yltävät polkimille',
      'Minkä värinen heijastin on pyörän edessä?': 'valkoinen~oranssi/punainen',
      'Kypärä on pudonnut kovaa asfalttiin. Mitä teet?': 'vaihdan sen uuteen~käytän sitä vain lyhyillä matkoilla/paikkaan sen teipillä',
    },
  },
  'G3-214': {
    'match|Mitä merkki tarkoittaa? Yhdistä.': {
      '#fi3s-ox3-s-overgang': 'Tästä jalankulkija ylittää tien.',
      '#fi3s-ox3-s-vajning': 'Väistä risteyksessä muita.',
      '#fi3s-ox3-s-stopp': 'Pysähdy aina ja väistä muita.',
      '#fi3s-ox3-s-gangbana': 'Tämä on jalankulkijoiden väylä.',
      '#fi3s-ox3-s-cykelbana': 'Tässä kulkee pyörätie.',
      '#fi3sx-xs-kielto': 'Tästä et saa ajaa pyörällä.',
      '#fi3sx-xs-yhdistetty': 'Tällä väylällä kulkevat pyöräilijät ja jalankulkijat.',
    },
    'tf|Oikein vai väärin? Rastita.': {
      'Kun pyörällä käännytään, muiden pitää arvata suunta.': 'väärin',
      'Ennen tien ylitystä katsotaan joka suuntaan.': 'oikein',
      'Alle 12-vuotias saa pyöräillä jalkakäytävällä.': 'oikein',
      'Kaveria saa kuljettaa pyörän tavaratelineellä.': 'väärin',
      'Käsimerkki näytetään ennen kääntymistä.': 'oikein',
      'Pyörällä ajetaan tien vasenta reunaa.': 'väärin',
      'Pyöräilijän ei tarvitse välittää merkeistä.': 'väärin',
      'Puhelinta voi katsoa ajaessa, jos tie on suora.': 'väärin',
      'Pyöräilijä noudattaa liikennevaloja.': 'oikein',
      'Pyöräilijä ajaa tien oikeassa reunassa.': 'oikein',
    },
    'ask': {
      'Kaveri haluaa kyydin tavaratelineellä. Mitä sanot?': 'Kävellään yhdessä.~Pidä hyvin kiinni!/Seiso telineellä!',
      'Aiot kääntyä vasemmalle. Mitä teet ensin?': 'vilkaisen taakse~käännyn nopeasti/soitan kelloa ja käännyn',
      'Valo on pyöräilijälle punainen, mutta autoja ei näy. Mitä teet?': 'odotan vihreää~ajan nopeasti yli/ajan yli vasenta reunaa',
      'Pyörätie päättyy, ja aiot ylittää ajoradan. Mitä teet?': 'pysähdyn ja annan autojen mennä~ajan suoraan yli/heilutan ja oletan, että kaikki pysähtyvät',
      'Olet jalkakäytävällä, ja edessä kävelee vanhus. Mitä teet?': 'hidastan ja ohitan varovasti~soitan kelloa ja kiihdytän/työnnyn ohi läheltä',
      'Haluat tien yli suojatietä pitkin, ja siinä kävelee ihmisiä. Mitä teet?': 'talutan pyörää~ajan heidän välistään/soitan kelloa, että he väistävät',
      'Tulet kolmion luo, ja risteävältä tieltä tulee auto. Mitä teet?': 'annan auton mennä~ajan auton edestä kelloa soittaen/kiihdytän ja ehdin ensin',
      'Toinen pyöräilijä soittaa takanasi kelloa. Mitä teet?': 'jatkan suoraan oikeassa reunassa~jarrutan yhtäkkiä/käännyn vasemmalle',
      'Alkaa hämärtää, eikä pyörässä ole lamppua. Mitä teet?': 'talutan pyörän kotiin~ajan keskellä tietä/ajan nopeasti kotiin',
      'Pyörätiellä ajetaan kumpaankin suuntaan. Missä sinä ajat?': 'oikeassa reunassa~keskellä/siinä reunassa, jossa on tilaa',
    },
  },
  'G3-732': {
    'tf|Oikein vai väärin? Rastita.': {
      'Autot pysähtyvät liukkaalla yhtä nopeasti kuin kesällä.': 'väärin',
      'Vihreä valo tarkoittaa, ettei tarvitse katsoa.': 'väärin',
      'Kuorma-auton takana pysytään kaukana.': 'oikein',
      'Pimeässä tummat vaatteet näkyvät hyvin.': 'väärin',
      'Kuorma-auton oikea puoli on turvallinen paikka odottaa.': 'väärin',
      'Bussin edestä ei juosta kadulle.': 'oikein',
      'Punaisella alueella kuljettaja ei näe sinua.': 'oikein',
      'Heijastin auttaa muita näkemään sinut.': 'oikein',
      'Kuorma-auton kuljettaja näkee kaiken peileistä.': 'väärin',
      'Lumikinos voi peittää näkyvyyden.': 'oikein',
    },
    'match|Mitä voi tapahtua? Yhdistä.': {
      'Edessä on lätäkkö ja jäätä.': 'Jarrutus kestää pidempään.',
      'Auton peruutusvalot palavat.': 'Se lähtee taaksepäin.',
      'Kuorma-auto vilkuttaa oikealle.': 'Se voi kääntyä reittisi yli.',
      'Kadulle vierii pallo.': 'Lapsi voi juosta sen perään.',
      'Näet auton mutta et kuljettajaa.': 'Hänkään ei näe sinua.',
      'Bussi pysähtyy pysäkille.': 'Matkustajat voivat tulla tielle.',
      'Pysäköidyssä autossa istuu kuljettaja.': 'Ovi voi aueta eteesi.',
      'Mutkassa on märkiä lehtiä.': 'Pyörä voi liukua alta.',
    },
    'ask': {
      'Tien reunassa on pysäköityjä autoja. Miten ajat?': 'jätän niihin väliä~ajan aivan niiden vierestä/pujottelen niiden välissä',
      'Tie on jäinen. Miten ylität kadun?': 'odotan, että auto on pysähtynyt kokonaan~astun tielle heti, kun auto alkaa hidastaa/liu’un nopeasti yli',
      'Kuorma-auto odottaa valoissa. Missä sinä odotat pyörän kanssa?': 'takana, reilun välimatkan päässä~aivan sen edessä/oikealla puolella, aivan jalkakäytävän reunassa',
      'Jäät pois bussista ja haluat tien yli. Mitä teet?': 'odotan, että bussi on lähtenyt~juoksen heti bussin edestä/kävelen heti bussin takaa yli',
      'Lumikinos peittää suojatien. Mitä teet?': 'kurkistan ja odotan, että näen kunnolla~hyppään kinoksen takaa/kiipeän kinoksen päälle leikkimään',
      'Auto peruuttaa pihasta, ja kävelet jalkakäytävällä. Mitä teet?': 'pysähdyn ja odotan~jatkan, koska minulla on oikeus/juoksen auton takaa ohi',
      'Ajat pyörällä pysäkin ohi, ja bussin ovet aukeavat. Mitä varot?': 'matkustajia, jotka tulevat ulos~bussin moottorin ääntä/pysäkin aikataulua',
      'Pysäköityjen autojen välissä näkyvät pienet kengät. Mitä ennakoit?': 'Lapsi voi juosta tielle.~Autot lähtevät pian liikkeelle./Joku korjaa autoa.',
      'Et näe kuorma-auton kuljettajaa peilistä. Mitä se kertoo?': 'Hänkään ei näe minua.~Auto on varmasti tyhjä./Voin ajaa auton ohi.',
      'Mikä auttaa kuljettajaa näkemään sinut pimeässä?': 'pyörän valot ja heijastin~kova vauhti/musta takki',
    },
  },
  'G3-029': {
    'match|Mitä karttamerkki tarkoittaa? Yhdistä.': {
      '#fi3sx-xm-lahto': 'lähtö',
      '#fi3sx-xm-rasti': 'rasti',
      '#fi3sx-xm-aita': 'aita',
      '#fi3sx-xm-polku': 'polku',
      '#fi3sx-xm-kivi': 'iso kivi',
      '#fi3sx-xm-maali': 'maali',
      '#fi3sx-xm-koulu': 'rakennus',
      '#fi3sx-xm-lampi': 'lampi',
      '#fi3sx-xm-puu': 'yksinäinen puu',
    },
    'tf|Oikein vai väärin? Rastita.': {
      'Rastit saa siirtää omaan paikkaan.': 'väärin',
      'Pohjoinen on kartalla merkitty nuolella.': 'oikein',
      'Katkoviiva tarkoittaa polkua.': 'oikein',
      'Kartta pidetään samoin päin, vaikka itse kääntyisit.': 'väärin',
      'Rastilla on tunnus, josta tietää, että paikka on oikea.': 'oikein',
      'Suunnistuksessa seurataan nopeinta kaveria.': 'väärin',
      'Kartta suunnataan maaston mukaan.': 'oikein',
      'Kolmio tarkoittaa maalia.': 'väärin',
      'Kartalla näkyy ihmisiä.': 'väärin',
      'Suunnistaja lukee karttaa koko matkan ajan.': 'oikein',
    },
  },
  'G3-030': {
    'sort|Otammeko tämän mukaan? Ympyröi kyllä tai ei.': {
      'opettajan puhelin': 'kyllä',
      'puukko ilman lupaa': 'ei',
      'ensiapulaukku': 'kyllä',
      'eväät': 'kyllä',
      'kaikki koulukirjat': 'ei',
      'vesipullo': 'kyllä',
      'säänmukaiset vaatteet': 'kyllä',
      'lasipullo täynnä mehua': 'ei',
      'uudet juhlakengät': 'ei',
      'tulitikut omassa taskussa': 'ei',
    },
    'tf|Oikein vai väärin? Rastita.': {
      'Retkelle lähdetään tarkistamatta säätä.': 'väärin',
      'Marjoja saa poimia metsästä.': 'oikein',
      'Metsäpalovaroituksen aikana ei tehdä nuotiota.': 'oikein',
      'Roskat viedään mukana pois.': 'oikein',
      'Kotiin kerrotaan, milloin palataan.': 'oikein',
      'Kaupungin puistossa saa tehdä nuotion minne vain.': 'väärin',
      'Linnunpesiä voi siirtää parempaan paikkaan.': 'väärin',
      'Metsästä saa katkoa oksia elävistä puista.': 'väärin',
      'Retkellä jokainen pysyy ryhmässään.': 'oikein',
      'Roskat voi piilottaa kiven alle.': 'väärin',
    },
  },
};
const SEQ = {
 "G3-048": [
  [
   "Etsin tavallisen kasvin.",
   "Levitän kasvin paperin väliin.",
   "Panen päälle painoksi kirjoja.",
   "Kiinnitän kuivan kasvin vihkoon."
  ],
  [
   "Kaivan kasvin maasta juurineen.",
   "Ravistan mullan pois juurista.",
   "Panen kasvin sanomalehden väliin.",
   "Kirjoitan kuivan kasvin viereen nimilapun."
  ],
  [
   "Leikkaan varren poikki saksilla.",
   "Suoristan lehdet paperin päällä.",
   "Peitän kasvin toisella paperilla.",
   "Nostan päälle raskaan kirjan."
  ],
  [
   "Poimin heinän pihan reunasta.",
   "Levitän heinän sanomalehdelle.",
   "Suljen lehden ja nostan sen päälle painon.",
   "Otan litteän heinän varovasti esiin."
  ],
  [
   "Poimin lehden pihapuusta.",
   "Pyyhin lehden kuivaksi.",
   "Panen lehden paperien väliin painon alle.",
   "Liimaan litteän lehden vihkoon."
  ],
  [
   "Kuljen niityllä ja valitsen kasvin.",
   "Levitän kasvin paperin väliin.",
   "Panen päälle painoksi kirjoja.",
   "Odotan noin kaksi viikkoa.",
   "Teippaan kuivan kasvin vihkoon."
  ],
  [
   "Poimin lehden pihapuusta.",
   "Pyyhin sateen pois lehdestä.",
   "Panen lehden kuivan paperin väliin.",
   "Vaihdan paperin parin päivän kuluttua.",
   "Liimaan litteän lehden vihkoon."
  ],
  [
   "Kaivan kasvin maasta juurineen.",
   "Ravistan mullan pois juurista.",
   "Suoristan lehdet sanomalehden päällä.",
   "Suljen lehden ja nostan sen päälle painon.",
   "Kahden viikon kuluttua avaan lehden."
  ],
  [
   "Otan mukaan käsineet ja sakset.",
   "Leikkaan nokkosen varren poikki.",
   "Peitän nokkosen paperilla.",
   "Pidän painoa päällä kaksi viikkoa.",
   "Kirjoitan nimilapun kuivan nokkosen viereen."
  ],
  [
   "Vertaan pihan kasvia kasvikirjan kuvaan.",
   "Kirjoitan nimen muistiin ja leikkaan kasvin.",
   "Panen kasvin paperien väliin.",
   "Nostan paperien päälle kirjapinon.",
   "Kiinnitän litteän kasvin kasvioon."
  ]
 ],
 "G3-049": [
  [
   "Metsäkone kaataa puun.",
   "Auto vie puut tehtaalle.",
   "Tehdas tekee puusta paperia.",
   "Paperista painetaan kirja."
  ],
  [
   "Metsäkone kaataa puun.",
   "Auto vie tukit sahalle.",
   "Saha leikkaa tukit laudoiksi.",
   "Laudat kuivataan."
  ],
  [
   "Puu kaadetaan.",
   "Runko sahataan pölleiksi.",
   "Pöllit halkaistaan haloiksi.",
   "Kuivat halot palavat uunissa."
  ],
  [
   "Siemen itää.",
   "Pieni taimi kasvaa.",
   "Taimesta tulee iso puu.",
   "Puu kaadetaan tukiksi."
  ],
  [
   "Lehti viedään keräykseen.",
   "Paperi sekoitetaan veteen.",
   "Muste pestään pois.",
   "Massasta tehdään uutta paperia."
  ],
  [
   "Vanhat lehdet viedään paperinkeräykseen.",
   "Paperi sekoitetaan veteen massaksi.",
   "Massa puristetaan muotissa kennoksi.",
   "Märkä kenno kuivataan.",
   "Kuivaan kennoon pannaan munat."
  ],
  [
   "Metsäkone kaataa puun.",
   "Auto vie puut tehtaalle.",
   "Puusta keitetään sellua.",
   "Sellusta tehdään pahvia.",
   "Pahvista taitellaan laatikko."
  ],
  [
   "Koivu kaadetaan.",
   "Runko sahataan lyhyiksi paloiksi.",
   "Palasta veistetään lusikan muoto.",
   "Lusikka hiotaan sileäksi.",
   "Sileä lusikka öljytään."
  ],
  [
   "Sahalla leikataan lautoja.",
   "Sahanpuru kerätään talteen.",
   "Puru kuivataan.",
   "Puru puristetaan pelleteiksi.",
   "Pelletit palavat ja lämmittävät talon."
  ],
  [
   "Metsäkone kaataa puun.",
   "Auto vie puut tehtaalle.",
   "Puusta keitetään sellua.",
   "Sellusta tehdään paperia.",
   "Paperista leikataan vihon sivut."
  ],
  [
   "Metsäkone kaataa paksun männyn.",
   "Auto vie tukit sahalle.",
   "Saha leikkaa tukeista lautoja.",
   "Laudat kuivataan.",
   "Rakentaja tekee laudoista seinän."
  ],
  [
   "Tukeista kuoritaan kaarna pois.",
   "Tukit veistetään hirsiksi.",
   "Hirsien päihin tehdään lovet.",
   "Hirret nostetaan päällekkäin seiniksi.",
   "Seinien päälle rakennetaan katto."
  ],
  [
   "Koivutukki liotetaan lämpimässä vedessä.",
   "Tukista leikataan ohutta viilua.",
   "Viilut kuivataan.",
   "Kuivat viilut liimataan päällekkäin.",
   "Valmis levy sahataan oikean kokoiseksi."
  ],
  [
   "Vanha lehti viedään paperinkeräykseen.",
   "Paperi sekoitetaan veteen massaksi.",
   "Muste pestään massasta pois.",
   "Puhtaasta massasta tehdään uutta paperia.",
   "Paperille painetaan uusi lehti."
  ],
  [
   "Vanhat puut kaadetaan.",
   "Tyhjään maahan istutetaan taimia.",
   "Osa nuorista puista poistetaan, jotta muut saavat tilaa.",
   "Puut kasvavat vielä vuosikymmeniä.",
   "Metsässä on taas paksuja tukkeja."
  ]
 ],
 "G3-872": [
  [
   "Kerron aikuiselle löydöstä.",
   "Aikuinen ottaa kiinni pihdeillä läheltä ihoa.",
   "Aikuinen vetää punkin suoraan irti.",
   "Puhdistamme kohdan ja pesemme kädet.",
   "Seuraamme ihoa muutaman viikon ajan."
  ],
  [
   "Huomaan punkin polvitaipeessa.",
   "Pyydän aikuista avuksi.",
   "Aikuinen irrottaa punkin pihdeillä.",
   "Puhdistamme pureman kohdan.",
   "Kahden viikon kuluttua katsomme kohtaa taas."
  ],
  [
   "Kutsun aikuisen paikalle.",
   "Aikuinen hakee punkkipihdit.",
   "Hän vie pihdit aivan ihon viereen.",
   "Hän vetää punkin suoraan ulos.",
   "Pesemme lopuksi kädet."
  ],
  [
   "Riisun retkivaatteet.",
   "Tarkistan ihon aikuisen kanssa.",
   "Löydämme punkin kainalosta.",
   "Aikuinen ottaa punkin pois pihdeillä.",
   "Puhdistamme puremakohdan."
  ],
  [
   "Kaveri löytää punkin nilkastaan retkellä.",
   "Haemme opettajan.",
   "Opettaja irrottaa punkin pihdeillä.",
   "Opettaja puhdistaa kohdan.",
   "Kaveri kertoo asiasta illalla kotona."
  ]
 ],
 "G3-023": [
  [
   "Ilma tulee sisään nenästä.",
   "Ilma kulkee henkitorveen.",
   "Ilma täyttää keuhkot.",
   "Happi siirtyy vereen."
  ],
  [
   "Vedän ilmaa suun kautta.",
   "Ilma kulkee henkitorvea alas.",
   "Ilma jakautuu kahteen keuhkoputkeen.",
   "Keuhkot täyttyvät ilmasta."
  ],
  [
   "Vedän kylmää ilmaa nenään.",
   "Nenä lämmittää ilman.",
   "Lämmin ilma kulkee henkitorveen.",
   "Ilma tulee keuhkoihin."
  ],
  [
   "Keuhkot täyttyvät ilmasta.",
   "Happi siirtyy vereen.",
   "Veri vie hapen lihaksiin.",
   "Lihas käyttää hapen."
  ],
  [
   "Avaan luokan ikkunan.",
   "Hengitän raitista ilmaa nenän kautta.",
   "Ilma kulkee henkitorven läpi.",
   "Keuhkot ottavat ilmasta happea."
  ],
  [
   "Ilma tulee sisään nenästä.",
   "Ilma kulkee henkitorveen.",
   "Keuhkoputket vievät ilman keuhkoihin.",
   "Happi siirtyy keuhkoista vereen.",
   "Veri vie happea lihaksiin."
  ],
  [
   "Hiilidioksidi siirtyy verestä keuhkoihin.",
   "Pallea ja rintakehä painavat ilman liikkeelle.",
   "Ilma kulkee keuhkoputkia pitkin.",
   "Ilma nousee henkitorvea ylös.",
   "Ilma tulee ulos nenästä tai suusta."
  ],
  [
   "Hengitän sisään suun kautta.",
   "Ilma menee henkitorveen.",
   "Ilma jakautuu keuhkoputkiin.",
   "Keuhkorakkulat täyttyvät ilmasta.",
   "Happi siirtyy vereen."
  ],
  [
   "Lihas tekee hiilidioksidia.",
   "Veri vie hiilidioksidin keuhkoihin.",
   "Hiilidioksidi kulkee keuhkoputkia pitkin.",
   "Se nousee henkitorvea ylös.",
   "Hengitän sen ulos nenästä."
  ],
  [
   "Nenän karvat pysäyttävät pölyn.",
   "Puhdas ilma kulkee henkitorveen.",
   "Ilma menee keuhkoihin.",
   "Happi siirtyy vereen.",
   "Veri vie hapen aivoihin."
  ]
 ],
 "G3-217": [
  [
   "suu",
   "ruokatorvi",
   "mahalaukku",
   "ohutsuoli",
   "paksusuoli"
  ],
  [
   "Hampaat murskaavat leivän.",
   "Leipä liukuu ruokatorvea alas.",
   "Leipä sekoittuu mahanesteeseen.",
   "Ravinto siirtyy vereen.",
   "Loput poistuvat vessassa."
  ],
  [
   "Haukkaan omenasta palan.",
   "Nielen palan.",
   "Omena pehmenee mahalaukussa.",
   "Ohutsuoli ottaa ravinnon talteen.",
   "Paksusuoli ottaa talteen vettä."
  ],
  [
   "Sylki sekoittuu puuroon.",
   "Lihakset työntävät puuroa alas.",
   "Mahalaukku sekoittaa puuroa.",
   "Ravinto siirtyy ohutsuolesta vereen.",
   "Veri vie ravinnon lihaksiin."
  ],
  [
   "Juon lasillisen maitoa.",
   "Maito valuu ruokatorvea pitkin.",
   "Maito saapuu mahalaukkuun.",
   "Ravinto siirtyy ohutsuolesta vereen.",
   "Vettä imeytyy vielä paksusuolesta."
  ]
 ],
 "G3-087": [
  [
   "Siittiö hedelmöittää munasolun.",
   "Solu jakautuu moneksi soluksi.",
   "Sydän alkaa lyödä.",
   "Vauva kasvaa ja potkii.",
   "Vauva syntyy."
  ],
  [
   "Kana munii hedelmöittyneen munan.",
   "Kana alkaa hautoa munaa.",
   "Tipu kasvaa munassa kolme viikkoa.",
   "Tipu rikkoo kuoren nokallaan.",
   "Tipu kuivuu ja lähtee kävelemään."
  ],
  [
   "Siittiö hedelmöittää munasolun.",
   "Solu jakautuu moneksi soluksi.",
   "Vasikka kasvaa kohdussa yhdeksän kuukautta.",
   "Vasikka syntyy.",
   "Vasikka nousee seisomaan ja juo maitoa."
  ],
  [
   "Munasolu hedelmöittyy.",
   "Yhdestä solusta tulee monta solua.",
   "Pieni sydän alkaa lyödä.",
   "Vauvan potkut tuntuvat vatsan päältä.",
   "Vauva syntyy."
  ],
  [
   "Siittiö hedelmöittää munasolun.",
   "Pentu kasvaa emon kohdussa kaksi kuukautta.",
   "Pentu syntyy sokeana.",
   "Pennun silmät aukeavat.",
   "Pentu alkaa leikkiä ja syödä ruokaa kupista."
  ]
 ],
 "G3-887": [
  [
   "Istun ja kumarrun eteenpäin.",
   "Puristan sieraimet kiinni.",
   "Pidän kiinni noin 15 minuuttia.",
   "Lepään, kun vuoto on loppunut."
  ],
  [
   "Pesen omat käteni.",
   "Huuhtelen haavan puhtaalla vedellä.",
   "Kuivaan ihon haavan ympäriltä.",
   "Laitan laastarin haavan päälle."
  ],
  [
   "Puhuttelen ja ravistelen olkapäästä.",
   "Soitan 112 ja kerron, missä olen.",
   "Käännän hänet kylkiasentoon.",
   "Odotan vieressä, kunnes apu tulee."
  ],
  [
   "Vien kaverin heti hanan luo.",
   "Avaan viileän veden.",
   "Pidän sormea veden alla 10–20 minuuttia.",
   "Aikuinen katsoo, tarvitaanko hoitoa."
  ],
  [
   "Näytän sormen aikuiselle.",
   "Pesemme kädet.",
   "Aikuinen ottaa tikun pois pinseteillä.",
   "Laitamme kohtaan laastarin."
  ]
 ],
 "G3-969": [
  [
   "Luen ilkeän viestin, mutta en vastaa.",
   "Sitten otan siitä kuvakaappauksen.",
   "Kun kuva on tallessa, estän lähettäjän.",
   "Lopuksi näytän kuvan aikuiselle."
  ],
  [
   "Näen ilkeän kuvan, mutta en jaa sitä.",
   "Sitten otan siitä kuvakaappauksen.",
   "Kun kaappaus on tallessa, poistun ryhmästä.",
   "Lopuksi näytän kaappauksen aikuiselle."
  ],
  [
   "Huomaan, että samaa lasta tönitään taas.",
   "Sitten menen hänen viereensä.",
   "Kun hän on turvassa, haemme opettajan.",
   "Lopuksi kerromme opettajalle, mitä tapahtui."
  ],
  [
   "Kuulen, että reppu on kadonnut.",
   "Sitten etsimme sen yhdessä.",
   "Kun reppu on löytynyt, menemme opettajan luo.",
   "Lopuksi kerromme opettajalle, että tämä toistuu."
  ],
  [
   "Luen haukkumisen, mutta en vastaa.",
   "Sitten otan kuvan näytöstä.",
   "Kun kuva on tallessa, estän pelaajan.",
   "Lopuksi näytän kuvan aikuiselle."
  ]
 ],
 "G3-025": [
  [
   "Kaadan seokseen vettä: suola liukenee.",
   "Kerään kelluvat korkit pinnalta.",
   "Kaadan veden siivilän läpi: kivet jäävät siihen.",
   "Annan veden haihtua: suola jää lautaselle."
  ],
  [
   "Nostan klemmarit magneetilla.",
   "Sekoitan loput veteen: suola liukenee.",
   "Kaadan veden suodattimen läpi: hiekka jää siihen.",
   "Annan veden haihtua: suola jää lautaselle."
  ]
 ],
 "G3-424": [
  [
   "Varoitan muita: ”Tulipalo!”",
   "Menen ulos ja suljen oven perässäni.",
   "Soitan 112 turvallisesta paikasta.",
   "Odotan pelastajia sovitussa paikassa."
  ],
  [
   "Palovaroitin herättää minut.",
   "Herätän muut.",
   "Menemme ulos ja suljemme oven.",
   "Soitamme ulkoa numeroon 112."
  ],
  [
   "Haistan savun ja herätän muut.",
   "Kokeilen, onko ovi kuuma.",
   "Ovi on viileä: menen ulos ja suljen oven.",
   "Soitan ulkoa numeroon 112."
  ],
  [
   "Näen liekkejä ja huudan: ”Tulipalo!”",
   "Lähdemme heti ulos.",
   "Ulkona soitamme numeroon 112.",
   "Opastamme pelastajat perille."
  ],
  [
   "Kuulen palovaroittimen ja herätän muut.",
   "Kokeilen kädellä, onko ovi kuuma.",
   "Ovi on viileä: menemme ulos.",
   "Kokoontumispaikassa soitamme numeroon 112."
  ]
 ],
 "G3-089": [
  [
   "Sade ja lumen sulaminen täyttävät joen.",
   "Vesi virtaa voimalaan.",
   "Vesi pyörittää turpiinia.",
   "Generaattori tekee sähköä.",
   "Sähkö kulkee johtoja pitkin, ja lamppu syttyy."
  ],
  [
   "Aurinko paistaa ruohoon.",
   "Ruoho kasvaa.",
   "Lehmä syö ruohoa.",
   "Lehmästä saadaan maitoa.",
   "Lapsi juo maitoa ja jaksaa juosta."
  ],
  [
   "Lumi sulaa tunturissa.",
   "Vesi kerääntyy joeksi.",
   "Joki putoaa voimalaan ja pyörittää turpiinia.",
   "Generaattori tekee sähköä.",
   "Koulun valot syttyvät."
  ],
  [
   "Aurinko paistaa peltoon.",
   "Ruis kasvaa ja tuleentuu.",
   "Jyvät jauhetaan jauhoiksi.",
   "Jauhoista leivotaan leipää.",
   "Lapsi syö leipää ja jaksaa pyöräillä."
  ],
  [
   "Sataa vettä.",
   "Joessa on paljon vettä.",
   "Turpiini alkaa pyöriä.",
   "Turpiini pyörittää generaattoria.",
   "Sähkö kulkee kotiin, ja lukulamppu palaa."
  ],
  [
   "Aurinko paistaa perunapeltoon.",
   "Perunankasvi kasvattaa mukuloita.",
   "Viljelijä nostaa perunat.",
   "Perunat keitetään.",
   "Lapsi syö perunoita ja jaksaa tanssia."
  ],
  [
   "Aurinko haihduttaa järvestä vettä.",
   "Pilvestä sataa jokeen.",
   "Joen vesi pyörittää turpiinia.",
   "Generaattorissa syntyy sähköä.",
   "Pihalamppu valaisee pimeän illan."
  ],
  [
   "Aurinko paistaa omenapuuhun.",
   "Puussa kasvaa omenoita.",
   "Omenat poimitaan.",
   "Omenoista puristetaan mehua.",
   "Lapsi juo mehua ja jaksaa kiipeillä."
  ],
  [
   "Pato kerää veden.",
   "Portti avataan, ja vesi syöksyy alas.",
   "Turpiini pyörii.",
   "Generaattori tekee liikkeestä sähköä.",
   "Johto vie sähkön lamppuun."
  ],
  [
   "Aurinko paistaa järveen.",
   "Pienet levät kasvavat.",
   "Pieni kala syö leviä ja vesikirppuja.",
   "Hauki syö pienen kalan.",
   "Lapsi syö haukea ja jaksaa uida."
  ]
 ],
 "G3-165": [
  [
   "Pellon reunaan jätetään ruohokaista.",
   "Mereen valuu vähemmän ravinteita.",
   "Levää kasvaa vähemmän.",
   "Vesi kirkastuu, ja rakkolevä saa taas valoa."
  ],
  [
   "Pelto pidetään talvella kasvien peitossa.",
   "Sade huuhtoo mereen vähemmän ravinteita.",
   "Levät saavat vähemmän ravintoa ja vähenevät.",
   "Pohjaan vajoaa vähemmän levää, ja happea riittää."
  ],
  [
   "Kaupunkiin rakennetaan jätevedenpuhdistamo.",
   "Mereen tulee vähemmän ravinteita.",
   "Levää kasvaa vähemmän.",
   "Vesi kirkastuu, ja rakkolevä saa taas valoa."
  ],
  [
   "Kaupunkiin rakennetaan jätevedenpuhdistamo.",
   "Puhdistamo poistaa vedestä ravinteita.",
   "Mereen laskettu vesi ei enää ruoki leviä.",
   "Lahden vesi kirkastuu."
  ],
  [
   "Kaupunkiin rakennetaan jätevedenpuhdistamo.",
   "Mereen valuu vähemmän ravinteita.",
   "Sinilevää on kesällä vähemmän.",
   "Rannalla voi taas uida."
  ]
 ],
 "G3-031": [
  [
   "Huudan apua ja soitan 112.",
   "Kun apu on kutsuttu, menen vatsalleni ja ojennan pitkän kepin.",
   "Kun hän saa kepistä kiinni, vedän rauhallisesti ja puhun hänelle.",
   "Kun hän on rannalla, peitän hänet kuivilla vaatteilla."
  ],
  [
   "Huudan apua ja soitan 112.",
   "Kun apu on kutsuttu, heitän pelastusrenkaan hänen lähelleen.",
   "Kun hän pitää renkaasta kiinni, vedän köydestä.",
   "Kun hän on rannalla, annan hänelle kuivia vaatteita."
  ],
  [
   "Huudan apua ja soitan 112.",
   "Kun apu on kutsuttu, menen rannalla vatsalleni ja ojennan pitkän oksan.",
   "Kun hän saa oksasta kiinni, vedän hänet rantaan.",
   "Kun hän on rannalla, viemme hänet lämpimään."
  ],
  [
   "Huudan aikuisen heti paikalle.",
   "Aikuinen nostaa lapsen vedestä.",
   "Kun lapsi on rannalla, haen kuivan pyyhkeen.",
   "Kun lapsi on lämmin, puhumme siitä, mitä tapahtui."
  ],
  [
   "Huudan: ”Apua! Joku on vedessä!”",
   "Soitan 112 ja kerron, missä olemme.",
   "Puhelun jälkeen ojennan makuulta pitkän airon.",
   "Kun hän on rannalla, peitän hänet kuivalla pyyhkeellä."
  ]
 ],
 "G3-428": [
  [
   "Peukalo työntää vipua.",
   "Vipu kääntää ensimmäistä hammasratasta.",
   "Toinen hammasratas pyörii nopeasti mukana.",
   "Vasara lyö kupua.",
   "Kupu värähtelee ja kuuluu: kling!"
  ],
  [
   "Näet jalankulkijan edessäsi.",
   "Painat peukalolla vipua.",
   "Hammasrattaat alkavat pyöriä.",
   "Vasara osuu kupuun.",
   "Jalankulkija kuulee äänen ja väistää."
  ],
  [
   "Vipu liikkuu.",
   "Iso hammasratas kääntyy.",
   "Pieni hammasratas pyörii vauhdilla.",
   "Vasara heilahtaa kupua vasten.",
   "Kupu värähtelee ja soi."
  ],
  [
   "Työnnät vivun alas.",
   "Hammasrattaat pyörivät.",
   "Vasara lyö kupua.",
   "Kupu soi.",
   "Jousi palauttaa vivun ylös."
  ],
  [
   "Sormi painaa vipua.",
   "Rattaat välittävät liikkeen vasaralle.",
   "Vasara iskee kupuun.",
   "Kupu värähtelee.",
   "Ääni leviää ilmassa korvaan."
  ]
 ],
 "G3-222": [
  [
   "Luukku lukittuu.",
   "Koneeseen virtaa vettä ja pesuainetta.",
   "Rumpu pyörii ja pesee.",
   "Kone huuhtelee puhtaalla vedellä.",
   "Rumpu linkoaa hyvin nopeasti."
  ],
  [
   "Painat nappia käytävällä.",
   "Hissi tulee sinun kerrokseesi.",
   "Ovet aukeavat, ja astut sisään.",
   "Valitset kerroksen.",
   "Hissi vie sinut perille."
  ],
  [
   "Painat suojatien nappia.",
   "Autoille vaihtuu keltainen valo.",
   "Autoille vaihtuu punainen valo.",
   "Sinulle syttyy vihreä valo.",
   "Vihreä sammuu, ja odotat taas."
  ],
  [
   "Kello on yhdeksän, ja se lähtee asemaltaan.",
   "Se leikkaa ruohoa.",
   "Akku alkaa tyhjentyä.",
   "Se etsii tien takaisin asemalle.",
   "Akku latautuu täyteen."
  ],
  [
   "Laitat ruoan sisään ja suljet luukun.",
   "Valitset ajan.",
   "Painat käynnistysnappia.",
   "Lautanen pyörii, ja ruoka lämpenee.",
   "Aika loppuu, ja kuuluu piippaus."
  ]
 ],
 "G3-209": [
  [
   "Laitat pullon aukkoon.",
   "Automaatti lukee viivakoodin.",
   "Pullo siirtyy ja puristuu kasaan.",
   "Painat kuittinappia.",
   "Automaatti tulostaa kuitin."
  ],
  [
   "Tuot tyhjän tölkin kauppaan.",
   "Laitat sen automaattiin.",
   "Automaatti lukee viivakoodin.",
   "Tölkki litistyy säiliöön.",
   "Saat kuitin ja näytät sen kassalla."
  ],
  [
   "Laitat veden ja kahvin keittimeen.",
   "Painat virtanappia.",
   "Vastus kuumentaa veden.",
   "Kuuma vesi valuu kahvin läpi.",
   "Kahvi tippuu kannuun."
  ],
  [
   "Laitat leivän paahtimeen.",
   "Painat vivun alas.",
   "Vastus alkaa hehkua.",
   "Leivän pinta ruskistuu.",
   "Paahdettu leipä ponnahtaa ylös."
  ],
  [
   "Kirjoitat tekstin tietokoneella.",
   "Valitset: tulosta.",
   "Tulostin saa tiedon.",
   "Tulostin vetää paperin sisään ja painaa tekstin.",
   "Valmis paperi tulee ulos."
  ]
 ],
 "G3-202": [
  [
   "Puuvilla kasvaa pellolla ja poimitaan.",
   "Puuvillasta kehrätään lankaa.",
   "Langasta kudotaan kangasta.",
   "Kangas leikataan ja ommellaan paidaksi.",
   "Paita matkustaa laivalla ja rekalla kauppaan."
  ],
  [
   "Puuvillan siemen kylvetään peltoon.",
   "Kasvi kasvaa ja kukkii.",
   "Valkoiset puuvillatupot poimitaan.",
   "Puuvilla puhdistetaan ja kehrätään langaksi.",
   "Langasta kudotaan kangasta."
  ],
  [
   "Langasta kudotaan valkoista kangasta.",
   "Kangas värjätään siniseksi.",
   "Paidan osat leikataan kankaasta.",
   "Osat ommellaan yhteen.",
   "Valmis paita pakataan laatikkoon."
  ],
  [
   "Puuvilla poimitaan pellolta.",
   "Tehdas kehrää puuvillasta lankaa.",
   "Langasta tulee kangasta.",
   "Kankaasta ommellaan paita.",
   "Paita myydään kaupassa."
  ],
  [
   "Valmis paita pakataan tehtaalla.",
   "Laiva kuljettaa paidan meren yli.",
   "Rekka ajaa paidan satamasta kauppaan.",
   "Ostat paidan.",
   "Käytät paitaa monta vuotta."
  ],
  [
   "Paita kuluu käytössä puhki.",
   "Paita viedään tekstiilinkeräykseen.",
   "Kone repii kankaan kuiduiksi.",
   "Kuiduista kehrätään uutta lankaa.",
   "Langasta kudotaan uutta kangasta."
  ],
  [
   "Paita jää sinulle pieneksi.",
   "Pikkuveli saa paidan ja käyttää sitä.",
   "Paita jää pikkuveljellekin pieneksi.",
   "Ehjä paita viedään kirpputorille.",
   "Uusi omistaja ostaa paidan."
  ],
  [
   "Paitaan tulee pieni reikä.",
   "Reikä ommellaan heti kiinni.",
   "Paitaa käytetään vielä vuosi.",
   "Paita kuluu puhki.",
   "Paidasta leikataan siivousliinoja."
  ],
  [
   "Rikkinäinen paita viedään keräykseen.",
   "Ihmiset lajittelevat kerätyt vaatteet.",
   "Kone repii rikkinäiset vaatteet kuiduiksi.",
   "Kuiduista tehdään uutta kangasta.",
   "Kankaasta ommellaan kassi."
  ],
  [
   "Luokka sopii vaihtopäivästä.",
   "Oppilaat tuovat ehjiä vaatteita.",
   "Vaatteet lajitellaan koon mukaan.",
   "Jokainen etsii itselleen sopivan vaatteen.",
   "Yli jääneet vaatteet viedään kirpputorille."
  ]
 ],
 "G3-228": [
  [
   "Etsimme ongelman ja valitsemme aiheen.",
   "Mittaamme, millainen tilanne on nyt.",
   "Jaamme tehtävät ja toimimme.",
   "Mittaamme uudelleen ja vertaamme.",
   "Kerromme tuloksen muille."
  ],
  [
   "Huomaamme, että paperia menee hukkaan.",
   "Laskemme viikon hukkapaperit.",
   "Sovimme, kuka tuo kaksi keräyslaatikkoa.",
   "Laskemme hukkapaperit uudelleen.",
   "Kerromme tuloksen aamunavauksessa."
  ],
  [
   "Huomaamme, että pihalla on roskia.",
   "Laskemme roskat yhden päivän aikana.",
   "Siivoamme pihan ja teemme muistutusjulisteen.",
   "Laskemme roskat uudelleen kuukauden kuluttua.",
   "Näytämme molemmat luvut koko koululle."
  ],
  [
   "Näemme, että valot palavat tyhjissä luokissa.",
   "Merkitsemme viikon ajan, kuinka usein niin käy.",
   "Valitsemme jokaiseen luokkaan valovahdin.",
   "Merkitsemme palavat valot toisen viikon ajan.",
   "Piirrämme kahdesta viikosta kaavion."
  ],
  [
   "Huomaamme, että lautastähteitä syntyy paljon.",
   "Punnitsemme viikon tähteet.",
   "Pyydämme kaikkia ottamaan ensin vähän.",
   "Punnitsemme tähteet uudelleen.",
   "Kerromme keittiölle, paljonko tähteet vähenivät."
  ]
 ]
};
const PLACE = {
 "G3-071": {
  "maakunnat": {
   "Kanta-Häme": [
    "148,484"
   ],
   "Päijät-Häme": [
    "172,471"
   ],
   "Keski-Pohjanmaa": [
    "135,355"
   ],
   "Lappi": [
    "187,142"
   ],
   "Kainuu": [
    "242,307"
   ],
   "Uusimaa": [
    "160,517"
   ],
   "Ahvenanmaa": [
    "22,502"
   ],
   "Keski-Suomi": [
    "167,412"
   ],
   "Pirkanmaa": [
    "125,457"
   ],
   "Varsinais-Suomi": [
    "90,509"
   ],
   "Satakunta": [
    "84,463"
   ],
   "Pohjois-Karjala": [
    "274,392"
   ],
   "Pohjois-Savo": [
    "216,382"
   ],
   "Etelä-Savo": [
    "225,449"
   ],
   "Pohjois-Pohjanmaa": [
    "193,287"
   ],
   "Pohjanmaa": [
    "80,383"
   ],
   "Etelä-Karjala": [
    "238,479"
   ],
   "Etelä-Pohjanmaa": [
    "109,400"
   ],
   "Kymenlaakso": [
    "205,499"
   ],
   "Missä maakunnassa Tampere on?": [
    "125,457"
   ],
   "Missä maakunnassa Helsinki on?": [
    "160,517"
   ],
   "Mikä maakunta on saaria?": [
    "22,502"
   ],
   "Mikä maakunta on pohjoisin?": [
    "187,142"
   ],
   "Missä maakunnassa Lahti on?": [
    "172,471"
   ],
   "Mikä maakunta on heti Kainuun eteläpuolella idässä?": [
    "274,392"
   ],
   "Missä maakunnassa Kuopio on?": [
    "216,382"
   ],
   "Missä maakunnassa Turku on?": [
    "90,509"
   ],
   "Missä maakunnassa Oulu on?": [
    "193,287"
   ],
   "Missä maakunnassa Jyväskylä on?": [
    "167,412"
   ]
  }
 },
 "G3-048": {
  "kasvi": {
   "lehti": [
    "58,156"
   ],
   "juuri": [
    "58,298"
   ],
   "kukka": [
    "246,60"
   ],
   "varsi": [
    "246,124"
   ]
  }
 },
 "G3-215": {
  "kasivarsi": {
   "hauis": [
    "170,34"
   ],
   "kyynärnivel": [
    "121,206"
   ],
   "ojentaja": [
    "18,152"
   ],
   "olkaluu": [
    "22,92"
   ]
  }
 },
 "G3-217": {
  "ruoka": {
   "ruokatorvi": [
    "36,125"
   ],
   "paksusuoli": [
    "26,267"
   ],
   "mahalaukku": [
    "244,181"
   ],
   "ohutsuoli": [
    "246,257"
   ],
   "suu": [
    "212,61"
   ]
  }
 },
 "G3-082": {
  "vuodenajat": {
   "maaliskuu, kevät – kirjain": [
    "262,37"
   ],
   "kesäkuu, kesä – kirjain": [
    "40,65"
   ],
   "syyskuu, syksy – kirjain": [
    "262,217"
   ],
   "joulukuu, talvi – kirjain": [
    "634,65"
   ],
   "lumet sulavat maaliskuussa – kirjain": [
    "262,37"
   ],
   "ruska syyskuussa – kirjain": [
    "262,217"
   ],
   "juhannus kesäkuussa – kirjain": [
    "40,65"
   ],
   "joulu joulukuussa – kirjain": [
    "634,65"
   ],
   "kesä, uimaranta – kirjain": [
    "40,65"
   ],
   "kevät, muuttolinnut palaavat – kirjain": [
    "262,37"
   ],
   "talvi, pimeä iltapäivä – kirjain": [
    "634,65"
   ],
   "syksy, sienimetsä – kirjain": [
    "262,217"
   ],
   "joulukuu, hämärä aamu – kirjain": [
    "634,65"
   ],
   "kesäkuu, valoisa yö – kirjain": [
    "40,65"
   ],
   "maaliskuu, hanki kimaltaa – kirjain": [
    "262,37"
   ],
   "syyskuu, lehdet kellastuvat – kirjain": [
    "262,217"
   ],
   "koulu on alkanut syksyllä – kirjain": [
    "262,217"
   ],
   "kesäloma alkaa – kirjain": [
    "40,65"
   ],
   "kevään ensimmäinen kuukausi – kirjain": [
    "262,37"
   ],
   "itsenäisyyspäivä joulukuussa – kirjain": [
    "634,65"
   ],
   "Päivä ja yö ovat yhtä pitkät, ja kesä lähestyy. – kirjain": [
    "262,37"
   ],
   "Suomi on kallellaan Auringosta poispäin. – kirjain": [
    "634,65"
   ],
   "Suomessa on vuoden pisin päivä. – kirjain": [
    "40,65"
   ],
   "Päivä ja yö ovat yhtä pitkät, ja talvi lähestyy. – kirjain": [
    "262,217"
   ],
   "Päivä on yhtä pitkä kuin yö, ja illat pimenevät. – kirjain": [
    "262,217"
   ],
   "Suomessa on vuoden lyhin päivä. – kirjain": [
    "634,65"
   ],
   "Suomi on kallellaan Aurinkoa kohti. – kirjain": [
    "40,65"
   ],
   "Päivä on yhtä pitkä kuin yö, ja illat valostuvat. – kirjain": [
    "262,37"
   ],
   "Aurinko nousee Suomessa korkeimmalle. – kirjain": [
    "40,65"
   ],
   "Valoa ja pimeää on yhtä paljon, ja päivät pitenevät. – kirjain": [
    "262,37"
   ],
   "Aurinko pysyy Suomessa koko päivän matalalla. – kirjain": [
    "634,65"
   ],
   "Valoa ja pimeää on yhtä paljon, ja päivät lyhenevät. – kirjain": [
    "262,217"
   ],
   "Pohjois-Lapissa aurinko ei nouse lainkaan. – kirjain": [
    "634,65"
   ],
   "Päivä ja yö ovat yhtä pitkät, ja lumi alkaa sulaa. – kirjain": [
    "262,37"
   ],
   "Päivä ja yö ovat yhtä pitkät, ja lehdet kellastuvat. – kirjain": [
    "262,217"
   ],
   "Lapissa aurinko ei laske yölläkään. – kirjain": [
    "40,65"
   ],
   "Vuoden pisimmästä päivästä on kolme kuukautta. – kirjain": [
    "262,217"
   ],
   "Vuoden lyhimmästä päivästä on kolme kuukautta. – kirjain": [
    "262,37"
   ],
   "Helsingissä on valoisaa noin 6 tuntia. – kirjain": [
    "634,65"
   ],
   "Helsingissä on valoisaa noin 19 tuntia. – kirjain": [
    "40,65"
   ]
  }
 },
 "G3-432": {
  "kompassi": {
   "länsi": [
    "22,106"
   ],
   "pohjoinen": [
    "100,28"
   ],
   "itä": [
    "178,106"
   ],
   "etelä": [
    "100,184"
   ]
  },
  "reitti": {
   "Reitti päättyy pisteeseen": [
    "166,167"
   ],
   "Lopussa olen pisteessä": [
    "86,167"
   ],
   "Viimeinen askel vie pisteeseen": [
    "206,167"
   ],
   "Olen perillä pisteessä": [
    "206,87"
   ]
  }
 },
 "G3-423": {
  "palokolmio": {
   "happi": [
    "74,152"
   ],
   "lämpö": [
    "256,152"
   ],
   "palava aine": [
    "214,236"
   ]
  }
 },
 "G3-729": {
  "luokka": {
   "kaappi": [
    "40,161",
    "320,175",
    "38,141",
    "337,158",
    "46,158"
   ],
   "taulu": [
    "160,30",
    "200,30",
    "200,42",
    "131,30"
   ],
   "ovi": [
    "362,250",
    "82,251",
    "364,239",
    "65,251"
   ],
   "lukupöytä": [
    "304,81",
    "111,62",
    "315,91",
    "279,52",
    "289,69"
   ]
  }
 },
 "G3-072": {
  "kaupungit": {
   "Helsinki": [
    "79,270"
   ],
   "Tampere": [
    "96,450"
   ],
   "Vantaa": [
    "91,217"
   ],
   "Oulu": [
    "140,272"
   ],
   "Turku": [
    "60,532"
   ],
   "Espoo": [
    "16,260"
   ]
  },
  "vedet": {
   "Turku": [
    "60,532"
   ],
   "Itämeri": [
    "30,444"
   ],
   "Oulujoki": [
    "222,266"
   ],
   "Kemijoki": [
    "128,154"
   ],
   "Päijänne": [
    "196,424"
   ],
   "Tampere": [
    "96,450"
   ],
   "Halti": [
    "64,38"
   ],
   "Saimaa": [
    "262,444"
   ],
   "Espoo": [
    "16,260"
   ],
   "Oulu": [
    "140,272"
   ],
   "Kymijoki": [
    "232,524"
   ],
   "Inarijärvi": [
    "262,56"
   ],
   "Vantaa": [
    "91,217"
   ],
   "Helsinki": [
    "79,270"
   ],
   "Suomen suurin järvi": [
    "262,444"
   ],
   "Suomen korkein paikka": [
    "64,38"
   ],
   "Suomen pääkaupunki": [
    "79,270"
   ],
   "kaupunki kahden järven välissä": [
    "96,450"
   ],
   "suuri järvi Lapissa": [
    "262,56"
   ],
   "Suomen pisin joki": [
    "128,154"
   ],
   "pitkä järvi Jyväskylän ja Lahden välissä": [
    "196,424"
   ],
   "joki, joka laskee mereen Oulussa": [
    "222,266"
   ],
   "meri, jonka rannalla Turku ja Oulu ovat": [
    "30,444"
   ]
  }
 },
 "G3-042": {
  "alueet": {
   "rannikko ja saaristo": [
    "96,513"
   ],
   "Pohjanmaa": [
    "118,353"
   ],
   "Lappi": [
    "172,155"
   ],
   "Järvi-Suomi": [
    "176,425"
   ],
   "Vaara-Suomi": [
    "240,311"
   ]
  }
 },
 "G3-240": {
  "kaupungit": {
   "Oulu": [
    "138,272"
   ],
   "Helsinki": [
    "168,550"
   ],
   "Tampere": [
    "92,450"
   ],
   "Jyväskylä": [
    "206,412"
   ],
   "Kuopio": [
    "250,376"
   ],
   "Turku": [
    "60,532"
   ]
  }
 },
 "G3-073": {
  "pohjola": {
   "Venäjä": [
    "349,337"
   ],
   "Viro": [
    "294,345"
   ],
   "Norja": [
    "78,237"
   ],
   "Ruotsi": [
    "155,245"
   ],
   "Latvia": [
    "295,397"
   ],
   "Liettua": [
    "272,437"
   ],
   "Tanska": [
    "47,411"
   ]
  },
  "eurooppa": {
   "Ranska": [
    "90,293"
   ],
   "Saksa": [
    "156,249"
   ],
   "Islanti": [
    "18,44"
   ],
   "Espanja": [
    "17,362"
   ],
   "Italia": [
    "171,348"
   ],
   "Kreikka": [
    "259,386"
   ],
   "Puola": [
    "223,237"
   ],
   "Iso-Britannia": [
    "70,214"
   ]
  }
 },
 "G3-428": {
  "soittokello": {
   "vipu": [
    "24,75"
   ],
   "vasara": [
    "266,45"
   ],
   "hammasrattaat": [
    "278,121"
   ],
   "kellon kupu": [
    "70,31"
   ]
  },
  "taskulamppu": {
   "paristot": [
    "180,151"
   ],
   "katkaisin": [
    "300,27"
   ],
   "jousi": [
    "44,29"
   ],
   "lamppu": [
    "416,155"
   ]
  },
  "otsalamppu": {
   "panta": [
    "-22,91"
   ],
   "lamppu": [
    "488,151"
   ],
   "paristot": [
    "236,157"
   ],
   "katkaisin": [
    "310,25"
   ]
  }
 },
 "G3-731": {
  "pyörä": {
   "takavalo": [
    "130,72"
   ],
   "soittokello": [
    "322,30"
   ],
   "takaheijastin": [
    "76,136"
   ],
   "etuvalo": [
    "530,66"
   ],
   "jarrut": [
    "474,134"
   ],
   "etuheijastin": [
    "536,110"
   ],
   "satula": [
    "196,46"
   ],
   "ketju": [
    "232,268"
   ],
   "poljinheijastin": [
    "286,268"
   ],
   "rengas": [
    "76,220"
   ]
  }
 },
 "G3-732": {
  "kuollut kulma": {
   "oikealla ohjaamon vieressä": [
    "362,88"
   ],
   "kaukana auton takana": [
    "362,372"
   ],
   "aivan auton takana": [
    "120,228"
   ],
   "aivan auton edessä": [
    "120,32"
   ]
  }
 },
 "G3-029": {
  "piha": {
   "polkujen risteyksessä – nro": [
    "359,238"
   ],
   "ison kiven luona – nro": [
    "539,58"
   ],
   "aidan päässä – nro": [
    "134,193"
   ],
   "koulun nurkalla – nro": [
    "224,58"
   ],
   "yksinäisen puun luona – nro": [
    "404,103"
   ],
   "lammen rannalla – nro": [
    "584,193"
   ]
  }
 }
};
module.exports = { FACTS, SEQ, PLACE };
