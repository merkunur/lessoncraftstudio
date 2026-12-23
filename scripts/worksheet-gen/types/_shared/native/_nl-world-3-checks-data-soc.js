/** _nl-world-3-checks-data-soc.js: the questions of « Mens en maatschappij » of groep 5 and the tasks of the watched parts (batch nl-units-world-3), read by _nl-world-3-checks-data.js */
'use strict';
module.exports = (add, { V, P, Q }) => {
/* kinderrechten en samenleven */
add('G3-609',
  Q('Bo moet straks voorlezen en heeft trillende handen. Hoe voelt Bo zich waarschijnlijk?', 'zenuwachtig | jaloers | trots'),
  Q('De hond was weg en is gevonden. Hoe voelt de familie zich nu?', 'opgelucht | jaloers | teleurgesteld'),
  Q('Je bent heel boos. Wat helpt om rustig te worden?', 'langzaam ademen | met de deur slaan | iemand uitschelden'),
  Q('Een klasgenoot huilt in de gang. Wat kun je doen?', 'vragen of je kunt helpen | zeggen dat het niets is | anderen erbij roepen om te kijken'),
  V(true, 'Je kunt twee gevoelens tegelijk hebben.'), V(false, 'Een groot gevoel gaat niet meer voorbij.'), V(true, 'Een rondje rennen kan helpen als je boos bent.'), V(false, 'Wie verdrietig is, moet dat voor zich houden.'));
add('G3-612',
  Q('Een kind vertelt zelf dat het de ruit heeft gebroken. Welk woord past?', 'eerlijk | geduldig | behulpzaam'),
  Q('Iemand haalt hulp, ook al vindt hij dat spannend. Welk woord past?', 'moedig | geduldig | netjes'),
  Q('Wat past bij geduldig?', 'wachten op je beurt | alles zo snel mogelijk afmaken | voordringen in de rij'),
  Q('Je krijgt in de winkel te veel geld terug. Wat is eerlijk?', 'het teruggeven | het houden, want zij telden fout | het met een vriend delen'),
  V(true, 'Ook wie bang is, kan moedig zijn.'), V(false, 'Behulpzaam ben je alleen als je er iets voor krijgt.'), V(false, 'Eerlijk zijn betekent dat je nooit een fout maakt.'), V(true, 'Je kunt oefenen om geduldig te worden.'));
add('G3-877',
  Q('Je vriend wil dat jij met niemand anders speelt. Wat zeg je?', '“Ik mag met meer kinderen spelen.” | “Goed, dan speel ik alleen met jou.” | “Dan ben jij mijn vriend niet meer.”'),
  Q('Wat maakt een vriendschap sterker?', 'elkaar laten uitpraten | samen iemand uitlachen | geheimen doorvertellen'),
  Q('“Geef me geld, anders ben ik je vriend niet.” Wat is dit?', 'dreigen | delen | een grapje'),
  Q('Jij en je vriendin hadden ruzie. Wat helpt?', 'er samen over praten | wachten tot zij sorry zegt | een week niets zeggen'),
  V(true, 'Een goede vriend mag ook nee zeggen.'), V(false, 'Na een ruzie is een vriendschap voorbij.'), V(true, 'Je mag met iedereen spelen, ook als je een goede vriend hebt.'), V(false, 'Voor vriendschap moet je cadeautjes geven.'));
add('G3-610',
  Q('Welke zin is een ik-zin?', '“Ik baal als je mijn pen pakt.” | “Jij pakt ook altijd alles van mij af!” | “Jij bent een dief.”'),
  Q('Wat vraag je om een ruzie op te lossen?', '“Wat wil jij graag?” | “Wie begon er?” | “Waarom doe jij altijd zo?”'),
  Q('Twee kinderen willen op dezelfde schommel. Welke oplossing is eerlijk voor allebei?', 'om de beurt, even lang | wie het eerst duwt | de oudste mag'),
  Q('Je bent nog te boos om te praten. Wat doe je eerst?', 'even afkoelen | hard roepen | een oude ruzie noemen'),
  V(true, 'Een goede oplossing is voor alle kinderen eerlijk.'), V(false, 'Een jij-zin helpt beter dan een ik-zin.'), V(true, 'Je mag een volwassene om hulp vragen bij een ruzie.'), V(false, 'Wie sorry zegt, heeft verloren.'));
add('G3-969',
  Q('Iemand stuurt elke avond een gemeen bericht. Wat doe je ermee?', 'bewaren en laten zien | iets gemeens terugsturen | het stil verwijderen'),
  Q('Je ziet dat een klasgenoot wordt gepest. Wat helpt?', 'naast die klasgenoot gaan staan | meelachen, dan houdt het op | doen alsof je niets ziet'),
  Q('Waaraan merk je dat het pesten is en geen plagen?', 'Het gebeurt steeds opnieuw. | Iedereen kan erom lachen. | Het is één keer gebeurd.'),
  Q('In de groepschat komt een lelijke foto van iemand. Wat doe je?', 'niet doorsturen en hulp vragen | hem naar één vriend sturen | er een lachend gezichtje bij zetten'),
  V(true, 'Pesten via een telefoon is ook pesten.'), V(false, 'Een kind dat gepest wordt, heeft dat zelf verdiend.'), V(false, 'Als je pesten vertelt, ben je een klikspaan.'), V(true, 'Je kunt iemand die gemeen doet, blokkeren.'));
add('G3-708',
  Q('Wat is een recht van elk kind?', 'naar school gaan | elke dag snoep krijgen | een eigen telefoon hebben'),
  Q('Wat is een wens en geen recht?', 'een nieuwe spelcomputer | naar de dokter kunnen | veilig zijn'),
  Q('Voor wie gelden de rechten van het kind?', 'voor elk kind | voor kinderen vanaf zes jaar | voor kinderen die het verdienen'),
  Q('Een kind in een rolstoel wil mee op schoolreis. Wat hoort de school te doen?', 'zorgen dat het mee kan | een cadeautje geven | het een dag vrij geven'),
  V(true, 'Alle kinderen hebben recht op spelen en rust.'), V(false, 'Een kind krijgt pas rechten als het kan lezen.'), V(true, 'Ook een kind zonder paspoort heeft recht op zorg.'), V(false, 'Volwassenen kiezen zelf welke kinderen rechten krijgen.'));

/* jagers en boeren */
add('G3-733',
  Q('Hoelang duurt een eeuw?', '100 jaar | 10 jaar | 1000 jaar'),
  Q('Hoelang duurt een decennium?', 'tien jaar | één jaar | honderd jaar'),
  Q('Hoeveel jaar zit er tussen 1950 en 1980?', '30 jaar | 20 jaar | 130 jaar'),
  Q('Op een tijdlijn staan 1900, 1953 en 1986. Wat gebeurde het laatst?', 'wat bij 1986 staat | wat bij 1953 staat | wat bij 1900 staat'),
  V(true, 'In elke eeuw passen tien decennia.'), V(false, 'Het jaar 1872 kwam na het jaar 1953.'), V(true, 'Op een tijdlijn staan gebeurtenissen op volgorde.'), V(false, 'Een decennium duurt langer dan een eeuw.'));
add('G3-232',
  Q('Welk jaar is het langst geleden?', '3000 voor Christus | 500 voor Christus | het jaar 1200'),
  Q('Hoeveel jaar zit er tussen 700 en 400 voor Christus?', '300 jaar | 1100 jaar | 30 jaar'),
  Q('Wat betekent “v. Chr.” achter een jaartal?', 'voor Christus | veel later | vorige eeuw'),
  Q('Wat is het langst geleden gebouwd?', 'de hunebedden | de forten van de Romeinen | de kastelen van ridders'),
  V(true, 'Voor Christus tel je de jaren terug.'), V(false, 'Hoe groter een jaartal voor Christus, hoe korter geleden het is.'), V(false, 'Op een tijdlijn staat het nieuwste vooraan.'), V(true, 'Het jaar 1285 kwam na het jaar 50 voor Christus.'));
add('G3-734',
  Q('Waarom woonden jagers vaak in tenten?', 'Ze trokken steeds verder. | Ze konden geen vuur maken. | Ze hadden veel vee.'),
  P('Wat hoort bij de eerste boeren?', '5:faucille=(een sikkel voor graan) | 5:harpon=(een harpoen) | 5:tentepeaux=(een tent van huiden)', undefined, { px: 58 }),
  Q('Waarom gingen boeren op één plek wonen?', 'Hun akkers lagen daar. | De dieren in het bos waren op. | Ze waren bang voor reizen.'),
  Q('Waarvoor maakten de eerste boeren grote potten?', 'om graan te bewaren | om dieren in te vangen | om vuur in te maken'),
  V(true, 'Jagers en verzamelaars zochten hun eten in de natuur.'), V(false, 'De eerste boeren woonden in huizen van baksteen.'), V(true, 'Van schapen kregen boeren wol en melk.'), V(false, 'Mensen waren eerst boer en werden later jager.'));
add('G3-068',
  Q('Waarvoor dienden de hunebedden?', 'Er werden doden in begraven. | Er sliepen reuzen in. | Er werd graan in bewaard.'),
  Q('In welke provincie liggen de meeste hunebedden?', 'in Drenthe | in Zeeland | in Limburg'),
  Q('Hoe kregen mensen de zware keien waarschijnlijk op hun plek?', 'over boomstammen gerold | met een hijskraan | met een schip over zee'),
  Q('Waarom weten we iets over de mensen van de hunebedden?', 'Er zijn potten van hen gevonden. | Ze hebben boeken geschreven. | Er zijn foto’s van hen.'),
  V(true, 'De bouwers van de hunebedden waren boeren.'), V(false, 'De hunebedden zijn gebouwd door de Romeinen.'), V(false, 'Een hunebed is van kleine bakstenen gemaakt.'), V(true, 'Voor een hunebed moesten veel mensen samenwerken.'));
add('G3-735',
  Q('Een straat heet Molenweg, maar er staat geen molen. Wat denk je?', 'Er stond hier vroeger een molen. | De naam is een vergissing. | Hier komt nog een molen.'),
  Q('Wat is een spoor van vroeger?', 'een put van een oud klooster | een nieuwe bushalte bij het station | de reclame van deze week'),
  Q('Je wilt weten of er echt een kasteel stond. Wat doe je?', 'in het archief zoeken | het aan een klasgenoot vragen | een mooi verhaal bedenken'),
  Q('Wat onderzoek je bij de naam Haverstraat?', 'of hier haver werd verkocht | of haver gezond is | hoeveel haver er nu groeit'),
  V(true, 'Een jaartal boven een deur is een spoor van vroeger.'), V(false, 'Een straatnaam vertelt niets over vroeger.'), V(true, 'Je controleert een vermoeden met een bron.'), V(false, 'Een spoor van vroeger moet je opgraven.'));

/* Romeinen en ridders */
add('G3-069',
  Q('Welke rivier was lang de grens van het Romeinse rijk?', 'de Rijn | de Maas | de IJssel'),
  Q('Wie woonden er bij de Rijn en werkten als soldaat voor de Romeinen?', 'de Bataven | de ridders | de hunebedbouwers'),
  Q('Wat bouwden de Romeinen langs de rivier?', 'forten en torens | hunebedden | stations'),
  Q('Waar komt het woord “muur” vandaan?', 'uit het Latijn | uit het Engels | van de Bataven'),
  V(true, 'De Romeinen legden rechte wegen aan.'), V(false, 'De Romeinen leefden in dezelfde tijd als de ridders.'), V(true, 'De Romeinen brachten het badhuis hierheen.'), V(false, 'De Bataven bouwden stenen huizen met rode dakpannen.'));
add('G3-070',
  Q('Wat is een gracht om een kasteel?', 'een brede sloot | een hoge muur | een geheime gang'),
  Q('Wat was een jongen eerst, voordat hij schildknaap werd?', 'page | ridder | boer'),
  Q('Waarom had een kasteel een ophaalbrug?', 'om vijanden buiten te houden | om grote schepen door te laten | om regenwater op te vangen'),
  Q('Een page is veertien geworden. Wat wordt hij dan?', 'schildknaap | ridder | smid'),
  V(true, 'Een schildknaap zorgde voor het harnas van een ridder.'), V(false, 'Een harnas was van hout.'), V(true, 'Een waterput in het kasteel was nodig bij een belegering.'), V(false, 'Een ridder sliep in zijn harnas.'));
add('G3-418',
  Q('In een ridderfilm kijkt iemand op een horloge. Wat denk je?', 'Dat kan niet kloppen. | Dat is een oud horloge. | Zo wist hij de tijd.'),
  Q('Welke bron zegt het meest over een echte ridder?', 'een harnas in een museum | een film met een draak | een ridderspel op de tablet'),
  Q('Waarom klopt niet alles in een film?', 'Een film moet vooral spannend zijn. | De makers waren er zelf bij. | Films gaan nooit over vroeger.'),
  Q('Je weet niet of iets uit een film klopt. Wat doe je?', 'het vergelijken met een bron | de film nog eens kijken | het gewoon geloven'),
  V(true, 'In een film kan iets waar zijn en iets verzonnen.'), V(false, 'Als iets in een film zit, is het echt zo gebeurd.'), V(false, 'Een sprookje over ridders is een goede bron.'), V(true, 'Van een kasteel kun je nu nog resten bekijken.'));
add('G3-417',
  Q('Waarom pak je een oude brief met schone, droge handen vast?', 'Dan komen er geen vlekken op. | Dan wordt het papier zachter. | Dan verbleken de kleuren niet.'),
  Q('Waar zoek je wie er honderd jaar geleden in je straat woonde?', 'in het archief | in de supermarkt | op het postkantoor'),
  Q('Waar kun je een oud schilderij bekijken?', 'in een museum | in een archief | in een fabriek'),
  Q('Wat staat er op het kaartje bij een voorwerp?', 'wat het is en hoe oud | wie het wil kopen | hoeveel bezoekers er kwamen'),
  V(true, 'Van fel licht verbleken oude kleuren.'), V(false, 'In een museum mag je de oude spullen vastpakken.'), V(true, 'Een oude brief is een bron.'), V(false, 'Vochtige lucht is goed voor oud papier.'));

/* mediawijs en bewust kopen */
add('G3-889',
  Q('Wat wil reclame vooral?', 'dat je iets koopt | dat je iets leert | dat je rustig wordt'),
  Q('Wat wil een bord met vertrektijden?', 'informeren | verkopen | je laten lachen'),
  Q('Welk medium heeft geen beeld?', 'de radio | de televisie | een poster'),
  Q('Een spel vraagt je telkens om munten te kopen. Waarom?', 'De maker wil geld verdienen. | Het spel is kapot. | Je hebt te goed gespeeld.'),
  V(true, 'Van een lang scherm worden je ogen moe.'), V(false, 'Een krant is geen medium.'), V(true, 'Eén filmpje kan twee doelen hebben.'), V(false, 'Reclame herken je altijd aan het woord reclame.'));
add('G3-882',
  Q('Welk gegeven houd je privé?', 'je adres | je lievelingskleur | het spel dat je speelt'),
  Q('Een onbekende online vraagt om een foto van jou. Wat doe je?', 'niets sturen en het vertellen | een oude foto sturen | eerst om zijn foto vragen'),
  Q('Je hebt een foto van een vriend gemaakt. Wat doe je voor je hem deelt?', 'vragen of het mag | hem mooier maken | zijn naam erbij zetten'),
  Q('Een wachtwoord is van jou. Met wie deel je het?', 'hooguit met je ouder of verzorger | met je beste vriend | met iedereen in de klas'),
  V(true, 'Iemand online kan doen alsof hij een kind is.'), V(false, 'Een foto die je hebt verstuurd, haal je makkelijk overal weg.'), V(false, 'Bij een spel mag je je straatnaam gerust noemen.'), V(true, 'Als er iets vreemds op je scherm komt, haal je een volwassene.'));
add('G3-241',
  Q('Welke vraag hoort bij “op zaterdag”?', 'Wanneer? | Wie? | Waar?'),
  Q('Welke vraag hoort bij “omdat de brug stuk is”?', 'Waarom? | Waar? | Wie?'),
  Q('Een journalist hoort iets van één persoon. Wat doet hij?', 'het nog bij een ander nagaan | het meteen opschrijven | het spannender maken'),
  Q('Wat hoort bovenaan een nieuwsbericht?', 'een korte kop | een lange groet | een tekening van de schrijver'),
  V(true, 'Een nieuwsbericht vertelt wat er echt is gebeurd.'), V(false, 'In een nieuwsbericht mag je iets verzinnen als het saai is.'), V(true, 'Met de vijf W-vragen kun je een bericht controleren.'), V(false, 'Een kop boven het nieuws moet zo lang mogelijk zijn.'));
add('G3-902',
  Q('In een folder glanst de soep meer dan in het echt. Waarom?', 'Dan wil je hem kopen. | Dan smaakt hij beter. | Dan blijft hij langer warm.'),
  Q('Je ziet een foto van een gezicht zonder één vlekje. Wat denk je?', 'De foto kan bewerkt zijn. | Zo hoort een gezicht te zijn. | Die persoon is nooit moe.'),
  Q('Wat kan een filter op een foto doen?', 'kleuren en vormen veranderen | laten zien wat iemand denkt | een foto eerlijker maken'),
  Q('Een vriend is ontevreden over zijn foto zonder filter. Wat zeg je?', '“Echte gezichten zien er zo uit.” | “Doe er snel een filter over.” | “Neem er nog honderd.”'),
  V(true, 'Voor reclame worden foto’s vaak veranderd.'), V(false, 'Een foto in een folder is meestal niet bewerkt.'), V(true, 'Elk gezicht is anders.'), V(false, 'Een reclamefoto wordt gemaakt door de klanten.'));
add('G3-901',
  Q('Een nieuwe jas kost 60 euro, een tweedehandse 25. Hoeveel scheelt dat?', '35 euro | 45 euro | 85 euro'),
  Q('Er is een knoop van je jas af. Wat is het zuinigst?', 'een knoop aannaaien | een nieuwe jas kopen | de jas weggooien'),
  Q('Waar vind je tweedehands spullen?', 'in een kringloopwinkel | bij de bakker | in het archief'),
  Q('Wat vraag je je af voordat je iets koopt?', 'Heb ik dit echt nodig? | Heeft iedereen het al? | Is de doos mooi?'),
  V(true, 'Als je iets repareert, komt er minder afval.'), V(false, 'Tweedehands betekent dat iets kapot is.'), V(true, 'Een kapotte fiets kun je vaak laten maken.'), V(false, 'Hoe duurder iets is, hoe langer het meegaat.'));

/* feesten, het Koninkrijk en verhuizen */
add('G3-710',
  Q('Bij welk feest steken joden kaarsen aan?', 'Chanoeka | Pasen | Holi'),
  Q('Welk feest vieren moslims na een maand vasten?', 'het Suikerfeest | Divali | Koningsdag'),
  Q('Bij welk feest gooien hindoes met gekleurd poeder?', 'Holi | Pasen | Chanoeka'),
  Q('Welk feest vieren christenen?', 'Pasen | het Suikerfeest | Divali'),
  V(true, 'Bij veel feesten doen mensen iets samen.'), V(false, 'Koningsdag is een feest van één geloof.'), V(true, 'Bij Divali steken mensen lampjes aan.'), V(false, 'Holi en Divali zijn feesten van joden.'));
add('G3-081',
  Q('Welk eiland is een eigen land in het Koninkrijk?', 'Aruba | Bonaire | Texel'),
  Q('Wat zijn Bonaire, Sint Eustatius en Saba?', 'bijzondere gemeenten van Nederland | landen met een eigen koning | provincies van Suriname'),
  Q('In welke zee liggen Aruba en Curaçao?', 'in de Caribische Zee | in de Noordzee | in de Waddenzee'),
  Q('Hoe reis je het snelst van Amsterdam naar Curaçao?', 'met het vliegtuig | met de trein | met de auto'),
  V(true, 'Curaçao heeft een eigen regering.'), V(false, 'Suriname hoort nu nog bij het Koninkrijk.'), V(true, 'Het Koninkrijk bestaat uit vier landen.'), V(false, 'Het Koninkrijk bestaat uit zes landen.'));
add('G3-239',
  Q('Een gezin gaat weg, omdat er oorlog is. Wat zoekt het?', 'veiligheid | een grotere tuin | een warmer land'),
  Q('Iemand verhuist naar Spanje om bij zijn vriendin te wonen. Wat is de reden?', 'liefde | werk | veiligheid'),
  Q('Wat is een vluchteling?', 'iemand die moet vluchten voor gevaar | iemand die graag naar verre landen reist | iemand die in een ander land studeert'),
  Q('Er komt een nieuwe klasgenoot uit een ander land. Wat helpt?', 'laten zien waar alles is | meteen vragen waarom hij hier is | wachten tot hij Nederlands praat'),
  V(true, 'Er verhuizen ook mensen van Nederland naar een ander land.'), V(false, 'Mensen verhuizen pas sinds kort naar andere landen.'), V(false, 'Alle mensen die verhuizen, hebben daar zelf voor gekozen.'), V(true, 'Iemand kan verhuizen om bij familie te wonen.'));

/* topografie */
add('G3-729',
  Q('Op een plattegrond is een hokje 1 meter. Een kast is 3 hokjes lang. Hoe lang is de kast echt?', '3 meter | 1 meter | 13 meter'),
  Q('Hoe kijk je naar een plattegrond?', 'recht van boven | van opzij | van onderen'),
  Q('Waarvoor dient de legenda?', 'Je ziet wat de tekens betekenen. | Je ziet hoe ver iets is. | Je ziet wie de kaart maakte.'),
  Q('Eén centimeter op de kaart is 1 kilometer. Een weg is 4 centimeter. Hoe lang is hij echt?', '4 kilometer | 1 kilometer | 40 kilometer'),
  V(true, 'De schaal vertelt hoe groot iets in het echt is.'), V(false, 'Op een plattegrond zie je de deur van voren.'), V(true, 'Een plattegrond is kleiner dan het echte lokaal.'), V(false, 'Een legenda vertelt wie de kaart heeft getekend.'));
add('G3-888',
  Q('Je wilt weten of het morgen regent. Welke kaart kies je?', 'een weerkaart | een fietskaart | een plattegrond van de stad'),
  Q('Je zoekt een museum in een onbekende stad. Welke kaart kies je?', 'een plattegrond van de stad | een kaart van Europa | een weerkaart'),
  Q('Wat is een knooppunt op een fietskaart?', 'een punt met een nummer | een plek om te slapen | een fietsenwinkel'),
  Q('Van 12 naar 27 is het 5 km, van 27 naar 33 is het 3 km. Hoe ver is het van 12 naar 33?', '8 km | 2 km | 15 km'),
  V(true, 'Op een fietskaart staan vaak de kilometers.'), V(false, 'Op een wereldkaart vind je jouw straat.'), V(false, 'Eén kaart geeft antwoord op elke vraag.'), V(true, 'Voor elke vraag zoek je een kaart die erbij past.'));
add('G3-616',
  Q('Wat vind je in vak B2?', 'de kerk | het huis | de boom', 'krt:A1.huis,B2.kerk,D3.boom'),
  Q('Lees de kaart. In welk vak ligt de molen?', 'C1 | A3 | C3', 'krt:C1.molen,A3.kerk,D2.huis'),
  Q('Je zoekt het huis. Welk vak noem je?', 'D2 | B2 | D1', 'krt:D2.huis,B1.boom,C3.kerk'),
  Q('Je staat in vak B2 en gaat één vak naar beneden. Waar ben je?', 'in B3 | in C2 | in B1'),
  V(true, 'Bij een vak noem je altijd een letter en een cijfer.'), V(false, 'Vak C2 en vak B3 zijn hetzelfde vak.'), V(true, 'Vak A1 en vak A2 raken elkaar.'), V(false, 'Bij vak C4 noem je eerst het cijfer en dan de letter.'));
add('G3-071',
  Q('Hoeveel provincies heeft Nederland?', 'twaalf | tien | elf'),
  Q('Welke provincie ligt in het zuiden?', 'Limburg | Groningen | Drenthe'),
  Q('Welke provincie ligt aan de Waddenzee?', 'Friesland | Utrecht | Limburg'),
  Q('Welke provincie bestaat bijna helemaal uit nieuw land?', 'Flevoland | Gelderland | Drenthe'),
  V(true, 'Groningen en Drenthe zijn buren.'), V(false, 'Noord-Brabant ligt boven Friesland.'), V(true, 'Zeeland ligt aan de Noordzee.'), V(false, 'Amsterdam is een provincie.'));
add('G3-072',
  Q('Wat is de hoofdstad van Limburg?', 'Maastricht | Zwolle | Arnhem'),
  Q('Wat is de hoofdstad van Noord-Holland?', 'Haarlem | Amsterdam | Den Haag'),
  Q('Welk water ligt ten westen van Nederland?', 'de Noordzee | de Waddenzee | het IJsselmeer'),
  Q('Welke rivier komt uit Duitsland ons land binnen?', 'de Rijn | de Zaan | de Amstel'),
  V(true, 'Zwolle is de hoofdstad van Overijssel.'), V(false, 'Den Haag is de hoofdstad van Nederland.'), V(false, 'Het IJsselmeer is een rivier.'), V(true, 'Arnhem is de hoofdstad van Gelderland.'));
add('G3-866',
  Q('Waar wonen de meeste mensen dicht bij elkaar?', 'in de Randstad | in Drenthe | in Zeeland'),
  Q('Welke stad hoort bij de Randstad?', 'Rotterdam | Assen | Maastricht'),
  Q('In provincie A wonen 500 mensen per vierkante kilometer, in B 200. Wat weet je?', 'A is dichter bevolkt. | B is dichter bevolkt. | A is groter dan B.'),
  Q('Wat vind je vooral op het platteland?', 'akkers en weilanden | hoge flats | een metro'),
  V(true, 'Zuid-Holland is dichter bevolkt dan Drenthe.'), V(false, 'Hoe groter een provincie, hoe meer mensen er wonen.'), V(true, 'In een dichtbevolkt gebied staan veel huizen dicht bij elkaar.'), V(false, 'De Randstad is een van de provincies.'));
add('G3-073',
  Q('Welk land ligt ten oosten van Nederland?', 'Duitsland | België | Frankrijk'),
  Q('Wat is de hoofdstad van België?', 'Brussel | Parijs | Berlijn'),
  Q('Van welk land is Madrid de hoofdstad?', 'Spanje | Frankrijk | Zweden'),
  Q('Je neemt de boot naar Londen. In welk land kom je aan?', 'het Verenigd Koninkrijk | Duitsland | Spanje'),
  V(true, 'Nederland grenst aan twee landen in Europa.'), V(false, 'Londen is de hoofdstad van Frankrijk.'), V(true, 'België ligt ten zuiden van Nederland.'), V(false, 'Zweden is een buurland van Nederland.'));
add('G3-396',
  Q('In welk werelddeel ligt Nederland?', 'in Europa | in Azië | in Afrika'),
  Q('Welk werelddeel is het grootst?', 'Azië | Europa | Oceanië'),
  Q('Welke oceaan ligt tussen Europa en Noord-Amerika?', 'de Atlantische Oceaan | de Indische Oceaan | de Stille Oceaan'),
  Q('Welk werelddeel ligt bij de zuidpool?', 'Antarctica | Afrika | Azië'),
  V(true, 'Alle vijf oceanen zijn groter dan de Noordzee.'), V(false, 'Afrika ligt ten noorden van Europa.'), V(false, 'De Noordzee is een oceaan.'), V(true, 'Een oceaan is groter dan een zee.'));

/* Nederland en het water */
add('G2-592',
  Q('Waar in een bocht stroomt een rivier het snelst?', 'in de buitenbocht | in de binnenbocht | dat is overal gelijk'),
  Q('Hoe ontstaat een strandje langs de rivier?', 'Zand blijft liggen in rustig water. | Mensen gooien er zand neer. | De wind blaast het water weg.'),
  Q('Waar komt een deel van de klei in Nederland vandaan?', 'Rivieren namen die mee. | Boeren maakten die. | De wind bracht die uit de bergen hierheen.'),
  Q('Wat neemt snel stromend water mee?', 'zand en klei | alleen bladeren | niets'),
  V(true, 'Een rivier kan zijn oever langzaam verplaatsen.'), V(false, 'Zand in een rivier drijft bovenop.'), V(true, 'In de binnenbocht zakt zand naar de bodem.'), V(false, 'In de buitenbocht ligt meestal een strandje.'));
add('G3-074',
  Q('Wat was de Beemster voordat het een polder werd?', 'een meer | een bos | een stad'),
  Q('Waarvoor werden bij de Beemster molens gebruikt?', 'om water weg te malen | om graan te malen | om hout te zagen'),
  Q('Wat komt eerst als mensen een polder maken?', 'een dijk om het water leggen | sloten graven | koeien in het land zetten'),
  Q('Wie let er op het water in een polder?', 'het waterschap | het archief | de brandweer'),
  V(true, 'In een polder ligt het land vaak lager dan het water eromheen.'), V(false, 'Een polder is een berg die is afgegraven.'), V(true, 'Een gemaal pompt water uit de polder.'), V(false, 'Als een polder klaar is, hoeft niemand er meer op te letten.'));
add('G3-075',
  Q('Welke provincie werd in 1953 het zwaarst getroffen?', 'Zeeland | Drenthe | Limburg'),
  Q('Wat betekent springtij?', 'een vloed die extra hoog komt | een dag zonder vloed | een storm in de lente'),
  Q('Waarvoor zijn de Deltawerken gebouwd?', 'om het land te beschermen | om grote schepen te kunnen bouwen | om meer strand te maken'),
  Q('Wanneer gaat de Oosterscheldekering dicht?', 'bij heel hoog water | elke nacht | als er een schip komt'),
  V(true, 'Mensen uit het hele land hielpen na de watersnood.'), V(false, 'De Deltawerken stonden er al voor 1953.'), V(true, 'De Oosterscheldekering kan open en dicht.'), V(false, 'De Oosterscheldekering staat meestal dicht.'));
add('G3-965',
  Q('Waarom bouwden mensen vroeger een huis op een terp?', 'om droog te blijven | om minder last van wind te hebben | om dichter bij zee te wonen'),
  Q('Waarvoor zijn smalle straten handig in een warm land?', 'Er is meer schaduw. | Er rijden meer auto’s. | Er valt meer regen.'),
  Q('Een dak in de bergen steekt ver uit. Waarom is dat handig?', 'Er blijft een droog pad. | De zon schijnt naar binnen. | De sneeuw smelt sneller.'),
  Q('Wat helpt tegen de hitte in huis?', 'dikke muren | grote ramen op het zuiden | een zwart dak'),
  V(true, 'Mensen passen hun huis aan de plek aan.'), V(false, 'Een terp ligt lager dan het land eromheen.'), V(true, 'In een oude stad staan huizen soms dicht op elkaar.'), V(false, 'Witte muren maken een huis in de zon warmer.'));

/* relaties, geheimen en grenzen */
add('G3-077',
  Q('Fenna en Iris hebben op het gemeentehuis ja gezegd. Wat zijn ze nu?', 'getrouwd | gescheiden | alleenwonend'),
  Q('Rik en Saar waren een stel, maar nu niet meer. Zij waren getrouwd. Wat zijn ze nu?', 'gescheiden | verliefd | samenwonend'),
  Q('Iemand zegt dat hij verliefd is op jou, maar jij niet op hem. Wat zeg je?', '“Dat is lief, maar ik voel dat niet.” | “Ga weg, dat is raar.” | “Dan vertel ik het aan iedereen.”'),
  Q('Twee kinderen spelen al jaren samen. Wat past het best?', 'bevriend | getrouwd | verliefd'),
  V(true, 'Een volwassene kan alleen wonen en zich goed voelen.'), V(false, 'Wie verliefd is, moet dat aan de hele klas vertellen.'), V(true, 'Twee mannen kunnen in Nederland met elkaar trouwen.'), V(false, 'Bevriend en getrouwd betekenen hetzelfde.'));
add('G3-728',
  Q('Welk geheim is een fijn geheim?', 'een verrassing voor een jarige | iets waar je buikpijn van krijgt | iets wat je nooit mag zeggen'),
  Q('Een naar geheim maakt je bang. Wat doe je?', 'het een volwassene vertellen | het opschrijven en het briefje verstoppen | wachten tot het vanzelf overgaat'),
  Q('Je vertelt iets naars en de volwassene luistert niet. Wat doe je?', 'naar een andere volwassene gaan | het niet meer zeggen | een grapje maken'),
  Q('Iemand zegt: “Als jij het vertelt, word ik boos.” Wat klopt er?', 'Je mag het toch vertellen. | Je moet je mond houden. | Dit is een fijn geheim.'),
  V(true, 'Van een naar geheim kun je buikpijn krijgen.'), V(false, 'Een naar geheim is de schuld van het kind.'), V(true, 'Niemand mag jou zomaar aanraken als jij dat niet wilt.'), V(false, 'Van een fijn geheim krijg je buikpijn.'));
add('G3-876',
  Q('“Doe je mee? Iedereen klimt over het hek!” Wat is een sterk antwoord?', '“Ik doe het niet.” | “Oké, maar jij eerst.” | “Alleen als niemand kijkt.”'),
  Q('Je zegt nee en ze blijven aandringen. Wat mag je doen?', 'weglopen | toch meedoen | terugschelden'),
  Q('Wat is groepsdruk?', 'als een groep je iets wil laten doen | als een groep samen speelt | als het heel druk is op straat'),
  Q('Een groep haalt je over om je helm op te zetten. Wat is dit?', 'druk die helpt | pesten | stelen'),
  V(true, 'Je mag altijd nee zeggen, ook zonder uitleg.'), V(false, 'Wie één keer ja zegt, moet daarna altijd meedoen.'), V(false, 'Als een groep iets doet, is het vanzelf veilig.'), V(true, 'Je kunt vriendelijk nee zeggen.'));

/* van fabriek tot uitvinding */
add('G3-427',
  Q('Waar werkte een wever voordat er fabrieken waren?', 'thuis | in een grote zaal | in de winkel'),
  Q('Wat komt eerst?', 'draad spinnen | stof weven | kleren naaien'),
  Q('Waarop draaiden de machines in de eerste fabrieken?', 'op stoom | op zonlicht | op batterijen'),
  Q('Waardoor kwam er ineens veel meer stof?', 'Machines werkten sneller. | Er waren meer schapen. | Wevers werkten ’s nachts thuis.'),
  V(true, 'Katoen komt van een plant.'), V(false, 'In een fabriek bepaalde de arbeider zelf wanneer hij begon.'), V(true, 'In een fabriek was het vaak lawaaiig.'), V(false, 'Een wever thuis maakte meer stof dan een fabriek.'));
add('G3-079',
  Q('Wat verbood de wet van 1874?', 'fabriekswerk voor jonge kinderen | al het werk van kinderen op het land | school op zaterdag'),
  Q('Een kind werkte van 6 uur ’s ochtends tot 6 uur ’s avonds. Hoeveel uur is dat?', '12 uur | 10 uur | 6 uur'),
  Q('Een meisje van tien werkt in 1880 in een fabriek. Wat klopt er?', 'Dat mocht toen niet meer. | Dat was in die tijd heel gewoon en het mocht. | Dat moest van de wet.'),
  Q('Waarom lieten ouders hun kinderen in een fabriek werken?', 'Het gezin had het geld nodig. | Kinderen vonden het leuk. | Er waren geen volwassenen meer.'),
  V(true, 'Kinderen hielpen vroeger vaak mee op de boerderij.'), V(false, 'Een kind kreeg in de fabriek evenveel loon als een volwassene.'), V(true, 'Vanaf 1901 moesten kinderen naar school.'), V(false, 'Kinderen van negen gingen in 1870 allemaal naar school.'));
add('G3-626',
  P('Waarmee waste men rond 1900 de kleren?', 'w:tvattbalja=(een tobbe) | w:tvattmaskin=(een wasmachine) | w:kyl=(een koelkast)', undefined, { px: 58 }),
  P('Hoe kwam men rond 1900 vaak aan water?', 'w:vattenhink=(met een emmer) | w:kran=(uit de kraan) | w:kyl=(uit de koelkast)', undefined, { px: 58 }),
  Q('Waarom gingen veel mensen rond 1900 vroeg naar bed?', 'Licht was duur. | Er waren geen klokken. | Lezen mocht niet.'),
  Q('Waarvan was er rond 1900 minder dan nu?', 'plastic afval | zwaar werk in huis | gezinnen met veel kinderen'),
  V(true, 'In veel huizen sliepen kinderen met meer in één bed.'), V(false, 'Rond 1900 waren er al veel wc’s met spoeling.'), V(true, 'Sommige mensen hadden toen al bedienden.'), V(false, 'Rond 1900 bewaarden mensen melk in de koelkast.'));
add('G3-736',
  Q('Welke uitvinding is het oudst?', 'de trein | de televisie | de smartphone'),
  Q('Hoeveel jaar zit er tussen 1839 en 1876?', '37 jaar | 43 jaar | 47 jaar'),
  Q('Wat veranderde er door de telefoon?', 'Je kon praten met iemand ver weg. | Je kon films kijken. | Je hoefde niet meer te reizen.'),
  Q('In welk jaar stapte de eerste mens op de maan?', 'in 1969 | in 1839 | in 2007'),
  V(true, 'Nieuwe dingen maken mensen vaak met wat al bestond.'), V(false, 'De eerste televisie-uitzending in Nederland was eerder dan de eerste trein.'), V(true, 'De smartphone met aanraakscherm is jonger dan de televisie.'), V(false, 'Uitvindingen veranderen het leven niet.'));
add('G3-429',
  Q('Wat is een vooroordeel?', 'denken dat je weet hoe iemand is | weten wat je later wilt worden | een goede reden om te werken'),
  Q('Wat moet je kunnen als kapper?', 'met een schaar werken | een vrachtwagen besturen | goed zwemmen'),
  Q('Je weet niet of een beroep bij je past. Wat helpt?', 'een dag meekijken | kijken wat je vriend kiest | een beroep met een mooie naam kiezen'),
  Q('Wie kan een kleutergroep lesgeven?', 'wie ervoor geleerd heeft | elke vrouw | wie zelf kinderen heeft'),
  V(true, 'Een vrouw kan bij de brandweer werken.'), V(false, 'Aan iemands naam zie je welk werk bij hem past.'), V(true, 'Voor veel beroepen moet je lang leren.'), V(false, 'Beroepen zijn er voor jongens of voor meisjes.'));

/* oorlog, bevrijding en vrijheid */
add('G3-861',
  Q('In een oude brief staat: “Lieve Mien, … Je broer Piet.” Voor wie was de brief?', 'voor Mien | voor Piet | voor alle reizigers'),
  Q('Waarom maakte een bedrijf een advertentie over een boot?', 'om kaartjes te verkopen | om te waarschuwen | om iets te bewaren'),
  Q('Twee bronnen vertellen iets anders. Wat doe je?', 'ze met elkaar vergelijken | de langste geloven | allebei weggooien'),
  Q('Welke vraag stel je bij een bron?', 'Waarom is dit gemaakt? | Is het papier duur? | Wie vindt hem mooi?'),
  V(true, 'Een bron vertelt ook iets over wie hem maakte.'), V(false, 'Een tekst van honderd jaar oud hoef je niet te controleren.'), V(false, 'Een advertentie laat ook de nadelen zien.'), V(true, 'Een schoolopstel van vroeger kan een bron zijn.'));
add('G3-078',
  Q('In welk jaar werd heel Nederland bevrijd?', 'in 1945 | in 1940 | in 1953'),
  Q('Wat doen we op 4 mei?', 'We zijn stil en herdenken. | We vieren de bevrijding. | We vieren Koningsdag.'),
  Q('Wat betekent onderduiken in de oorlog?', 'je verstoppen om te overleven | verhuizen naar een groter huis in de stad | soldaat worden in het leger'),
  Q('Waarom moesten Joodse kinderen naar aparte scholen?', 'De nazi’s namen hun rechten af. | Hun eigen school was te klein geworden. | Ze kozen daar zelf voor.'),
  V(true, 'Op 5 mei vieren we dat ons land vrij is.'), V(false, 'De bevrijding begon in het noorden van Nederland.'), V(true, 'Anne Frank zat meer dan twee jaar verstopt.'), V(false, 'Een onderduiker kon gewoon naar buiten.'));
add('G3-201',
  Q('Op een monument staat: 1940-1945. Wat weet je dan?', 'Het gaat over de oorlog. | Het is van een koning. | Het is nog heel nieuw.'),
  Q('Waarom ligt zo’n steen voor een bepaald huis?', 'Die persoon woonde daar. | De steen paste daar. | Daar was nog plaats.'),
  Q('Waarom staan er namen op een monument?', 'Elke naam hoort bij een echt mens. | Zo is de steen makkelijker te vinden. | Een naam staat netter dan een getal.'),
  Q('Je staat bij een monument met kransen. Wat doe je?', 'rustig kijken en lezen | op de steen klimmen | een bloem meenemen'),
  V(true, 'Een monument herinnert aan iemand of iets van vroeger.'), V(false, 'Alle monumenten gaan over de oorlog.'), V(true, 'Bij herdenken sta je stil bij wat er gebeurd is.'), V(false, 'Een monument moet minstens honderd jaar oud zijn.'));
add('G3-798',
  Q('Iemand schrijft in mei 1945 in haar dagboek. Wanneer is deze bron gemaakt?', 'in de tijd zelf | jaren later | voor de oorlog'),
  Q('Een oude man vertelt nu over zijn kindertijd. Waar moet je aan denken?', 'Zijn verhaal kan veranderd zijn. | Hij weet niets meer. | Hij was er niet bij.'),
  Q('Hoe zie je wat er echt klopt?', 'door meer bronnen te lezen | door de mooiste te kiezen | door niets te geloven'),
  Q('De ene bron is blij en de andere verdrietig. Hoe kan dat?', 'Mensen voelden niet hetzelfde. | Een van de twee vertelt een leugen. | Het gaat over twee landen.'),
  V(true, 'Een dagboek is een bron van toen.'), V(false, 'Een dagboek uit 1945 zegt niets over de bevrijding.'), V(true, 'Bij de bevrijding was er ook verdriet.'), V(false, 'Een tekening van een kind uit 1945 is geen bron.'));

/* verkeer */
add('G3-731',
  Q('Iemand fietst in het donker achter jou. Waaraan ziet hij jou?', 'aan je achterlicht | aan je bel | aan je zadel'),
  Q('Waarmee stop je op tijd?', 'met de remmen | met de bel | met je voorlicht'),
  Q('Hoe zit een helm goed?', 'recht en vast | scheef op je hoofd | los, dan zit hij fijn'),
  Q('Je ketting ligt eraf. Wat doe je?', 'niet verder fietsen en hulp vragen | met één been op de trapper verder gaan | hem laten slepen'),
  V(true, 'Een reflector kaatst licht terug.'), V(false, 'Overdag hoeft een fiets geen remmen te hebben.'), V(true, 'Voor op je fiets zit een wit of geel licht.'), V(false, 'Een zachte band rijdt veiliger dan een harde.'));
add('G3-076',
  P('Welk bord zegt: hier moet je op het fietspad rijden?', 'sg:fiets=(het fietspad) | sg:dicht=(verboden in te rijden) | sg:zebra=(de voetgangers)', undefined, { px: 58 }),
  P('Bij welk bord moet je een andere straat nemen?', 'sg:dicht=(verboden in te rijden) | sg:fiets=(het fietspad) | sg:stop=(stop)', undefined, { px: 58 }),
  Q('Je komt op een kruising zonder borden. Wie gaat voor?', 'wie van rechts komt | wie van links komt | wie het hardst rijdt'),
  Q('Er liggen haaientanden en de punten wijzen naar jou. Wat doe je?', 'de anderen voor laten gaan | gewoon doorrijden | bellen en doorrijden'),
  V(true, 'Op een kruising zonder borden gaat een tram voor.'), V(false, 'Een fietser is een voetganger.'), V(true, 'Je kijkt altijd goed uit, ook als jij voorrang hebt.'), V(false, 'Wie links afslaat, gaat voor op wie rechtdoor rijdt.'));
add('G3-732',
  Q('Waar sta je het veiligst als er een vrachtwagen voor het rode licht staat?', 'erachter | rechts ernaast | vlak ervoor'),
  Q('Wat is de dode hoek?', 'een plek die de chauffeur niet ziet | een hoek van de straat zonder lantaarn | een kapotte spiegel'),
  Q('Er zit iemand in een geparkeerde auto. Waar let je op?', 'dat het portier kan opengaan | dat de auto te oud is | dat hij op je wacht'),
  Q('Op het fietspad liggen natte bladeren. Wat doe je?', 'langzamer rijden | sneller rijden | met je voeten remmen'),
  V(true, 'Een vrachtwagen die rechtsaf slaat, kan over jouw fietspad rijden.'), V(false, 'Als jij de vrachtwagen ziet, ziet de chauffeur jou ook.'), V(false, 'Naast een vrachtwagen rijden is veilig als je belt.'), V(true, 'Als er een bal de straat op rolt, kan er een kind achteraan komen.'));
add('G3-430',
  Q('Lopen duurt 50 minuten en de bus 18. Hoeveel minuten scheelt dat?', '32 minuten | 42 minuten | 68 minuten'),
  Q('Welke manier van reizen is het schoonst?', 'fietsen | met de auto | met een vliegtuig'),
  Q('Een gezin met zware dozen moet ver weg. Wat is handig?', 'de auto | lopen | de step'),
  Q('Waarom kan de fiets in een drukke stad sneller zijn dan een auto?', 'Een auto staat vaak stil. | Een fiets heeft een motor. | Fietsers mogen door rood.'),
  V(true, 'Een volle bus is schoner dan veel auto’s met één mens.'), V(false, 'Met de auto gaan kost minder dan fietsen.'), V(true, 'Welke manier het best is, hangt af van de reis.'), V(false, 'Een trein vervoert minder mensen dan een auto.'));

/* de gemeente */
add('G3-415',
  Q('Wie beslist over een groot plan van de gemeente?', 'de gemeenteraad | de burgemeester alleen | de koning'),
  Q('Wat doet een wethouder?', 'een plan maken en uitvoeren | wetten voor het hele land maken | het leger leiden'),
  Q('Waar gaat de gemeente over?', 'over een speeltuin in de wijk | over het leger | over de grens met Duitsland'),
  Q('Een plan is te duur. Wie kiest wat er dan gebeurt?', 'de raad | een inwoner | de politie'),
  V(true, 'De inwoners kiezen de gemeenteraad.'), V(false, 'De burgemeester maakt de wetten voor heel Nederland.'), V(true, 'De burgemeester let op de veiligheid.'), V(false, 'De gemeenteraad wordt gekozen door de burgemeester.'));
add('G3-621',
  Q('Wat betalen we van belasting?', 'scholen en wegen | nieuwe telefoons | het snoep in de winkel'),
  Q('Een bal kost 10 euro zonder belasting. Er komt 2 euro btw bij. Hoeveel betaal je?', '12 euro | 10 euro | 8 euro'),
  Q('Waar gaat de btw naartoe?', 'naar de overheid | naar de fabriek | naar de klant'),
  Q('Waarom betaalt iedereen mee aan de dijken?', 'Iedereen heeft er iets aan. | De dijken zijn van de winkels. | Anders krijg je een boete.'),
  V(true, 'Ook kinderen betalen belasting als ze iets kopen.'), V(false, 'Belasting betaal je als je iets fout doet.'), V(false, 'De btw is voor de winkel zelf.'), V(true, 'De brandweer wordt van belasting betaald.'));
add('G3-709',
  Q('Wie heeft er gewonnen?', 'Bo | Imre | Sara', 'tu:Bo=9,Sara=6,Imre=8'),
  Q('Hoeveel stemmen heeft Sara?', '6 stemmen | 9 stemmen | 5 stemmen', 'tu:Bo=9,Sara=6,Imre=8'),
  Q('Waarom stem je in een dicht hokje?', 'Niemand ziet wat je kiest. | Dan gaat het sneller. | Dan tellen ze eerlijk.'),
  Q('Jouw kandidaat heeft verloren. Wat doe je?', 'de uitslag accepteren | nog een keer stemmen | zeggen dat het niet telt'),
  V(true, 'Wie de meeste stemmen heeft, wint de verkiezing.'), V(false, 'Wie het hardst roept, wint de verkiezing.'), V(true, 'Iedereen heeft één stem.'), V(false, 'Een kandidaat mag zelf de stemmen tellen.'));
add('G3-789',
  Q('Een kind wil een skatebaan en een buurman wil rust. Wat is een compromis?', 'een baan die ’s avonds dicht is | een baan die dag en nacht open is | een parkeerplaats'),
  Q('Een winkelier wil parkeerplaatsen. Waarom waarschijnlijk?', 'Dan komen er meer klanten. | Dan is het ’s nachts rustiger. | Dan kunnen kinderen er spelen.'),
  Q('Je bent het niet eens met iemand. Wat vraag je eerst?', '“Waarom vind je dat?” | “Waarom doe je zo moeilijk?” | “Mag ik beslissen?”'),
  Q('Op een klein veld passen niet alle wensen. Wat helpt?', 'kiezen wat het belangrijkst is | alles tegelijk bouwen | de rest vergeten'),
  V(true, 'Bij een compromis geven beide mensen iets toe.'), V(false, 'Wie het langst in de straat woont, krijgt gelijk.'), V(true, 'Achter een mening zit vaak een reden.'), V(false, 'Als je iemands reden kent, moet je het met hem eens zijn.'));
add('G3-898',
  Q('Twintig kinderen betalen elk 4 euro. Hoeveel is dat samen?', '80 euro | 24 euro | 60 euro'),
  Q('Wat betekent contributie?', 'geld dat leden betalen | loon voor de trainer | een prijs bij een wedstrijd'),
  Q('Een trainer krijgt geen loon. Wat is hij?', 'een vrijwilliger | een wethouder | een jeugdlid'),
  Q('Een club heeft een nieuw doel nodig. Waarvan betaalt de club dat?', 'van de contributie | van het loon van de trainer | van de btw'),
  V(true, 'In een vereniging doen mensen samen iets.'), V(false, 'De contributie is het loon van de vrijwilligers.'), V(true, 'Een koor kan ook een vereniging zijn.'), V(false, 'Een vereniging heeft geen bestuur.'));

/* eten, landbouw en handel */
add('G3-716',
  Q('Wat komt eerst?', 'zaaien | malen | rijzen'),
  Q('Wat maakt een molen van graan?', 'meel | brood | gist'),
  Q('Wat maakt het deeg luchtig?', 'gist | zout | water'),
  Q('Welke volgorde klopt?', 'oogsten, malen, bakken | malen, oogsten, bakken | bakken, malen, oogsten'),
  V(true, 'Gist maakt belletjes in het deeg.'), V(false, 'De bakker zaait het graan.'), V(true, 'Deeg moet rijzen voordat het de oven in gaat.'), V(false, 'Deeg rijst het best als het heel koud staat.'));
add('G3-867',
  Q('Op een ei staat 1-NL. Waar komt het vandaan?', 'uit Nederland | uit België | uit Duitsland'),
  Q('Wat betekent het cijfer 0 op een ei?', 'biologisch | vers van vandaag | kooi'),
  Q('Op welk ei staat dat de kip in een kooi leeft?', '3-NL | 0-NL | 1-NL'),
  Q('Waarom kosten biologische eieren meer?', 'De kippen hebben meer ruimte. | De eieren zijn altijd groter en witter. | De eieren blijven langer vers.'),
  V(true, 'Aan de code zie je uit welk land het ei komt.'), V(false, 'Het eerste cijfer zegt hoeveel dagen oud het ei is.'), V(false, 'Scharrelkippen leven in een kooi.'), V(true, 'Op elk ei uit de winkel staat een code.'));
add('G3-868',
  Q('Op een pak vlees staat TGT 2 maart. Het is 3 maart. Wat doe je?', 'weggooien | een stukje proeven | nog een dag wachten'),
  Q('Welk eten krijgt vaak een THT-datum?', 'een pak rijst | verse vis | rauw gehakt'),
  Q('Wat doe je met yoghurt die een dag over de THT-datum is?', 'kijken en ruiken | meteen weggooien | buiten de koelkast zetten'),
  Q('Hoe gooi je thuis minder eten weg?', 'met een boodschappenlijstje | met een grotere tas | met meer verschillende dingen'),
  V(true, 'TGT staat op eten dat snel bederft.'), V(false, 'Na de THT-datum moet je eten weggooien.'), V(true, 'Van restjes kun je soep maken.'), V(false, 'Een kliekje kun je de volgende dag niet meer eten.'));
add('G3-431',
  Q('In welk seizoen oogsten we asperges van het land?', 'in de lente | in de herfst | in de winter'),
  Q('Welke groente oogsten we hier in de zomer?', 'sperziebonen | boerenkool | pompoen'),
  Q('Waar komen bananen vandaan?', 'uit een warm land | van een akker in Zeeland | uit een bos in Drenthe'),
  Q('Je wilt boerenkool uit de streek. Wanneer koop je die?', 'in de winter | in de lente | in de zomer'),
  V(true, 'Appels liggen lang goed als het koel is.'), V(false, 'Bananen groeien in Nederland op het veld.'), V(true, 'In een kas kan iets groeien als het buiten te koud is.'), V(false, 'In de winter groeit er in Nederland niets.'));
add('G3-080',
  Q('Wat doet een kraan in de haven?', 'Hij tilt containers van het schip. | Hij brengt schepen naar zee. | Hij maakt containers.'),
  Q('Hoe gaat een container na de haven verder?', 'met een trein of een binnenschip | met dezelfde kraan die hem tilde | met een loods'),
  Q('Waarom ligt een grote haven aan diep water?', 'Zware schepen liggen diep. | Diep water is in de winter warmer. | Daar is minder wind.'),
  Q('Wie helpt een groot schip veilig de haven in?', 'een loods | een wethouder | een molenaar'),
  V(true, 'In een container kunnen heel verschillende spullen zitten.'), V(false, 'De haven van Rotterdam ligt in Limburg.'), V(true, 'Een deel van de spullen gaat door naar andere landen.'), V(false, 'De meeste containers blijven voorgoed in Rotterdam.'));
add('G3-202',
  Q('Waar begint de reis van een T-shirt van katoen?', 'bij een katoenplant | in een grote naaifabriek | in een container'),
  Q('Hoe komt een T-shirt uit Azië meestal naar Nederland?', 'met een containerschip | met een binnenschip | met een vrachtwagen'),
  Q('Wat kun je doen met een T-shirt dat je niet meer past?', 'ruilen of doorgeven | in de vuilnisbak gooien | in de kast laten liggen tot het weer past'),
  Q('Waar is veel water voor nodig bij een T-shirt?', 'om katoen te laten groeien | om het shirt te vervoeren | om het te verkopen'),
  V(true, 'Aan een T-shirt werken veel mensen.'), V(false, 'De winkel maakt zelf het katoen.'), V(true, 'Een T-shirt is vaak weken onderweg over zee.'), V(false, 'Elk T-shirt wordt in Nederland genaaid.'));

/* the parts the teacher watches */
return {
  'G3-400': [{ id: 'bakje', prompt: 'Hoeveel knikkers kan een bakje van folie dragen voordat het zinkt? Voorspel, test het en vertel wat je hebt geleerd.' }, { id: 'zout', prompt: 'Drijft een stukje aardappel in gewoon water? En in water met heel veel zout? Voorspel, test het en vertel wat je hebt geleerd.' }],
  'G3-421': [{ id: 'een-vel', prompt: 'Maak van één vel papier een brug tussen twee boeken. Zorg dat er tien blokjes op blijven staan.' }, { id: 'toren', prompt: 'Maak van één vel papier een pilaar die een boek kan dragen.' }],
  'G3-813': [{ id: 'dieren', prompt: 'Je maatje vertelt over een dier. Luister, zeg in één zin wat je hoorde en stel daarna één vraag.' }, { id: 'spel', prompt: 'Je maatje vertelt over een spel. Luister, zeg in één zin wat je hoorde en stel daarna één vraag.' }],
  'G3-207': [{ id: 'gerecht', prompt: 'Presenteer je gerecht: bij welk feest hoort het, hoe wordt het gemaakt, en waar heb je dat gevonden?' }, { id: 'drankje', prompt: 'Presenteer een drankje bij een feest: bij welk feest hoort het, hoe wordt het gemaakt, en waar heb je dat gevonden?' }],
  'G3-815': [{ id: 'rugzak', prompt: 'Iemand pakt steeds je rugzak. Laat zien en zeg wat je doet.' }, { id: 'kietelen', prompt: 'Iemand blijft kietelen als jij het genoeg vindt. Laat zien en zeg wat je doet.' }],
  'G3-623': [{ id: 'speeltuin', prompt: 'In de speeltuin is de schommel stuk. Vertel wat je aan de wethouder schrijft: wie ben je, wat is er, voor wie is het lastig en wat stel je voor?' }, { id: 'stoep', prompt: 'Op de stoep bij school staan fietsen in de weg. Vertel wat je aan de wethouder schrijft: wie ben je, wat is er, voor wie is het lastig en wat stel je voor?' }],
};
};
