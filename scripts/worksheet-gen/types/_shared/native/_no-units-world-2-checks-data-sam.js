/** _no-units-world-2-checks-data-sam.js: the questions of the kartlegginger samfunnsfag, KRLE and trafikk, 2. trinn (see _no-units-world-2-checks-data.js). No question asks what a child believes or how its own family lives. */
'use strict';
module.exports = ({ V, P, Q }) => {
const T = {}, add = (id, ...items) => { T[id] = items; };

/* 1 Vi bestemmer sammen */
add('G2-614',
  Q('Hvilken setning er en mening?', 'Høsten er finest. | Klassen har 20 elever. | I dag er det mandag.'),
  Q('To barn mener forskjellige ting. Hva kan det bety?', 'Begge har en grunn. | En av dem lyver. | De er ikke venner.'),
  Q('Hvilken setning kan vi sjekke?', 'Det er fire stoler her. | Fisk smaker best. | Blå er en fin farge.'),
  Q('Hvilken avtale virker best?', 'en alle har vært med på | en som er hemmelig | en som én har bestemt'),
  V(true, 'Det er lov å skifte mening.'), V(true, 'En god regel sier hva vi skal gjøre.'), V(false, 'To som er uenige, kan ikke være venner.'), V(false, 'Klasseavtalen gjelder ikke for de voksne.'));
add('G2-747',
  Q('Klassen stemte om en lek. Hva fikk flest stemmer?', 'gjemsel | sisten | fotball', 'st:Gjemsel.8,Sisten.6,Fotball.3'),
  Q('Klassen stemte om en tur. Hva fikk færrest stemmer?', 'stranda | skogen | parken', 'st:Skogen.7,Stranda.4,Parken.5'),
  Q('Hvorfor kan det være lurt å stemme hemmelig?', 'Da tør alle å stemme fritt. | Da får alle to stemmer. | Da slipper vi å telle.'),
  Q('Ola fikk ikke det han stemte på. Hva kan han gjøre?', 'si hva han mener | stemme én gang til | stryke andres stemmer'),
  V(true, 'Vi teller stemmene slik at alle kan se det.'), V(true, 'De som ville noe annet, skal også bli hørt.'), V(false, 'Den eldste i klassen har to stemmer.'), V(false, 'Vi kan stemme over hvem som får være med i leken.'));
add('G2-615',
  Q('Stortinget lager lovene. Hvor gjelder de?', 'i hele Norge | i Oslo | på skolen'),
  Q('«Vi rekker opp hånda.» Hva er det?', 'en klasseregel | en lov | en rettighet'),
  Q('Hvorfor skal hunder være i bånd om våren?', 'Dyr i naturen skal få ro. | Hundene fryser da. | Hundene lærer å gå.'),
  Q('Hvorfor må alle bruke bilbelte?', 'Da slår vi oss mindre. | Da kjører bilen fortere. | Da slipper vi å sitte rett.'),
  V(true, 'Politiet passer på at vi følger lovene.'), V(true, 'Voksne må også følge lovene.'), V(false, 'Det er lov å ta små ting i butikken.'), V(false, 'En regel om innesko i klassen er en lov for alle i Norge.'));
add('G2-138',
  Q('En storebror leser dagboka til Mina uten å spørre. Hvilken rettighet handler det om?', 'å ha et privatliv | å gå på skole | å få hjelp når du er syk'),
  Q('Du har sagt fra til en voksen, men ingenting skjer. Hva gjør du?', 'Jeg går til en annen voksen. | Jeg slutter å si fra. | Jeg venter til neste år.'),
  V(true, 'Alle barn har rett til å gå på skole.'), V(true, 'Det er aldri barnets skyld at en rettighet blir brutt.'), V(false, 'Bare barn som er flinke, har rettigheter.'), V(false, 'Barn har ikke lov til å si hva de mener.'));
add('G2-757',
  Q('Ingen har laget plakat til loppemarkedet. Hva kan skje?', 'Få får vite om det. | Tingene blir dyrere. | Korpset spiller feil.'),
  Q('Hva er dugnad?', 'å hjelpe til uten lønn | å kjøpe brukte ting | å spille i korps'),
  V(true, 'På et loppemarked blir ting brukt på nytt.'), V(true, 'Den som rydder til slutt, gjør en viktig jobb.'), V(false, 'På et loppemarked er det nok at én person hjelper til.'), V(false, 'På et loppemarked er alle tingene nye.'));

/* 2 Trafikk, brann og førstehjelp */
add('G2-360',
  P('Hvilket skilt varsler om fare?', 'sk:barn=(barn i veien) | sk:gangfelt=(gangfelt) | sk:nosykkel=(sykling forbudt)'),
  P('Hvilket skilt sier at noe er forbudt?', 'sk:nosykkel=(sykling forbudt) | sk:gangfelt=(gangfelt) | sk:barn=(barn i veien)'),
  P('Ved hvilket skilt kan du gå over veien?', 'sk:gangfelt=(gangfelt) | sk:barn=(barn i veien) | sk:nogaa=(gående forbudt)'),
  P('Hvor er det ikke lov å gå?', 'sk:nogaa=(gående forbudt) | sk:gangfelt=(gangfelt) | sk:barn=(barn i veien)'),
  V(true, 'Trekantede skilt med rød kant ber oss passe på.'), V(true, 'De som sykler, må også følge skiltene.'), V(false, 'Et blått skilt betyr at noe er farlig.'), V(false, 'Om natta kan bilene kjøre forbi stoppskiltet.'));
add('G2-680',
  Q('Hvorfor venter vi til bussen har kjørt, før vi går over veien?', 'Da ser vi bilene. | Da blir veien tørr. | Da er vi alene.'),
  Q('Hvor venter du på bussen?', 'et stykke fra kanten | helt ute ved kanten | nede i veien'),
  V(true, 'Er det belter i bussen, bruker vi dem.'), V(true, 'Refleks gjør at sjåføren ser deg i mørket.'), V(false, 'Vi går på bussen før den har stoppet helt.'), V(false, 'Sjåføren ser alltid barn som går rett foran bussen.'));
add('G2-684',
  Q('Dere har kommet ut, og huset brenner. Leken din er inne. Hva gjør du?', 'Jeg blir ute. | Jeg løper inn og henter den. | Jeg klatrer inn vinduet.'),
  Q('Det brenner i et rom. Alle er ute av rommet. Hva gjør vi med døra?', 'lukker den | åpner den helt | holder den litt åpen'),
  Q('Når er ild nyttig?', 'når peisen varmer stua | når barn leker med fyrstikker | når et lys står ved gardinen'),
  Q('Hva kan lett ta fyr?', 'halm | stein | vann'),
  V(true, 'En røykvarsler kan vekke oss om natta.'), V(true, 'Finner du fyrstikker, sier du fra til en voksen.'), V(false, 'Det er trygt å gjemme seg under senga når det brenner.'), V(false, 'Vi kan gå fra et tent lys hvis vi er raske.'));
add('G2-685',
  P('Hvilket skilt viser veien ut?', '@s-nod=(veien ut) | @s-slokk=(brannslokker) | @s-alarm=(slå alarm)'),
  P('Hvilket skilt viser hvor alle møtes?', '@s-mote=(møteplassen) | @s-nod=(veien ut) | @s-slokk=(brannslokker)'),
  V(true, 'Læreren teller alle på møteplassen.'), V(true, 'Vi lar jakka og sekken bli igjen når alarmen går.'), V(false, 'Heisen er tryggest når det brenner.'), V(false, 'Når alarmen går, løper den raskeste først ut.'));
add('G2-686',
  Q('Hvem svarer når du ringer 113?', 'ambulansen | politiet | brannvesenet'),
  Q('Hvem svarer når du ringer 112?', 'politiet | brannvesenet | ambulansen'),
  Q('Du har sagt hva som har skjedd. Hva må du også si?', 'hvor du er | hvem du går i klasse med | hva læreren heter'),
  Q('Når kan du legge på?', 'når de sier det | når du har sagt navnet ditt | etter ett minutt'),
  V(true, 'Det koster ingenting å ringe et nødnummer.'), V(true, 'Ringer du feil nødnummer, får du hjelp likevel.'), V(false, 'Vi ringer 113 når noen har fått et lite skrubbsår.'), V(false, 'Barn har ikke lov til å ringe et nødnummer.'));

/* 3 Hellige steder, divali og lys i mørket */
add('G2-751',
  Q('Hva heter den hellige boka i islam?', 'Koranen | Toraen | Bibelen'),
  Q('Hvor samles jøder for å be?', 'i synagogen | i moskeen | i kirka'),
  P('Hvilket tegn hører til jødedommen?', '@davidstj=(davidsstjernen) | easter/cross=(korset) | @halvmaane=(halvmånen)'),
  Q('Hva leser kristne i?', 'Bibelen | Koranen | Toraen'),
  V(true, 'Muslimer samles i moskeen.'), V(true, 'Folk feirer høytider både i kirka og i moskeen.'), V(false, 'Halvmånen er tegnet til kristendommen.'), V(false, 'Kristne samles i moskeen.'));
add('G2-142',
  Q('Hvem har elefanthode?', 'Ganesha | Buddha | Rama'),
  Q('Hva tar mange av seg før de går inn i templet?', 'skoene | jakka | klokka'),
  V(true, 'Buddha var et menneske og en lærer.'), V(true, 'Både hinduer og buddhister har templer.'), V(false, 'Røkelse er ei klokke som ringer.'), V(false, 'Det finnes ingen templer i Norge.'));
add('G2-144',
  Q('Hvem fant Sita på øya?', 'Hanuman | Ravana | folket i byen'),
  Q('Rama og Sita skulle hjem i mørket. Hva gjorde folk?', 'De tente lamper. | De ringte i klokker. | De sendte en båt.'),
  V(true, 'Kong Ravana tok Sita med seg.'), V(true, 'Divali er en fest hinduer feirer.'), V(false, 'Hanuman har ti hoder.'), V(false, 'Rama og Sita bodde på øya resten av livet.'));
add('G2-620',
  Q('Hvem feirer hanukka?', 'jøder | hinduer | kristne'),
  Q('Når går mange barn i luciatog?', '13. desember | 17. mai | 24. juni'),
  Q('Det er den siste søndagen i advent. Hvor mange adventslys brenner?', 'fire | ett | åtte'),
  P('Hvilke lys hører til hanukka?', 'su/chanukkia=(hanukkastaken) | !adventslys=(adventslysene) | su/diya=(divalilampa)'),
  V(true, 'Hanukka varer i åtte dager.'), V(true, 'Mange i nord feirer at sola kommer tilbake.'), V(false, 'Den første søndagen i advent tenner kristne fire lys.'), V(false, 'Hanukka og jul er den samme festen.'));

/* 4 Den gylne regel */
add('G2-032',
  Q('Hvordan skal du være mot andre, sier den gylne regel?', 'slik du vil de skal være mot deg | slik de var mot deg i går | slik den største vil'),
  Q('Ali leker med ballen. Du vil også leke. Hva passer med den gylne regel?', 'å spørre om dere kan dele | å ta ballen når han snur seg | å si at han er dum'),
  Q('Nora liker overraskelser. Jon liker dem ikke. Hva gjør Nora?', 'Hun spør hva Jon liker. | Hun overrasker ham likevel. | Hun sier at Jon er rar.'),
  Q('En gutt tok lua di. Hva passer med den gylne regel?', 'å si fra uten å hevne deg | å ta votten hans | å få en venn til å ta lua hans'),
  V(true, 'Den gylne regel finnes i flere religioner.'), V(true, 'Også den som ikke har noen religion, kan bruke den gylne regel.'), V(false, 'Den gylne regel sier at vi skal hevne oss.'), V(false, 'Den gylne regel sier at Nora skal bestemme hva Jon liker.'));
add('G2-748',
  Q('Ali hører dårlig. Hva er rettferdig?', 'Han sitter der han hører best. | Han sitter bakerst som de andre. | Han slipper timen.'),
  Q('Klassen vil leke. En av elevene bruker krykker. Hva er best?', 'en lek alle kan være med på | en lek uten den eleven | en lek der eleven bare ser på'),
  V(true, 'Alle mennesker er like mye verdt.'), V(true, 'Vi kan være forskjellige og likevel gode venner.'), V(false, 'Den som kan mest, er mest verdt.'), V(false, 'Den som får bruke briller på skolen, får en urettferdig fordel.'));
add('G2-750',
  Q('Hva gjorde samaritanen da han så mannen på veien?', 'Han stoppet og hjalp. | Han gikk forbi. | Han tok pengene hans.'),
  Q('Hvorfor lå mannen på veien?', 'Røvere hadde slått ham. | Han hadde sovnet. | Han ventet på en venn.'),
  V(true, 'To menn så ham, men gikk forbi.'), V(true, 'Fortellingen om samaritanen står i Bibelen.'), V(false, 'Røverne tok mannen med til et herberge.'), V(false, 'Samaritanen og mannen på veien var gamle venner.'));

/* 5 Venner og nettvett */
add('G2-810',
  Q('Du har såret en venn. Hva hjelper?', 'å si unnskyld og mene det | å late som ingenting | å si at det er vennens feil'),
  Q('To venner vil leke hver sin lek. Hva er lurt?', 'De bytter på. | Den sterkeste bestemmer. | De slutter å være venner.'),
  V(true, 'Gode venner kan være uenige.'), V(true, 'Du kan ha mer enn én god venn.'), V(false, 'Den som får en unnskyldning, må bli glad med en gang.'), V(false, 'En god venn leker aldri med andre.'));
add('G2-808',
  Q('Hvilken setning er et jeg-budskap?', '«Jeg blir redd når du roper.» | «Du roper hele tida!» | «Du er så bråkete!»'),
  Q('Noen har satt seg på plassen din. Hva er lurt å si?', '«Jeg vil gjerne sitte her.» | «Du tar alltid plassen min!» | «Du er så dum!»'),
  V(true, 'I et jeg-budskap forteller jeg hva jeg trenger.'), V(true, 'Det er lettere å høre på en som snakker rolig.'), V(false, 'Når vi skylder på hverandre, blir det mindre krangel.'), V(false, '«Du er verst!» er et jeg-budskap.'));
add('G2-611',
  Q('En venn vil at du skal klatre opp på taket. Hva svarer du?', '«Nei, det er farlig.» | «Ja, hvis du går først.» | «Ja, men bare i dag.»'),
  Q('Du er så sint at du har lyst til å kaste noe. Hva hjelper?', 'å puste rolig | å kaste noe lite | å rope høyere enn de andre'),
  V(true, 'Det er lov å si nei til en venn.'), V(true, 'Hjelmen verner hodet når du faller på sykkel.'), V(false, 'Isen på vannet er trygg når den ser hard ut.'), V(false, 'Når vi har dårlig tid, trenger vi ikke tenke oss om.'));
add('G2-817',
  Q('En jente blir holdt utenfor hver dag. Hva gjør du?', 'Jeg sier fra til en voksen. | Jeg later som jeg ikke ser det. | Jeg sier at hun må tåle det.'),
  Q('Hvem skal sørge for at mobbing på skolen tar slutt?', 'de voksne | den som blir plaget | de eldste elevene'),
  V(true, 'Vi kan si fra når noe har skjedd én gang.'), V(true, 'Å si fra er å hjelpe.'), V(false, 'Den som sier fra om mobbing, sladrer.'), V(false, 'Når det ikke hjelper å si fra, må vi gi opp.'));
add('G2-816',
  Q('Hva skriver du ikke til en du ikke kjenner på nett?', 'adressen din | yndlingsfargen din | hvilket dyr du liker'),
  Q('Du får en ekkel melding. Hva gjør du?', 'viser den til en voksen | svarer med en gang | sender den videre'),
  Q('Noen på nett sier: «Ikke fortell det til noen.» Hva gjør du?', 'Jeg forteller det til en voksen. | Jeg holder det hemmelig. | Jeg slutter å bruke nettbrett.'),
  Q('Du har tatt et morsomt bilde av en venn. Hva gjør du før du sender det til andre?', 'spør vennen | skriver navnet på bildet | gjør bildet større'),
  V(true, 'Noen på nett lyver om hvor gamle de er.'), V(true, 'Vi kan blokkere den som skriver ekle ting.'), V(false, 'Den som får en ekkel melding, har gjort noe galt.'), V(false, 'Bestevenner bør kjenne passordene til hverandre.'));

/* 6 Mange folk og hele verden */
add('G2-370',
  Q('Hvilken verdensdel ligger Norge i?', 'Europa | Asia | Afrika'),
  Q('Hvilken verdensdel er kaldest og nesten helt dekket av is?', 'Antarktis | Oseania | Europa'),
  Q('Hvor mange verdensdeler er det?', 'sju | fem | ti'),
  Q('Hvilken verdensdel ligger rett sør for Europa?', 'Afrika | Nord-Amerika | Antarktis'),
  V(true, 'Det er mer hav enn land på jorda.'), V(true, 'I Afrika er det mange land.'), V(false, 'Norge er en egen verdensdel.'), V(false, 'Asia og Europa er byer.'));
add('G2-777',
  Q('La Paz er en by høyt i fjellet. Hva reiser mange med over byen?', 'taubane | båt | slede'),
  Q('Hvilket av landene ligger i Afrika?', 'Kenya | Japan | Bolivia'),
  V(true, 'I Tokyo tar noen barn toget til skolen.'), V(true, 'Noen barn lærer to språk på skolen.'), V(false, 'Alle barn i et land har det helt likt.'), V(false, 'Sola står opp i Vardø hver dag i desember.'));
add('G2-140',
  Q('Hva blir plukket og spunnet til tråd til en T-skjorte?', 'bomull | gress | bark'),
  Q('Hva frakter T-skjortene over havet til Norge?', 'et skip | en buss | et tog'),
  V(true, 'Noen har sydd klærne vi går i.'), V(true, 'Mange mennesker arbeider med en vare før den er i butikken.'), V(false, 'Bananene i butikken har vokst i Norge.'), V(false, 'Den som sitter i kassa, har sydd T-skjorta.'));
add('G3-040',
  Q('Hvor bor mange kvener?', 'i Troms og Finnmark | i Bergen | på Sørlandet'),
  Q('Hvor kom forfedrene til skogfinnene fra?', 'Finland | Island | Danmark'),
  V(true, 'De nasjonale minoritetene har bodd i Norge lenge.'), V(true, 'De nasjonale minoritetene har egne rettigheter.'), V(false, 'Samene er en av de fem nasjonale minoritetene.'), V(false, 'De fem folkene har det samme språket.'));

/* 7 Kirka, mønstre, pesach og påske */
add('G2-752',
  Q('Hva skjer ved døpefonten?', 'Noen blir døpt. | Noen spiller. | Noen ringer i klokka.'),
  Q('Hvor står presten og snakker til alle?', 'på prekestolen | ved orgelet | i klokketårnet'),
  Q('Hva spiller til sangene i kirka?', 'orgelet | alteret | døpefonten'),
  Q('Hva er en stavkirke bygd av?', 'tre | stein | glass'),
  V(true, 'Noen stavkirker er mer enn 800 år gamle.'), V(true, 'Det kan være konsert i ei kirke.'), V(false, 'Stavkirkene er nyere enn skolen vår.'), V(false, 'Alteret henger oppe i klokketårnet.'));
add('G2-143',
  Q('Hvilket mønster ser vi ofte i en moské?', 'stjerner og ruter | utskårne dyr | bilder av folk'),
  Q('Hva er skåret ut på stavkirka på Urnes?', 'dyr og ranker | tall og bokstaver | biler og hus'),
  V(true, 'Et mønster er noe som gjentar seg.'), V(true, 'I et speilbilde er høyre side lik venstre side.'), V(false, 'Det er forbudt å ha farger i en moské.'), V(false, 'Et mønster er ett bilde som står alene.'));
add('G1-025',
  Q('Hvor lå Moses da han var baby?', 'i en kurv | i ei hule | i et telt'),
  Q('Hvorfor er brødet til pesach flatt?', 'Deigen fikk ikke tid til å heve. | Det er bakt uten mel. | Det er laget av poteter.'),
  V(true, 'Pesach er en jødisk høytid.'), V(true, 'Moses ba farao om å la folket gå.'), V(false, 'Folket ville helst bli hos farao.'), V(false, 'Pesach er en kristen høytid.'));
add('G1-024',
  Q('Hva forteller kristne om første påskedag?', 'Graven var tom. | Jesus ble født. | Jesus red inn i byen.'),
  Q('Hva gjorde Jesus og vennene hans på skjærtorsdag?', 'De spiste sammen. | De bygde en båt. | De red inn i byen.'),
  V(true, 'Palmesøndag kommer før langfredag.'), V(true, 'Mange har påskeferie, enten de er kristne eller ikke.'), V(false, 'Kristne feirer påske om høsten.'), V(false, 'Påskekrim er en fortelling fra Bibelen.'));

/* 8 Da besteforeldrene var barn */
add('G2-911',
  Q('«I går var jeg hos tannlegen.» Når var det?', 'i fortida | i nåtida | i framtida'),
  Q('Hvilke ord handler om framtida?', 'neste sommer | i fjor | akkurat nå'),
  Q('Hva kan vi ikke vite helt sikkert?', 'været neste år | været i går | været akkurat nå'),
  Q('Hvilken setning handler om nåtida?', '«Jeg sitter her.» | «Jeg satt der.» | «Jeg skal sitte der.»'),
  V(true, 'Det du gjorde i morges, hører til fortida.'), V(true, 'Framtida har ikke skjedd ennå.'), V(false, '«I fjor» betyr neste år.'), V(false, 'Det du gjorde i går, hører til framtida.'));
add('G2-912',
  Q('Hva står lengst til venstre på en tidslinje?', 'det eldste | det nyeste | det viktigste'),
  Q('Ola ble født i 1960. Han fikk jobb i 1980. Hvor mange år er det mellom?', '20 år | 10 år | 80 år'),
  V(true, '1950 kommer før 1970 på tidslinja.'), V(true, 'Vi kan lage ei tidslinje om en skole.'), V(false, 'Årstallene kan stå i hvilken rekkefølge vi vil.'), V(false, 'Det er ti år fra 1970 til 1990.'));
add('G2-362',
  Q('Hva kan vi kalle broren til mamma?', 'morbror | farfar | faster'),
  Q('Hvem er moren til pappa?', 'farmor | mormor | moster'),
  V(true, 'En tante kan være søsteren til mor eller far.'), V(true, 'Morfar er faren til mamma.'), V(false, 'Faster er søsteren til mamma.'), V(false, 'Farfar er broren til pappa.'));
add('G2-625',
  Q('Hva kan alle se på et gammelt bilde?', 'at huset er av tre | at noen er sulten | hva folk tenker på'),
  Q('Du vil vite hvem som er på et gammelt bilde. Hvor kan du lete først?', 'på baksiden av bildet | i ei kokebok | på et kart'),
  V(true, 'Et gammelt bilde kan vise hva slags klær folk hadde.'), V(true, 'Det vi bare tror, må vi sjekke.'), V(false, 'Et bilde forteller hva folk skulle gjøre dagen etter.'), V(false, 'Alle var triste før, for de smiler ikke på bildene.'));
add('G2-139',
  P('Hva fantes i mange stuer i 1965?', '@platespiller=(platespilleren) | classroom/tablet=(nettbrettet) | w:laptop=(den bærbare PC-en)'),
  Q('Hvordan var TV-bildet i Norge i 1965?', 'i svart og hvitt | i farger | uten lyd'),
  V(true, 'Melka kunne komme i glassflaske.'), V(true, 'Mange hjem hadde ikke telefon.'), V(false, 'Barn på 1960-tallet spilte på mobilen.'), V(false, 'I 1965 kunne folk velge mellom mange TV-kanaler.'));
add('G2-754',
  Q('Hvordan fikk folk tak i varer før de hadde penger?', 'De byttet. | De betalte med kort. | De ventet på salg.'),
  Q('Hvorfor ble sølvet lagt på en vekt?', 'for å se hvor mye det var verdt | for å gjøre det rent | for å smelte det'),
  Q('Hva er mynter laget av?', 'metall | papir | tre'),
  Q('Hvorfor er penger lettere enn å bytte varer?', 'Folk tar imot penger. | Penger blir ikke borte. | Penger koster ingenting.'),
  V(true, 'Sedler kan brettes.'), V(true, 'Vi kan betale med mobilen i dag.'), V(false, 'Folk betalte med kort i vikingtida.'), V(false, 'Når vi betaler med kort, er varen gratis.'));
add('G3-736',
  Q('Hva ble lettere da folk fikk lyspæra?', 'å lese om kvelden | å reise langt | å skjære ost'),
  Q('Flyet kom i 1903, og mobilen kom i 1973. Hva er riktig?', 'Flyet er eldst. | Mobilen er eldst. | De er like gamle.'),
  V(true, 'Ostehøvelen er en norsk oppfinnelse.'), V(true, 'En oppfinnelse løser ofte et problem.'), V(false, 'Mobilen i 1973 så ut som mobilene i dag.'), V(false, 'Oppfinnere slipper å prøve flere ganger.'));

/* 9 Kart over Norge og Norden */
add('G2-369',
  Q('Hvilken himmelretning skal stå ved spørsmålstegnet?', 'øst | vest | sør', 'ko:O'),
  Q('Hvilken himmelretning skal stå ved spørsmålstegnet?', 'vest | øst | sør', 'ko:V'),
  V(true, 'Om våren står sola opp i øst.'), V(true, 'Sør er rett motsatt av nord.'), V(false, 'På de fleste kart er sør øverst.'), V(false, 'Vest er rett motsatt av nord.'));
add('G2-588',
  Q('Hva er en dal?', 'lavt land mellom fjell | toppen av et fjell | land midt ute i havet'),
  Q('Hva har vann på alle kanter?', 'ei øy | en dal | et fjell'),
  V(true, 'Ei elv renner nedover.'), V(true, 'En modell er en liten utgave av noe stort.'), V(false, 'En fjord er et høyt fjell.'), V(false, 'Vi kan bare lage modeller av hus.'));
add('G2-028',
  Q('Hvilket land ligger rett øst for Norge?', 'Sverige | Danmark | Island'),
  Q('Hvilket land er ei øy langt ute i havet?', 'Island | Finland | Sverige'),
  Q('Hva er Norge, Sverige, Danmark, Finland og Island til sammen?', 'Norden | Norskehavet | Sørlandet'),
  Q('Hvilket av disse landene ligger lengst sør?', 'Danmark | Norge | Finland'),
  V(true, 'Norge har grense mot Finland på land.'), V(true, 'Havet ligger vest for Norge.'), V(false, 'Vi kan gå fra Norge til Danmark uten å krysse hav.'), V(false, 'Norge har ingen naboland.'));
add('G2-753',
  Q('Hva har mennesker laget?', 'en åker | et fjell | ei elv'),
  Q('Hva er et kulturlandskap?', 'et sted folk har formet | et sted uten spor av folk | et sted under havet'),
  V(true, 'En by er et kulturlandskap.'), V(true, 'I et landskap kan vi se både natur og noe mennesker har laget.'), V(false, 'Alt som er grønt, er natur.'), V(false, 'En vei blir til uten at noen lager den.'));

/* 10 Penger, forbruk og miljø */
add('G2-676',
  Q('Du har 40 kroner. Ballen koster 55 kroner. Hva er lurt?', 'å spare litt til | å ta den likevel | å betale halvparten'),
  Q('Du kjøper noe til 15 kroner og betaler med 20 kroner. Hva får du igjen?', '5 kroner | 15 kroner | 35 kroner'),
  V(true, 'Vi kan bruke de samme pengene bare én gang.'), V(true, 'Noen barn får ukepenger, og andre får det ikke.'), V(false, 'Den som får mange mynter igjen, har tjent penger.'), V(false, 'Når vi sparer, bruker vi pengene med en gang.'));
add('G2-835',
  Q('Klassen skal selge boller. Hva må de gjøre før kundene kommer?', 'bake bollene | telle pengene | vaske opp etter salget'),
  Q('Hun klipper hår og får betalt. Hva selger hun?', 'arbeidet sitt | saksa si | kammen sin'),
  V(true, 'Klassen må kjøpe mel før de kan bake.'), V(true, 'Kjøperen er den som betaler.'), V(false, 'Alle pengene i kassa er noe klassen har tjent.'), V(false, 'Selgeren er den som får varen.'));
add('G2-677',
  Q('Hvilken setning om skoene er fakta?', '«De er blå.» | «De er kulest i byen.» | «Alle vil ha dem.»'),
  Q('Hva vil reklamen at vi skal gjøre?', 'kjøpe noe | rydde noe | lære noe utenat'),
  V(true, '«Bare i dag!» skal få oss til å skynde oss.'), V(true, 'Det er lurt å vente litt før vi kjøper noe fra en reklame.'), V(false, 'En reklame er laget for at vi skal spare penger.'), V(false, 'Reklamen forteller mest om det som er dårlig med varen.'));
add('G2-885',
  Q('Hva er å bruke noe om igjen?', 'å arve ei jakke | å sortere glass | å kjøpe ei ny jakke'),
  Q('Hva er å bruke mindre?', 'å ta en kort dusj | å sortere papir | å gi bort en leke'),
  Q('Hva får vi pant for?', 'en tom brusboks | en gammel avis | en juicekartong'),
  Q('Du trenger noe å ha blyantene i. Hva er best for naturen?', 'et tomt syltetøyglass | en ny boks av plast | en ny boks av metall'),
  V(true, 'Glass og papir skal ikke i samme dunk.'), V(true, 'Når vi trenger færre ting, blir det mindre søppel.'), V(false, 'Å kjøpe nye ting er å sortere.'), V(false, 'Vi får pant for syltetøyglass.'));
add('G2-141',
  Q('Hvilket av disse er et spor av mennesker?', 'ei brygge | ei maurtue | en bekk'),
  Q('Hva kan hjelpe småfuglene?', 'en fuglekasse | et bål | en hogget skog'),
  V(true, 'Søppel kan bli liggende i naturen i mange år.'), V(true, 'Mange stubber kan bety at noen har hogd trær.'), V(false, 'En vei i skogen er laget av dyr.'), V(false, 'Alle spor av mennesker skader naturen.'));
add('G2-900',
  Q('Bilen står stille med motoren på. Hva er bra for lufta?', 'å skru av motoren | å åpne bildørene | å kjøre fram og tilbake'),
  Q('Hva gjør lufta skitten?', 'eksos fra biler | folk som går på ski | barn som løper'),
  V(true, 'Vi får friskere luft i klasserommet når vi åpner vinduet.'), V(true, 'Vinden flytter støvet i lufta.'), V(false, 'Støv i lufta er godt for lungene.'), V(false, 'Det blir mindre eksos når alle kjører hver sin bil.'));
return T;
};
