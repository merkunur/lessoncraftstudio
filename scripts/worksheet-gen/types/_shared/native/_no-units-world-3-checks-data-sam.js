/** _no-units-world-3-checks-data-sam.js: the cards of samfunnsfag, KRLE and trafikk of 3. trinn; see _no-units-world-3-checks-data.js. */
'use strict';
module.exports = ({ V, Q }) => {
const T = {}, add = (id, ...items) => { T[id] = items; };

/* 1 Fellesskap og rettigheter */
add('G3-091',
  Q('Jonas ser at Mina sitter alene på trappa. Hva hjelper?', 'å spørre om hun vil være med | å vente til noen andre spør henne | å fortelle henne hvor de andre er'),
  Q('Hvilken setning tar en annen med?', '«Kom og sitt her hos oss.» | «Vi er nok allerede.» | «Spør noen andre.»'),
  V(true, 'Det kan gjøre vondt å stå utenfor.'), V(true, 'Et smil kan være en god start.'), V(false, 'Den som står utenfor, har valgt det selv.'), V(false, 'Det er læreren som må spørre om noen vil være med.'));
add('G3-969',
  Q('Hva er mobbing?', 'at noen blir plaget gang på gang | at to er uenige om en regel i spillet | at to lag heier høyt på hver sin side'),
  Q('Du får en stygg melding om en i klassen. Hva gjør du?', 'viser den til en voksen | sender den videre til en venn | svarer med noe som er like stygt'),
  V(true, 'Det er aldri din skyld når noen mobber deg.'), V(true, 'Det hjelper å spørre hvordan den andre har det.'), V(false, 'Den som blir mobbet, bør ordne opp selv.'), V(false, 'Vi hjelper når vi ler det bort.'));
add('G3-708',
  Q('Hva er en rettighet for alle barn?', 'å få gå på skole | å ha de nyeste skoene | å slippe leggetid i helgene'),
  Q('Noen leser dagboka di uten lov. Hvilken rettighet gjelder?', 'retten til privatliv | retten til lek | retten til et navn'),
  Q('Hvem gjelder barnekonvensjonen for?', 'alle under 18 år | alle over 18 år | alle som går på skole'),
  Q('Hva er et ønske og ikke en rettighet?', 'å få en ny sykkel | å få hjelp av lege | å ha et navn'),
  V(true, 'Barn har rett til å si hva de mener.'), V(true, 'Barn som har flyktet, har de samme rettighetene som andre barn.'), V(false, 'Rettighetene gjelder på skolen, men ikke hjemme.'), V(false, 'Barn får flere rettigheter når de er flinke.'));
add('G3-036',
  Q('Hvem gjelder menneskerettighetene for?', 'alle mennesker | alle over 18 år | dem som bor i Europa'),
  Q('Hva hadde skjedd før landene skrev menneskerettighetene i 1948?', 'en stor krig | en stor flom | en stor brann'),
  V(true, 'Et barn har rettigheter fra det blir født.'), V(true, 'Land fra hele verden samarbeider i FN.'), V(false, 'Loven er strengere for fattige enn for rike.'), V(false, 'Menneskerettighetene ble skrevet i vikingtida.'));
add('G3-728',
  Q('Hvilken hemmelighet er god?', 'en bursdagsgave | en som gir klump i magen | en som du aldri får si til noen'),
  Q('En hemmelighet gir deg vondt i magen. Hva gjør du?', 'sier det til en voksen | holder løftet mitt til den andre | venter og ser om det går over'),
  Q('En du ikke kjenner i et spill, vil ha bilder av deg. Hva gjør du?', 'viser det til en voksen | sender ett bilde og ikke flere | spør om å få et bilde tilbake'),
  Q('Hvem kan svare når du ringer 116 111?', 'Alarmtelefonen for barn og unge | brannvesenet der du bor | opplysningen om telefonnumre'),
  V(true, 'Det er riktig å fortelle om en vond hemmelighet.'), V(true, 'Vi kan fortelle en vond hemmelighet, også når vi har lovet å ikke si noe.'), V(false, 'En overraskelse til bursdagen er en vond hemmelighet.'), V(false, 'Etter en uke er det for seint å fortelle.'));
add('G3-608',
  Q('Hvem har skylden når en voksen slår et barn?', 'den voksne | barnet | ingen av dem'),
  Q('En venn forteller at noen slår ham. Hva gjør du?', 'går til en voksen med ham | lover å ikke si det til noen | sier at det nok går over av seg selv'),
  V(true, 'Vold mot barn er alltid forbudt i Norge.'), V(true, 'Et barn kan snakke med helsesykepleieren på skolen.'), V(false, 'Voksne har lov til å slå når de er sinte.'), V(false, 'Vold er greit når noen ber om unnskyldning etterpå.'));

/* 2 Kart, landskap og folk i Norge */
add('G3-071',
  Q('Hvor mange fylker er det i Norge?', 'femten | fem | femti'),
  Q('Hvilket fylke er størst i areal?', 'Finnmark | Oslo | Agder'),
  Q('Hvilket fylke er minst i areal?', 'Oslo | Troms | Innlandet'),
  Q('Hvilket fylke ligger lengst mot sør?', 'Agder | Nordland | Trøndelag'),
  V(true, 'Oslo er både et fylke og en kommune.'), V(true, 'Troms grenser til Finnmark.'), V(false, 'Finnmark og Agder er naboer.'), V(false, 'Innlandet ligger ute ved havet.'));
add('G3-888',
  Q('Hvilket kart viser hvor dypt det er?', 'sjøkartet | værkartet | bykartet'),
  Q('Du skal gå på fjellet. Hvilket kart tar du med?', 'turkartet | sjøkartet | T-banekartet'),
  V(true, 'På de fleste kart er nord øverst.'), V(true, 'Et kart kan være på en skjerm.'), V(false, 'Et bykart viser hvor varmt det blir i morgen.'), V(false, 'Et værkart viser navnene på gatene.'));
add('G3-729',
  Q('Hva viser målestokken på et kart?', 'hvor langt det er på ordentlig | hvor gammelt kartet er | hvor mange mennesker som bor på stedet'),
  Q('Én rute på kartet er én meter. Bordet er tre ruter langt. Hvor langt er bordet?', '3 meter | 1 meter | 30 meter'),
  Q('Hvordan er et klasserom tegnet på et kart?', 'rett ovenfra | rett forfra | fra siden'),
  Q('Én centimeter på kartet er én kilometer. Hvor langt er fire centimeter?', '4 kilometer | 4 meter | 40 kilometer'),
  V(true, 'Et kart er mindre enn stedet det viser.'), V(true, 'Tegnforklaringen sier hva fargene på kartet betyr.'), V(false, 'På et kart ser vi ansiktene til folk.'), V(false, 'Et kart kan vise land, men ikke hav.'));
add('G3-042',
  Q('Hva er en fjord?', 'en lang arm av havet | et høyt fjell med snø | en stor flate med korn'),
  Q('Hva har gravd ut fjordene?', 'isen | vinden | bølgene'),
  Q('Hva er et kulturlandskap?', 'et jorde med gjerde rundt | en foss i fjellet | en isbre'),
  Q('Hva finner vi på en vidde?', 'lyng og små vann | høye hus | store bølger'),
  V(true, 'I høyfjellet kan det ligge snø om sommeren.'), V(true, 'Vannet i fjorden er salt.'), V(false, 'På vidda er skogen tett.'), V(false, 'Norge hadde isbreer før, men den siste er smeltet.'));
add('G3-240',
  Q('Hvilken by er størst i Norge?', 'Oslo | Bergen | Trondheim'),
  Q('Hvorfor vokste Bergen til en stor by?', 'Den hadde en god havn. | Den lå langt fra sjøen. | Den hadde de største åkrene.'),
  V(true, 'Mange byer i Norge ligger ved kysten.'), V(true, 'En elv kan gi arbeid til mange.'), V(false, 'Det bor flest folk oppe på høyfjellet.'), V(false, 'I Norge bor de fleste på en gård.'));
add('G3-092',
  Q('Hvilken ressurs tar slutt?', 'olje | vind | korn'),
  Q('Hva får vi fra skogbruket?', 'tømmer | torsk | gass'),
  V(true, 'Fisken kommer igjen når vi lar nok fisk være i havet.'), V(true, 'Bonden gir oss korn og melk.'), V(false, 'Oljen vokser fram igjen til neste år.'), V(false, 'De fleste i Norge arbeider som fiskere.'));

/* 3 Religioner og livssyn der vi bor */
add('G3-094',
  Q('Hva heter huset der mange muslimer møtes?', 'moské | synagoge | kirke'),
  Q('Hva heter den hellige boka i kristendommen?', 'Bibelen | Koranen | Toraen'),
  Q('Hvilken religion har rabbinere og synagoger?', 'jødedommen | buddhismen | islam'),
  Q('Hva heter den hellige boka i islam?', 'Koranen | Bibelen | Vedaene'),
  V(true, 'Noen mennesker har ingen religion.'), V(true, 'Både hinduer og buddhister kan ha templer.'), V(false, 'Koranen er den hellige boka i kristendommen.'), V(false, 'En imam er en leder i jødedommen.'));
add('G3-143',
  Q('Dere finner et symbol dere ikke kjenner. Hva gjør dere?', 'tegner det og slår det opp | tar det med til klasserommet | finner på en forklaring på det'),
  Q('Dere besøker et hus der noen ber. Hva gjør dere?', 'er stille | tar bilder av dem | spør hva de ber om'),
  V(true, 'En moské i Norge kan ligge i et vanlig hus.'), V(true, 'En gravstein kan være et spor av religion eller livssyn.'), V(false, 'Spor av religion finnes i byer, men ikke på små steder.'), V(false, 'Når vi er på besøk, kan vi ta på det vi vil.'));
add('G3-099',
  Q('Hva er humanismen?', 'et livssyn uten gud | en hellig bok | en gammel kirke'),
  Q('Hva er en humanistisk navnefest?', 'en feiring av et nytt barn | en dåp i kirka | en bursdag for barnet'),
  V(true, 'Humanister mener at alle mennesker er like mye verdt.'), V(true, 'Mange humanister og kristne synger når de feirer.'), V(false, 'Humanister ber til en egen gud.'), V(false, 'Den som ikke har noen religion, er humanist.'));
add('G3-861',
  Q('Du vil vite hvor mange som er med i en religion. Hvilken kilde velger du?', 'tall fra Statistisk sentralbyrå | en morsom film om en familie | det en venn på din alder tror'),
  Q('Du vil vite hva Aisha spiser etter fasten. Hva er best?', 'å snakke med Aisha | å se i et atlas | å lese en reklame'),
  V(true, 'To kilder kan gi ulike svar.'), V(true, 'En gjenstand kan være en kilde.'), V(false, 'Én person kan svare for alle i en religion.'), V(false, 'En reklame er laget for å lære oss om tro.'));

/* 4 Høytider, navn og kunst */
add('G3-710',
  Q('Når feirer mange muslimer id al-fitr?', 'når ramadan er over | når våren begynner | når skolen slutter'),
  Q('Hva handler divali om?', 'at lyset vinner | at Buddha ble født | at Jesus sto opp fra de døde'),
  Q('Hva feirer kristne i påsken?', 'at Jesus sto opp | at Jesus ble født | at fasten begynner'),
  Q('Hva skjer hver kveld under hanukka?', 'Et nytt lys blir tent. | Et nytt tre blir pyntet. | En ny sang blir skrevet.'),
  V(true, 'Lys er viktig i flere høytider.'), V(true, 'Noen feirer ingen religiøse høytider.'), V(false, 'Vesak er en høytid i jødedommen.'), V(false, 'To familier som feirer jul, gjør det likt.'));
add('G3-207',
  Q('Hva er et godt spørsmål til en undersøkelse?', '«Hvorfor tenner mange lys til divali?» | «Er divali fint?» | «Liker du divali?»'),
  Q('Hva gjør vi først når vi skal undersøke noe?', 'lager et spørsmål | forteller det til klassen | øver høyt'),
  V(true, 'Stikkord er noen få ord.'), V(true, 'Vi forteller hvor vi har funnet svaret.'), V(false, 'Når vi mangler et svar, finner vi på et.'), V(false, 'Når en kilde er lang, trenger vi ikke flere.'));
add('G3-095',
  Q('Hva heller presten over hodet til barnet i en kristen dåp?', 'vann | melk | sand'),
  Q('Hva skjer på en humanistisk navnefest?', 'Noen holder en tale. | Presten døper barnet. | Barnet får en bibel.'),
  V(true, 'Noen familier feirer navnet uten en seremoni.'), V(true, 'I mange muslimske familier hvisker en voksen ord om Gud i øret til barnet.'), V(false, 'Et barn får navnet sitt først når det blir døpt.'), V(false, 'Fadderne er de som bygger kirka.'));
add('G3-096',
  Q('Hva er kalligrafi?', 'vakker skrift | farget sand | utskåret tre'),
  Q('Hva er et ikon?', 'et hellig bilde | en gammel dør | et hus for munker'),
  V(true, 'Munker kan lage en mandala av farget sand.'), V(true, 'En stavkirke er bygd av tre.'), V(false, 'Alle religioner har den samme kunsten.'), V(false, 'Munkene limer mandalaen fast så den varer lenge.'));

/* 5 Etikk og filosofi */
add('G3-100',
  Q('Hva betyr menneskeverd?', 'at alle er like mye verdt | at alle er like gamle og kloke | at alle er enige om det viktigste'),
  Q('En venn ber en stille bønn før maten. Hva er respekt?', 'å vente litt | å le så han ikke hører det | å begynne å snakke om noe annet'),
  V(true, 'Vi kan være uenige og vise respekt.'), V(true, 'Det er lov å tro på noe annet enn vennene sine.'), V(false, 'Den som gjør noe galt, mister menneskeverdet sitt.'), V(false, 'Toleranse betyr at noen får lov til å skade andre.'));
add('G3-612',
  Q('Kasper trekker lodd om hvem som får sitte ved vinduet. Hvilket ord passer?', 'rettferdig | modig | trist'),
  Q('Sunniva gir tilbake penger hun fikk for mye i butikken. Hvilket ord passer?', 'ærlig | redd | rask'),
  V(true, 'Vi kan være redde og modige på samme tid.'), V(true, 'Vi kan rette opp noe vi har gjort galt.'), V(false, 'Modig er det samme som sterk.'), V(false, 'Rettferdig betyr at den eldste får velge.'));
add('G3-789',
  Q('Du forstår ikke meningen til en annen. Hva spør du om?', '«Hvorfor er det viktig for deg?» | «Hvorfor er du så vanskelig?» | «Kan du slutte å snakke?»'),
  Q('Naboen Bakir legger seg tidlig. Hva er viktig for ham?', 'ro om kvelden | plass til biler | musikk ute'),
  V(true, 'To som er uenige, kan begge ha en god grunn.'), V(true, 'Jeg kan forstå deg uten å være enig med deg.'), V(false, 'Den som roper høyest, har rett.'), V(false, 'Et godt forslag er bra for den ene og dumt for den andre.'));

/* 6 Fra istid til vikingtid */
add('G3-230',
  Q('Hvor levde de første menneskene?', 'i Afrika | i Norge | på Sørpolen'),
  Q('Hvorfor flyttet de første menneskene så ofte?', 'De fulgte maten. | De skulle på ferie. | De lette etter byer.'),
  V(true, 'De første menneskene brukte verktøy av stein.'), V(true, 'Det fantes mennesker lenge før det fantes gårder.'), V(false, 'Mennesker jaktet på dinosaurer.'), V(false, 'De første menneskene skrev bøker.'));
add('G3-231',
  Q('Hva dekket Norge før de første menneskene kom?', 'en tykk is | en tett skog | store åkrer'),
  Q('Hvor kom de første menneskene til i Norge?', 'til kysten | til toppen av isen | til de store byene'),
  V(true, 'Landet hevet seg da isen ble borte.'), V(true, 'De første menneskene i Norge jaktet på rein og sel.'), V(false, 'Isen smeltet på én sommer.'), V(false, 'De første menneskene i Norge var bønder.'));
add('G3-734',
  Q('Hva måtte folk gjøre da de begynte å dyrke korn?', 'bli på ett sted | flytte hver uke | slutte å fiske'),
  Q('Hvorfor var det lurt å tørke og lagre korn?', 'De hadde mat om vinteren. | De kunne flytte lettere. | De fikk ull.'),
  Q('Hvem flyttet etter reinen?', 'jegerne | bøndene | kongene'),
  Q('Hva hadde de første bøndene som jegerne ikke hadde?', 'en åker | et bål | en båt'),
  V(true, 'Mange bønder jaktet og fisket også.'), V(true, 'Sauer ga folk ull.'), V(false, 'Jegerne bodde i det samme huset hele året.'), V(false, 'Folk i Norge sluttet å fiske da de lærte å dyrke korn.'));
add('G3-232',
  Q('Hva kom først?', 'år 500 f.Kr. | år 300 f.Kr. | år 100'),
  Q('Hva betyr f.Kr.?', 'før Kristus | før kongen | før krigen'),
  V(true, 'År 1000 kom etter år 800.'), V(true, 'Vikingtida kom etter steinalderen.'), V(false, 'Grunnloven er eldre enn Osebergskipet.'), V(false, 'De første menneskene levde i år 1.'));
add('G3-233',
  Q('Hva er en helleristning?', 'et bilde hogd inn i berget | en stein på en grav | et kart på papir'),
  Q('Hvem lagde helleristningene i Alta?', 'jegere og fiskere | konger | elever på en skole'),
  V(true, 'Forskerne vet ikke sikkert hva helleristningene betyr.'), V(true, 'Mange av helleristningene viser skip.'), V(false, 'Vi kan gå oppå helleristningene når vi har rene sko.'), V(false, 'Folk skrev navnet sitt under hvert bilde i berget.'));
add('G3-235',
  Q('Hva levde de fleste i vikingtida av?', 'gårdsarbeid | plyndring | leting etter gull'),
  Q('Hvordan vet vi hva vikingene spiste?', 'Vi finner bein og korn i jorda. | De skrev ned oppskriftene sine. | Noen vikinger lever fortsatt.'),
  Q('Hva brukte vikingene til å reise over havet?', 'skip | vogner | sleder'),
  Q('Hva var en trell?', 'en som ikke var fri | en rik høvding med stor gård | et raskt skip med dragehode'),
  V(true, 'Noen vikinger reiste for å handle.'), V(true, 'Vikingene kunne skrive med runer.'), V(false, 'Vikingene hadde horn på hjelmene.'), V(false, 'De fleste vikingene levde av å plyndre.'));
add('G3-236',
  Q('Hvilken gud styrte tordenet?', 'Tor | Frøya | Balder'),
  Q('Hvem har ett øye og to ravner?', 'Odin | Loke | Tor'),
  V(true, 'Onsdag har navn etter Odin.'), V(true, 'Folk i Hellas trodde også på mange guder.'), V(false, 'Sleipner er navnet på hammeren til Tor.'), V(false, 'Odin og Tor var greske guder.'));

/* 7 Spor og kilder */
add('G3-735',
  Q('Hva er en levning?', 'en ting fra fortida | noe en forfatter skriver i dag | en film om livet i vikingtida'),
  Q('Hvem kan fortelle om skolen for femti år siden?', 'en som gikk på skolen da | en baby i nabohuset | en som begynner på skolen i år'),
  V(true, 'To kilder er tryggere enn én.'), V(true, 'En som forteller om fortida, kan huske feil.'), V(false, 'Ødelagte ting kan ikke fortelle noe om fortida.'), V(false, 'En ny bok om vikinger er en levning fra vikingtida.'));
add('G3-205',
  Q('Du finner en gammel ting i jorda. Hva gjør du?', 'lar den ligge og sier fra | tar den med hjem og vasker den | graver etter flere på samme sted'),
  Q('Hva brukte folk et stabbur til?', 'å lagre mat | å ha båten i | å ha kuene i'),
  Q('Hva er et naust?', 'et hus til båten | en kirke av tre | en grav under jorda'),
  Q('Hva er en gravhaug?', 'en grav under en haug av jord og stein | en haug med snø ved veien | et lite hus til mat om vinteren'),
  V(true, 'Vi må aldri grave i et kulturminne.'), V(true, 'Vi kan se på en gravhaug og ta bilder.'), V(false, 'Den som finner et vikingsverd, får beholde det.'), V(false, 'Vi kan ta med én stein fra gravhaugen.'));
add('G3-417',
  Q('Hvor hører et gammelt brev til ordføreren hjemme?', 'i et arkiv | i en butikk | i en kiosk'),
  Q('Hva gjør et museum?', 'viser fram gamle ting | selger gamle ting på nettet | reparerer ting folk har brukt'),
  V(true, 'Alle kan spørre et arkiv om hjelp.'), V(true, 'Sterkt lys kan skade gamle farger.'), V(false, 'Gammelt papir har det best på badet.'), V(false, 'Et arkiv er et rom der vi kan kjøpe gamle bøker.'));
add('G3-201',
  Q('Hva er en bauta?', 'en minnestein | et skilt med navnet på en gate | en gammel gård ved kirka'),
  Q('En gate heter Sagveien. Hva lå kanskje der før?', 'et sagbruk | en kirke | en skole'),
  V(true, 'Et gatenavn kan komme fra en gammel gård.'), V(true, 'Folk kan være uenige om en statue.'), V(false, 'En statue blir satt opp for at vi skal glemme noen.'), V(false, 'Et gatenavn varer evig og blir ikke byttet ut.'));
add('G3-626',
  Q('Hva brukte mange til lys for hundre år siden?', 'en parafinlampe | en mobil | en taklampe med bryter'),
  Q('Hvorfor kastet folk mindre for hundre år siden?', 'De reparerte tingene. | De eide nesten ingen ting. | De fikk ikke lov til å kaste noe.'),
  V(true, 'Mange på landet hentet vann i en brønn.'), V(true, 'Mange barn arvet klær etter søsken.'), V(false, 'Barna hadde mobil på skolen for hundre år siden.'), V(false, 'For hundre år siden hadde de fleste hus på landet do inne.'));

/* 8 Fortellinger som mange lever med */
add('G3-097',
  Q('Hvor døde Olav den hellige?', 'på Stiklestad | på Eidsvoll | i Oslo'),
  Q('Hva er en legende?', 'en fortelling vi ikke kan bevise | en lov som kongen har skrevet | et brev som Olav sendte hjem'),
  Q('Hva gjør en pilegrim?', 'går til et hellig sted | bygger skip | samler på sverd'),
  Q('Hvor ligger Nidarosdomen?', 'i Trondheim | i Bergen | i Tromsø'),
  V(true, 'Sagaene om Olav ble skrevet lenge etter at han døde.'), V(true, 'Kristendommen kom til Norge litt etter litt.'), V(false, 'Norge var kristent lenge før Olav ble født.'), V(false, 'Olsok er navnet på et fjell.'));
add('G3-043',
  Q('Hva er en lignelse?', 'en fortelling med en tanke bak | en liste over regler i Bibelen | en sang som blir sunget i kirka'),
  Q('Hva gjør faren når den yngste sønnen kommer hjem?', 'Han gir ham en klem. | Han låser døra til huset. | Han sender ham bort igjen.'),
  V(true, 'Jesus fortalte lignelsen om de to sønnene.'), V(true, 'Den eldste sønnen var hjemme og arbeidet.'), V(false, 'Den yngste sønnen sparte pengene sine.'), V(false, 'Den eldste sønnen gledet seg til festen fra første stund.'));
add('G2-031',
  Q('Hva heter fastemåneden i islam?', 'ramadan | advent | olsok'),
  Q('Muslimer forteller at noen kom til Muhammad med ord fra Gud. Hvem var det?', 'en engel | en konge | en venn i byen'),
  V(true, 'Mekka er en viktig by i islam.'), V(true, 'Mange muslimer lærer deler av Koranen utenat.'), V(false, 'Muhammad skrev Bibelen.'), V(false, 'Små barn faster hele måneden.'));
add('G3-098',
  Q('Hva ville Siddhartha finne ut da han dro fra palasset?', 'hvorfor folk har det vondt | hvor det fantes mye gull | hvem som var rikest i landet'),
  Q('Siddhartha lette etter svar. Hvor satt han da han forsto det?', 'under et tre | på en trone | i en båt'),
  V(true, 'Buddhister bor i mange land.'), V(true, 'Mange buddhister vil ikke skade et insekt.'), V(false, 'Buddhister mener at Buddha er en gud.'), V(false, 'Siddhartha ble konge etter faren sin.'));

/* 9 På nettet og i trafikken */
add('G3-882',
  Q('En du ikke kjenner i et spill, spør hvor du bor. Hva svarer du?', '«Det vil jeg ikke fortelle.» | «Kom innom i morgen.» | «Bare i nabolaget ditt.»'),
  Q('Du vil dele et bilde av en venn. Hva gjør du først?', 'spør vennen om lov | skriver navnet på bildet | gjør bildet mindre'),
  Q('Hva holder vi privat på nettet?', 'passordet | favorittfargen | boka vi leser'),
  Q('Det kommer opp noe ekkelt på skjermen. Hva gjør du?', 'henter en voksen | trykker videre | sender det til en venn'),
  V(true, 'Noen på nettet later som om de er en annen.'), V(true, 'Et kallenavn er tryggere enn hele navnet i et spill.'), V(false, 'Et bilde du sletter, er borte overalt.'), V(false, 'Det er trygt å gi passordet til bestevennen din.'));
add('G3-468',
  Q('Hva er fakta?', 'En edderkopp har åtte bein. | Edderkopper er ekle. | Kjøp edderkoppen i dag!'),
  Q('To nettsteder sier hver sin ting. Hva gjør du?', 'sjekker et tredje sted | velger det med finest farger | velger det øverste'),
  V(true, 'Reklame vil at vi skal kjøpe noe.'), V(true, 'En mening er noe noen synes.'), V(false, 'Det som står først i søket, er sant.'), V(false, 'Det en kjent person sier på nettet, er sant.'));
add('G3-902',
  Q('Hvorfor forandrer noen på bildet av en hamburger?', 'for at vi skal kjøpe den | for at den skal bli sunnere | for at den skal koste mindre'),
  Q('Hva kan de gjøre med et bilde på datamaskin?', 'fjerne folk fra bildet | gjøre maten varmere | få leken til å vare lenger'),
  V(true, 'Et eple kan få blank spray før det blir tatt bilde av.'), V(true, 'I virkeligheten ser folk ulike ut.'), V(false, 'Maten i reklamen ser ut som den vi får på tallerkenen.'), V(false, 'Leken er best når barna i reklamen ler.'));
add('G3-732',
  Q('Du sykler, og lastebilen skal svinge. Hvor venter du?', 'godt bak lastebilen | ved siden av lastebilen | rett foran lastebilen'),
  Q('Hva er blindsonen?', 'det sjåføren ikke ser | lyset foran på bilen | feltet der vi går over gata'),
  V(true, 'En tung lastebil bruker lang tid på å stoppe.'), V(true, 'Når en ball spretter ut i gata, kan det komme et barn etter.'), V(false, 'Blindsonen blir borte når det er lyst ute.'), V(false, 'Sjåføren hører deg når du roper fra fortauet.'));

/* 10 Demokrati og hjelp */
add('G3-037',
  Q('Hvem lager lovene i Norge?', 'Stortinget | kongen | domstolen'),
  Q('Hvem dømmer når noen har brutt loven?', 'domstolen | regjeringen | kommunen'),
  Q('Hvem styrer landet fra dag til dag?', 'regjeringen | kongen | domstolen'),
  Q('Hvor ofte er det stortingsvalg?', 'hvert fjerde år | hver måned | hvert tiende år'),
  V(true, 'På Stortinget sitter det folk fra hele landet.'), V(true, 'Kongen åpner Stortinget om høsten.'), V(false, 'Kongen velger hvem som skal sitte på Stortinget.'), V(false, 'Domstolen bygger veier.'));
add('G3-415',
  Q('Hva bestemmer kommunen?', 'når biblioteket er åpent | hvem som får pass | hvem som blir konge'),
  Q('Hvem leder møtene i kommunestyret?', 'ordføreren | kongen | rektor på skolen'),
  V(true, 'Elevrådet kan sende et forslag til kommunen.'), V(true, 'En kommune kan ha flere skoler.'), V(false, 'Kommunen bestemmer hvem som vinner i fotball.'), V(false, 'Kommunestyret kan ikke si nei til et forslag fra barn.'));
add('G3-709',
  Q('Hvorfor er et valg hemmelig?', 'så alle kan velge fritt | så ingen får vite hvem som vant | så det går fortere å telle'),
  Q('Hva er rettferdig når vi stemmer?', 'at alle får én stemme | at den største får to | at de yngste venter ute'),
  V(true, 'Det er lov å stemme på seg selv.'), V(true, 'To kan telle stemmene sammen.'), V(false, 'Læreren kan kreve å få vite hva du stemte.'), V(false, 'Den som taper valget, får ikke si noe mer.'));
add('G3-238',
  Q('Et hus brenner. Hva gjør dere?', 'Vi ringer 110. | Vi ringer 112. | Vi ringer 113.'),
  Q('Noen er livstruende syke. Hva gjør dere?', 'Vi ringer 113. | Vi ringer 110. | Vi ringer 112.'),
  Q('Hva forteller du når du ringer et nødnummer?', 'hva som har skjedd, og hvor | hvilken klasse og skole du går i | at de må ringe deg tilbake senere'),
  Q('Dere er i fare fordi noen truer dere. Hva gjør dere?', 'Vi ringer 112. | Vi ringer 110. | Vi ringer 113.'),
  V(true, 'Vi blir i samtalen til de sier at vi kan legge på.'), V(true, 'Helsesykepleieren hjelper barn på skolen.'), V(false, 'Vi ringer 110 når vi har mistet en vott.'), V(false, 'Politiet hjelper på dagtid og har stengt om natta.'));
add('G3-038',
  Q('Hva blir betalt med skatt?', 'veien ved skolen | en ny sykkel til deg | en billett til kinoen'),
  Q('Hvem betaler skatt av lønna si?', 'de som arbeider | de som går i 3. trinn | de som låner bøker'),
  V(true, 'Brannstasjonen blir betalt med skatt.'), V(true, 'Politikerne velger hva skattepengene skal gå til.'), V(false, 'Skatt er en gave til kongen.'), V(false, 'Skatt er det samme som ukepenger.'));
add('G3-241',
  Q('Hvilket spørsmål svarer «tirsdag morgen» på?', 'når | hvem | hvor'),
  Q('Hva er en overskrift?', 'ordene øverst i saken | teksten under et bilde | navnet på den som har skrevet'),
  V(true, 'En journalist sjekker om det er sant.'), V(true, 'En nyhet forteller om noe som har skjedd.'), V(false, '«Suppe er best» er fakta.'), V(false, 'En nyhet trenger ikke å si hvor det skjedde.'));
add('G3-093',
  Q('Hva skrev mennene på Eidsvoll i 1814?', 'Grunnloven | en saga | en avis'),
  Q('Hvem fikk ikke stemme i 1814?', 'kvinnene | prestene | dommerne'),
  V(true, 'Norge var i union med Danmark før 1814.'), V(true, 'Alle kvinner i Norge fikk stemmerett i 1913.'), V(false, 'En konge skrev Grunnloven alene.'), V(false, 'Alle voksne i Norge kunne stemme i 1814.'));

/* 11 Penger, varer og miljø */
add('G3-894',
  Q('Hva er et budsjett?', 'en plan for pengene | en gave vi får av banken | en liste over ting vi ønsker oss'),
  Q('Jonas får 200 kroner og bruker 60. Hvor mye har han igjen?', '140 kroner | 260 kroner | 160 kroner'),
  V(true, 'En gave på 50 kroner er penger inn.'), V(true, 'Den som sparer litt hver uke, får mer etter hvert.'), V(false, 'En utgift er penger vi får.'), V(false, 'Det er lurt å kjøpe noe dyrt uten å tenke seg om.'));
add('G3-901',
  Q('Det er hull på kneet i buksa. Hva sparer jorda mest?', 'å sy på en lapp | å kjøpe en ny | å kaste den'),
  Q('Hjelmen har fått en sprekk. Hva gjør du?', 'bytter den i en ny | limer den | gir den til et søsken'),
  Q('Du vil prøve et spill én gang. Hva er lurt?', 'å låne det på biblioteket | å kjøpe det dyreste | å kjøpe to'),
  Q('Hva gjør vi på en byttedag?', 'gir og får ting vi kan bruke | kjøper nye ting | kaster det vi har'),
  V(true, 'Vi får mindre søppel når vi reparerer ting.'), V(true, 'Naboer kan dele en drill.'), V(false, 'Det er flaut å arve klær.'), V(false, 'Det som er på tilbud, er noe vi trenger.'));
add('G3-202',
  Q('Hva blir en T-skjorte av bomull laget av?', 'en plante | en sau | olje'),
  Q('Hva sparer jorda mest?', 'å bruke klærne lenge | å kjøpe nytt hver uke | å vaske rene klær'),
  V(true, 'Bomull trenger mye vann.'), V(true, 'En T-skjorte kan reise med skip til Norge.'), V(false, 'Gamle klær skal i papirsøpla.'), V(false, 'Klær av bomull blir sydd uten at noen arbeider.'));
add('G3-868',
  Q('Hva betyr «best før»?', 'Maten kan være god etterpå. | Maten er giftig dagen etter. | Maten må spises den dagen.'),
  Q('Siste forbruksdag på fisken var for to dager siden. Hva gjør du?', 'kaster den | smaker en liten bit | salter den'),
  V(true, 'Mat i fryseren holder seg lenger.'), V(true, 'Brød med grønn mugg skal kastes.'), V(false, 'En krokete agurk er dårlig mat.'), V(false, 'Vi lukter tett på mugg for å sjekke den.'));
add('G3-227',
  Q('Hvorfor veier klassen matavfallet?', 'for å se hvor mye vi kaster | for å finne ut hvem som er sulten | for å selge det til en bonde'),
  Q('Hvordan blir veiingen rettferdig?', 'Vi veier på samme måte hver dag. | Vi veier når det passer. | Vi gjetter noen av tallene.'),
  V(true, 'Et diagram gjør det lett å sammenligne dager.'), V(true, 'Det går med vann og jord til mat som blir kastet.'), V(false, 'Den høyeste stolpen viser dagen klassen kastet minst.'), V(false, 'Vi teller kjerner og skall som mat vi kunne ha spist.'));
add('G3-431',
  Q('Hva vokser ute i Norge?', 'epler | bananer | ananas'),
  Q('Når plukker vi jordbær ute i Norge?', 'i juni og juli | i januar | i november'),
  V(true, 'På pakken står det ofte hvor maten kommer fra.'), V(true, 'Kål kan lagres om vinteren.'), V(false, 'Appelsiner vokser ute om vinteren i Norge.'), V(false, 'Mat fra butikken er laget samme dag.'));

return T;
};
